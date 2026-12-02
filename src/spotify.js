(() => {
  'use strict';
  window.__orbitExtension?.destroy();
  const C=OrbitCore,tracker=new C.SessionTracker(C.safeRead(C.SESSION_KEY,null)),subscribers=new Set(),lifetime=new AbortController(),listening=new OrbitTaste.Listening();
  OrbitActivity.enabled=true;
  let attempts=0,readyTimer,view=null,host=null,surface=null,visible=false,button=null,previousFocus=null,attached=false,lastSave=0,lastSummary=null,closed=false;
  let eqInterceptor=null,eqConfig=OrbitEQ.preset('flat'),eqOriginal=false,eqMatch=true,eqMeterTimer;
  const read=(name,fallback)=>{try{return Spicetify.Player[name]();}catch(_){return fallback;}};
  function snapshot(){const p=Spicetify.Player,item=p.origin?._state?.item||p.data?.item,m=item?.metadata||{},uri=item?.uri||m.uri||'';return {id:/^spotify:(track|local):/.test(uri)?uri:'',uri,title:m.title||item?.name||'',artist:m.artist_name||m.album_artist_name||'',album:m.album_title||'',albumId:m.album_uri||'',cover:m.image_xlarge_url||m.image_large_url||m.image_url||m.album_cover_url||item?.images?.[0]?.url,playing:Boolean(read('isPlaying',false)),progress:read('getProgress',0),duration:read('getDuration',0),shuffle:read('getShuffle',null),progress:read('getProgress',0),repeat:read('getRepeat',null),volume:read('getVolume',null)};}
  function persist(force=false){const now=performance.now();if(force||now-lastSave>5000){C.safeWrite(C.SESSION_KEY,tracker.serialize());listening.save();OrbitActivity.flush();lastSave=now;}}
  const events=['songchange','onplaypause','onprogress'];
  function update(){if(closed)return;const state=snapshot();tracker.sample(state);listening.sample(state);persist();tryInterceptOnPlay();for(const fn of subscribers)fn(state);}
  function syncEvents(){const needed=tracker.active||subscribers.size>0;if(needed===attached)return;if(!needed)listening.resetSample();events.forEach(e=>Spicetify.Player[needed?'addEventListener':'removeEventListener'](e,update));attached=needed;}
  async function playerSetting(method,value){
    const player=Spicetify.Player;
    if(typeof player[method]!=='function')throw new Error(orbitText('Este controle não está disponível no dispositivo ativo.'));
    await player[method](value);
    update();
  }
  const settingsPaths={
    normalize:['quality','normalizeVolume'],mono:['playback','monoAudio'],crossfade:['playback','audioCrossfade'],
    gapless:['playback','gapless'],streaming:['quality','streamingQuality'],download:['quality','downloadAudioQuality'],autoQuality:['quality','autoAdjustQuality'],
    automix:['playback','autoMix']
  };
  function spotifySetting(key){
    const [group,name]=settingsPaths[key]||[];
    return Spicetify.Platform?.SettingsAPI?.[group]?.[name];
  }
  function validSpotifySetting(key,value){
    return (key==='streaming'||key==='download')?Number.isInteger(value)&&value>=0&&value<=5:typeof value==='boolean';
  }
  async function readSpotifySettings(){
    const values=await Promise.all(Object.keys(settingsPaths).map(async key=>{
      try{
        const setting=spotifySetting(key);
        if(typeof setting?.getValue!=='function'||typeof setting.setValue!=='function')return null;
        const value=await setting.getValue();
        return validSpotifySetting(key,value)?[key,value]:null;
      }catch{return null;}
    }));
    return Object.fromEntries(values.filter(Boolean));
  }
  async function writeSpotifySetting(key,value){
    if(!Object.hasOwn(settingsPaths,key)||!validSpotifySetting(key,value)||value===5)throw new Error(orbitText('Use as preferências do Spotify para esta opção.'));
    const setting=spotifySetting(key);
    if(typeof setting?.setValue!=='function')throw new Error(orbitText('Esta preferência está indisponível nesta versão do Spotify.'));
    await setting.setValue(value);
    if(await setting.getValue()!==value)throw new Error(orbitText('O Spotify manteve o valor anterior. Confira a opção nas preferências do Spotify.'));
  }
  const lyricsApi = 'https://spclient.wg.spotify.com/color-lyrics/v2/track/';
  const spotifyStatus = reply => Number(reply?.response?.status || reply?.status || reply?.error?.status || reply?.body?.error?.status || reply?.code) || 0;
  function lyricsImage(track){
    const item = Spicetify.Player.data?.item;
    const images = item?.uri === track.uri && Array.isArray(item.images) ? item.images : [];
    const large = images.find(image => image?.label === 'large');
    const ranked = [large?.url, track.cover, ...images.map(image => image?.url)];
    for (const value of ranked) {
      if (typeof value !== 'string') continue;
      if (/^spotify:image:[a-f0-9]{32,64}$/i.test(value)) return value;
      try {
        const url = new URL(value);
        const spotifyHost = url.hostname === 'i.scdn.co' || /^image-cdn-[a-z0-9-]+\.spotifycdn\.com$/i.test(url.hostname);
        if (url.protocol === 'https:' && spotifyHost && /^\/image\/[a-f0-9]{32,64}$/i.test(url.pathname)) {
          return url.origin + url.pathname;
        }
      } catch {}
    }
    return '';
  }
  async function getSpotifyLyrics(track){
    const id = /^spotify:track:([a-z0-9]{1,100})$/i.exec(track.uri)?.[1];
    if (!id) return null;
    if (!Spicetify.CosmosAsync?.get) throw new Error(orbitText('O cliente do Spotify não liberou a consulta de letras. Tente abrir no player original.'));
    const image = lyricsImage(track);
    const base = lyricsApi + id;
    const legacy = base + '?format=json&vocalRemoval=false&market=from_token';
    const paths = image ? [base + '/image/' + encodeURIComponent(image) + '?format=json&vocalRemoval=false', legacy] : [legacy];
    let timer;
    try {
      const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Timeout')), 12000);
      });
      for (const [index, path] of paths.entries()) {
        let response, status;
        try {
          response = await Promise.race([Spicetify.CosmosAsync.get(path), deadline]);
          status = spotifyStatus(response);
        } catch (error) {
          status = spotifyStatus(error);
          if (!status) throw error;
        }
        if (status === 404 || status === 204 || (status === 400 && index + 1 < paths.length)) continue;
        if (status >= 400) throw Object.assign(new Error(orbitText('Spotify HTTP ') + status), {status});
        const result = OrbitLyrics.fromSpotify(response);
        if (result) return result;
      }
      return null;
    } catch (error) {
      const code = spotifyStatus(error);
      if (code === 401 || code === 403) throw new Error(orbitText('O Spotify recusou a consulta de letras. Abra no player original para conferir a disponibilidade nesta conta.'));
      if (code === 429) throw new Error(orbitText('O Spotify limitou as consultas. Aguarde um pouco para tentar novamente.'));
      throw new Error(orbitText('Não consegui consultar a letra no Spotify. Tente novamente ou abra no player original.'));
    } finally { clearTimeout(timer); }
  }
  function nextCursor(){
    const player=Spicetify.Player;
    const data=player.origin?._state||player.data;
    const state=Spicetify.Queue;
    const track=data?.item||player.data?.item;
    const queueTrack=state?.track?.contextTrack||state?.track;
    const queued=queueTrack?.uri&&queueTrack.uri!==track?.uri?null:state?.nextTracks;
    const candidate=(Array.isArray(queued)&&queued[0])||data?.nextItems?.[0]||data?.next_tracks?.[0];
    const item=candidate?.contextTrack||candidate?.context_track||candidate;
    const nextUri=item?.uri;
    const next=/^spotify:(?:track|episode):[a-z0-9]+$/i.test(nextUri||'')?
      {uri:nextUri,uid:item.uid||candidate?.uid||'',provider:candidate?.provider||item.provider||''}:null;
    return {
      uri:track?.uri||'',uid:track?.uid||(queueTrack?.uri===track?.uri?queueTrack?.uid:'')||'',context:data?.context?.uri||data?.context_uri||'',
      restricted:Boolean(data?.restrictions?.disallowSkippingNextReasons?.length||
        data?.restrictions?.disallow_skipping_next_reasons?.length),
      repeat:read('getRepeat',null),shuffle:read('getShuffle',null),next
    };
  }

  function waitForAdvance(before,duration=1100){
    const player=Spicetify.Player,signal=lifetime.signal;
    function moved(){
      const after=nextCursor();
      const duplicate=before.next?.uri===before.uri&&((before.next.uid&&before.next.uid!==before.uid&&after.uid===before.next.uid)||(!before.next.uid&&before.progress-after.progress>1500));
      return Boolean(after.uri&&(after.uri!==before.uri||duplicate));
    }
    if(signal.aborted||moved())return Promise.resolve(!signal.aborted);
    return new Promise(resolve=>{
      function finish(result){
        clearTimeout(timer);
        player.removeEventListener('songchange',check);
        player.removeEventListener('onprogress',check);
        signal.removeEventListener('abort',abort);
        resolve(result);
      }
      function check(){if(moved())finish(true);}
      const abort=()=>finish(false);
      const timer=setTimeout(()=>finish(moved()),duration);
      player.addEventListener('songchange',check);
      player.addEventListener('onprogress',check);
      signal.addEventListener('abort',abort,{once:true});
      check();
    });
  }

  async function sendNext(player,nativeButton){
    const origin=player.origin||Spicetify.Platform?.PlayerAPI;
    const direct=typeof origin?.skipToNext==='function';
    const method=direct?origin.skipToNext:player.next;
    if(typeof method==='function'){
      let timer;
      try{
        const response=await Promise.race([
          method.call(direct?origin:player),
          new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(orbitText('O Spotify demorou para confirmar o avanço.'))),2500);})
        ]);
        const status=spotifyStatus(response);
        if(status>=400)throw Object.assign(new Error(orbitText('O Spotify recusou o avanço.')),{status});
        if(response!==false)return;
      }catch(error){
        if(![404,405,501].includes(spotifyStatus(error)))throw error;
      }finally{clearTimeout(timer);}
    }
    if(nativeButton){nativeButton.click();return;}
    if(typeof Spicetify.CosmosAsync?.post==='function'){
      const response=await Spicetify.CosmosAsync.post('sp://player/v2/main/skip_next');
      if(spotifyStatus(response)>=400)throw new Error(orbitText('O Spotify recusou o avanço.'));
      return;
    }
    throw new Error(orbitText('O controle de próxima faixa está indisponível.'));
  }

  let advancing=false;
  async function nextTrack(){
    if(advancing)return false;
    const player=Spicetify.Player,before=nextCursor();
    const nativeButton=document.querySelector('button[data-testid="control-button-skip-forward"]');
    if(before.restricted||nativeButton?.disabled||nativeButton?.getAttribute('aria-disabled')==='true'){
      throw new Error(orbitText('O Spotify não permite avançar nesta reprodução.'));
    }
    advancing=true;
    try{
      await sendNext(player,nativeButton);
      if(await waitForAdvance(before)){update();return true;}
      if(lifetime.signal.aborted)return false;
      const after=nextCursor(),target=before.next;
      const sameNext=target&&target.uri!==before.uri&&after.next?.uri===target.uri&&
        (!target.uid||!after.next.uid||target.uid===after.next.uid);
      if(after.restricted||nativeButton?.disabled||nativeButton?.getAttribute('aria-disabled')==='true'){
        throw new Error(orbitText('O Spotify não permite avançar nesta reprodução.'));
      }
      if(after.uri===before.uri&&after.context===before.context){
        if(sameNext&&target.provider!=='queue'&&typeof player.playUri==='function'){
          // Pick the exact queue entry after a no-op instead of sending a second relative skip.
          if(/^spotify:(playlist|album):[a-z0-9]+$/i.test(after.context)&&target.uri.startsWith('spotify:track:')){
            await adapter.music.play(target,{uri:after.context});
          }else await player.playUri(target.uri);
          if(await waitForAdvance(before)){update();return true;}
        }else if(!after.next&&after.shuffle===false){
          const following=adapter.music.followingInCollection(after.uri,after.context);
          if(following){
            await adapter.music.play(following.item,{uri:following.source});
            if(await waitForAdvance(before)){update();return true;}
          }
        }
        if(lifetime.signal.aborted)return false;
      }
      throw new Error(after.repeat===2&&!target?
        orbitText('O Spotify está repetindo esta faixa e não indicou uma próxima. Escolha outra música ou mude a repetição nas configurações.'):
        orbitText('O Spotify manteve a faixa atual. Abra uma playlist ou confira se há uma próxima música na fila.'));
    }finally{advancing=false;}
  }
  /* ── Intercept the Spotify <audio> element to wire in the ORBIT EQ ─────────
     The EQ operates on the actual audio output via Web Audio API.
     We find the audio element Spotify uses and pass it through OrbitEQ.intercept.
     This makes the EQ produce a real audible difference, not just visuals. */
  function findSpotifyAudioElement(){
    // Spicetify's audio element is the main one playing media.
    const audios=[...document.querySelectorAll('audio[src],video[src]')].filter(el=>el.duration>0||el.readyState>=2);
    if(audios.length)return audios[0];
    // Fallback: any <audio> tag.
    const all=document.querySelectorAll('audio');
    return all.length===1?all[0]:null;
  }
  function ensureEQInterceptor(){
    if(eqInterceptor)return eqInterceptor;
    const el=findSpotifyAudioElement();
    if(!el)return null;
    eqInterceptor=OrbitEQ.intercept(el);
    if(eqInterceptor){
      eqInterceptor.update(eqConfig,eqOriginal,eqMatch);
      // Start a metering loop for volume matching.
      clearInterval(eqMeterTimer);
      eqMeterTimer=setInterval(()=>eqInterceptor?.meter(),180);
    }
    return eqInterceptor;
  }
  // Try to intercept once audio is playing.
  function tryInterceptOnPlay(){
    if(eqInterceptor)return;
    const el=findSpotifyAudioElement();
    if(!el)return;
    // Listen for the first play event to build the graph.
    const once=()=>{ensureEQInterceptor();el.removeEventListener('play',once);};
    if(!el.paused)ensureEQInterceptor();
    else el.addEventListener('play',once,{once:true});
  }

  const adapter={getState:snapshot,getSummary:type=>tracker.summary(type),getLastSummary:()=>lastSummary,sessionActive:()=>tracker.active,
    equalizer:{
      quality(value){eqInterceptor?.quality(value);},
      update(config,bypass,matchVolume){eqConfig=config;eqOriginal=bypass;eqMatch=matchVolume;if(!eqInterceptor)tryInterceptOnPlay();eqInterceptor?.update(config,bypass,matchVolume);},
      spectrum(){eqInterceptor?.resume();return eqInterceptor?.spectrum()||null;},
      headroom:()=>eqInterceptor?eqInterceptor.headroom():null
    },
    startSession(){tracker.start();tracker.sample(snapshot());persist(true);syncEvents();update();},
    async endSession(type){tracker.sample(snapshot());lastSummary=tracker.finish(type);persist(true);await Spicetify.Player.pause();syncEvents();update();return lastSummary;},
    markSnippet(id,position){tracker.mark(id,position);persist(true);},getMark:id=>tracker.tracks.get(id)?.mark??null,
    listening,
    audioAnalysis:uri=>Spicetify.getAudioData?.(uri),
    coverPalette(track){
      const uri=/^spotify:album:[a-z0-9]+$/i.test(track.albumId||'')?track.albumId:track.uri;
      return /^spotify:(album|track):[a-z0-9]+$/i.test(uri||'')?Spicetify.colorExtractor?.(uri):null;
    },
    subscribe(fn){subscribers.add(fn);syncEvents();return()=>{subscribers.delete(fn);syncEvents();};},
    toggle:()=>Spicetify.Player.togglePlay(),play:()=>Spicetify.Player.play(),pause:()=>Spicetify.Player.pause(),next:nextTrack,back:()=>Spicetify.Player.back(),
    setShuffle:value=>playerSetting('setShuffle',value),setRepeat:value=>playerSetting('setRepeat',value),setVolume:value=>playerSetting('setVolume',C.clamp(value,0,1,1)),
    openNative(item,query=''){const path=query?'/search/'+encodeURIComponent(query):OrbitMusic.spotifyPath(item?.uri)||'/';if(!Spicetify.Platform?.History?.push)throw new Error(orbitText('Feche o ORBIT para acessar o Spotify.'));Spicetify.Platform.History.push(path);close();},
    readSpotifySettings,writeSpotifySetting,
    openNativeSettings(){
      const history=Spicetify.Platform?.History;
      if(!history?.push)throw new Error(orbitText('Abra as configurações pelo menu de perfil do Spotify.'));
      history.push('/preferences');close();
    },
    getLyrics:getSpotifyLyrics,
    openNativeLyrics(){
      const control = document.querySelector('button[data-testid="lyrics-button"]');
      if (control && !control.disabled && control.getAttribute('aria-disabled') !== 'true') {
        const pressed = control.getAttribute('aria-pressed') === 'true';
        close();
        if (!pressed) control.click();
        return;
      }
      const history = Spicetify.Platform?.History;
      if (history?.push) { close(); history.push('/lyrics'); return; }
      throw new Error(orbitText('O botão de letras do Spotify está indisponível para esta faixa.'));
    },
    seek(ms){tracker.sample(snapshot());tracker.prev=null;listening.resetSample();return Spicetify.Player.seek(Math.max(0,ms));},
    async playItem(track,signal){if(!/^spotify:(track|local):/.test(track.uri||''))throw new Error(orbitText('Esta faixa não pode ser aberta pelo player.'));if(signal.aborted)return;if(snapshot().id===track.id)return;
      await Spicetify.Player.playUri(track.uri);if(signal.aborted)return;
      if(snapshot().id===track.id)return;
      await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>done(new Error(orbitText('O Spotify demorou para abrir a faixa.'))),10000);const check=()=>{if(snapshot().id===track.id)done();};const aborted=()=>done(new DOMException(orbitText('Cancelado'),'AbortError'));function done(error){clearTimeout(timeout);Spicetify.Player.removeEventListener('songchange',check);signal.removeEventListener('abort',aborted);error?reject(error):resolve();}Spicetify.Player.addEventListener('songchange',check);signal.addEventListener('abort',aborted,{once:true});check();});
    }
  };
  function removeSurface(){if(surface){if(surface.open&&typeof surface.close==='function')surface.close();surface.remove();surface=null;}}
  function disposeView(){
    const current=view;
    view=null;host=null;current?.destroy();
  }
  function close(force=false){
    visible=false;
    if(!force&&view?.floating()){
      view.setVisible(false);host.remove();
    }else disposeView();
    removeSurface();
    if(button)button.active=false;
    persist(true);
    if(previousFocus?.isConnected)previousFocus.focus();
  }
  function attachSurface(){
    // Browser top layer covers Spotify web menus too. The native caption area stays usable.
    const dialog=document.createElement('dialog');
    if(typeof dialog.showModal!=='function'){document.body.append(host);return;}
    surface=dialog;dialog.id='orbit-extension-layer';
    dialog.style.cssText='position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100vh;max-width:none;max-height:none;background:#090909;color:#f5f5f5;overflow:hidden;';
    dialog.append(host);document.body.append(dialog);
    dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
    try{dialog.showModal();}
    catch{dialog.remove();surface=null;document.body.append(host);}
  }
  function open(){
    if(visible){close();return;}
    previousFocus=document.activeElement;
    if(!tracker.active&&!lastSummary)adapter.startSession();
    if(!host){host=document.createElement('div');host.id='orbit-extension-root';}
    attachSurface();visible=true;
    try{
      if(view)view.setVisible(true);
      else view=OrbitUI.mount(host,ORBIT_CSS,adapter,{
        onClose:()=>close(),
        onWindowMode(minimized){
          if(!surface||typeof surface.show!=='function')return;
          if(surface.open)surface.close();
          surface.style.pointerEvents=minimized?'none':'';
          surface.style.background=minimized?'transparent':'#090909';
          if(minimized)surface.show();else surface.showModal();
        },
        installKey:ORBIT_INSTALL_KEY,audioKey:ORBIT_AUDIO_KEY,
        nativeFrame:/Win/i.test(navigator.platform||navigator.userAgent),
        onFloatChange(active){if(!active&&!visible&&view)disposeView();}
      });
      if(button)button.active=true;
    }catch(error){
      host?.remove();close(true);
      Spicetify.showNotification?.(orbitText('ORBIT não conseguiu abrir nesta versão do Spotify.'),true);
      console.error('[ORBIT] initialization failed',error);
    }
  }
  function init(){const s=window.Spicetify;if(!document.body||!s?.Player?.addEventListener||!s?.Playbar?.Button){if(++attempts<120)readyTimer=setTimeout(init,250);else console.warn(orbitText('[ORBIT] Spicetify não ficou pronto em 30 segundos.'));return;}adapter.music=OrbitMusic.createSpotify(s);button=new s.Playbar.Button(orbitText('Abrir ORBIT'),'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',open);syncEvents();if(tracker.active)tracker.sample(snapshot());document.addEventListener('keydown',event=>{if(event.altKey&&event.shiftKey&&event.code==='KeyO'&&!event.repeat){event.preventDefault();open();}},{signal:lifetime.signal});window.addEventListener('pagehide',()=>persist(true),{signal:lifetime.signal});if(C.normalizeSettings(C.safeRead(C.KEY,null)).openOnStartup)open();}
  window.__orbitExtension={open,close,destroy(){close(true);listening.save();OrbitActivity.flush();OrbitActivity.enabled=false;closed=true;adapter.music?.dispose();clearTimeout(readyTimer);button?.deregister();if(attached)events.forEach(e=>Spicetify.Player.removeEventListener(e,update));subscribers.clear();lifetime.abort();delete window.__orbitExtension;}};init();
})();
