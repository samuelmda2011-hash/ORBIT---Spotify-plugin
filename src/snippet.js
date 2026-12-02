/* One owned playback excerpt; no downloading, recording or bypassing Spotify. */
const OrbitSnippet=(()=>{
  class Player{
    constructor(adapter,onEnd=()=>{}){this.adapter=adapter;this.onEnd=onEnd;this.controller=null;this.timer=null;this.off=()=>{};this.track=null;this.generation=0;}
    async start(track,range){this.stop(false);const version=++this.generation;this.track=track;this.controller=new AbortController();const signal=this.controller.signal;
      try{await this.adapter.playItem(track,signal);if(signal.aborted||version!==this.generation)return;await this.adapter.seek(range.start);if(signal.aborted||version!==this.generation)return;await this.adapter.play();if(signal.aborted||version!==this.generation)return;
        const end=range.start+range.length;
        this.off=this.adapter.subscribe(state=>{if(state.id!==track.id){this.stop(false);return;}if(state.progress>=end)this.stop(true);});
        this.timer=setTimeout(()=>this.stop(true),range.length);return true;
      }catch(e){if(!signal.aborted){this.stop(false);throw e;}}
    }
    stop(pause=true){const owned=this.track;++this.generation;this.controller?.abort();this.controller=null;clearTimeout(this.timer);this.timer=null;this.off();this.off=()=>{};this.track=null;if(owned&&pause&&this.adapter.getState().id===owned.id)Promise.resolve(this.adapter.pause()).catch(()=>{});if(owned)this.onEnd();}
  }
  return {Player};
})();
