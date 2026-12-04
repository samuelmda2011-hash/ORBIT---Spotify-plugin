/* DockBar-style island: docks to the top, moves freely and detaches to a floating window. */
const OrbitIsland=(()=>{
  const KEY='orbit:island:v1';
  const PRESETS=[{dock:'top',x:.5,y:0},{dock:'top',x:.84,y:0},{dock:'top',x:.16,y:0},{dock:'float',x:.5,y:.74},{dock:'float',x:.9,y:.2},{dock:'float',x:.1,y:.2}];
  const mmss=ms=>{const s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
  function mount(app,{signal,visual,reduced,motion,native=null,auto=()=>true}){
    const island=app.querySelector('.orbit-island'),handle=island.querySelector('.island-handle');
    const canvas=island.querySelector('canvas'),sheet=island.querySelector('.island-sheet');
    const q=s=>island.querySelector(s),arts=island.querySelectorAll('img');
    const title=q('.island-title'),fill=q('.island-progress'),note=q('.dock-note');
    const C=OrbitCore,on=(el,name,fn)=>el.addEventListener(name,fn,{signal});
    let expanded=false,autoOpened=false,hideTimer,nativeBroken=false,latest={},drag=null,move=null,skipUntil=0,opening=null,visible=true,animation,pip=null,marker=null,bank=null,pos;
    const bar=()=>app.querySelector('.native-titlebar')?.offsetHeight||0;
    function load(){
      const v=C.safeRead(KEY,null);
      return v&&['top','float'].includes(v.dock)&&Number.isFinite(v.x)&&Number.isFinite(v.y)?{dock:v.dock,x:C.clamp(v.x,0,1),y:C.clamp(v.y,0,1)}:{...PRESETS[0]};
    }
    pos=load();
    function place(next=pos,save=false){
      if(pip)return;
      const w=app.clientWidth,h=app.clientHeight;if(!w||!h)return;
      const top0=bar(),box=island.getBoundingClientRect(),half=Math.min(box.width,w-16)/2,docked=next.dock==='top';
      const x=C.clamp(next.x*w,half+8,Math.max(half+8,w-half-8));
      const top=docked?top0:C.clamp(next.y*h,top0+8,Math.max(top0+8,h-42));
      island.dataset.dock=docked?'top':'float';
      island.dataset.flip=String(!docked&&top>h*.5);
      island.style.setProperty('--ix',x+'px');island.style.setProperty('--iy',top+'px');island.style.setProperty('--ib',(h-top-34)+'px');
      pos={dock:island.dataset.dock,x:x/w,y:top/h};
      if(save)C.safeWrite(KEY,pos);
    }
    function begin(id,sx,sy,target){
      const r=island.getBoundingClientRect();
      move={id,sx,sy,dx:sx-(r.left+r.width/2),dy:sy-r.top,a:app.getBoundingClientRect(),moved:false};
      target.setPointerCapture?.(id);
    }
    function track(e){
      if(!move||move.id!==e.pointerId)return false;
      if(!move.moved&&Math.hypot(e.clientX-move.sx,e.clientY-move.sy)<6)return true;
      move.moved=true;island.dataset.moving='true';
      // If dragged outside the app window, detach to a floating window so it can move to other monitors.
      const outX=e.clientX<move.a.left-24||e.clientX>move.a.right+24;
      const outY=e.clientY<move.a.top-24||e.clientY>move.a.bottom+24;
      if((outX||outY)&&!pip&&!(nativeReady()&&native.active())){
        end(e);detach();return true;
      }
      const x=(e.clientX-move.a.left-move.dx)/move.a.width,top=e.clientY-move.a.top-move.dy;
      place({dock:top<bar()+26?'top':'float',x:Math.abs(x-.5)<.03?.5:x,y:top/move.a.height});
      return true;
    }
    function end(e){
      if(!move||move.id!==e.pointerId)return false;
      const moved=move.moved;move=null;delete island.dataset.moving;
      if(moved){skipUntil=performance.now()+300;C.safeWrite(KEY,pos);}
      return moved;
    }
    function nudge(e){
      const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(!e.altKey||!(k||e.key==='Home'))return false;
      e.preventDefault();
      const w=app.clientWidth,h=app.clientHeight;
      if(!k)place(PRESETS[0],true);
      else{const top=pos.y*h+k[1]*24;place({dock:top<bar()+26?'top':'float',x:pos.x+k[0]*24/w,y:top/h},true);}
      return true;
    }
    function show(value,animate=true){
      const focused=handle.matches(':focus');
      expanded=value;animation?.cancel();
      island.dataset.expanded=String(value);handle.setAttribute('aria-expanded',String(value));
      island.style.removeProperty('--pull');sheet.hidden=!value;
      if(value&&animate&&!reduced.matches&&motion()&&sheet.animate){
        const up=island.dataset.flip==='true'?1:-1;
        animation=sheet.animate([
          {transform:`translateY(${up*24}px) scale(.94,.77)`,opacity:.35},
          {transform:`translateY(${-up*3}px) scale(1.012,1.015)`,opacity:1,offset:.7},
          {transform:'none',opacity:1}
        ],{duration:315,easing:'cubic-bezier(.19,.74,.3,1)'});
      }
      if(value&&visible){
        if(!opening){try{const ctx=canvas.getContext('2d');if(ctx)opening={canvas,ctx,transparent:true};}catch{}}
        visual.setIsland(opening);
      }else visual.setIsland(null);
      if(value&&focused)requestAnimationFrame(()=>q('.dock-grab').focus({preventScroll:true}));
      tick();requestAnimationFrame(()=>place());
    }
    const dateEl=q('.dock-date'),timeEl=q('.dock-time');
    function tick(){
      const d=new Date(),lang=document.documentElement.lang||undefined;
      dateEl.textContent=d.toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'short'});
      timeEl.textContent=d.toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit'});
    }
    const flash=text=>{note.textContent=text;clearTimeout(flash.t);flash.t=setTimeout(()=>{note.textContent='';},2800);};
    // Buttons that leave the app tree lose delegated clicks, so hidden twins inside the app receive them.
    function relay(kind,name){
      if(!bank){bank=document.createElement('div');bank.hidden=true;}
      if(!bank.isConnected)app.append(bank);
      let twin=[...bank.children].find(c=>c.dataset[kind]===name);
      if(!twin){twin=document.createElement('button');twin.type='button';twin.dataset[kind]=name;bank.append(twin);}
      twin.click();
    }
    const pipApi=()=>window.documentPictureInPicture;
    // The Windows island is a separate window: it stays when Spotify is minimized and moves to any screen.
    const nativeReady=()=>Boolean(native?.supported())&&!nativeBroken;
    async function toggleNative(){
      try{await native.toggle();return true;}
      catch(error){nativeBroken=true;flash(error.message);return false;}
    }
    async function detach(){
      if(pip){pip.close();return;}
      if(nativeReady()&&await toggleNative())return;
      if(typeof pipApi()?.requestWindow!=='function'){relay('cmd','pip');flash(orbitText('Abrindo a janela flutuante.'));return;}
      try{
        const win=await pipApi().requestWindow({width:Math.min(680,screen.availWidth-40),height:184});
        for(const s of app.getRootNode().querySelectorAll('style'))win.document.head.append(s.cloneNode(true));
        const wrap=win.document.createElement('div');
        wrap.className=app.className;wrap.style.cssText=app.style.cssText;
        Object.assign(wrap.dataset,app.dataset,{detached:'true'});
        for(const k of ['window','visible','lyricsFull'])delete wrap.dataset[k];
        win.document.title='ORBIT';win.document.body.style.margin='0';win.document.body.append(wrap);
        marker=document.createComment('orbit-island');island.before(marker);
        wrap.append(island);
        pip=win;island.dataset.detached='true';
        q('.island-detach').setAttribute('aria-pressed','true');
        q('.island-screen').hidden=typeof window.getScreenDetails!=='function';
        show(true,false);
        win.document.addEventListener('click',e=>{
          const b=e.target.closest('button[data-island-action],button[data-cmd]');
          if(b){e.preventDefault();b.dataset.islandAction?relay('islandAction',b.dataset.islandAction):relay('cmd',b.dataset.cmd);}
        });
        win.addEventListener('pagehide',reattach,{once:true});
        // Allow moving the PiP window to another monitor via drag or the screen button.
        // Keep the window alive by preventing accidental close on focus loss.
        win.addEventListener('blur',()=>{/* do not close on blur — allow dragging to other monitors */});
      }catch{flash(orbitText('Não foi possível abrir outra tela.'));}
    }
    function reattach(){
      if(!pip)return;
      pip=null;
      if(marker?.parentNode){marker.parentNode.insertBefore(island,marker);marker.remove();}else app.prepend(island);
      marker=null;delete island.dataset.detached;
      q('.island-detach').setAttribute('aria-pressed','false');q('.island-screen').hidden=!(nativeReady()||typeof window.getScreenDetails==='function');
      show(false,false);place();
    }
    on(q('.island-detach'),'click',detach);
    function visibility(){
      clearTimeout(hideTimer);
      hideTimer=setTimeout(async()=>{
        if(!auto())return;
        if(document.hidden){
          // Priority: native island window > PiP detach > do nothing
          if(nativeReady()&&!native.active()&&latest.title){
            if(await toggleNative())autoOpened=true;
          }else if(!nativeReady()&&!pip&&latest.title){
            // Fallback: detach to PiP so the island survives a minimized Spotify window
            try{await detach();autoOpened=true;}catch{}
          }
        }else if(autoOpened){
          if(native?.active()){autoOpened=false;native.toggle().catch(()=>{});}
          else if(pip){autoOpened=false;reattach();}
        }
      },document.hidden?450:250);
    }
    document.addEventListener('visibilitychange',visibility,{signal});
    on(q('.island-screen'),'click',async()=>{
      try{
        if(nativeReady()){
          if(!native.active())await toggleNative();
          if(native.active()&&await native.nextScreen?.())return;
        }
        const d=await window.getScreenDetails(),list=d.screens;
        if(!pip||list.length<2)throw new Error('single');
        const next=list[(Math.max(0,list.indexOf(d.currentScreen))+1)%list.length];
        pip.moveTo(Math.round(next.availLeft+(next.availWidth-pip.outerWidth)/2),Math.round(next.availTop+24));
      }catch{flash(orbitText('Arraste a janela para outra tela.'));}
    });
    if(nativeReady()||typeof window.getScreenDetails==='function')q('.island-screen').hidden=false;
    on(q('.island-place'),'click',()=>{
      const i=PRESETS.findIndex(p=>p.dock===pos.dock&&Math.abs(p.x-pos.x)<.05&&Math.abs(p.y-pos.y)<.05);
      place(PRESETS[(i+1)%PRESETS.length],true);
    });
    on(q('.dock-grab'),'click',()=>{show(false);handle.focus();});
    on(handle,'click',()=>{if(performance.now()<skipUntil)return;show(!expanded);});
    on(handle,'pointerdown',e=>{
      if(e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,pull:false};
      handle.setPointerCapture?.(e.pointerId);
    });
    on(handle,'pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!move&&!drag.pull&&Math.hypot(dx,dy)>8){if(Math.abs(dx)>Math.abs(dy)*1.2)begin(drag.id,drag.x,drag.y,handle);else drag.pull=true;}
      if(move){track(e);return;}
      if(drag.pull){
        const amount=expanded?Math.min(0,Math.max(-32,dy)):Math.max(0,Math.min(64,dy));
        if(!reduced.matches&&motion())island.style.setProperty('--pull',amount+'px');
      }
    });
    on(handle,'pointerup',e=>{
      if(drag?.id!==e.pointerId)return;
      const dy=e.clientY-drag.y,moved=end(e);drag=null;
      island.style.removeProperty('--pull');
      if(moved||Math.abs(dy)<=12)return;
      skipUntil=performance.now()+300;
      const up=island.dataset.flip==='true',open=up?dy<-24:dy>24,close=up?dy>24:dy<-24;
      if(open&&!expanded)show(true);else if(close&&expanded)show(false);
    });
    for(const name of ['pointercancel','lostpointercapture'])on(handle,name,e=>{end(e);drag=null;island.style.removeProperty('--pull');});
    on(handle,'keydown',e=>{
      if(nudge(e))return;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();show(e.key==='ArrowDown');}
    });
    const grip=q('.island-move');
    on(grip,'pointerdown',e=>{if(e.button===0)begin(e.pointerId,e.clientX,e.clientY,grip);});
    on(grip,'pointermove',track);
    for(const name of ['pointerup','pointercancel','lostpointercapture'])on(grip,name,end);
    on(grip,'keydown',nudge);
    const clock=setInterval(tick,15000),resize=typeof ResizeObserver==='function'?new ResizeObserver(()=>place()):null;
    resize?.observe(app);
    signal.addEventListener('abort',()=>{clearInterval(clock);clearTimeout(hideTimer);resize?.disconnect();pip?.close();native?.destroy();},{once:true});
    place();tick();
    return {
      paint(state){
        latest=state;native?.update(state);
        const name=state.title||orbitText('Visualizador'),cover=C.coverURL(state.cover);
        const duration=Number(state.duration)||0,played=Number(state.progress)||0;
        // Spotify reports progress often; rewriting identical text would restyle the page every time.
        const put=(el,value)=>{if(el.textContent!==value)el.textContent=value;};
        put(title,name);put(q('.dock-title'),name);put(q('.dock-artist'),state.artist||'');
        for(const art of arts)if(art.getAttribute('src')!==cover)art.src=cover;
        fill.style.setProperty('--played',(C.clamp(played/Math.max(1,duration),0,1,0)*100)+'%');
        put(q('.t-now'),mmss(played));put(q('.t-end'),duration?mmss(duration):'--:--');
      },
      playing(value){island.dataset.playing=String(Boolean(value));},
      nativeChanged(active){
        island.dataset.native=String(active);
        q('.island-detach').setAttribute('aria-pressed',String(active||Boolean(pip)));
        q('.island-screen').hidden=!(active||nativeReady()||(pip&&typeof window.getScreenDetails==='function'));
        if(!active)autoOpened=false;
        else if(expanded&&app.dataset.window!=='minimized')show(false,false);
      },
      async toggleNative(){if(nativeReady())return toggleNative();flash(orbitText('A ilha do Windows precisa do áudio do ORBIT. Rode Instalar-ORBIT.cmd.'));return false;},
      collapse(){if(pip||!expanded)return false;show(false);handle.focus();return true;},
      open(){show(true);q('.dock-grab').focus({preventScroll:true});},
      visible(value){visible=value;if(!value)show(false,false);}
    };
  }
  return {mount};
})();
