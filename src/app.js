/* Shared interface for the standalone preview and the Spotify extension. */
const OrbitUI=(()=>{
  'use strict';
  const C=OrbitCore;
  /* Ícones de traço (24×24, traço 1,75, pontas arredondadas). Os de mídia são sólidos. */
  const SOLID=new Set(['play','pause','back','next']);
  const ICONS={
    home:'M4 10.8 12 4l8 6.8V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z',
    search:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.4 15.4 20 20',
    library:'M4.5 4.5h3v15h-3zM10 4.5h3v15h-3zM15.5 5.7l2.9-.8 3.2 13.4-2.9.8z',
    lyrics:'M6 4h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.5L7 20v-4H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 8.5h8M8 11.8h5',
    clock:'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 1.8',
    neuro:'M12 9.6V7.4M10.3 13.6 7.2 16.2M13.7 13.6l3.1 2.6M12 9.8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 3a2.2 2.2 0 1 0 0 4.4A2.2 2.2 0 0 0 12 3zM5.6 16a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM18.4 16a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z',
    disc:'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM6.8 8.2a6.3 6.3 0 0 1 2.6-2',
    orb:'M12 3.5c4.7 0 8.5 3.6 8.5 8.4 0 4.6-3.8 8.6-8.5 8.6S3.5 16.5 3.5 11.9C3.5 7.1 7.3 3.5 12 3.5zM9.2 10h.01M14.8 10h.01M9 14c.9 1.2 1.9 1.8 3 1.8s2.1-.6 3-1.8',
    chart:'M5 20v-6M12 20V5M19 20v-9',
    settings:'M4 7h8.5M17 7h3M4 17h3M11.5 17H20M14.7 4.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM9.3 14.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z',
    link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    chevron:'M14.5 5.5 8 12l6.5 6.5',
    close:'M6.5 6.5l11 11M17.5 6.5l-11 11',
    sequence:'M4 12h14M13 7l5 5-5 5',
    shuffle:'M4 7h3.5c2.5 0 4 1.5 5 3.5l1.5 3c1 2 2.5 3.5 5 3.5H20M4 17h3.5c1.4 0 2.5-.5 3.4-1.4M20 7h-3.5c-1.4 0-2.5.5-3.4 1.4M17 4l3 3-3 3M17 14l3 3-3 3',
    spotify:'M3.6 12a8.4 8.4 0 1 0 16.8 0 8.4 8.4 0 1 0-16.8 0zM7.7 9.9c3.2-.8 6.2-.5 8.7 1M8.2 12.7c2.6-.6 5.1-.3 7.4.9M8.8 15.3c2.1-.4 4-.1 5.8.8',
    fullscreen:'M9 4H4v5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    pip:'M20 11V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4M12 13h8v6h-8z',
    volume:'M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4',
    muted:'M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 9.5l5 5M21 9.5l-5 5',
    bookmark:'M7 4h10v16l-5-3.8L7 20z',
    spark:'M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1z',
    play:'M8 5.5v13l11-6.5z',
    pause:'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
    back:'M6 5v14M19 6v12l-10-6z',
    next:'M18 5v14M5 6v12l10-6z'
  };
  function musicCommand(message){
    const phrase=OrbitTaste.standard(message);
    if(/^(?:estuda|estude|analisa|analise) (?:a |essa |esta )?(?:musica|faixa)(?: atual| que esta tocando)?(?: por favor)?$/.test(phrase)){
      return {kind:'study'};
    }
    const match=/^(?:(?:por favor |quero que voce )?)(me recomenda|me recomende|recomenda|recomende|sugere|sugira|descobre|descubra|toca|toque|bota|bote|coloca|coloque|poe|ponha|enfileira|enfileire|adiciona|adicione) (.+)$/.exec(phrase);
    if(!match)return null;
    const [,verb,request]=match;
    const inQueue=/\b(?:na|pra|para a) fila\b/.test(request)||/^(?:enfileir|adicion)/.test(verb);
    const play=/^(?:toc|bot|coloc|poe|ponha)/.test(verb);
    if(!/\b(?:outr[oa]s?|nov[oa]s?|diferente[s]?|parecid[oa]s?|descobertas?|algo|musicas?|faixas?)\b/.test(request))return null;
    const hint=request
      .replace(/\b(?:na fila|pra fila|para a fila|no (?:seu )?player|no (?:seu )?play|por favor|pra mim)\b/g,' ')
      .replace(/^(?:(?:umas?|algumas?|duas|tres|quatro|mais|outras?|novas?|diferentes?|musicas?|faixas?|algo|descobertas?)\b\s*)+/,'')
      .replace(/^(?:de|com|do genero) /,'').trim();
    const useSaved=inQueue&&/^((as|minhas) )?descobertas(?: na fila)?$/.test(request);
    return {kind:useSaved?'queue-saved':inQueue?'queue':play?'play-discovery':'discover',hint};
  }
  const symbols={star:'M12 0 15 9 24 12 15 15 12 24 9 15 0 12 9 9z',spark:'m13 0-2 8 8-3-5 7 10 2-10 3 3 7-7-6-6 6 3-9-7-3 9-2z',diamond:'m12 0 10 12-10 12L2 12z'};
  const icon=name=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"${SOLID.has(name)?' data-solid':''}><path d="${ICONS[name]||ICONS.disc}"></path></svg>`;
  const fill=el=>el.style.setProperty('--fill',((el.value-(el.min||0))/((el.max||100)-(el.min||0))*100)+'%');
  function mount(host,css,adapter,options={}){
    const shadow=host.attachShadow({mode:'open'}),style=document.createElement('style');style.textContent=css;shadow.append(style);
    const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
    const reduced=motionPreference.matches;
    let settings=C.normalizeSettings(C.safeRead(C.KEY,null),reduced),state=adapter.getState(),disposed=false,visible=true,page='home',toastTimer,typingTimer,revealTimer,lastPaint=-Infinity,lastProgressPaint=-Infinity,lastPlaying,lastRank=null;
    let autoPairTimer,autoPairing=null,autoPairAttempts=0,manualPairing=false;
    let chatRequest=null,chatInteractive=false,conversation='',voiceRequest=null,replyInProgress='',voiceWatchdog;
    let revealRun=0,speechRun=0,lastSummary=adapter.getLastSummary?.()||null,currentReveal=null,styleCandidate=null,customBeep=null,piperVoice='',voiceAudio=null,voiceAudioURL='',scrubbing=false;
    const controller=new AbortController(),client=new OrbitConnection.Client(),voiceSound=new OrbitSound.Sound(),drums=new OrbitSound.Sound();
    const app=document.createElement('div');app.className='orbit-app';app.tabIndex=-1;app.setAttribute('role','dialog');app.setAttribute('aria-modal','true');app.setAttribute('aria-label','ORBIT');app.dataset.nativeFrame=String(Boolean(options.nativeFrame));app.dataset.page=page;app.lang=OrbitLocale.locale;app.innerHTML=ORBIT_MARKUP;OrbitLocale.markup(app);shadow.append(app);
    const $=s=>app.querySelector(s),$$=s=>[...app.querySelectorAll(s)];
    const pages=$('.pages'),views=new Map($$('[data-page]').map(element=>[element.dataset.page,element]));
    const appearance=OrbitAppearance.mount(app,{desktop:!options.mobile,signal:controller.signal,preferences:()=>settings,
      commitPreferences(values){settings={...settings,...values};persist();apply();},
      motion:()=>visible&&settings.motion&&!motionPreference.matches,notify});
    const comfort=OrbitComfort.mount(app,{signal:controller.signal,enabled:()=>settings.motion&&!motionPreference.matches,
      blur:()=>options.mobile?0:OrbitComfort.blurRadius(settings)});
    const blurPanel=$('[data-blur-panel]');
    const blurControl=blurPanel.querySelector('input'),blurPreview=blurPanel.querySelector('button');
    blurPanel.hidden=Boolean(options.mobile);
    function syncBlur(){
      const disabled=!settings.motion||motionPreference.matches;
      blurControl.disabled=blurPreview.disabled=disabled;
      blurPanel.querySelector('[data-blur-paused]').hidden=!disabled;
      if(disabled||!settings.motionBlur)comfort.stopTrail();
    }
    blurPreview.addEventListener('click',()=>comfort.preview(blurPreview.querySelector('[data-icon]')),{signal:controller.signal});
    const opening=OrbitIntro.mount(app,{
      signal:controller.signal,settings:()=>settings,reduced:motionPreference,
      onBefore(){stopSpeech();closeReveal();},
      onDone(){app.focus({preventScroll:true});}
    });
    motionPreference.addEventListener?.('change',()=>{
      if(motionPreference.matches)comfort.stop();
      syncBlur();opening.refresh();appearance.sync();
    },{signal:controller.signal});

    const order=$('.player-order'),volume=$('.volume-slider'),volumeButton=$('.volume-button');
    let previousVolume=.6,paintedVolume,paintedShuffle;
    function paintTransport(){
      const shuffle=state.shuffle??null;
      if(shuffle!==paintedShuffle){
        paintedShuffle=shuffle;
        order.disabled=typeof shuffle!=='boolean';
        order.innerHTML=icon(shuffle?'shuffle':'sequence');
        order.setAttribute('aria-pressed',String(shuffle===true));
        order.title=shuffle?orbitText('Aleatório · alternar para sequência'):orbitText('Em sequência · alternar para aleatório');
      }
      const value=state.volume??null;
      if(value!==paintedVolume){
        paintedVolume=value;
        volume.disabled=volumeButton.disabled=!Number.isFinite(value);
        if(!volume.disabled){
          if(value>0)previousVolume=value;
          volume.value=Math.round(value*100);
          fill(volume);
          volume.setAttribute('aria-valuetext',volume.value+'%');
          volumeButton.innerHTML=icon(value===0?'muted':'volume');
          volumeButton.title=value===0?orbitText('Restaurar volume'):orbitText('Silenciar');
          volumeButton.setAttribute('aria-label',volumeButton.title);
        }
      }
    }
    const snippet=new OrbitSnippet.Player(adapter,()=>{if(!disposed){text('.snippet-button',orbitText('Ouvir trecho novamente'));$('.snippet-button').dataset.active='false';}});
    const setup=OrbitSetup.mount(app,client,{
      signal:controller.signal,
      showMessage:notify,
      providerChanged(info) {
        Object.assign(client,{ready:true,provider:info.provider,model:info.model||'',providerName:info.providerName});
        updateConnection();
      },
      useVoice(id){settings.localVoice=id;settings.voiceMode='piper';persist();apply();},
      getVoice:()=>settings.localVoice,
      previewVoice(id){
        return present(orbitText('Olá! Esta é minha voz no ORBIT. Qual música vamos ouvir hoje?'),id);
      }
    });
    const library=OrbitLibrary.mount(app,adapter.music,{navigate:tab,notify,signal:controller.signal,demo:options.demo,onImport:()=>$('.audio-file').click(),onNative:adapter.openNative});
    const dashboard=OrbitDashboard.mount(app,{adapter,getSettings:()=>settings,notify,signal:controller.signal});
    const neuro=OrbitNeuro.initialize(app,{
      music:adapter.music,client,signal:controller.signal,notify,isDemo:!!options.demo,
      listening:adapter.listening,audioAnalysis:adapter.audioAnalysis,getTrack:()=>state,
      motion:()=>settings.motion&&settings.neuroEffects&&!reduced,
      lite:()=>settings.lite,mapTone:()=>app.style.getPropertyValue('--look-map-dot'),
      async ensureConnection(){
        await ensureConnection();
      }
    });
    const visual=OrbitVisual.mount(app,{adapter,signal:controller.signal,getSettings:()=>settings,isDemo:options.demo,
      openLive:options.nativeFrame?(signal,onFrame)=>OrbitWindowsAudio.read(options.audioKey,signal,onFrame,()=>settings.lite):null
    });
    const nativeIsland=options.nativeFrame?OrbitIslandWindow.create({
      key:options.audioKey,control:name=>transport(name),seek:ms=>adapter.seek?.(ms),
      accent:()=>getComputedStyle(app).getPropertyValue('--accent').trim(),
      onChange:active=>island.nativeChanged(active),onError:error=>{if(!disposed)notify(error.message);}
    }):null;
    const island=OrbitIsland.mount(app,{signal:controller.signal,visual,reduced:motionPreference,motion:()=>settings.motion,native:nativeIsland,auto:()=>settings.islandAuto});
    const eq=OrbitEQPanel.mount(app,{adapter,signal:controller.signal,audioKey:options.nativeFrame?options.audioKey:'',
      propose:(request,config)=>ask('Pedido: '+request+' | Ganhos atuais em dB: '+config.bands.map(b=>b.gain).join(', '),'eq')
    });
    const settingsPanel=OrbitSettings.mount(app,{adapter,signal:controller.signal,notify});
    const pipButtons=$$('[data-cmd=pip]'),pipFallbacks=$$('[data-pip-browser]');
    function syncFloating(output){
      visual.setFloating(output);
      for(const button of pipButtons){
        button.setAttribute('aria-pressed',String(Boolean(output)));
        button.querySelector('[data-pip-label]').textContent=output?orbitText('Fechar janela flutuante'):orbitText('Abrir janela flutuante');
      }
      options.onFloatChange?.(Boolean(output));
    }
    const browserPiP=OrbitPiP.create({
      size:()=>({compact:{width:336,height:224},roomy:{width:480,height:300},large:{width:560,height:350}})[settings.pipSize],
      rate:()=>Number(settings.pipRate),
      onChange:syncFloating
    });
    const windowsPiP=options.nativeFrame?OrbitWindowsOverlay.create({
      key:options.audioKey,getSettings:()=>settings,onChange:syncFloating,
      onError(error){if(!disposed){showPiPFallback();notify(error.message);}}
    }):null;
    let openingPiP=false;
    function floatingActive(){return browserPiP.active()||Boolean(windowsPiP?.active());}
    function showPiPFallback(){
      if(options.nativeFrame)for(const entry of pipFallbacks)entry.hidden=false;
    }
    function paintPiPHelp(){
      const native=windowsPiP&&settings.pipBackend==='windows';
      const help=native?orbitText('Arraste o desenho ou a alça para mover. Botão direito fecha.'):orbitText('A moldura e o movimento da janela são controlados pelo navegador.');
      for(const element of $$('[data-pip-help]'))element.textContent=help;
    }
    $$('[data-native-overlay]').forEach(el=>el.hidden=!windowsPiP);
    $$('[data-native-island]').forEach(el=>el.hidden=!nativeIsland);
    async function togglePiP(){
      if(openingPiP)return;
      const selected=windowsPiP?.active()?windowsPiP:browserPiP.active()?browserPiP:
        windowsPiP&&settings.pipBackend==='windows'?windowsPiP:browserPiP;
      if(!selected.supported()){
        showPiPFallback();
        notify(selected===windowsPiP?orbitText('Rode Instalar-ORBIT.cmd para instalar a janela transparente.'):
          options.nativeFrame?orbitText('Use Abrir no navegador para ver a janela flutuante.'):orbitText('Picture-in-Picture indisponível nesta janela.'));
        return;
      }
      openingPiP=true;
      try{await selected.toggle();}
      catch(error){if(!disposed){showPiPFallback();notify(error.message);}}
      finally{openingPiP=false;}
    }
    if(options.nativeFrame&&!windowsPiP?.supported()&&!browserPiP.supported())showPiPFallback();
    const lyrics=OrbitLyrics.mount(app,{adapter,signal:controller.signal,notify});
    const listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:controller.signal});
    function updateConnection() {
      const selection=client.provider+'\n'+client.model;
      if(conversation!==selection){
        chatHistory.length=0;
        conversation=selection;
      }
      if(client.ready&&settings.aiMode!=='opencode'){
        settings.aiMode='opencode';
        persist();
      }
      paintConnection();
    }

    async function pair(code) {
      const info=await client.connect(code,controller.signal);
      if(!info||disposed)return;
      updateConnection();
      clearTimeout(autoPairTimer);
      autoPairAttempts=0;
      if(page==='connect')setup.open();
      return info;
    }

    function autoPair(retry=false) {
      if(disposed||client.connected||manualPairing)return;
      const key=options.installKey||'';
      if(!client.token&&!/^[A-Za-z0-9_-]{43}$/.test(key))return;
      if(autoPairing)return autoPairing;
      clearTimeout(autoPairTimer);
      autoPairing=(async()=>{
        if(client.token){
          try{await pair(client.token);if(client.connected)return;}catch{}
        }
        if(!/^[A-Za-z0-9_-]{43}$/.test(key)||manualPairing||disposed)return;
        try{
          const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(2600)]);
          const response=await fetch(client.url+'/setup/spotify',{
            method:'POST',headers:{Authorization:'Bearer '+key},credentials:'omit',redirect:'error',signal
          });
          if(response.ok){
            const info=await response.json();
            if(!disposed&&!manualPairing&&!client.connected)await pair(info.code);
          }
        }catch{}
      })().finally(()=>{
        autoPairing=null;
        if(retry&&!disposed&&!client.connected&&++autoPairAttempts<6){
          autoPairTimer=setTimeout(()=>{if(!document.hidden)autoPair(true);},3500);
        }
      });
      return autoPairing;
    }

    async function ensureConnection() {
      if(!client.connected)await autoPair();
      else if(!client.ready)await pair(client.token).catch(()=>{});
    }
    client.recover=autoPair;
    client.onDisconnect=()=>{
      if(disposed)return;
      paintConnection();
      if(page==='connect')setup.open();
      if(!autoPairing&&!manualPairing){
        autoPairAttempts=0;
        clearTimeout(autoPairTimer);
        autoPairTimer=setTimeout(()=>{if(!document.hidden)autoPair(true);},1000);
      }
    };
    const text=(selector,value)=>{const el=$(selector);if(el&&el.textContent!==String(value))el.textContent=String(value);};
    function notify(message){if(disposed)return;text('.toast',message);$('.toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('.toast').hidden=true;},4500);}
    function persist(){settings=C.normalizeSettings(settings,reduced);if(!C.safeWrite(C.KEY,settings))notify(orbitText('Seu navegador não conseguiu salvar as preferências.'));}
    let paintedSymbol,paintedSymbolData;
    function paintSymbols(){
      const source=settings.symbolData;
      if(settings.symbol===paintedSymbol&&source===paintedSymbolData)return;
      paintedSymbol=settings.symbol;paintedSymbolData=source;
      svgSymbol($('.symbol-preview'));svgSymbol($('.comet-symbol'));
    }
    function svgSymbol(target){target.replaceChildren();if(settings.symbol==='custom'&&settings.symbolData){const image=document.createElement('img');image.src=settings.symbolData;image.alt='';target.append(image);}else{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',symbols[settings.symbol]||symbols.star);path.setAttribute('fill','currentColor');svg.append(path);target.append(svg);}}
    const settingControls=$$('[data-setting]');
    const settingValues=$$('[data-setting-value]');
    const formatNumber=new Intl.NumberFormat(OrbitLocale.locale,{maximumFractionDigits:2});
    function apply(){neuro.refresh();visual.refresh();app.dataset.mode=settings.mode;app.dataset.lite=String(settings.lite);app.dataset.motion=settings.motion?'on':'off';app.dataset.surface=settings.surface;app.dataset.density=String(settings.density);app.dataset.focus=settings.boldFocus?'bold':'normal';app.style.setProperty('--radius',settings.radius+'px');app.style.setProperty('--accent',settings.accent);const channels=settings.accent.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);app.style.setProperty('--accent-ink',channels[0]*.2126+channels[1]*.7152+channels[2]*.0722>.179?'#000000':'#ffffff');app.style.setProperty('--speed',settings.speed+'s');app.style.setProperty('--ai-primary',settings.aiPrimary);app.style.setProperty('--ai-secondary',settings.aiSecondary);app.style.setProperty('--intro-duration',settings.introDuration+'ms');app.style.setProperty('--intro-glow',String(settings.introGlow));app.style.setProperty('--entry-x',settings.introCorner.endsWith('left')?'-48vw':'48vw');app.style.setProperty('--entry-y',settings.introCorner.startsWith('top')?'-42vh':'42vh');app.style.setProperty('--trail',String(settings.introTrail));const cornerAngle={'bottom-right':39,'bottom-left':141,'top-right':-39,'top-left':-141};app.style.setProperty('--entry-angle',cornerAngle[settings.introCorner]+'deg');app.style.setProperty('--reveal-duration',settings.revealDuration+'ms');
      settingControls.forEach(el=>{if(el.type==='checkbox')el.checked=Boolean(settings[el.dataset.setting]);else if(shadow.activeElement!==el)el.value=settings[el.dataset.setting];});
      syncBlur();
      for(const output of settingValues){
        const key=output.dataset.settingValue,unit=output.dataset.unit,value=settings[key];
        const display=unit==='%'?value*100:key==='revealDuration'?value/1000:value;
        output.value=formatNumber.format(display)+unit;
        if(key==='motionBlur')blurControl.setAttribute('aria-valuetext',output.value);
      }
      paintPiPHelp();
      $$('.mode').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===settings.mode)));$$('.swatch').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===settings.accent)));
      $$('[data-surface]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.surface===settings.surface)));text('[data-density-name]',[orbitText('Relaxada'),orbitText('Padrão'),orbitText('Compacta')][settings.density]);text('.speed-value',settings.speed+' s');text('.mode-caption',OrbitVisual.labels[settings.mode]);text('.companion-name',settings.aiName);paintConnection();
      $('.avatar').dataset.avatar=settings.avatar;if(page==='companion')prepareAvatar();$('.browser-voice').hidden=settings.voiceMode!=='speech';$('.beep-settings').hidden=settings.voiceMode!=='beeps';$('.piper-settings').hidden=settings.voiceMode!=='piper';text('.managed-voice-note',settings.localVoice?orbitText('Voz baixada selecionada: ')+settings.localVoice:orbitText('Escolha uma voz local em Conexões.'));
      text('.metric-type',settings.revealType==='album'?orbitText('Álbum'):orbitText('Música'));paintSymbols();appearance.sync();opening.refresh();setAvatar($('.avatar').dataset.state||'idle');
    }
    function paintConnection(){
      const label=client.connected
        ?(client.ready?client.providerName+orbitText(' · conectado'):client.provider?client.providerName+orbitText(' · indisponível'):orbitText('Escolha uma IA em Conexões'))
        :(settings.aiMode==='demo'?orbitText('Roteiro local · demonstração'):orbitText('Companion desconectado'));
      text('.companion-state',label);text('.ai-status',label);
      text('.connection-status',client.connected?label:orbitText('Aguardando o Companion'));
    }

    function setAvatar(phase){
      const phases={idle:orbitText('Aguardando'),connecting:orbitText('Conectando'),thinking:orbitText('Preparando resposta'),
        preparing:orbitText('Preparando voz'),speaking:orbitText('Falando'),typing:orbitText('Respondendo'),done:orbitText('Resposta pronta'),error:orbitText('Precisa de atenção')};
      $('.avatar').dataset.state=phase;
      text('.avatar-label',settings.aiName+' · '+phases[phase]);
      $('[data-cmd=stop-speech]').hidden=!['preparing','speaking','typing'].includes(phase);
    }
    function markPlayback(value){
      const v=String(value);
      if(app.dataset.playing!==v)app.dataset.playing=v;
    }
    function updateVisibility(){
      const v=String(!document.hidden),running=String(Boolean(state.playing)&&!document.hidden&&page==='listen'&&visible);
      if(app.dataset.visible!==v)app.dataset.visible=v;
      if(app.dataset.running!==running)app.dataset.running=running;
    }
    function paint(next){
      eq.paint(next);island.paint(next);
      if(disposed)return;
      const previous=state,initial=lastPlaying===undefined;
      const trackChanged=initial||previous.uri!==next.uri||previous.id!==next.id||previous.title!==next.title||previous.artist!==next.artist||previous.cover!==next.cover;
      state=next;visual.paint(state);
      if(!visible)return;
      lyrics.paint(state);paintTransport();settingsPanel.paint(state);neuro.updateLearning();
      const isPlaying=Boolean(state.playing),playChanged=lastPlaying!==isPlaying;
      if(trackChanged){
        library.paint(state);
        text('.visual-track-title',state.title||orbitText('Escolha uma música'));
        text('.artist',state.artist||orbitText('Escolha uma música no Spotify'));
        const image=$('.cover'),src=C.coverURL(state.cover);
        if(image.getAttribute('src')!==src)image.src=src;
        $('.mark').classList.toggle('marked',Number.isFinite(adapter.getMark?.(state.id)));
      }
      if(playChanged){
        lastPlaying=isPlaying;updateVisibility();markPlayback(isPlaying);
        const toggle=$('.player-bar [data-action=toggle]');
        toggle.innerHTML=icon(isPlaying?'pause':'play');
        $('.island-play').innerHTML=icon(isPlaying?'pause':'play');island.playing(isPlaying);
        toggle.setAttribute('aria-label',isPlaying?orbitText('Pausar'):orbitText('Reproduzir'));
      }
      const now=performance.now(),duration=Number(state.duration)||0;
      if(trackChanged||playChanged||duration!==previous.duration||now-lastProgressPaint>=90||Math.abs(state.progress-previous.progress)>1000){
        lastProgressPaint=now;
        const progress=$('.progress');
        progress.disabled=!duration;
        if(!scrubbing)progress.value=duration?Math.min(1000,Math.max(0,state.progress/duration*1000)):0;
        if(!scrubbing)fill(progress);
        text('.elapsed',C.time(state.progress));text('.duration',C.time(duration));
      }
      if(trackChanged||playChanged||previous.localAudio!==next.localAudio){
        text('.status',options.demo?(state.localAudio?(isPlaying?orbitText('ÁUDIO LOCAL / TOCANDO'):orbitText('ÁUDIO LOCAL / PAUSADO')):orbitText('PRÉVIA VISUAL / SEM ÁUDIO')):(isPlaying?orbitText('TOCANDO AGORA'):orbitText('EM PAUSA')));
        text('.playback-note',options.demo?(state.localAudio?orbitText('ARQUIVO LOCAL · SEM ENVIO DE ÁUDIO'):orbitText('Abra suas músicas em Personalizar para experimentar com áudio.')):'');
      }
      if(now-lastPaint>=1000){lastPaint=now;renderSession();}
    }
    function renderSession(){if(page==='home')dashboard.live();const summary=adapter.getSummary(settings.revealType);text('.metric-time',C.time(summary.totalMs));text('.metric-count',String(summary.count).padStart(2,'0'));text('.session-clock',adapter.sessionActive()?orbitText('Sessão · ')+C.time(summary.totalMs):orbitText('Sessão encerrada'));$('[data-cmd=review]').hidden=!lastSummary?.winner;
      if(page!=='session')return;
      const visibleTracks=summary.tracks.slice(0,8);
      const signature=JSON.stringify([adapter.sessionActive(),visibleTracks.map(track=>[track.id,track.title,track.artist,track.cover,C.durationLabel(track.heardMs)])]);
      if(signature===lastRank)return;
      lastRank=signature;
      const rank=$('.ranking');rank.replaceChildren();
      if(!visibleTracks.length){const p=document.createElement('p');p.className='subtitle';p.textContent=adapter.sessionActive()?orbitText('Seu ranking aparece conforme você ouve.'):orbitText('Comece uma nova sessão para acompanhar suas músicas.');rank.append(p);}
      visibleTracks.forEach((track,i)=>{const row=document.createElement('div');row.className='rank-row';row.setAttribute('role','listitem');const num=document.createElement('span');num.className='rank-num';num.textContent=String(i+1).padStart(2,'0');const img=document.createElement('img');img.className='rank-cover';img.alt='';img.src=C.coverURL(track.cover);img.onerror=()=>{img.onerror=null;img.src=C.FALLBACK;};const meta=document.createElement('span');meta.className='rank-meta';const name=document.createElement('b'),artist=document.createElement('small');name.textContent=track.title;artist.textContent=track.artist;meta.append(name,artist);const heard=document.createElement('span');heard.className='rank-time';heard.textContent=C.durationLabel(track.heardMs);row.append(num,img,meta,heard);rank.append(row);});
    }
    function tab(name){
      const next=views.get(name);
      if(!next)return;
      const changed=name!==page;
      page=name;
      if(app.dataset.page!==name)app.dataset.page=name;
      for(const section of views.values())section.hidden=section!==next;
      for(const button of $$('.rail [data-tab],.mobile-nav [data-tab]')){
        button.setAttribute('aria-pressed',String(button.dataset.tab===name));
      }
      if($('.mobile-more'))$('.mobile-more').open=false;
      updateVisibility();
      library.show(name);neuro.show(name);if(name==='home')dashboard.refresh();visual.show(visible&&name==='listen');
      lyrics.show(visible&&name==='lyrics');settingsPanel.show(visible&&name==='settings');
      if(name==='companion'){prepareAvatar();autoPair();}
      if(name==='connect'){setup.open();autoPair();}
      if(changed){
        pages.scrollTop=0;
        comfort.enter(next,visible);
      }
      renderSession();
      if(name==='search')$('.music-search').focus({preventScroll:true});
    }
    function finishText(){
      if(!replyInProgress)return;
      text('.reply',replyInProgress);
      text('.reply-announcement',replyInProgress);
      replyInProgress='';
    }

    function stopSpeech(phase='idle'){
      ++speechRun;
      clearTimeout(typingTimer);
      clearTimeout(voiceWatchdog);
      voiceRequest?.abort();
      voiceRequest=null;
      voiceSound.stop();
      if(voiceAudio){
        voiceAudio.onplaying=voiceAudio.onwaiting=voiceAudio.onended=voiceAudio.onerror=null;
        voiceAudio.pause();
        voiceAudio.removeAttribute('src');
        voiceAudio.load();
        voiceAudio=null;
      }
      if(voiceAudioURL){
        URL.revokeObjectURL(voiceAudioURL);
        voiceAudioURL='';
      }
      finishText();
      setAvatar(phase);
    }
    function beep(){if(!settings.voiceVolume)return;if(customBeep&&voiceSound.context){const c=voiceSound.context,source=c.createBufferSource(),gain=c.createGain();source.buffer=customBeep;source.playbackRate.value=Math.max(.5,settings.beepPitch/520);gain.gain.value=settings.voiceVolume;source.connect(gain);gain.connect(c.destination);voiceSound.nodes.add(source);source.start();source.stop(c.currentTime+Math.min(.09,customBeep.duration));source.onended=()=>{voiceSound.nodes.delete(source);gain.disconnect();};}else voiceSound.tone(settings.beepPitch*(.9+Math.random()*.2),settings.voiceVolume*.12,.045);}

    async function present(message,previewVoice=''){
      stopSpeech();
      const run=speechRun;
      const mode=previewVoice?'piper':settings.voiceMode;
      if(previewVoice&&!settings.voiceVolume)throw new Error(orbitText('Aumente o volume da voz na aba Companhia.'));
      const current=()=>!disposed&&run===speechRun;
      const complete=()=>{if(current())stopSpeech('done');};
      const unavailable=error=>{
        if(!current())return;
        stopSpeech('done');
        if(previewVoice)notify(error.message);
        else text('.voice-feedback',orbitText('Voz indisponível. ')+error.message);
      };
      message=C.str(message,1800);
      if(!previewVoice){
        replyInProgress=message;
        text('.voice-feedback','');
        text('.reply-announcement','');
      }
      if(mode==='silent'||!settings.voiceVolume){complete();return;}

      if(mode==='beeps'){
        if(document.hidden){complete();return;}
        setAvatar('typing');
        await voiceSound.unlock().catch(()=>{});
        if(!current())return;
        if(!settings.motion){beep();complete();return;}
        let cursor=0,ticks=0;
        const step=Math.max(3,Math.ceil(message.length/74));
        const type=()=>{
          if(!current())return;
          if(document.hidden){complete();return;}
          cursor=Math.min(message.length,cursor+step);
          text('.reply',message.slice(0,cursor));
          if(++ticks%2===0)beep();
          if(cursor<message.length)typingTimer=setTimeout(type,32);
          else complete();
        };
        type();
        return;
      }

      finishText();
      setAvatar('preparing');
      if(mode==='speech'){
        try{
          if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw new Error(orbitText('O navegador não ofereceu uma voz.'));
          const utterance=new SpeechSynthesisUtterance(message);
          utterance.lang=OrbitLocale.locale;
          const voices=window.speechSynthesis.getVoices();
          utterance.voice=voices.find(v=>v.voiceURI===settings.voiceURI)||voices.find(v=>/^pt/i.test(v.lang))||null;
          utterance.rate=settings.voiceRate;
          utterance.pitch=settings.voicePitch;
          utterance.volume=settings.voiceVolume;
          utterance.onstart=()=>{
            if(!current())return;
            clearTimeout(voiceWatchdog);
            setAvatar('speaking');
            voiceWatchdog=setTimeout(complete,Math.max(30000,Math.min(240000,message.length*155/settings.voiceRate)));
          };
          utterance.onend=complete;
          utterance.onerror=()=>unavailable(new Error(orbitText('Confira a voz escolhida na Companhia.')));
          voiceSound.speech=utterance;
          voiceWatchdog=setTimeout(()=>unavailable(new Error(orbitText('O navegador demorou para iniciar a reprodução.'))),6500);
          window.speechSynthesis.speak(utterance);
        }catch(error){unavailable(error);}
        return;
      }

      voiceRequest=new AbortController();
      const signal=AbortSignal.any([controller.signal,voiceRequest.signal]);
      try{
        const blob=await client.request('/speech',{
          text:message,voice:previewVoice||settings.localVoice||piperVoice||undefined,
          managed:Boolean(previewVoice||settings.localVoice),speed:previewVoice?1:settings.voiceRate
        },signal);
        if(!current())return false;
        voiceAudioURL=URL.createObjectURL(blob);
        voiceAudio=new Audio(voiceAudioURL);
        voiceAudio.volume=settings.voiceVolume;
        voiceAudio.onplaying=()=>{if(current()){clearTimeout(voiceWatchdog);setAvatar('speaking');}};
        voiceAudio.onwaiting=()=>{
          if(!current())return;
          clearTimeout(voiceWatchdog);
          setAvatar('preparing');
          voiceWatchdog=setTimeout(()=>unavailable(new Error(orbitText('A reprodução da voz foi interrompida.'))),6500);
        };
        voiceAudio.onended=complete;
        voiceAudio.onerror=()=>unavailable(new Error(orbitText('O áudio gerado não pôde ser reproduzido.')));
        voiceWatchdog=setTimeout(()=>unavailable(new Error(orbitText('O áudio demorou para começar.'))),6500);
        await voiceAudio.play();
        return true;
      }catch(error){
        if(previewVoice){
          if(!current())return false;
          stopSpeech('idle');
          throw error;
        }
        unavailable(error);
      }
    }
    function refreshVoices(){const select=$('.voice-list');select.replaceChildren();const voices=window.speechSynthesis?.getVoices?.()||[];const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent=orbitText('Padrão do navegador');select.append(placeholder);for(const v of voices){const option=document.createElement('option');option.value=v.voiceURI;option.textContent=v.name+' · '+v.lang;select.append(option);}select.value=settings.voiceURI;}
    const chatHistory=[];
    function setChatBusy(busy){
      $('.chat-form button').disabled=busy;
      $('[data-cmd=study-track]').disabled=busy||options.demo;
      $('[data-cmd=discover]').disabled=busy||options.demo;
      $('[data-cmd=voice-test]').disabled=busy;
      $('[data-cmd=cancel-chat]').hidden=!busy||!chatInteractive;
    }

    async function musicReply(command,track,signal){
      const {kind,hint}=command;
      if(kind==='study')return neuro.study(track,signal);
      if(kind==='queue-saved'){
        const uris=await neuro.enqueue();
        return uris.length===1?orbitText('Adicionei uma descoberta à fila.'):orbitText('Adicionei ')+uris.length+orbitText(' descobertas à fila.');
      }
      const result=await neuro.recommend({hint,current:track,requestSignal:signal});
      signal.throwIfAborted();
      if(!result?.fresh.length)throw new Error(orbitText('Nenhuma faixa nova foi confirmada no Spotify. Tente outro pedido.'));
      const {fresh,fromCatalog}=result;
      if(kind==='play-discovery'){
        await neuro.play(fresh[0]);
        return orbitText('Tocando ')+fresh[0].title+' de '+fresh[0].artist+orbitText('. A faixa entrou no mapa.');
      }
      if(kind==='queue'){
        const added=new Set(await neuro.enqueue(fresh));
        return orbitText('Na fila do Spotify: ')+fresh.filter(row=>added.has(row.uri)).map(row=>row.title).join(', ')+'.';
      }
      return (fromCatalog?orbitText('Encontrei no Spotify: '):orbitText('Adicionei ao mapa: '))+
        fresh.map(row=>row.title+' · '+row.artist).join('; ')+'.';
    }

    async function ask(message,kind='chat',summary=null,musicAction=null){
      if(disposed||chatRequest)return null;
      const request=new AbortController();
      chatRequest=request;
      const signal=AbortSignal.any([controller.signal,request.signal]);
      const interactive=kind==='chat';
      const currentTrack=state;
      chatInteractive=interactive;
      setChatBusy(true);
      if(interactive){
        stopSpeech(client.connected?'thinking':'connecting');
        text('.chat-feedback','');
        text('.voice-feedback','');
      }
      try{
        if(musicAction){
          setAvatar('thinking');
          const answer=await musicReply(musicAction,currentTrack,signal);
          if(signal.aborted)return null;
          void present(answer);
          return answer;
        }
        // Keep the selected provider in sync before sending the message or its context.
        await ensureConnection();
        if(signal.aborted)return null;
        if(settings.aiMode==='demo'&&interactive&&!client.connected){
          const local=orbitText('Este é um roteiro local para experimentar minha aparência e voz. A música em foco é ')+(state.title||orbitText('a que você escolher'))+orbitText('. Conecte um provedor para uma conversa gerada por IA.');
          await present(local);
          return local;
        }
        if(client.connected&&!client.ready&&!client.provider)throw new Error(orbitText('Escolha uma IA em Conexões primeiro.'));
        if(interactive)setAvatar('thinking');
        const payload={
          kind,expectedProvider:client.provider||undefined,expectedModel:client.provider?client.model:undefined,
          message:C.str(message,1200),name:settings.aiName,personality:settings.personality,
          track:{title:state.title,artist:state.artist,album:state.album},history:chatHistory.slice(-6),
          summary:summary?{totalMs:summary.totalMs,count:summary.count,type:summary.type,winner:{
            title:summary.winner.title,artist:summary.winner.artist,album:summary.winner.album,heardMs:summary.winner.heardMs
          }}:null
        };
        const result=await client.request('/chat',payload,signal);
        if(signal.aborted)return null;
        if(!result?.text?.trim())throw new Error(orbitText('A IA encerrou sem enviar texto. Tente reformular o pedido.'));
        if(!interactive)return result.text;
        chatHistory.push({role:'user',text:message},{role:'assistant',text:result.text});
        if(chatHistory.length>6)chatHistory.splice(0,chatHistory.length-6);
        // The audio request has its own controls and can outlast the text request.
        void present(result.text);
        return result.text;
      }catch(error){
        if(disposed||signal.aborted)return null;
        if(error.code==='PROVIDER_CHANGED'&&client.token)await pair(client.token).catch(()=>{});
        if(disposed||signal.aborted)return null;
        if(interactive){
          setAvatar('error');
          text('.chat-feedback',error.message||orbitText('A IA não concluiu esta resposta.'));
        }
        notify(error.message||orbitText('A IA não concluiu esta resposta.'));
        return null;
      }finally{
        if(chatRequest===request){
          chatRequest=null;
          if(!disposed)setChatBusy(false);
        }
      }
    }
    function skipIntro(){opening.skip();}
    function intro(){opening.show();}
    async function startSnippet(){const showing=currentReveal;if(!showing?.winner||showing.demo||showing.winner.id.startsWith('demo:'))return;const track=showing.winner,range=C.excerpt(track);if(!range.length){notify(orbitText('A duração desta faixa ainda não está disponível.'));return;}if($('.snippet-button').dataset.active==='true'){snippet.stop(true);return;}text('.snippet-note',range.reason+' · '+C.time(range.start)+' → '+C.time(range.start+range.length));try{$('.snippet-button').disabled=true;const started=await snippet.start(track,range);if(started&&!disposed&&currentReveal===showing){text('.snippet-button',orbitText('Parar trecho'));$('.snippet-button').dataset.active='true';}}catch(e){notify(e.message||orbitText('Não foi possível reproduzir este trecho.'));}finally{if(!disposed)$('.snippet-button').disabled=Boolean(currentReveal?.demo||currentReveal?.winner.id.startsWith('demo:'));}}
    function revealNow(){clearTimeout(revealTimer);if(!currentReveal||disposed||$('.reveal-layer').dataset.phase==='revealed')return;drums.stop();$('.reveal-layer').dataset.phase='revealed';text('.reveal-comment',currentReveal.comment||(currentReveal.demo?orbitText('Exemplo fictício de uma sessão.'):orbitText('Sua favorita, pelo tempo de reprodução acompanhado.')));if(settings.revealAuto&&!currentReveal.demo)startSnippet();}
    function closeReveal(){++revealRun;clearTimeout(revealTimer);drums.stop();snippet.stop(true);currentReveal=null;$('.reveal-layer').hidden=true;$('.reveal-layer').classList.remove('warming');$('.shell').inert=false;}
    async function showReveal(summary){if(!summary?.winner){notify(orbitText('Ouça uma música por alguns segundos antes de encerrar a sessão.'));return;}closeReveal();skipIntro();stopSpeech();currentReveal={...summary};const showing=currentReveal,run=++revealRun,album=summary.type==='album',winner=summary.winner,layer=$('.reveal-layer');layer.hidden=false;layer.dataset.phase='prepare';$('.shell').inert=true;layer.style.setProperty('--palette-1',settings.accent);layer.style.setProperty('--palette-2',settings.aiPrimary);layer.style.setProperty('--palette-3',settings.aiSecondary);$('.reveal-cover').src=C.coverURL(winner.cover);text('.reveal-title',album?summary.album.title:winner.title);text('.reveal-artist',winner.artist);text('.reveal-stat',C.durationLabel(album?summary.album.heardMs:winner.heardMs)+orbitText(' nesta sessão · ')+summary.count+orbitText(' faixas'));text('.reveal-kicker',album?orbitText('SEU ÁLBUM MAIS OUVIDO'):orbitText('SUA MÚSICA MAIS OUVIDA'));text('.reveal-label',summary.demo?orbitText('EXEMPLO FICTÍCIO · SEM REPRODUÇÃO'):orbitText('SESSÃO ENCERRADA / ')+C.time(summary.totalMs));text('.snippet-note',summary.demo?orbitText('Abra suas músicas locais para testar uma sessão com áudio.'):C.excerpt(winner).reason);$('.snippet-button').disabled=Boolean(summary.demo);$('.snippet-button').dataset.active='false';text('.snippet-button',orbitText('Ouvir trecho de até 30 s'));$('[data-cmd=skip-reveal]').focus();void layer.offsetWidth;layer.classList.add('warming');
      if(winner.id.startsWith('demo:')){$('.snippet-button').disabled=true;text('.snippet-note',orbitText('Faixa demonstrativa sem áudio. Abra suas músicas em Personalizar para ouvir.'));if(!summary.demo)text('.reveal-label',orbitText('PRÉVIA VISUAL · TEMPO SIMULADO'));}
      if(settings.revealSound&&settings.motion)drums.drums(settings.revealDuration/1000,settings.revealVolume).catch(()=>{});revealTimer=setTimeout(()=>{if(run===revealRun&&!disposed)revealNow();},settings.motion?settings.revealDuration:0);
      OrbitAssets.palette(C.coverURL(winner.cover),settings.accent).then(colors=>{if(run===revealRun&&!disposed)colors.forEach((c,i)=>layer.style.setProperty('--palette-'+(i+1),c));});
      if(settings.aiMode==='opencode'&&client.connected&&!summary.demo){const answer=await ask(orbitText('Comente esta sessão em uma frase curta.'),'session',summary);if(answer&&run===revealRun&&!disposed){showing.comment=answer;if(layer.dataset.phase==='revealed')text('.reveal-comment',answer);}}
    }
    async function finish(){if(!adapter.sessionActive()){if(lastSummary?.winner){showReveal(lastSummary);return;}notify(orbitText('Comece uma nova sessão na aba Sessão.'));return;}const snapshot=adapter.getSummary(settings.revealType);if(!snapshot.winner||snapshot.totalMs<1000){notify(orbitText('Ouça uma música por alguns segundos para criar seu ranking.'));return;}lastSummary=await adapter.endSession(settings.revealType);if(disposed)return;renderSession();showReveal(lastSummary);}
    async function voices(){try{const info=await client.request('/voices');if(disposed)return;for(const [selector,items] of [['.piper-list',info.installed],['.catalog-list',info.catalog]]){const select=$(selector);select.replaceChildren();for(const item of items||[]){const option=document.createElement('option');option.value=item.id;option.textContent=item.name||item.id;select.append(option);}}piperVoice=$('.piper-list').value;notify(orbitText('Vozes carregadas. O download só começa quando você pedir.'));}catch(e){notify(e.message);}}
    function setOrbitSize(restored){
      app.dataset.window=restored?'restored':'';
      const button=$('[data-cmd=window-size]');
      button.setAttribute('aria-pressed',String(restored));
      const label=orbitText(restored?'Maximizar ORBIT':'Restaurar tamanho do ORBIT');
      button.title=label;button.setAttribute('aria-label',label);
      button.textContent=restored?'□':'❐';
    }
    let previousWindowSize=false;
    setOrbitSize(false);
    async function command(name){switch(name){case 'pip':await togglePiP();break;case 'island-native':await island.toggleNative();break;case 'window-minimize':previousWindowSize=app.dataset.window==='restored';app.dataset.window='minimized';$('.shell').inert=true;visual.show(false);island.open();options.onWindowMode?.(true);break;
      case 'window-restore':setOrbitSize(previousWindowSize);$('.shell').inert=false;visual.show(page==='listen');options.onWindowMode?.(false);island.collapse();$('[data-cmd=window-size]').focus({preventScroll:true});break;
      case 'window-size':setOrbitSize(app.dataset.window!=='restored');break;
      case 'appearance-settings':tab('settings');settingsPanel.select('appearance');break;case 'visual-settings':tab('settings');settingsPanel.select('visual');break;case 'floating-settings':tab('settings');settingsPanel.select('floating');break;case 'close':options.onClose?.();break;case 'copy-connection':{
      if(!client.token)return;
      try{await navigator.clipboard.writeText(client.token);notify(orbitText('Código copiado. Cole em Conexões no Spotify.'));}
      catch{const input=$('#orbit-token');input.value=client.token;input.focus();input.select();notify(orbitText('Copie o código selecionado com Ctrl+C.'));}
      break;}case 'end':await finish();break;case 'start-session':if(adapter.sessionActive()){notify(orbitText('A sessão atual já está sendo acompanhada.'));break;}adapter.startSession();lastSummary=null;renderSession();notify(orbitText('Nova sessão iniciada.'));break;case 'example':showReveal(C.DEMO());break;case 'review':showReveal(lastSummary);break;case 'intro':intro();break;case 'skip-intro':skipIntro();break;case 'skip-reveal':revealNow();break;case 'close-reveal':closeReveal();app.focus();break;case 'snippet':await startSnippet();break;
      case 'mark':if(!adapter.sessionActive()||!state.id){notify(orbitText('Inicie uma sessão e escolha uma música para marcar o trecho.'));break;}adapter.markSnippet(state.id,state.progress);$('.mark').classList.add('marked');notify(orbitText('Trecho marcado a partir de ')+C.time(C.excerpt({...state,mark:state.progress}).start)+'.');break;
      case 'voice-test':await present(orbitText('Oi, eu sou ')+settings.aiName+orbitText('. Esta é a minha voz no seu espaço de escuta.'));break;case 'study-track':await ask('', 'chat', null,{kind:'study'});break;case 'discover':await ask('', 'chat', null,{kind:'discover'});break;case 'stop-speech':stopSpeech('done');break;
      case 'cancel-chat':
        chatRequest?.abort();
        chatRequest=null;
        setChatBusy(false);
        setAvatar('idle');
        text('.chat-feedback',orbitText('Pedido cancelado.'));
        break;
      case 'symbol-file':$('.symbol-file').click();break;case 'cover-file':$('.cover-file').click();break;case 'audio-file':if($('.mobile-more'))$('.mobile-more').open=false;$('.audio-file').click();break;case 'beep-file':$('.beep-file').click();break;
      case 'reset':settings=C.normalizeSettings(null,reduced);persist();apply();notify(orbitText('Visual padrão restaurado. Sua sessão foi mantida.'));break;
      case 'voices':await voices();break;case 'download-voice':{const voice=$('.catalog-list').value;if(!voice){notify(orbitText('Carregue o catálogo primeiro.'));break;}const b=$('[data-cmd=download-voice]');b.disabled=true;try{notify(orbitText('Baixando a voz no seu PC…'));await client.request('/voices/download',{voice});await voices();}catch(e){notify(e.message);}finally{if(!disposed)b.disabled=false;}break;}
      case 'suggest-style':{const answer=await ask(orbitText('Sugira cores e acabamento para o símbolo de abertura.'),'style');if(!answer)return;try{const json=JSON.parse(answer.replace(/^```(?:json)?\s*/i,'').replace(/```\s*$/,''));styleCandidate={accent:C.hex(json.accent,settings.accent),aiPrimary:C.hex(json.primary,settings.aiPrimary),aiSecondary:C.hex(json.secondary,settings.aiSecondary),introGlow:C.clamp(json.glow,.1,1,.7),introTrail:C.clamp(json.trail,.1,1,.6)};text('.suggestion-text',orbitText('Sugestão: ')+styleCandidate.accent+orbitText(' · brilho ')+Math.round(styleCandidate.introGlow*100)+orbitText('%. Aplicação só depois da sua escolha.'));$('.style-candidate').hidden=false;}catch(_){notify(orbitText('O OpenCode não devolveu um acabamento válido. Seu visual foi mantido.'));}break;}
      case 'apply-style':if(styleCandidate){settings={...settings,...styleCandidate};persist();apply();$('.style-candidate').hidden=true;notify(orbitText('Acabamento aplicado.'));}break;
    }}
    $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
    function prepareAvatar(){
      const mode=settings.avatar;
      if(mode!=='particles'&&mode!=='numbers')return;
      const target=$('.avatar-'+mode);
      if(target.childElementCount)return;
      const dots=document.createDocumentFragment();
      for(let i=0;i<64;i++){
        const angle=i*2.39996,radius=Math.sqrt((i+.5)/64)*47;
        const dot=document.createElement('i');
        dot.style.left=47+Math.cos(angle)*radius+'%';dot.style.top=48+Math.sin(angle)*radius+'%';
        dot.style.setProperty('--opacity',.2+(i%7)/10);
        if(mode==='numbers')dot.textContent=String(i*7%10);
        dots.append(dot);
      }
      target.append(dots);
    }
    const nextButton=$('.player-bar [data-action=next]');
    async function transport(action) {
      const before=state,next=action==='next';
      if(next){
        if(nextButton.getAttribute('aria-busy')==='true')return;
        nextButton.setAttribute('aria-busy','true');
      }
      try{
        if(action==='next'||action==='back')snippet.stop(false);
        const changed=await adapter[action]?.();
        if(next&&changed!==false&&!disposed)neuro.noteSkip(before);
      }catch(error){notify(error?.message||orbitText('Não foi possível controlar a reprodução.'));}
      finally{if(next)nextButton.removeAttribute('aria-busy');}
    }
    listen(app,'click',event=>{const button=event.target.closest('button');if(!button||button.disabled)return;if(button.dataset.tab)tab(button.dataset.tab);if(button.dataset.mode){settings.mode=button.dataset.mode;persist();apply();}if(button.dataset.surface){settings.surface=button.dataset.surface;persist();apply();}if(button.dataset.color){settings.accent=button.dataset.color;settings.visualAuto=false;persist();apply();}if(button.dataset.cmd)Promise.resolve(command(button.dataset.cmd)).catch(e=>notify(e.message));if(button.dataset.action||button.dataset.islandAction)transport(button.dataset.action||button.dataset.islandAction);if(button.dataset.persona){const presets={calm:{aiPrimary:'#a4b7ef',aiSecondary:'#f0d1ae',personality:orbitText('Calma e curiosa. Responda em português brasileiro, com frases curtas e gentis sobre música.')},bright:{aiPrimary:'#ff8e63',aiSecondary:'#ffe294',personality:orbitText('Animada e direta, com humor leve. Responda em português brasileiro, sem exagerar nos elogios.')},cosmic:{aiPrimary:'#a692ef',aiSecondary:'#8fe5d8',personality:orbitText('Contemplativa e imaginativa. Faça associações com a música, em português brasileiro e poucas frases.')}};settings={...settings,...presets[button.dataset.persona]};persist();apply();}});
    $$('[data-setting]').forEach(el=>listen(el,el.tagName==='TEXTAREA'||(el.type==='text')?'change':'input',()=>{const key=el.dataset.setting;settings[key]=el.type==='checkbox'?el.checked:(el.type==='range'||key==='density')?Number(el.value):el.value;if(key==='accent')settings.visualAuto=false;if(key==='motion'&&!settings.motion)comfort.stop();persist();apply();}));
    listen(order,'click',async()=>{
      try{await adapter.setShuffle(!state.shuffle);}catch(error){notify(error.message);}
    });
    listen(volumeButton,'click',async()=>{
      try{await adapter.setVolume(state.volume>0?0:previousVolume);}catch(error){notify(error.message);}
    });
    listen(volume,'input',async()=>{
      fill(volume);
      volume.setAttribute('aria-valuetext',volume.value+'%');
      try{await adapter.setVolume(Number(volume.value)/100);}catch(error){
        paintedVolume=undefined;paintTransport();notify(error.message);
      }
    });
    listen($('.progress'),'input',()=>{scrubbing=true;fill($('.progress'));});listen($('.progress'),'change',()=>{scrubbing=false;Promise.resolve(adapter.seek(Number($('.progress').value)/1000*state.duration)).catch(e=>notify(e.message));});listen($('.progress'),'blur',()=>{scrubbing=false;});
    listen($('.cover'),'error',()=>{if($('.cover').getAttribute('src')!==C.FALLBACK)$('.cover').src=C.FALLBACK;});listen($('.reveal-cover'),'error',()=>{if($('.reveal-cover').getAttribute('src')!==C.FALLBACK)$('.reveal-cover').src=C.FALLBACK;});listen(document,'visibilitychange',()=>{updateVisibility();if(!document.hidden&&!client.connected){autoPairAttempts=0;autoPair(true);}});
    listen($('.chat-form'),'submit',async e=>{
      e.preventDefault();
      const input=$('#orbit-message'),message=input.value.trim();
      if(!message||chatRequest)return;
      const answer=await ask(message,'chat',null,musicCommand(message));
      if(!disposed&&answer&&input.value.trim()===message)input.value='';
    });
    listen($('.connect-form'),'submit',async e=>{
      e.preventDefault();
      const button=$('.connect-form button');
      button.disabled=true;
      manualPairing=true;
      try{
        await pair($('#orbit-token').value);
        if(disposed)return;
        $('#orbit-token').value='';
        notify(client.ready?orbitText('Pareado com ')+client.providerName+orbitText('. Teste em Companhia.'):orbitText('Serviço pareado. Confira a IA em Conexões.'));
      }catch(error){notify(error.message);}
      finally{manualPairing=false;if(!disposed)button.disabled=false;}
    });
    listen($('.voice-list'),'change',()=>{settings.voiceURI=$('.voice-list').value;persist();});listen($('.piper-list'),'change',()=>{piperVoice=$('.piper-list').value;settings.localVoice='';persist();apply();});
    listen($('.symbol-file'),'change',async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=await OrbitAssets.prepareSymbol(file);if(disposed)return;settings.symbolData=data;settings.symbol='custom';persist();apply();text('.symbol-info',orbitText('Símbolo preparado: transparência recortada, centralização e conversão para PNG.'));notify(orbitText('Símbolo preparado. Use Rever abertura para conferir.'));}catch(error){notify(error.message);}finally{e.target.value='';}});
    listen($('.cover-file'),'change',async e=>{
      const input=e.currentTarget,file=input.files?.[0];
      if(!file)return;
      try{await adapter.importFile({kind:'cover',file});}
      catch(error){notify(error.message);}
      finally{input.value='';}
    });
    listen($('.audio-file'),'change',async e=>{const input=e.currentTarget;const files=[...input.files||[]];if(!files.length)return;try{await adapter.importFile({kind:'audio',files});if(!disposed)tab('library');}catch(error){notify(error.message);}finally{input.value='';}});
    listen($('.beep-file'),'change',async e=>{const file=e.target.files?.[0];if(!file)return;try{if(file.size>1000000||!file.type.startsWith('audio/'))throw new Error(orbitText('Use um efeito de áudio de até 1 MB.'));const context=await voiceSound.unlock();if(!context)throw new Error(orbitText('Áudio personalizado indisponível neste navegador.'));const decoded=await context.decodeAudioData(await file.arrayBuffer());if(disposed)return;customBeep=decoded;text('.beep-name',file.name+orbitText(' · usado nesta abertura'));notify(orbitText('Beep importado. Os primeiros 90 ms serão usados no texto.'));}catch(error){notify(error.message);}finally{e.target.value='';}});
    listen(app,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();if(lyrics.exitFull())return;if(app.dataset.window==='minimized'){command('window-restore');return;}if(island.collapse())return;if(!$('.intro-layer').hidden)skipIntro();else if(!$('.reveal-layer').hidden){closeReveal();app.focus();}else options.onClose?.();}if(e.key==='Tab'){const scope=!$('.intro-layer').hidden?$('.intro-layer'):!$('.reveal-layer').hidden?$('.reveal-layer'):app;const focusables=[...scope.querySelectorAll('button,input,textarea,select')].filter(el=>!el.disabled&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&(shadow.activeElement===first||shadow.activeElement===app)){e.preventDefault();last?.focus();}else if(!e.shiftKey&&(shadow.activeElement===last||shadow.activeElement===app)){e.preventDefault();first?.focus();}}});
    if(window.speechSynthesis?.addEventListener)listen(window.speechSynthesis,'voiceschanged',refreshVoices);refreshVoices();
    if(options.setupCode)$('.setup-copy').hidden=false;
    if(options.mobile){
      settings.aiMode='demo';
      text('.neuro-demo-note',orbitText('Neste modo, você pode organizar gostos. Descobertas do Spotify estão disponíveis na extensão para computador.'));
      text('.chat-note',orbitText('Companhia em modo local. Experimente o avatar, a voz do navegador e os beeps.'));
      text('.reply',orbitText('Experimente minha aparência e voz enquanto ouve seus arquivos.'));
    }
    $('.demo-tools').hidden=!options.demo;text('.environment',options.mobile?'Mobile Web · 0.25.0':options.demo?orbitText('Prévia local · 0.25.0'):'0.25.0');apply();paint(state);tab(options.setupCode?'connect':settings.startupPage);renderSession();const unsubscribe=adapter.subscribe(paint);app.focus();
    if(options.setupCode){
      fetch('/setup/pair',{method:'POST',headers:{Authorization:'Bearer '+options.setupCode},signal:controller.signal,credentials:'omit'})
        .then(async response=>{
          if(!response.ok)throw new Error(orbitText('Cole o código do terminal para abrir o menu.'));
          const access=await response.json();
          if(disposed)return;
          $('#orbit-token').value=access.code;
          $('.connect-form').requestSubmit();
        }).catch(error=>{if(!disposed)notify(error.message);});
    }
    else {
      autoPair(true);
      if(settings.introEnabled)intro();
    }
    function setVisible(value){
      visible=value;island.visible(value);
      if(visible){
        lastPlaying=undefined;
        paint(adapter.getState());tab(page);app.focus({preventScroll:true});
        if(settings.introEnabled&&!options.setupCode)intro();
      }else{
        comfort.stop();appearance.stopBounce();visual.show(false);lyrics.show(false);settingsPanel.show(false);neuro.show('home');
        opening.skip(false);
        if(!$('.reveal-layer').hidden)closeReveal();
        stopSpeech();
        updateVisibility();
      }
    }
    return {getSettings:()=>({...settings}),floating:floatingActive,setVisible,destroy(){if(disposed)return;disposed=true;clearTimeout(autoPairTimer);library.destroy();windowsPiP?.destroy();browserPiP.destroy();controller.abort();++revealRun;clearTimeout(revealTimer);clearTimeout(toastTimer);stopSpeech();client.dispose();snippet.stop(true);voiceSound.dispose();drums.dispose();unsubscribe();host.remove();}};
  }
  return {mount,normalizeSettings:C.normalizeSettings,coverURL:C.coverURL,FALLBACK:C.FALLBACK};
})();
