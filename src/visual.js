/* Album colors and one render loop shared by the visualizer modes. */
const OrbitVisual=(()=>{
  const S=OrbitVisualSignal,C=OrbitCore;
  const glowCache=new WeakMap();
  const labels={cd:orbitText('Compact disc'),vinyl:orbitText('Vinil'),waves:orbitText('Ondas'),art:orbitText('Capa'),neurons:orbitText('Neurônios'),terrain:orbitText('Relevo'),hifi:'Hi-Fi',
    orbit:orbitText('Órbitas'),halo:'Halo',dots:orbitText('Matriz de pontos')};
  const withoutCover=new Set(['neurons','waves','terrain','hifi']);
  const optionalCover=new Set(['orbit','halo','dots']);
  const drawCover=settings=>!withoutCover.has(settings.mode)&&(!optionalCover.has(settings.mode)||settings.pipCover);
  const hex=value=>typeof value==='string'&&/^#?[a-f\d]{6}$/i.test(value)?'#'+value.replace('#',''):null;
  function hueOf(value){
    const [r,g,b]=value.slice(1).match(/../g).map(part=>parseInt(part,16)/255);
    const hi=Math.max(r,g,b),lo=Math.min(r,g,b),diff=hi-lo;
    const hue=diff?60*(hi===r?(g-b)/diff:hi===g?2+(b-r)/diff:4+(r-g)/diff):0;
    return [(hue+360)%360,diff?Math.max(32,Math.min(90,100*diff/(1-Math.abs(hi+lo-1)))):0];
  }
  function pickColor(pixels){
    const groups=Array.from({length:24},()=>({mass:0,r:0,g:0,b:0}));
    let gray=0,grayCount=0;
    for(let i=0;i<pixels.length;i+=4){
      const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
      const high=Math.max(r,g,b),low=Math.min(r,g,b),diff=high-low;
      if(pixels[i+3]<190||high<34)continue;
      gray+=(r+g+b)/3;grayCount++;
      if(diff<24)continue;
      const hue=(60*(high===r?(g-b)/diff:high===g?2+(b-r)/diff:4+(r-g)/diff)+360)%360;
      const group=groups[Math.floor(hue/15)],weight=(diff/255)**2;
      group.mass+=weight;group.r+=weight*r;group.g+=weight*g;group.b+=weight*b;
    }
    const best=groups.reduce((a,b)=>b.mass>a.mass?b:a);
    if(!best.mass&&grayCount){
      const light=Math.round(Math.min(212,Math.max(105,gray/grayCount)));
      return '#'+light.toString(16).padStart(2,'0').repeat(3);
    }
    if(!best.mass)return null;
    return '#'+[best.r,best.g,best.b].map(value=>Math.round(value/best.mass).toString(16).padStart(2,'0')).join('');
  }
  async function sampleCover(uri){
    const cover=C.coverURL(uri);
    if(cover===C.FALLBACK)return null;
    return new Promise(resolve=>{
      const image=new Image();
      image.crossOrigin='anonymous';image.referrerPolicy='no-referrer';
      const clock=setTimeout(()=>{image.onload=image.onerror=null;resolve(null);},4500);
      image.onerror=()=>{clearTimeout(clock);resolve(null);};
      image.onload=()=>{
        clearTimeout(clock);
        try{
          const tile=document.createElement('canvas');tile.width=tile.height=32;
          const context=tile.getContext('2d',{willReadFrequently:true});
          context.drawImage(image,0,0,32,32);
          resolve(pickColor(context.getImageData(0,0,32,32).data));
        }catch{resolve(null);}
      };
      image.src=cover;
    });
  }
  function paintFloating(output,{settings,style,state,cover,rotation}){
    const {canvas,ctx,transparent}=output,{mode,pipTrack,pipGlow}=settings;
    const w=canvas.width,h=canvas.height,scene=h-(pipTrack?23:0);
    const r=Math.round(Math.min(w,scene)*.33),x=w/2,y=scene/2;
    const reactive=OrbitVisualModes.usesSignal(mode);
    ctx.clearRect(0,0,w,h);
    ctx.save();
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality=settings.lite?'low':'medium';
    if(reactive&&mode!=='art')OrbitVisualModes.draw(ctx,w,scene,mode,style);
    if(drawCover(settings)){
      ctx.save();
      ctx.translate(x,y);
      if(!reactive)ctx.rotate(rotation);
      const vinyl=mode==='vinyl';
      const art=mode==='art';
      if(!art){
        ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);
        ctx.fillStyle=vinyl?'#101113':'#222627';
        ctx.fill();
        ctx.strokeStyle='#525857';ctx.lineWidth=1;ctx.stroke();
        if(vinyl){
          ctx.strokeStyle='#333536';
          for(let ring=3;ring<13;ring++){ctx.beginPath();ctx.arc(0,0,r*(.34+ring*.05),0,Math.PI*2);ctx.stroke();}
        }
      }
      const inset=vinyl?.41:art?1:.93;
      const a=r*inset;
      ctx.beginPath();
      if(art)ctx.rect(-a,-a,a*2,a*2);else ctx.arc(0,0,a,0,Math.PI*2);
      ctx.clip();
      if(cover?.complete&&cover.naturalWidth)ctx.drawImage(cover,-a,-a,a*2,a*2);
      else{
        ctx.fillStyle=`hsl(${style.hue} ${style.saturation}% 22%)`;
        ctx.fillRect(-a,-a,a*2,a*2);
      }
      if(!reactive){
        ctx.strokeStyle='rgba(255,255,255,.23)';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(0,0,a*.83,-Math.PI*.87,-Math.PI*.37);ctx.stroke();
        ctx.beginPath();ctx.arc(0,0,r*.10,0,2*Math.PI);ctx.fillStyle='#121615';ctx.fill();ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalCompositeOperation='destination-over';
    if(pipGlow>0){
      const radius=Math.min(w,scene)*.485;
      const light=`${style.hue} ${style.saturation}% 67%`;
      const key=w+'|'+scene+'|'+radius+'|'+light;
      let cached=glowCache.get(ctx);
      if(!cached||cached.key!==key){
        const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
        glow.addColorStop(0,`hsl(${light} / 1)`);
        glow.addColorStop(.63,`hsl(${light} / .42)`);
        glow.addColorStop(1,`hsl(${light} / 0)`);
        cached={key,glow};glowCache.set(ctx,cached);
      }
      const opacity=pipGlow*(.32+style.energy*.13);
      ctx.globalAlpha=opacity;
      ctx.fillStyle=cached.glow;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
      ctx.globalAlpha=1;
    }
    if(!transparent){ctx.fillStyle='#0d0f0f';ctx.fillRect(0,0,w,h);}
    ctx.globalCompositeOperation='source-over';
    if(pipTrack&&state.title){
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='600 12px system-ui,sans-serif';
      ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.fillStyle='#f5f5f5';
      ctx.strokeText(state.title,x,scene+6,w-22);
      ctx.fillText(state.title,x,scene+6,w-22);
    }
    ctx.restore();
    output.present?.();
  }

  function mount(app,{adapter,signal,getSettings,isDemo,openLive}){
    const page=app.querySelector('.page-listen'),stage=page.querySelector('.stage');
    const canvas=stage.querySelector('.visual-canvas'),button=page.querySelector('.visual-live');
    const diagnostic=app.querySelector('[data-visual-diagnostic]');
    const status=page.querySelector('.visual-source'),swatch=page.querySelector('.visual-active-color');
    const coverArt=stage.querySelector('.disc-wrap');
    const windows=page.querySelector('.visual-system');
    const paletteControls=page.querySelector('.visual-palette').closest('.setting');
    const speedControls=page.querySelectorAll('[for=orbit-speed],#orbit-speed');
    const availableWindows=!isDemo&&Boolean(openLive);
    const terrainRows=Array.from({length:10},()=>new Float32Array(S.bands));
    const style={...S.frame(),time:0,hue:0,saturation:0,lite:false,history:[]};
    const input=S.frame(),live=S.frame(),silence=S.frame();
    const features=new S.Features();
    const paletteCache=new Map(),analysisCache=new Map();
    let state={},playing=false,sampledAt=0,shown=false,context,cancelFrame=null,last=0,frameTick=-Infinity,lastHistory=0,serial=0,analysis=null;
    let key='',analysisKey='',coverKey='',palette=null,accent='',bridge=null,liveAt=-Infinity,heardAt=-Infinity;
    let size=null,resizeNeeded=true,paintedEnergy='',paintedScale='';
    let sourceKind='',bridgeError='',analysisPending=false,retryTimer=0,failures=0,reference=.13;
    let island=null,floating=null,floatCover=null,floatCoverKey='',rotation=0,lastRotation=0,lastFloatPaint=-Infinity;
    const stageVisible=()=>shown&&!document.hidden;
    const active=()=>stageVisible()||Boolean(floating||island&&!document.hidden);
    const motion=()=>getSettings().motion;
    const reactive=()=>OrbitVisualModes.usesSignal(getSettings().mode);
    const wantsWindows=()=>availableWindows&&reactive()&&getSettings().visualWindowsAudio;
    const canCapture=()=>active()&&!signal.aborted&&motion()&&playing&&state.uri&&!state.localAudio&&wantsWindows();
    function memo(cache,id,task,limit=24){
      if(!cache.has(id)){
        cache.set(id,Promise.resolve().then(task).catch(()=>null));
        if(cache.size>limit)cache.delete(cache.keys().next().value);
      }
      return cache.get(id);
    }
    function sourceText(){
      const now=performance.now();
      const fallback=analysis?orbitText(' · usando análise da faixa'):'';
      let note;
      if(!reactive())note=orbitText('O disco gira durante a reprodução.');
      else if(!state.uri)note=orbitText('Escolha uma faixa para ativar os efeitos');
      else if(!motion())note=orbitText('Animação desativada');
      else if(!playing)note=orbitText('Pausado · os efeitos voltam ao reproduzir');
      else if(state.localAudio)note=orbitText('Áudio local · sinal ao vivo');
      else if(bridge&&now-heardAt<850)note=orbitText('Reagindo ao áudio do Windows');
      else if(bridge&&now-liveAt<900)note=orbitText('Saída do Windows sem som')+fallback;
      else if(bridge)note=orbitText('Conectando ao áudio do Windows')+fallback+'…';
      else if(bridgeError&&wantsWindows())note=bridgeError+fallback;
      else if(analysis)note=orbitText('Análise do Spotify · batidas e notas estimadas');
      else if(analysisPending)note=orbitText('Buscando análise da faixa…');
      else note=orbitText('Sem sinal de áudio para esta faixa');
      if(reactive()&&analysis&&getSettings().visualFocus==='bass'&&!(bridge&&now-heardAt<850)&&playing&&motion()){
        note+=orbitText(' · Graves precisam do áudio ao vivo');
      }
      if(status.textContent!==note)status.textContent=note;
      if(diagnostic){
        const summary=active()?note:orbitText('Abra o visualizador para iniciar a captura.');
        if(summary!==diagnostic.textContent)diagnostic.textContent=summary;
      }
      button.hidden=!wantsWindows()||!bridgeError||!!bridge||!playing||!motion();
    }
    function applyColor(){
      const settings=getSettings();
      const selected=(settings.visualAuto&&palette)||settings.accent;
      if(accent===selected)return;
      accent=selected;
      [style.hue,style.saturation]=hueOf(accent);
      stage.style.setProperty('--visual-color',accent);
      swatch.style.backgroundColor=accent;
    }
    function refreshTrack(){
      if(!active()||signal.aborted)return;
      const id=state.uri||'',cover=state.cover||'',stamp=id+'|'+cover;
      if((reactive()||floating)&&coverKey!==stamp){
        coverKey=stamp;palette=null;
        const lookup={...state};
        const cacheKey=cover&&C.coverURL(cover)!==C.FALLBACK?cover:lookup.albumId||id;
        if(cacheKey)memo(paletteCache,cacheKey,async()=>{
          try{
            const tones=await adapter.coverPalette?.(lookup);
            const native=hex(tones?.VIBRANT)||hex(tones?.PROMINENT)||hex(tones?.LIGHT_VIBRANT);
            if(native)return native;
          }catch{}
          return sampleCover(cover);
        }).then(result=>{
          if(coverKey!==stamp||signal.aborted)return;
          palette=result;applyColor();lastFloatPaint=-Infinity;schedule();
        });
      }
      if(key!==id){
        key=id;reference=.13;style.time=0;style.history.length=0;lastHistory=0;
      }
      const requested=getSettings().visualAnalysis&&reactive()&&!state.localAudio&&/^spotify:track:[a-z0-9]+$/i.test(id)&&adapter.audioAnalysis?id:'';
      if(analysisKey!==requested){
        analysisKey=requested;analysis=null;analysisPending=Boolean(requested);
        const run=++serial;
        if(requested)memo(analysisCache,requested,async()=>S.prepare(await adapter.audioAnalysis(requested)),3).then(data=>{
          if(run!==serial||signal.aborted)return;
          analysisPending=false;analysis=data;
          sourceText();schedule();
        });
      }
      if(reactive()||floating)applyColor();
      syncBridge();schedule();
    }
    function cancelDraw(){
      cancelFrame?.();cancelFrame=null;
    }
    // Another window (a game, usually) has focus: draw less so it gets the CPU and GPU.
    function away(){return !document.hasFocus()&&!floating?.window?.document?.hasFocus?.();}
    function schedule(wait=0){
      if(!active()||!reactive()&&!floating&&!island||signal.aborted||cancelFrame)return;
      const owner=floating?.window;
      if(wait>2&&(!stageVisible()||away())){
        const clock=owner||window;
        const id=clock.setTimeout(draw,wait);
        cancelFrame=()=>clock.clearTimeout(id);
      }else if(owner){
        const id=owner.requestAnimationFrame(draw);
        cancelFrame=()=>owner.cancelAnimationFrame(id);
      }else if(document.hidden){
        const id=setTimeout(draw,34);
        cancelFrame=()=>clearTimeout(id);
      }else{
        const id=requestAnimationFrame(draw);
        cancelFrame=()=>cancelAnimationFrame(id);
      }
    }
    function paintStage(settings){
      if(resizeNeeded||!size){
        const width=Math.floor(stage.clientWidth),height=Math.floor(stage.clientHeight);
        if(!width||!height)return;
        const profile=settings.visualQuality==='auto'?(settings.lite?'low':'balanced'):settings.visualQuality;
        const budget={low:420,balanced:680,high:1080}[profile];
        const pixelRatio=window.devicePixelRatio||1;
        const preferred=profile==='low'?pixelRatio:Math.max(1.12,pixelRatio);
        const scale=Math.min(profile==='high'?2:profile==='balanced'?1.4:1,preferred,budget/Math.max(width,height));
        size={width,height,scale};
        const pw=Math.max(1,Math.round(width*scale)),ph=Math.max(1,Math.round(height*scale));
        if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
        resizeNeeded=false;
      }
      context??=canvas.getContext('2d');
      if(!context)return;
      const {width,height,scale}=size;
      if(settings.mode==='art'){
        const response=style[style.focus]??style.bass;
        const light=Math.max(style.energy*.34,response).toFixed(2),zoom=(1+response*.047).toFixed(3);
        if(light!==paintedEnergy){stage.style.setProperty('--visual-energy',light);paintedEnergy=light;}
        if(zoom!==paintedScale){stage.style.setProperty('--visual-scale',zoom);paintedScale=zoom;}
      }
      context.imageSmoothingEnabled=true;
      context.setTransform(scale,0,0,scale,0,0);
      OrbitVisualModes.draw(context,width,height,settings.mode,style);
    }
    function drawFloating(settings,now){
      if(!floating&&!island)return;
      const interval=1000/(floating?.rate?.()||(island?30:60));
      const elapsedSinceFrame=now-lastFloatPaint;
      if(elapsedSinceFrame<interval-1)return;
      if(floating?.ready&&!floating.ready(schedule)&&!island)return;
      lastFloatPaint=elapsedSinceFrame<interval*2?lastFloatPaint+interval:now;
      const elapsed=lastRotation?Math.min(150,now-lastRotation):0;
      lastRotation=now;
      if(motion()&&playing&&!reactive())rotation=(rotation+elapsed*2*Math.PI/(settings.speed*1000))%(2*Math.PI);
      const cover=drawCover(settings)?C.coverURL(state.cover):'';
      if(floatCoverKey!==cover){
        floatCoverKey=cover;
        floatCover=null;
        if(cover){
          const image=new Image();floatCover=image;
          image.crossOrigin='anonymous';
          image.onload=()=>{lastFloatPaint=-Infinity;schedule();};
          image.src=cover;
        }
      }
      if(floating&&(!island||!floating.ready||floating.ready(schedule)))paintFloating(floating,{settings,style,state,cover:floatCover,rotation});
      if(island&&!document.hidden)paintFloating(island,{settings:{...settings,pipTrack:false},style,state,cover:floatCover,rotation});
    }
    function draw(){
      const now=performance.now();
      cancelFrame=null;
      if(!active()||signal.aborted)return;
      if(!stageVisible()&&!island&&floating?.ready&&!floating.ready(schedule))return;
      const settings=getSettings(),animate=motion(),visualSignal=reactive();
      const watching=visualSignal&&animate&&playing&&(!!analysis||state.localAudio||now-heardAt<900);
      const hasTail=visualSignal&&(style.energy>.012||style.bass>.012||style.drums>.012||style.melody>.012);
      const spinning=!visualSignal&&(floating||island)&&animate&&playing;
      const playingNow=watching||hasTail;
      const baseRate=settings.visualRate==='auto'?(settings.lite?30:60):Number(settings.visualRate);
      const wanted=stageVisible()?baseRate:Math.min(baseRate,floating?.rate?.()||baseRate);
      const rate=away()?Math.min(wanted,15):wanted;
      const interval=1000/rate,sinceTick=now-frameTick;
      if(playingNow||spinning){
        if(sinceTick<interval-1){schedule(interval-sinceTick);return;}
        // Keep frame timing on the requested cadence when paint lands later in a refresh cycle.
        frameTick=sinceTick<interval*2?frameTick+interval:now;
      }else frameTick=-Infinity;
      if(!visualSignal){
        last=now;drawFloating(settings,now);
        if(spinning)schedule();
        return;
      }
      let target=silence,source='';
      if(animate&&playing){
        if(bridge&&now-liveAt<450&&(now-heardAt<850||!analysis)){
          target=live;source='windows';
        }else if(state.localAudio){
          target=adapter.sampleVisual?.(input)||silence;source=target!==silence?'local':'';
        }else if(analysis){
          const time=Math.min(state.duration||Infinity,Math.max(0,state.progress||0)+Math.min(1000,Math.max(0,now-sampledAt)));
          target=S.readAnalysis(analysis,time/1000,input);source='analysis';
        }
      }
      const elapsed=Math.min(60,Math.max(0,now-last));
      style.lite=settings.lite;style.focus=settings.visualFocus;
      if(sourceKind!==source){features.reset();sourceKind=source;}
      const real=source==='local'||source==='windows';
      if(real){
        features.update(target,target,now);
        reference=Math.max(.10,target.energy,reference*Math.exp(-elapsed/3800));
      }
      const gain=(real?Math.min(4.8,1.05/reference):1)*settings.visualGain;
      const energy=S.clamp(target.energy*gain),bass=S.clamp(target.bass*Math.sqrt(gain));
      const bandGain=Math.sqrt(gain),accentGain=Math.sqrt(settings.visualGain);
      const attack=rate=>settings.visualSmooth?rate:1;
      const drum=S.clamp(target.drums*accentGain),melody=S.clamp(target.melody*accentGain);
      style.energy+=(energy-style.energy)*attack(energy>style.energy?.76:.49);
      style.bass+=(bass-style.bass)*attack(bass>style.bass?.79:.42);
      style.drums+=(drum-style.drums)*attack(drum>style.drums?.94:.43);
      style.melody+=(melody-style.melody)*attack(.39);
      const bandBlend=attack(.61),waveBlend=attack(.72);
      for(let i=0;i<style.bins.length;i++)style.bins[i]+=(S.clamp(target.bins[i]*bandGain)-style.bins[i])*bandBlend;
      for(let i=0;i<style.wave.length;i++)style.wave[i]+=(S.clamp(target.wave[i]*gain,-1,1)-style.wave[i])*waveBlend;
      if(!animate){
        style.bass=style.energy=style.drums=style.melody=0;style.bins.fill(0);style.wave.fill(0);
        style.history.length=0;
      }
      if(animate&&playing&&target!==silence&&(energy>.014||bass>.018)){
        style.time+=elapsed/1000*(.52+style.energy*.46+style.melody*1.35+style.drums*.8);
      }
      if(settings.mode==='terrain'&&(playingNow&&now-lastHistory>=75||!style.history.length)){
        if(!style.history.length){
          for(const row of terrainRows){row.fill(0);style.history.push(row);}
        }
        const row=style.history.shift();
        row.set(style.bins);style.history.push(row);lastHistory=now;
      }
      last=now;
      if(stageVisible())paintStage(settings);
      drawFloating(settings,now);
      if(bridge)sourceText();
      if(animate&&(watching||hasTail))schedule();
    }
    function stopBridge(){
      clearTimeout(retryTimer);
      retryTimer=0;
      if(bridge){bridge.abort();bridge=null;}
      liveAt=heardAt=-Infinity;
      live.energy=live.bass=0;live.bins.fill(0);live.wave.fill(0);
    }
    function syncBridge(){
      if(!canCapture()){
        stopBridge();
        bridgeError='';failures=0;
      }else if(!bridge&&!retryTimer&&failures<3){
        startBridge();
      }
      sourceText();
    }
    async function startBridge(){
      const controller=new AbortController();
      bridge=controller;
      bridgeError='';
      sourceText();
      try{
        await openLive(controller.signal,packet=>{
          if(bridge!==controller||!S.decodeLive(packet,live))return;
          liveAt=performance.now();
          if(live.energy>.004||live.bass>.025){heardAt=liveAt;schedule();}
          failures=0;sourceText();
        });
        if(!controller.signal.aborted)throw new Error(orbitText('A saída de áudio do Windows foi desconectada.'));
      }catch(error){
        if(bridge!==controller)return;
        stopBridge();
        bridgeError=error.message;
        failures++;
        if(canCapture()&&failures<3){
          retryTimer=setTimeout(()=>{retryTimer=0;syncBridge();},failures*2000);
        }
        sourceText();schedule();
      }
    }
    button.addEventListener('click',()=>{
      clearTimeout(retryTimer);retryTimer=0;failures=0;syncBridge();
    },{signal});
    function resize(){resizeNeeded=true;schedule();}
    function clearCanvas(){
      context=null;size=null;resizeNeeded=true;
      if(!floating){
        cancelDraw();last=0;frameTick=-Infinity;
        features.reset();sourceKind='';style.energy=style.bass=style.drums=style.melody=0;style.history.length=0;
      }
      if(canvas.width!==1||canvas.height!==1){canvas.width=1;canvas.height=1;}
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
    observer?.observe(stage);
    window.addEventListener('resize',resize,{signal});
    document.addEventListener('visibilitychange',()=>{
      cancelDraw();
      if(document.hidden)clearCanvas();
      if(active())refreshTrack();else syncBridge();
    },{signal});
    signal.addEventListener('abort',()=>{stopBridge();observer?.disconnect();floating=null;floatCover=null;clearCanvas();analysisCache.clear();paletteCache.clear();},{once:true});
    return {
      paint(next){
        const changed=next.uri!==state.uri||next.cover!==state.cover;
        const titleChanged=next.title!==state.title;
        const playChanged=playing!==Boolean(next.playing);
        if(next.progress!==state.progress||changed||playChanged)sampledAt=performance.now();
        state=next;playing=Boolean(next.playing);
        if(changed){
          lastFloatPaint=-Infinity;features.reset();reference=.13;style.history.length=0;
          refreshTrack();schedule();
        }
        else if(active()&&playChanged){lastFloatPaint=-Infinity;lastRotation=0;syncBridge();schedule();}
        else if(floating&&titleChanged){lastFloatPaint=-Infinity;schedule();}
      },
      show(value){
        if(shown===value)return;
        shown=value;
        if(shown){resizeNeeded=true;refreshTrack();return;}
        if(!floating&&!island){stopBridge();bridgeError='';failures=0;sourceText();}
        clearCanvas();
      },
      setIsland(output){
        island=output;lastFloatPaint=-Infinity;
        if(active())refreshTrack();else{cancelDraw();stopBridge();}
      },
      setFloating(output){
        cancelDraw();
        floating=output;floatCover=null;floatCoverKey='';lastRotation=0;lastFloatPaint=-Infinity;
        if(active()){applyColor();refreshTrack();}
        else {stopBridge();clearCanvas();sourceText();}
      },
      refresh(){
        lastFloatPaint=-Infinity;
        const mode=getSettings().mode,hasVisual=reactive();
        coverArt.hidden=withoutCover.has(mode);
        canvas.hidden=!hasVisual;
        windows.hidden=!availableWindows||!hasVisual;
        paletteControls.hidden=!hasVisual;
        page.querySelector('.visual-reaction').hidden=!hasVisual;
        for(const control of speedControls)control.hidden=hasVisual;
        if(!hasVisual){clearCanvas();if(!floating)coverKey='';}
        if(active()){resizeNeeded=true;refreshTrack();}
      }
    };
  }
  return {mount,labels,pickColor};
})();
