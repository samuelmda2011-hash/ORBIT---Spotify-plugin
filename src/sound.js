/* Synthesized UI sounds and speech. No external sound assets. */
const OrbitSound=(()=>{
  class Sound{
    constructor(){this.context=null;this.nodes=new Set();this.timers=new Set();this.speech=null;this.cancelled=false;this.generation=0;}
    async unlock(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!this.context)this.context=new C();if(this.context.state==='suspended')await this.context.resume();return this.context;}
    tone(pitch=520,volume=.15,length=.06,delay=0){const c=this.context;if(!c||c.state!=='running')return;const osc=c.createOscillator(),g=c.createGain(),start=c.currentTime+delay;osc.type='sine';osc.frequency.setValueAtTime(pitch,start);osc.frequency.exponentialRampToValueAtTime(pitch*.75,start+length);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(Math.max(.0001,volume),start+.008);g.gain.exponentialRampToValueAtTime(.0001,start+length);osc.connect(g);g.connect(c.destination);osc.start(start);osc.stop(start+length+.02);this.nodes.add(osc);osc.onended=()=>{this.nodes.delete(osc);g.disconnect();};}
    async drums(duration,volume){const run=this.generation;await this.unlock();const c=this.context;if(!c||this.cancelled||run!==this.generation||volume<=0)return;const count=18;for(let i=0;i<count;i++){const at=duration*(1-Math.pow(1-i/count,1.8));this.tone(i%4===0?88:145+22*(i%3),volume*(.15+.65*i/count),.1,at);const len=.07,buf=c.createBuffer(1,Math.ceil(c.sampleRate*len),c.sampleRate),data=buf.getChannelData(0);for(let k=0;k<data.length;k++)data[k]=(Math.random()*2-1)*(1-k/data.length);const src=c.createBufferSource(),g=c.createGain(),filter=c.createBiquadFilter();filter.type='highpass';filter.frequency.value=1100;src.buffer=buf;g.gain.value=volume*(.08+.2*i/count);src.connect(filter);filter.connect(g);g.connect(c.destination);this.nodes.add(src);src.start(c.currentTime+at);src.onended=()=>{this.nodes.delete(src);g.disconnect();filter.disconnect();};}}
    stop(){++this.generation;for(const n of this.nodes){try{n.stop();}catch(_){}}this.nodes.clear();for(const t of this.timers)clearTimeout(t);this.timers.clear();if(this.speech&&window.speechSynthesis)window.speechSynthesis.cancel();this.speech=null;}
    async dispose(){this.cancelled=true;this.stop();if(this.context){try{await this.context.close();}catch(_){}}this.context=null;}
  }
  return {Sound};
})();
