(()=>{
  document.documentElement.lang=OrbitLocale.locale;
  document.title=orbitText(document.title);
  OrbitLocale.markup(document.body);
  const key='__ORBIT_BROWSER_AUDIO_KEY__';
  const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
  const buttons=[...document.querySelectorAll('[data-mode]')];
  const status=document.querySelector('#audio-status'),retry=document.querySelector('#retry');
  const format=OrbitVisualSignal,style={...format.frame(),hue:217,saturation:76,lite:true,time:0,history:[]};
  const features=new format.Features();
  let mode='waves',reader,last=0,lastHistory=0,heardAt=-Infinity,level=.13;
  let floating=null,cancelFrame=null;
  const pipButton=document.querySelector('#pip'),pipError=document.querySelector('.pip-error');
  const overlayButton=document.querySelector('#overlay');
  function onFloatChange(output){
    floating=output;lastFloatPaint=-Infinity;
    pipButton.disabled=Boolean(output?.transparent)||!pip.supported();
    overlayButton.disabled=Boolean(output&&!output.transparent)||!overlay.supported();
    pipButton.setAttribute('aria-pressed',String(Boolean(output&&!output.transparent)));
    overlayButton.setAttribute('aria-pressed',String(Boolean(output?.transparent)));
    pipButton.textContent=output&&!output.transparent?orbitText('Fechar Picture-in-Picture'):orbitText('Abrir Picture-in-Picture');
    overlayButton.textContent=output?.transparent?orbitText('Fechar janela transparente'):orbitText('Abrir janela transparente');
    cancelFrame?.();cancelFrame=null;
    updateVisibility();
  }
  function report(error){pipError.textContent=error.message;pipError.hidden=false;}
  const pip=OrbitPiP.create({size:()=>({width:360,height:240}),rate:()=>24,onChange:onFloatChange});
  const overlay=OrbitWindowsOverlay.create({
    key,getSettings:()=>({pipSize:'compact',pipCorner:'bottom-right',pipRemember:true,pipRate:'24'}),
    onChange:onFloatChange,onError:report
  });
  function toggle(windowControl,button){
    button.addEventListener('click',async()=>{
      pipError.hidden=true;button.disabled=true;
      try{await windowControl.toggle();}
      catch(error){report(error);}
      finally{onFloatChange(floating);}
    });
  }
  toggle(pip,pipButton);toggle(overlay,overlayButton);
  pipButton.disabled=!pip.supported();
  overlayButton.disabled=!overlay.supported();
  let lastFloatPaint=-Infinity;

  function paint(target,w,h){
    OrbitVisualModes.draw(target,w,h,mode,style);
    if(target===ctx)return;
    target.globalCompositeOperation='destination-over';
    if(floating.transparent){
      const radius=Math.min(w,h)*.46;
      const light=target.createRadialGradient(w/2,h/2,0,w/2,h/2,radius);
      light.addColorStop(0,'rgba(120,164,255,.14)');light.addColorStop(1,'rgba(120,164,255,0)');
      target.fillStyle=light;target.fillRect(w/2-radius,h/2-radius,radius*2,radius*2);
    }else {
      target.fillStyle='#101929';target.fillRect(0,0,w,h);
    }
    target.globalCompositeOperation='source-over';
  }
  function draw(){
    cancelFrame=null;
    if(document.hidden&&!floating)return;
    const now=performance.now();
    if(style.energy>.014||style.bass>.018)style.time+=Math.min(100,now-last)/1000*(.62+style.energy*.85+style.bass*.72);
    last=now;
    if(mode==='terrain'&&(now-lastHistory>75||!style.history.length)){
      const row=style.history.length<10?new Float32Array(format.bands):style.history.shift();
      row.set(style.bins);style.history.push(row);lastHistory=now;
    }
    if(!document.hidden&&ctx){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      paint(ctx,w,h);
    }
    if(floating&&now-lastFloatPaint>=1000/(floating.rate?.()||60)-1&&(!floating.ready||floating.ready(schedule))){
      lastFloatPaint=now;
      paint(floating.ctx,floating.canvas.width,floating.canvas.height);
      floating.present?.();
    }
  }
  function schedule(){
    if(cancelFrame||document.hidden&&!floating)return;
    const owner=floating?.window;
    if(owner){
      const id=owner.requestAnimationFrame(draw);
      cancelFrame=()=>owner.cancelAnimationFrame(id);
    }else if(document.hidden){
      const id=setTimeout(draw,33);
      cancelFrame=()=>clearTimeout(id);
    }else{
      const id=requestAnimationFrame(draw);
      cancelFrame=()=>cancelAnimationFrame(id);
    }
  }
  function showStatus(message){if(status.textContent!==message)status.textContent=message;}
  async function start(){
    if(reader||document.hidden&&!floating)return;
    const connection=new AbortController();
    reader=connection;retry.hidden=true;heardAt=-Infinity;
    showStatus(orbitText('Conectando à saída padrão do Windows…'));
    try{
      const samples=format.frame();
      features.reset();
      await OrbitWindowsAudio.read(key,connection.signal,packet=>{
        if(!format.decodeLive(packet,samples))return;
        features.update(samples,style,performance.now());
        level=Math.max(samples.energy,.10,level*.986);
        const gain=Math.min(4.8,1.05/level);
        style.energy=format.clamp(samples.energy*gain);
        style.bass=format.clamp(samples.bass*Math.sqrt(gain));
        for(let i=0;i<style.bins.length;i++)style.bins[i]=format.clamp(samples.bins[i]*Math.sqrt(gain));
        for(let i=0;i<style.wave.length;i++)style.wave[i]=format.clamp(samples.wave[i]*gain,-1,1);
        const now=performance.now();
        if(samples.energy>.004||samples.bass>.025)heardAt=now;
        showStatus(now-heardAt<850?orbitText('Reagindo ao áudio do Windows'):orbitText('Saída padrão sem som. Toque uma música no PC e confira a saída do Spotify.'));
        schedule();
      });
    }catch(error){
      if(!connection.signal.aborted){showStatus(error.message);retry.hidden=false;}
    }finally{if(reader===connection)reader=null;}
  }
  for(const button of buttons)button.addEventListener('click',()=>{
    mode=button.dataset.mode;style.history.length=0;
    for(const other of buttons)other.setAttribute('aria-pressed',String(other===button));
    schedule();
  });
  retry.addEventListener('click',start);
  window.addEventListener('resize',schedule);
  function updateVisibility(){
    if(document.hidden&&!floating){reader?.abort();reader=null;}
    else {start();schedule();}
  }
  document.addEventListener('visibilitychange',()=>{
    cancelFrame?.();cancelFrame=null;
    updateVisibility();
  });
  window.addEventListener('pagehide',()=>{overlay.destroy();pip.destroy();reader?.abort();cancelFrame?.();});
  schedule();start();
})();
