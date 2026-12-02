/* Standalone fixture. The regular preview and Spotify extension do not load it. */
(()=>{
  'use strict';
  const scenario=new URLSearchParams(location.search);
  const cold=scenario.get('capa')==='azul';
  const kind=scenario.get('cenario');
  const timed=OrbitLyrics.fromFile(ORBIT_LYRIC_FIXTURE.lyrics);
  const state={
    id:'spotify:track:orbitfixture2026',uri:'spotify:track:orbitfixture2026',
    title:'Maré de vidro',artist:'ORBIT · faixa fictícia',album:'À meia-luz',
    cover:ORBIT_LYRIC_FIXTURE.covers[cold?'azul':'brasa'],
    playing:false,progress:22000,duration:73500,volume:.65,shuffle:false
  };
  const preferences=new Map([[OrbitCore.KEY,{introEnabled:false,startupPage:'lyrics'}]]);
  const listeners=new Set(),tracker=new OrbitCore.SessionTracker();
  // Fixture preferences stay within this tab.
  OrbitCore.safeRead=(key,fallback)=>preferences.get(key)??fallback;
  OrbitCore.safeWrite=(key,value)=>{preferences.set(key,value);return true;};
  const emit=()=>{for(const fn of listeners)fn({...state});};
  let timer,view;
  function seek(position){
    state.progress=Math.min(state.duration,Math.max(0,position));
    if(state.progress>=state.duration){state.playing=false;clearInterval(timer);}
    emit();
  }
  function pause(){clearInterval(timer);state.playing=false;emit();}
  function play(){
    if(state.playing)return;
    if(state.progress>=state.duration)seek(0);
    state.playing=true;
    timer=setInterval(()=>seek(state.progress+100),100);
    emit();
  }
  const empty=async()=>({items:[],groups:[],total:0,nextOffset:null});
  const adapter={
    getState:()=>({...state}),
    subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);},
    seek,play,pause,toggle(){state.playing?pause():play();},back(){seek(0);},next(){seek(0);},
    sessionActive:()=>tracker.active,getSummary:type=>tracker.summary(type),
    setVolume(value){state.volume=value;emit();},
    setShuffle(value){state.shuffle=value;emit();},
    coverPalette:()=>cold?{DARK_VIBRANT:'#253c73',VIBRANT:'#6d8ae0',LIGHT_VIBRANT:'#b8ccff'}:
      {DARK_VIBRANT:'#61343c',VIBRANT:'#e98a75',LIGHT_VIBRANT:'#f1c19d'},
    async getLyrics(){
      if(kind==='indisponivel')return null;
      if(kind==='texto')return {...timed,source:'Letra fictícia',timed:false};
      if(kind==='limitada')return {...timed,source:'Prévia fictícia',timed:false,limited:true,lines:timed.lines.slice(0,3)};
      return {...timed,source:'Letra fictícia'};
    },
    music:{recent:()=>[],library:empty,search:empty,contents:empty,invalidate(){}}
  };
  view=OrbitUI.mount(document.getElementById('preview'),ORBIT_CSS,adapter,{demo:true,onClose(){pause();view.destroy();}});
  window.addEventListener('pagehide',()=>{pause();view.destroy();},{once:true});
})();
