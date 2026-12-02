/* The island drawn into its own Windows window: it outlives a minimized Spotify and can sit on any screen. */
const OrbitIslandWindow=(()=>{
  'use strict';
  const base='http://127.0.0.1:43822/v1/overlay/';
  const W=392,H=92,CY=45,BAR={x:88,y:64,w:152,h:12};
  const targets=[
    {id:'back',x:244,y:26,w:36,h:38},{id:'toggle',x:284,y:22,w:40,h:46},
    {id:'next',x:326,y:26,w:34,h:38},{id:'close',x:362,y:10,w:24,h:24}
  ];
  const offline=()=>orbitText('A ilha do Windows não está disponível. Rode Instalar-ORBIT.cmd para atualizar o áudio do ORBIT.');
  const gone=()=>Object.assign(new Error('gone'),{gone:true});
  const inside=(t,x,y)=>x>=t.x&&x<=t.x+t.w&&y>=t.y&&y<=t.y+t.h;

  function round(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function clip(ctx,text,width){
    if(ctx.measureText(text).width<=width)return text;
    let end=text.length;
    while(end>1&&ctx.measureText(text.slice(0,end)+'…').width>width)end--;
    return text.slice(0,end).trimEnd()+'…';
  }
  function draw(ctx,state,cover,accent){
    ctx.clearRect(0,0,W,H);
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=14;ctx.shadowOffsetY=3;
    round(ctx,6,6,W-12,H-14,30);ctx.fillStyle='rgba(10,12,11,.97)';ctx.fill();
    ctx.restore();
    round(ctx,6.5,6.5,W-13,H-15,30);ctx.strokeStyle='rgba(255,255,255,.09)';ctx.lineWidth=1;ctx.stroke();
    // Cover
    ctx.save();round(ctx,20,17,56,56,14);ctx.clip();
    if(cover){
      const side=Math.min(cover.naturalWidth,cover.naturalHeight)||56;
      ctx.drawImage(cover,(cover.naturalWidth-side)/2,(cover.naturalHeight-side)/2,side,side,20,17,56,56);
    }else{
      ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(20,17,56,56);
      ctx.fillStyle='rgba(255,255,255,.5)';ctx.font='24px "Segoe UI Symbol",system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('♪',48,46);
    }
    ctx.restore();
    // Text
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
    ctx.font='600 15px "Segoe UI",system-ui,sans-serif';ctx.fillStyle='#f3f6f1';
    ctx.fillText(clip(ctx,state.title||orbitText('Nada tocando'),BAR.w),88,36);
    ctx.font='12px "Segoe UI",system-ui,sans-serif';ctx.fillStyle='rgba(243,246,241,.62)';
    ctx.fillText(clip(ctx,state.artist||'',BAR.w),88,54);
    // Progress
    const ratio=Math.max(0,Math.min(1,(Number(state.progress)||0)/Math.max(1,Number(state.duration)||0)));
    round(ctx,BAR.x,BAR.y+4,BAR.w,4,2);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fill();
    if(ratio>0){round(ctx,BAR.x,BAR.y+4,Math.max(4,BAR.w*ratio),4,2);ctx.fillStyle=accent;ctx.fill();}
    // Controls
    ctx.fillStyle='#f3f6f1';
    const skip=(cx,dir)=>{
      ctx.beginPath();ctx.moveTo(cx-dir*7,CY-8);ctx.lineTo(cx-dir*7,CY+8);ctx.lineTo(cx+dir*6,CY);ctx.closePath();ctx.fill();
      ctx.fillRect(cx+dir*8-1,CY-8,2,16);
    };
    skip(262,-1);skip(343,1);
    ctx.beginPath();ctx.arc(304,CY,19,0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();
    ctx.fillStyle='#0b0d0c';
    if(state.playing){ctx.fillRect(298,CY-8,4,16);ctx.fillRect(306,CY-8,4,16);}
    else{ctx.beginPath();ctx.moveTo(299,CY-9);ctx.lineTo(299,CY+9);ctx.lineTo(312,CY);ctx.closePath();ctx.fill();}
    ctx.strokeStyle='rgba(243,246,241,.55)';ctx.lineWidth=1.6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(369,17);ctx.lineTo(379,27);ctx.moveTo(379,17);ctx.lineTo(369,27);ctx.stroke();
  }

  function create({key,control,seek,accent,onChange,onError}){
    let live=null,disposed=false,latest={},cover={url:'',image:null};
    const credential=typeof key==='string'&&/^[A-Za-z0-9_-]{43}$/.test(key);

    function request(path,{signal,body,method='POST',keepalive=false}={}){
      const headers={Authorization:'Bearer '+key};
      if(body)headers['Content-Type']='application/octet-stream';
      return fetch(base+path,{method,headers,body,signal,keepalive,cache:'no-store',credentials:'omit',redirect:'error'});
    }
    function close(session,sendStop=true){
      if(live!==session)return;
      live=null;
      session.controller.abort();
      if(sendStop&&session.started)request('stop/'+session.id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});
      onChange(false);
    }
    function loadCover(url){
      if(cover.url===url)return;
      cover={url,image:null};
      if(!url)return;
      const image=new Image(),mine=cover;
      image.crossOrigin='anonymous';image.referrerPolicy='no-referrer';
      image.onload=()=>{if(cover===mine){mine.image=image;if(live){live.dirty=true;live.poller?.abort();}}};
      image.src=url;
    }
    async function frame(session){
      const state=latest,color=accent()||'#d9f99b';
      loadCover(OrbitCore.coverURL(state.cover)===OrbitCore.FALLBACK?'':OrbitCore.coverURL(state.cover));
      const signature=[state.title,state.artist,cover.url,Boolean(cover.image),Boolean(state.playing),Math.floor((Number(state.progress)||0)/1000),Math.round((Number(state.duration)||0)/1000),color].join('|');
      if(signature===session.signature)return;
      session.signature=signature;
      draw(session.ctx,state,cover.image,color);
      const pixels=session.ctx.getImageData(0,0,W,H).data;
      const response=await request('frame/'+session.id,{body:pixels,signal:AbortSignal.any([session.controller.signal,AbortSignal.timeout(1800)])});
      if(response.status===410)throw gone();
      if(!response.ok)throw new Error('frame');
    }
    // The server holds this request until a click arrives or about a second passes, so it also keeps the window alive.
    async function listen(session){
      if(session.dirty){session.dirty=false;return [];}
      session.poller=new AbortController();
      let response;
      try{
        response=await request('events/'+session.id,{method:'GET',signal:AbortSignal.any([session.controller.signal,session.poller.signal,AbortSignal.timeout(8000)])});
      }catch(error){
        if(live!==session||session.controller.signal.aborted)return [];
        if(session.poller.signal.aborted)return [];
        throw error;
      }
      if(response.status===410)throw gone();
      if(!response.ok)throw new Error('events');
      const list=await response.json();
      return Array.isArray(list)?list:[];
    }
    function act(event){
      if(event?.t!=='click'||!Number.isFinite(event.x)||!Number.isFinite(event.y))return;
      if(event.y>=BAR.y-4&&event.y<=BAR.y+BAR.h&&event.x>=BAR.x&&event.x<=BAR.x+BAR.w&&latest.duration){
        Promise.resolve(seek?.(Math.round((event.x-BAR.x)/BAR.w*latest.duration))).catch(()=>{});
        return;
      }
      const hit=targets.find(t=>inside(t,event.x,event.y));
      if(!hit)return;
      if(hit.id==='close'){if(live)close(live);return;}
      Promise.resolve(control(hit.id)).catch(()=>{});
    }
    async function run(session){
      let failures=0;
      while(live===session){
        try{
          await frame(session);
          const events=await listen(session);
          failures=0;
          if(live!==session)return;
          events.forEach(act);
        }catch(error){
          if(live!==session)return;
          if(error?.gone){close(session,false);return;}
          if(++failures>=6){close(session);onError(new Error(offline()));return;}
          await new Promise(resolve=>setTimeout(resolve,400));
        }
      }
    }
    async function open(){
      if(!credential||disposed)throw new Error(offline());
      const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(W,H):document.createElement('canvas');
      canvas.width=W;canvas.height=H;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      if(!ctx)throw new Error(offline());
      const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
      const session={id,controller:new AbortController(),started:false,ctx,signature:'',poller:null,dirty:false};
      live=session;
      try{
        const response=await request(['start',id,W,H,'top-center','1','island'].join('/'),{signal:AbortSignal.timeout(1900)});
        if(!response.ok)throw new Error('start');
        session.started=true;
        if(live!==session){request('stop/'+id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});return;}
      }catch{
        if(live===session){live=null;session.controller.abort();}
        throw new Error(offline());
      }
      onChange(true);
      run(session);
    }
    return {
      supported:()=>credential,
      active:()=>Boolean(live),
      toggle:()=>live?(close(live),Promise.resolve()):open(),
      async nextScreen(){
        if(!live)return false;
        const response=await request('screen/'+live.id,{signal:AbortSignal.timeout(1900)});
        return response.ok;
      },
      update(state){latest=state||{};if(live){live.dirty=true;live.poller?.abort();}},
      destroy(){disposed=true;if(live)close(live);}
    };
  }
  return {create};
})();
