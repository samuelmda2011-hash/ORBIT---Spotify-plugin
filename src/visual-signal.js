/* Convert local audio or timed Spotify analysis into a common visual signal. */
const OrbitVisualSignal=(()=>{
  const clamp=(number,min=0,max=1)=>Math.min(max,Math.max(min,Number(number)||0));
  const bands=32,points=96,beatSize=3,segmentSize=17;
  const ranges=new WeakMap();
  const frame=()=>({bins:new Float32Array(bands),wave:new Float32Array(points),energy:0,bass:0,drums:0,melody:0});
  function readLive(analyser,frequency,waveform,out){
    analyser.getByteFrequencyData(frequency);
    analyser.getByteTimeDomainData(waveform);
    let range=ranges.get(analyser);
    if(!range){
      range=new Uint16Array(bands*2);
      const hzPerBin=(analyser.context?.sampleRate||48000)/waveform.length;
      const maxFrequency=Math.min(18000,hzPerBin*frequency.length);
      for(let i=0;i<bands;i++){
        const begin=Math.max(1,Math.floor(45*(maxFrequency/45)**(i/bands)/hzPerBin));
        range[i*2]=begin;
        range[i*2+1]=Math.min(frequency.length,Math.max(begin+1,Math.floor(45*(maxFrequency/45)**((i+1)/bands)/hzPerBin)));
      }
      ranges.set(analyser,range);
    }
    for(let i=0;i<bands;i++){
      const begin=range[i*2],end=range[i*2+1];
      let peak=0;
      for(let k=begin;k<end;k++)peak=Math.max(peak,frequency[k]);
      out.bins[i]=(peak/255)**1.6;
    }
    let sum=0;
    for(let i=0;i<points;i++){
      const sample=(waveform[Math.floor(i*waveform.length/points)]-128)/128;
      out.wave[i]=sample;sum+=sample*sample;
    }
    out.energy=clamp(Math.sqrt(sum/points)*2.8);
    out.bass=0;
    for(let i=0;i<7;i++)out.bass+=out.bins[i]/7;
    return out;
  }
  // Track rises across measured spectral bands, and sustained peaks in the mids.
  // This estimates musical activity from the mix without separating instruments.
  class Features {
    constructor(){this.previous=new Float32Array(bands);this.reset();}
    reset(){this.last=null;this.drum=0;this.melody=0;this.previous.fill(0);}
    update(sample,out,now){
      const elapsed=this.last===null?0:Math.max(0,now-this.last);
      const warmed=elapsed>0&&elapsed<250;
      let lows=0,highs=0,mids=0,peak=0,sustain=0;
      for(let i=0;i<bands;i++){
        const current=sample.bins[i],before=this.previous[i];
        const change=warmed?Math.max(0,current-before):0;
        if(i<7)lows+=change/7;
        else if(i>=18)highs+=change/(bands-18);
        if(i>=7&&i<21){
          mids+=current/14;
          peak=Math.max(peak,current);
          if(warmed)sustain=Math.max(sustain,Math.min(current,before));
        }
        this.previous[i]=current;
      }
      const decay=warmed?Math.exp(-elapsed/135):0;
      const audible=sample.energy>.003||sample.bass>.012||peak>.02;
      const onset=warmed&&audible?clamp(Math.max(lows*4.6,highs*4.4)+(lows+highs)*1.3-.055):0;
      const melodic=warmed&&audible?clamp((peak-mids*1.7)*sustain*2.6)*(1-onset*.68):0;
      this.drum=Math.max(onset,this.drum*decay);
      this.melody=warmed?this.melody+(melodic-this.melody)*(1-Math.exp(-elapsed/225)):0;
      this.last=now;
      out.drums=this.drum;out.melody=this.melody;
      return out;
    }
  }
  function pack(items,size,write){
    const valid=Array.isArray(items)?items.filter(item=>item&&Number.isFinite(item.start)&&item.start>=0):[];
    const flat=new Float32Array(valid.length*size);
    for(let i=0;i<valid.length;i++){
      const item=valid[i],offset=i*size;
      flat[offset]=item.start;
      write(flat,offset,item);
    }
    return flat;
  }
  function prepare(analysis){
    const data=analysis?.body||analysis;
    const beats=pack(data?.beats,beatSize,(flat,i,beat)=>{
      flat[i+1]=Math.max(.06,Number(beat.duration)||.5);
      flat[i+2]=.5+clamp(beat.confidence)*.5;
    });
    const segments=pack(data?.segments,segmentSize,(flat,i,segment)=>{
      flat[i+1]=Math.max(0,Number(segment.duration)||0);
      flat[i+2]=Math.max(.02,Number(segment.loudness_max_time)||.05);
      flat[i+3]=Number.isFinite(segment.loudness_max)?segment.loudness_max:-55;
      flat[i+4]=Number.isFinite(segment.loudness_start)?segment.loudness_start:flat[i+3];
      for(let p=0;p<12;p++)flat[i+5+p]=clamp(segment.pitches?.[p]);
    });
    return beats.length||segments.length?{beats,segments}:null;
  }
  function at(items,size,time){
    let lo=0,hi=items.length/size;
    while(lo<hi){
      const mid=(lo+hi)>>1;
      if(items[mid*size]<=time)lo=mid+1;else hi=mid;
    }
    return (lo-1)*size;
  }
  function readAnalysis(data,position,out){
    const {beats,segments}=data;
    const i=at(beats,beatSize,position),j=at(segments,segmentSize,position);
    const phase=i>=0?clamp((position-beats[i])/beats[i+1]):1;
    const pulse=i>=0?(1-phase)**3*beats[i+2]:0;
    const offset=j>=0?clamp(position-segments[j],0,segments[j+1]):0;
    const mix=j>=0?clamp(offset/segments[j+2]):0;
    const db=j>=0?segments[j+3]+(1-mix)*(segments[j+4]-segments[j+3]):-55;
    const level=clamp((db+55)/55)**1.5;
    for(let i=0;i<bands;i++){
      const harmonic=j>=0?segments[j+5+(i*5)%12]:0;
      out.bins[i]=clamp(level*(.18+.73*harmonic)+pulse*.56*(1-i/bands));
    }
    for(let i=0;i<points;i++){
      const x=i/(points-1);
      const primary=j>=0?segments[j+5]:0;
      out.wave[i]=Math.sin(x*13+position*9)*level*(.29+primary*.44)+Math.sin(x*36-position*13)*pulse*.26;
    }
    out.energy=clamp(level*.78+pulse*.3);
    // This source has beat timing and pitch-class estimates, without a measured spectrum.
    out.bass=0;
    out.drums=pulse;
    let pitchSum=0,pitchPeak=0;
    if(j>=0)for(let p=0;p<12;p++){
      const pitch=segments[j+5+p];
      pitchSum+=pitch;pitchPeak=Math.max(pitchPeak,pitch);
    }
    out.melody=clamp((pitchPeak-pitchSum/12)*level*1.5);
    return out;
  }
  function decodeLive(packet,out){
    if(!Array.isArray(packet?.bins)||packet.bins.length!==bands||!Array.isArray(packet.wave)||packet.wave.length!==points)return false;
    for(let i=0;i<bands;i++)out.bins[i]=clamp(packet.bins[i]);
    for(let i=0;i<points;i++)out.wave[i]=clamp(packet.wave[i],-1,1);
    out.energy=clamp(packet.energy);
    out.bass=clamp(packet.bass);
    return true;
  }
  return {bands,points,frame,Features,readLive,prepare,readAnalysis,decodeLive,clamp};
})();
