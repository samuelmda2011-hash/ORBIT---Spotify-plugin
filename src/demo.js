(() => {
  'use strict';
  document.documentElement.lang=OrbitLocale.locale;
  document.title=orbitText(document.title);
  const reopen=document.getElementById('reopen');
  reopen.textContent=orbitText(reopen.textContent);
  const mobile=typeof ORBIT_MOBILE!=='undefined'&&ORBIT_MOBILE;
  const C=OrbitCore,audio=new Audio(),listeners=new Set(),tracker=new C.SessionTracker();
  let playlist=[],index=0,view,lastSummary=null,visited=false,shuffle=false,loadRun=0;
  let remaining=[];
  function sortedRemaining(){
    remaining=playlist.map((_,i)=>i).filter(i=>i!==index);
    for(let i=remaining.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [remaining[i],remaining[j]]=[remaining[j],remaining[i]];
    }
  }
  async function advance(automatic=false){
    if(!state.localAudio){if(!automatic)throw new Error(orbitText('Abra músicas locais para usar a fila.'));return;}
    if(shuffle&&!remaining.length&&!automatic)sortedRemaining();
    const next=shuffle?remaining.shift():index+1<playlist.length?index+1:automatic?undefined:0;
    if(next===undefined)return;
    const loaded=await load(playlist[next]);
    if(loaded===loadRun)await playAudio();
  }
  let state={id:'',uri:'',title:'',artist:'',album:'',albumId:'',cover:C.FALLBACK,playing:false,progress:0,duration:0,localAudio:false};
  tracker.start();tracker.sample(state);
  const snapshot=()=>({...state,volume:audio.volume,shuffle});
  let mediaTrack='';
  function updateMediaSession(){
    const media=mobile&&navigator.mediaSession;
    if(!media||!state.localAudio)return;
    if(mediaTrack!==state.id&&typeof MediaMetadata==='function'){
      media.metadata=new MediaMetadata({title:state.title,artist:state.artist});
      mediaTrack=state.id;
    }
    media.playbackState=state.playing?'playing':'paused';
  }
  function emit(){updateMediaSession();tracker.sample(state);for(const fn of listeners)fn(snapshot());}
  function sync(){if(state.localAudio){state.playing=!audio.paused&&!audio.ended;state.progress=audio.currentTime*1000;state.duration=Number.isFinite(audio.duration)?audio.duration*1000:state.duration;const track=playlist[index];if(track)track.duration=state.duration;}emit();}
  async function load(track,signal){if(!track)throw new Error(orbitText('Abra arquivos de áudio pela biblioteca ou em Personalizar.'));if(signal?.aborted)throw new DOMException(orbitText('Cancelado'),'AbortError');if(state.id===track.id&&audio.src===track.url)return loadRun;const run=++loadRun;audio.pause();index=playlist.indexOf(track);state={...track,playing:false,progress:0,localAudio:true};audio.src=track.url;emit();await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>done(new Error(orbitText('Não foi possível abrir este áudio.'))),8000);const ready=()=>done();const fail=()=>done(new Error(orbitText('Este formato de áudio não abriu no navegador.')));const cancel=()=>done(new DOMException(orbitText('Cancelado'),'AbortError'));function done(error){clearTimeout(timeout);audio.removeEventListener('loadedmetadata',ready);audio.removeEventListener('error',fail);signal?.removeEventListener('abort',cancel);error?reject(error):resolve();}audio.addEventListener('loadedmetadata',ready,{once:true});audio.addEventListener('error',fail,{once:true});signal?.addEventListener('abort',cancel,{once:true});audio.load();});if(run===loadRun)sync();return run;}
  let audioContext,analyser,frequencies,waveform,eqGraph,eqConfig=OrbitEQ.preset("flat"),original=false,matchVolume=true,meterTimer,eqQuality='high';
  async function playAudio(){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(Context&&!audioContext){
      try{
        try{audioContext=new Context({latencyHint:eqQuality==='light'?'balanced':'playback'});}catch{audioContext=new Context();}
        analyser=audioContext.createAnalyser();
        analyser.fftSize=2048;
        analyser.smoothingTimeConstant=.68;
        frequencies=new Uint8Array(analyser.frequencyBinCount);
        waveform=new Uint8Array(analyser.fftSize);
        const source=audioContext.createMediaElementSource(audio);
        eqGraph=OrbitEQ.connect(audioContext,source,analyser,eqQuality);
        eqGraph.update(eqConfig,original,matchVolume);
        analyser.connect(audioContext.destination);
      }catch{analyser=null;}
    }
    if(audioContext?.state==='suspended')audioContext.resume().catch(()=>{});
    await audio.play();
  }
  const adapter={equalizer:{
      quality(value){eqQuality=value;eqGraph?.quality(value);},
      update(config,bypass,match){eqConfig=config;original=bypass;matchVolume=match;eqGraph?.update(config,bypass,match);},
      spectrum(){if(!analyser||audio.paused)return null;analyser.getByteFrequencyData(frequencies);return {bins:frequencies,rate:audioContext.sampleRate,fft:analyser.fftSize};},
      headroom:()=>eqGraph?.headroom()
    },getState:snapshot,getSummary:type=>tracker.summary(type),getLastSummary:()=>lastSummary,sessionActive:()=>tracker.active,
    startSession(){tracker.start();tracker.sample(state);emit();},async endSession(type){tracker.sample(state);lastSummary=tracker.finish(type);await adapter.pause();return lastSummary;},markSnippet(id,pos){tracker.mark(id,pos);},getMark:id=>tracker.tracks.get(id)?.mark??null,
    sampleVisual(out){return analyser&&audioContext?.state==='running'?OrbitVisualSignal.readLive(analyser,frequencies,waveform,out):null;},
    subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);},
    async play(){if(state.localAudio)await playAudio();else throw new Error(orbitText('Abra uma música local para reproduzir áudio nesta prévia.'));},async pause(){++loadRun;if(state.localAudio)audio.pause();state.playing=false;emit();},async toggle(){if(state.playing)await adapter.pause();else await adapter.play();},
    next:()=>advance(),
    setShuffle(value){shuffle=value;if(shuffle)sortedRemaining();emit();},
    setVolume(value){audio.volume=C.clamp(value,0,1,1);emit();},
    async back(){if(state.localAudio&&state.progress<3000){const loaded=await load(playlist[(index-1+playlist.length)%playlist.length]);if(loaded===loadRun)await playAudio();}else await adapter.seek(0);},
    seek(ms){tracker.sample(state);tracker.prev=null;ms=C.clamp(ms,0,state.duration,0);if(state.localAudio)audio.currentTime=ms/1000;state.progress=ms;emit();},
    async playItem(track,signal){if(track.id.startsWith('demo:')){state={...state,...track,playing:false,progress:0,localAudio:false};emit();return;}const found=playlist.find(t=>t.id===track.id);if(!found)throw new Error(orbitText('Escolha o arquivo de áudio novamente em Personalizar.'));await load(found,signal);},
    async importFile({kind,file,files}){if(kind==='cover'){const cover=await OrbitAssets.prepareCover(file);state.cover=cover;if(state.localAudio&&playlist[index])playlist[index].cover=cover;emit();return;}const valid=(files||[file]).filter(f=>f&&(f.type.startsWith('audio/')||mobile&&/\.(?:mp3|m4a|aac|wav|flac|ogg|opus|webm)$/i.test(f.name)));if(!valid.length)throw new Error(orbitText('Escolha um arquivo de áudio reconhecido pelo navegador.'));if(playlist.length+valid.length>100)throw new Error(orbitText('Esta prévia aceita até 100 arquivos por abertura.'));const base=playlist.length;for(const [i,f] of valid.entries())playlist.push({id:'local:'+base+':'+i+':'+f.name,uri:'local:'+base+':'+i+':'+f.name,title:f.name.replace(/\.[^.]+$/,''),artist:orbitText('Arquivo local'),album:orbitText('Minha seleção local'),albumId:'local:selection',cover:state.cover,duration:0,url:URL.createObjectURL(f)});const loaded=await load(playlist[base]);if(loaded!==loadRun)return;if(shuffle)sortedRemaining();await playAudio();}
  };
  const localCollection=()=>({uri:'local:selection',id:'local:selection',kind:'playlist',title:orbitText('Músicas locais'),subtitle:playlist.length+orbitText(' arquivos nesta abertura'),cover:playlist[0]?.cover===C.FALLBACK?'':playlist[0]?.cover||'',playable:true});
  adapter.music={
    async library({kind='playlist'}={}){return {items:kind==='playlist'&&playlist.length?[localCollection()]:[],total:kind==='playlist'&&playlist.length?1:0,nextOffset:null};},
    async search(query,{type='all'}={}){const normalize=mobile?OrbitTaste.standard:v=>v.toLocaleLowerCase(OrbitLocale.locale);const q=normalize(query);const groups=[];if(type==='all'||type==='track')groups.push({kind:'track',items:playlist.filter(t=>normalize(t.title).includes(q)).map(t=>({...t,kind:'track',subtitle:orbitText('Arquivo local'),playable:true}))});if((type==='all'||type==='playlist')&&playlist.length&&normalize(orbitText('músicas locais')).includes(q))groups.push({kind:'playlist',items:[localCollection()]});return {groups,nextOffset:null};},
    async contents(){return {items:playlist.map(t=>({...t,kind:'track',subtitle:orbitText('Arquivo local'),playable:true})),total:playlist.length,nextOffset:null};},
    async play(item){const track=item.kind==='playlist'?playlist[0]:playlist.find(t=>t.uri===item.uri);if(!track)throw new Error(orbitText('Abra os arquivos de áudio para esta coleção.'));const loaded=await load(track);if(loaded!==loadRun)return;if(shuffle)sortedRemaining();await playAudio();},
    recent:()=>visited&&playlist.length?[localCollection()]:[],remember(){visited=true;},clearRecent(){visited=false;},invalidate(){}
  };
  if(mobile&&navigator.mediaSession?.setActionHandler){
    const actions={
      play:()=>adapter.play(),pause:()=>adapter.pause(),previoustrack:()=>adapter.back(),
      nexttrack:()=>adapter.next(),seekto:event=>adapter.seek(event.seekTime*1000)
    };
    for(const [action,handle] of Object.entries(actions)){
      try{navigator.mediaSession.setActionHandler(action,async event=>{try{await handle(event);}catch{}});}catch{}
    }
  }
  for(const e of ['timeupdate','play','pause','loadedmetadata','volumechange'])audio.addEventListener(e,sync);
  audio.addEventListener('play',()=>{clearInterval(meterTimer);meterTimer=setInterval(()=>eqGraph?.meter(),180);});
  for(const event of ['pause','ended'])audio.addEventListener(event,()=>clearInterval(meterTimer));
  audio.addEventListener('ended',()=>{sync();advance(true).catch(()=>{});});
  const setupCode=location.origin==='http://127.0.0.1:43821'&&/^#orbit-setup=[A-Za-z0-9_-]{24,120}$/.test(location.hash)
    ?location.hash.slice('#orbit-setup='.length):'';
  if(setupCode)history.replaceState(null,'',location.pathname+location.search);
  function mount(){const host=document.createElement('div');document.body.append(host);view=OrbitUI.mount(host,ORBIT_CSS,adapter,{demo:true,mobile,setupCode,onClose(){view.destroy();adapter.pause();document.getElementById('reopen').hidden=false;}});document.getElementById('reopen').hidden=true;}
  document.getElementById('reopen').onclick=mount;mount();
  window.addEventListener('pagehide',event=>{if(event.persisted)return;if(view)view.destroy();audio.pause();audioContext?.close().catch(()=>{});for(const t of playlist)URL.revokeObjectURL(t.url);});
})();
