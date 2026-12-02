/* Browser-managed floating surface with a canvas-to-video fallback. */
const OrbitPiP=(()=>{
  'use strict';
  function create({size,onChange,rate}){
    let session=null,disposed=false;
    const message=orbitText('Picture-in-Picture indisponível nesta janela.');
    const doc=()=>window.documentPictureInPicture;
    const videoAvailable=()=>document.pictureInPictureEnabled&&typeof HTMLVideoElement.prototype.requestPictureInPicture==='function';
    const supported=()=>typeof doc()?.requestWindow==='function'||videoAvailable();
    const frameRate=()=>Math.max(1,Math.min(60,Number(rate?.())||24));

    function clear(current){
      if(session!==current)return;
      session=null;
      if(current.window&&!current.window.closed)current.window.close();
      if(current.video){
        if(document.pictureInPictureElement===current.video)document.exitPictureInPicture?.().catch(()=>{});
        current.video.pause();
        current.video.srcObject=null;
        current.video.remove();
      }
      current.stream?.getTracks().forEach(track=>track.stop());
      onChange(null);
    }

    async function open(){
      if(!supported()||disposed)throw new Error(message);
      if(session)return;
      const {width,height}=size(),canvas=document.createElement('canvas');
      canvas.width=width;canvas.height=height;
      canvas.setAttribute('aria-label',orbitText('Visualizador flutuante do ORBIT'));
      const ctx=canvas.getContext('2d');
      if(!ctx)throw new Error(message);
      ctx.fillStyle='#101312';ctx.fillRect(0,0,width,height);
      const current={canvas,ctx,window:null,video:null,stream:null,rate:frameRate};
      session=current;
      try{
        if(typeof doc()?.requestWindow==='function'){
          try{
            const pipWindow=await doc().requestWindow({width,height});
            if(session!==current){pipWindow.close();return;}
            current.window=pipWindow;
            pipWindow.document.title=orbitText('ORBIT · Visualizador');
            pipWindow.document.body.style.cssText='margin:0;display:grid;place-items:center;min-height:100vh;background:#080a0a;';
            canvas.style.cssText='display:block;width:100%;height:100vh;object-fit:contain;';
            pipWindow.document.body.append(canvas);
            pipWindow.addEventListener('pagehide',()=>clear(current),{once:true});
            onChange(current);
            return;
          }catch(error){if(!videoAvailable())throw error;}
        }
        if(session!==current)return;
        if(!videoAvailable()||typeof canvas.captureStream!=='function'||document.pictureInPictureElement)throw new Error(message);
        const video=document.createElement('video');
        current.video=video;
        current.stream=canvas.captureStream(frameRate());
        video.muted=true;video.playsInline=true;
        video.setAttribute('aria-hidden','true');
        video.style.cssText='position:fixed;width:1px;height:1px;pointer-events:none;opacity:0;';
        video.srcObject=current.stream;
        document.body.append(video);
        video.addEventListener('leavepictureinpicture',()=>clear(current),{once:true});
        // Paint again after creating the stream to give the video its first frame.
        ctx.fillRect(0,0,width,height);
        await video.play();
        if(session!==current)return;
        await video.requestPictureInPicture();
        if(session!==current){
          if(document.pictureInPictureElement===video)await document.exitPictureInPicture();
          return;
        }
        onChange(current);
      }catch{
        if(session!==current)return;
        clear(current);
        throw new Error(message);
      }
    }

    return {
      supported,
      active:()=>Boolean(session),
      toggle:()=>session?(clear(session),Promise.resolve()):open(),
      destroy(){disposed=true;if(session)clear(session);}
    };
  }

  return {create};
})();
