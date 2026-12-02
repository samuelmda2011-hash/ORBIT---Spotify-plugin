/* Offline presets and the Web Audio graph for sources owned by ORBIT. */
const OrbitEQ=(()=>{
  'use strict';
  const centers=[31.5,63,125,250,500,1000,2000,4000,8000,16000];
  const types=['peaking','lowshelf','highshelf','highpass','lowpass'];
  // Each preset lists ten gains (dB) for the centers above. `bands` may override type, frequency or Q of a band.
  const presetList=[
    {id:'flat',group:'Básicos',name:'Plano',gains:[0,0,0,0,0,0,0,0,0,0]},
    {id:'vocal',group:'Básicos',name:'Mais vocal',gains:[-3,-3,-2,-1,1,2,3,2,0,-1]},
    {id:'bass',group:'Básicos',name:'Grave sem embolar',gains:[2,4,2,-2,-2,0,0,0,0,0]},
    {id:'warm',group:'Básicos',name:'Mais quente',gains:[1,2,2,1,0,0,-1,-2,-2,-2]},
    {id:'bright',group:'Básicos',name:'Mais brilho',gains:[0,0,0,0,0,0,1,2,4,5]},
    {id:'loudness',group:'Básicos',name:'Loudness (volume baixo)',gains:[6,5,3,0,-1,0,0,1,4,5]},
    {id:'rock',group:'Gêneros',name:'Rock',gains:[4,3,2,-1,-2,-1,2,3,4,4]},
    {id:'pop',group:'Gêneros',name:'Pop',gains:[-1,2,4,4,2,0,-1,-1,1,2]},
    {id:'electronic',group:'Gêneros',name:'Eletrônica',gains:[5,4,1,0,-2,2,1,2,4,5]},
    {id:'hiphop',group:'Gêneros',name:'Hip-hop e funk',gains:[5,4,2,3,-1,-1,2,-1,2,3]},
    {id:'jazz',group:'Gêneros',name:'Jazz',gains:[3,2,1,2,-2,-2,0,1,2,3]},
    {id:'classical',group:'Gêneros',name:'Clássica',gains:[2,2,1,0,0,0,0,1,2,3]},
    {id:'acoustic',group:'Gêneros',name:'Acústico',gains:[3,3,2,1,1,0,1,2,2,1]},
    {id:'podcast',group:'Uso',name:'Podcast e voz',gains:[0,0,-2,-1,1,2,3,3,1,-2],bands:{0:{type:'highpass',frequency:80,q:.707}}},
    {id:'night',group:'Uso',name:'Escuta à noite',gains:[-5,-4,-3,-1,1,2,1,0,-2,-4]},
    {id:'cinema',group:'Uso',name:'Cinema',gains:[4,3,1,0,0,1,2,1,2,3]},
    {id:'gaming',group:'Uso',name:'Jogos',gains:[2,1,0,-1,0,2,3,4,3,1]},
    {id:'headphones',group:'Dispositivo',name:'Fones equilibrados',gains:[4,3,2,0,0,0,1,2,-1,-1]},
    {id:'laptop',group:'Dispositivo',name:'Caixas pequenas e notebook',gains:[-6,-5,-3,-1,0,1,1,0,0,0],bands:{0:{type:'highpass',frequency:90,q:.707}}},
    {id:'softhighs',group:'Dispositivo',name:'Suavizar agudos',gains:[0,0,0,0,0,0,-1,-3,-4,-3]},
    {id:'sertanejo',group:'Gêneros',name:'Sertanejo',gains:[2,3,1,0,1,2,3,2,1,0]},
    {id:'reggaeton',group:'Gêneros',name:'Reggaeton',gains:[5,4,3,1,-1,0,1,2,3,3]},
    {id:'lofi',group:'Gêneros',name:'Lo-fi / Chill',gains:[1,2,2,0,-1,-1,0,1,2,1]},
    {id:'metal',group:'Gêneros',name:'Metal',gains:[5,4,2,0,-3,-2,1,3,5,4]},
    {id:'rnb',group:'Gêneros',name:'R&B e Soul',gains:[3,4,3,1,0,1,2,2,1,0]},
    {id:'reggae',group:'Gêneros',name:'Reggae',gains:[0,1,0,-1,-1,0,2,3,1,0]},
    {id:'kpop',group:'Gêneros',name:'K-pop',gains:[-1,1,3,4,2,1,0,2,3,3]},
    {id:'country',group:'Gêneros',name:'Country',gains:[2,2,1,1,0,1,2,3,2,1]},
    {id:'edm',group:'Gêneros',name:'EDM / Festival',gains:[6,5,2,-1,-2,1,2,3,5,5]},
    {id:'trap',group:'Gêneros',name:'Trap',gains:[6,5,3,2,0,-1,0,1,3,4]},
    {id:'mpb',group:'Gêneros',name:'MPB',gains:[1,2,1,0,1,2,2,1,1,0]},
    {id:'pagode',group:'Gêneros',name:'Pagode e Samba',gains:[2,3,2,1,0,1,2,2,1,0]},
    {id:'drill',group:'Gêneros',name:'Drill e Grime',gains:[5,5,3,1,-1,0,1,2,4,3]},
    {id:'study',group:'Uso',name:'Foco e estudo',gains:[-2,-1,0,0,0,1,1,0,-1,-2]},
    {id:'asmr',group:'Uso',name:'ASMR',gains:[-4,-3,-1,0,2,3,4,3,2,0]},
    {id:'karaoke',group:'Uso',name:'Karaokê (reduz voz)',gains:[2,3,2,0,-5,-6,-5,0,2,3]},
    {id:'car',group:'Dispositivo',name:'Carro / som automotivo',gains:[5,4,2,0,-1,0,1,2,3,3]},
    {id:'tv',group:'Dispositivo',name:'TV e soundbar',gains:[3,2,1,0,-1,0,1,2,2,1]},
    {id:'earbud',group:'Dispositivo',name:'Fones intra-auriculares',gains:[3,2,1,0,0,1,1,0,-2,-3]},
    {id:'monitor',group:'Dispositivo',name:'Monitores de estúdio',gains:[0,0,0,0,0,0,0,0,0,0],bands:{0:{type:'highpass',frequency:35,q:.707}}},
    {id:'bass-boost',group:'Ajustes',name:'Turbo grave',gains:[8,6,3,0,-2,-1,0,0,0,0]},
    {id:'treble-boost',group:'Ajustes',name:'Turbo agudo',gains:[0,0,0,0,0,0,2,4,6,8]},
    {id:'mid-scoop',group:'Ajustes',name:'Corte em V (Smile)',gains:[5,3,1,-2,-4,-4,-2,1,3,5]},
    {id:'presence',group:'Ajustes',name:'Presença vocal',gains:[-2,-1,0,0,2,4,4,2,0,-1]},
    {id:'wide',group:'Ajustes',name:'Abertura espacial',gains:[2,1,0,-1,-1,0,1,2,3,2]},
    {id:'de-esser',group:'Ajustes',name:'Reduzir sibilância',gains:[0,0,0,0,0,0,0,-2,-5,-4]},
    {id:'warmnight',group:'Ajustes',name:'Noite aconchegante',gains:[2,3,2,1,0,0,-1,-2,-3,-4]}
  ];
  const presets=Object.fromEntries(presetList.map(p=>[p.id,p.gains]));
  const db=value=>10**(value/20);
  const bounded=(value,min,max,fallback)=>typeof value==='number'&&Number.isFinite(value)?Math.min(max,Math.max(min,value)):fallback;
  function normalize(raw={}){
    return {
      preamp:bounded(raw?.preamp,-36,0,0),
      bands:centers.map((frequency,index)=>{
        const band=Array.isArray(raw?.bands)?raw.bands[index]:null;
        return {frequency:bounded(band?.frequency,20,20000,frequency),
          gain:bounded(band?.gain,-12,12,0),q:bounded(band?.q,.15,12,1.4),
          type:types.includes(band?.type)?band.type:'peaking'};
      })
    };
  }
  function preset(key){
    const entry=presetList.find(p=>p.id===key)||presetList[0];
    return normalize({preamp:entry.preamp||0,bands:entry.gains.map((gain,i)=>({gain,...(entry.bands?.[i]||{})}))});
  }
  const apoTypes={PK:'peaking',LS:'lowshelf',HS:'highshelf',LSC:'lowshelf',HSC:'highshelf',HPQ:'highpass',LPQ:'lowpass',HP:'highpass',LP:'lowpass'};
  function read(text){
    if(typeof text!=='string'||text.length>40000)throw new Error('Arquivo de EQ grande demais.');
    if(text.trimStart().startsWith('{')){
      const parsed=JSON.parse(text);
      if(!Array.isArray(parsed?.bands)||!parsed.bands.length||parsed.bands.length>10)throw new Error('JSON de EQ inválido.');
      return normalize(parsed);
    }
    const bands=[];
    let preamp=0;
    for(const line of text.split(/\r?\n/)){
      const pre=/^\s*Preamp:\s*([-+]?\d+(?:\.\d+)?)\s*dB\s*$/i.exec(line);
      if(pre){preamp+=Number(pre[1]);continue;}
      const filter=/^\s*Filter(?:\s+\d+)?:\s+ON\s+(PK|LSC|HSC|LS|HS|HPQ|LPQ|HP|LP)\s+Fc\s+([\d.]+)\s+Hz(?:\s+Gain\s+([-+\d.]+)\s+dB)?(?:\s+Q\s+([\d.]+))?\s*$/i.exec(line);
      if(!filter){
        if(/^(?:\s*(?:#.*)?|\s*Filter(?:\s+\d+)?:\s+OFF\b.*)$/i.test(line))continue;
        throw new Error('Use um perfil AutoEq paramétrico ou filtros APO básicos.');
      }
      bands.push({type:apoTypes[filter[1].toUpperCase()],frequency:Number(filter[2]),gain:Number(filter[3]||0),q:Number(filter[4]||.707)});
    }
    if(!bands.length||bands.length>10)throw new Error('Escolha um perfil com 1 a 10 filtros.');
    return normalize({preamp,bands});
  }
  // Magnitude of one RBJ biquad at frequency f. It follows the Web Audio filter definitions (shelf slope 1).
  function magnitude(band,f,rate){
    const w0=2*Math.PI*Math.min(band.frequency,rate*.49)/rate,cos=Math.cos(w0),sin=Math.sin(w0);
    const A=10**(band.gain/40),Q=Math.max(.05,band.q),alpha=sin/(2*Q),root=2*Math.sqrt(A)*(sin/Math.SQRT2);
    let b,a;
    switch(band.type){
      case 'lowshelf':
        b=[A*((A+1)-(A-1)*cos+root),2*A*((A-1)-(A+1)*cos),A*((A+1)-(A-1)*cos-root)];
        a=[(A+1)+(A-1)*cos+root,-2*((A-1)+(A+1)*cos),(A+1)+(A-1)*cos-root];break;
      case 'highshelf':
        b=[A*((A+1)+(A-1)*cos+root),-2*A*((A-1)+(A+1)*cos),A*((A+1)+(A-1)*cos-root)];
        a=[(A+1)-(A-1)*cos+root,2*((A-1)-(A+1)*cos),(A+1)-(A-1)*cos-root];break;
      case 'highpass':
        b=[(1+cos)/2,-(1+cos),(1+cos)/2];a=[1+alpha,-2*cos,1-alpha];break;
      case 'lowpass':
        b=[(1-cos)/2,1-cos,(1-cos)/2];a=[1+alpha,-2*cos,1-alpha];break;
      default:
        b=[1+alpha*A,-2*cos,1-alpha*A];a=[1+alpha/A,-2*cos,1-alpha/A];
    }
    const w=2*Math.PI*f/rate,c1=Math.cos(w),s1=Math.sin(w),c2=Math.cos(2*w),s2=Math.sin(2*w);
    const nr=b[0]+b[1]*c1+b[2]*c2,ni=-(b[1]*s1+b[2]*s2),dr=a[0]+a[1]*c1+a[2]*c2,di=-(a[1]*s1+a[2]*s2);
    return Math.sqrt((nr*nr+ni*ni)/(dr*dr+di*di));
  }
  // Highest boost (dB) of the whole chain. Used to choose a preamp that cannot clip, without an AudioContext.
  function peak(raw,rate=48000){
    const {bands}=normalize(raw);
    let top=0;
    for(let i=0;i<192;i++){
      const f=20*(Math.min(20000,rate*.49)/20)**(i/191);
      let total=0;
      for(const band of bands)total+=20*Math.log10(Math.max(1e-6,magnitude(band,f,rate)));
      top=Math.max(top,total);
    }
    return top;
  }
  function apo(raw,{bypass=false}={}){
    const {bands,preamp}=normalize(raw);
    if(bypass)return ['# ORBIT EQ (desligado)','Preamp: 0.00 dB',''].join('\r\n');
    const safe=Math.min(preamp,-peak({preamp,bands})-.5);
    const lines=bands.flatMap((b,i)=>{
      if(!b.type.endsWith('pass')&&b.gain===0)return [];
      const type={peaking:'PK',lowshelf:'LS',highshelf:'HS',highpass:'HPQ',lowpass:'LPQ'}[b.type];
      const gain=b.type.endsWith('pass')?'':' Gain '+b.gain.toFixed(2)+' dB';
      const q=b.type.endsWith('shelf')?'':' Q '+b.q.toFixed(3);
      return ['Filter '+(i+1)+': ON '+type+' Fc '+b.frequency.toFixed(1)+' Hz'+gain+q];
    });
    return ['# ORBIT EQ','Preamp: '+safe.toFixed(2)+' dB',...lines,''].join('\r\n');
  }
  const frequencies=(max,count)=>Float32Array.from({length:count},(_,i)=>20*(max/20)**(i/(count-1)));
  function filters(context){
    return centers.map(()=>context.createBiquadFilter());
  }
  function applyBands(nodes,settings,rate,time=null){
    settings.bands.forEach((band,index)=>{
      const node=nodes[index];
      if(node.type!==band.type)node.type=band.type;
      for(const [param,value] of [[node.frequency,Math.min(band.frequency,rate*.49)],[node.gain,band.gain],[node.Q,band.type.endsWith('pass')?20*Math.log10(band.q):band.q]]){
        if(time===null)param.value=value;
        else{param.cancelScheduledValues(time);param.setTargetAtTime(value,time,.018);}
      }
    });
  }
  function response(nodes,freq){
    const curve=new Float32Array(freq.length).fill(1),mag=new Float32Array(freq.length),phase=new Float32Array(freq.length);
    for(const node of nodes){
      node.getFrequencyResponse(freq,mag,phase);
      for(let i=0;i<curve.length;i++)curve[i]*=mag[i];
    }
    return curve;
  }
  function limiterCurve(){
    const limit=db(-1),knee=db(-4);
    return Float32Array.from({length:2049},(_,i)=>{
      const x=i/1024-1,a=Math.abs(x);
      return a<knee?x:Math.sign(x)*(knee+(limit-knee)*Math.tanh((a-knee)/(limit-knee)));
    });
  }
  const oversampling={high:'4x',balanced:'2x',light:'none'};
  function connect(context,source,output,quality='high'){
    const raw=context.createAnalyser(),wet=context.createAnalyser(),pre=context.createGain(),dryGain=context.createGain(),wetGain=context.createGain(),limiter=context.createWaveShaper(),sum=context.createGain();
    const stages=filters(context),reference=filters(context);
    const rate=context.sampleRate,axis=frequencies(Math.min(20000,rate*.49),768);
    for(const meter of [raw,wet])meter.fftSize=1024;
    const buffer=new Float32Array(raw.fftSize);
    limiter.curve=limiterCurve();
    // Oversampling keeps the soft clipper from folding harmonics back into the audible band.
    limiter.oversample=oversampling[quality]||'4x';
    dryGain.gain.value=0;
    source.connect(raw);raw.connect(dryGain);dryGain.connect(sum);
    source.connect(pre);
    let last=pre;
    for(const filter of stages){last.connect(filter);last=filter;}
    last.connect(wet);wet.connect(wetGain);wetGain.connect(sum);
    sum.connect(limiter);limiter.connect(output);
    let original=false,headroom=0,estimate=1,match=false;
    function target(param,value){
      const time=context.currentTime;
      param.cancelScheduledValues(time);
      param.setTargetAtTime(value,time,.022);
    }
    function levels(){
      target(dryGain.gain,original?(match?Math.min(1,estimate):1):0);
      target(wetGain.gain,original?0:(match?Math.min(1,1/estimate):1));
    }
    function rms(node){
      node.getFloatTimeDomainData(buffer);
      return Math.sqrt(buffer.reduce((sum,x)=>sum+x*x,0)/buffer.length);
    }
    return {
      update(rawSettings,bypass,matchVolume){
        const settings=normalize(rawSettings);
        original=bypass;match=matchVolume;
        applyBands(reference,settings,rate);
        const peak=Math.max(1,...response(reference,axis));
        headroom=Math.min(settings.preamp,-20*Math.log10(peak)-1);
        target(pre.gain,db(headroom));
        applyBands(stages,settings,rate,context.currentTime);
        levels();
      },
      meter(){
        if(!match)return;
        const input=rms(raw),processed=rms(wet);
        if(input>.002&&processed>.001){
          estimate+=.22*(Math.max(.08,Math.min(3,processed/input))-estimate);
          levels();
        }
      },
      quality(value){limiter.oversample=oversampling[value]||'4x';},
      headroom:()=>headroom,
      spectrum(){
        if(!wet)return null;
        const freqData=new Uint8Array(wet.frequencyBinCount);
        wet.getByteFrequencyData(freqData);
        return {bins:freqData,rate,fft:wet.fftSize};
      }
    };
  }
  /* Intercept a <audio>/<video> element's output via Web Audio to apply the EQ chain.
     Spicetify's player uses a standard <audio> element; we capture it once and wire in. */
  function intercept(audioElement,quality='high'){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context)return null;
    let ctx,source,analyser,graph,freqData,waveData;
    function ensure(){
      if(ctx)return true;
      try{
        try{ctx=new Context({latencyHint:quality==='light'?'balanced':'playback'});}catch{ctx=new Context();}
        analyser=ctx.createAnalyser();
        analyser.fftSize=2048;
        analyser.smoothingTimeConstant=.68;
        freqData=new Uint8Array(analyser.frequencyBinCount);
        waveData=new Uint8Array(analyser.fftSize);
        source=ctx.createMediaElementSource(audioElement);
        graph=connect(ctx,source,analyser,quality);
        analyser.connect(ctx.destination);
        return true;
      }catch{ctx=null;return false;}
    }
    return {
      update(config,bypass,matchVolume){if(ensure())graph.update(config,bypass,matchVolume);},
      quality(value){quality=value;graph?.quality(value);},
      meter(){graph?.meter();},
      headroom:()=>graph?.headroom()??0,
      spectrum(){
        if(!analyser||!ctx||ctx.state!=='running')return null;
        analyser.getByteFrequencyData(freqData);
        return {bins:freqData,rate:ctx.sampleRate,fft:analyser.fftSize};
      },
      resume(){if(ctx?.state==='suspended')ctx.resume().catch(()=>{});},
      context:()=>ctx
    };
  }
  return {centers,types,presets,presetList,preset,peak,normalize,read,apo,frequencies,filters,applyBands,response,connect,intercept,limiterCurve};
})();
