/* Send only the canvas pixels to the installed Windows audio process. */
const OrbitWindowsOverlay=(()=>{
  const base='http://127.0.0.1:43822/v1/overlay/';
  const offline=orbitText('Janela do Windows indisponível. Rode Instalar-ORBIT.cmd para atualizar o processo de áudio.');
  const sizes={compact:{width:296,height:250},roomy:{width:400,height:320},large:{width:520,height:400}};

  function create({key,getSettings,onChange,onError}){
    let live=null,disposed=false;
    const credential=typeof key==='string'&&/^[A-Za-z0-9_-]{43}$/.test(key);

    function request(path,options={}){
      const {signal,body,keepalive=false,method='POST'}=options;
      const headers={Authorization:'Bearer '+key};
      if(body)headers['Content-Type']='application/octet-stream';
      return fetch(base+path,{
        method,headers,body,signal,keepalive,cache:'no-store',credentials:'omit',redirect:'error'
      });
    }

    function close(session,sendStop=true){
      if(live!==session)return;
      live=null;
      clearTimeout(session.timer);
      session.controller.abort();
      if(sendStop&&session.started){
        request('stop/'+session.id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});
      }
      onChange(null);
    }

    function fail(session,error){
      if(live!==session)return;
      close(session);
      onError(error);
    }

    function ping(session){
      if(live!==session)return;
      clearTimeout(session.timer);
      session.timer=setTimeout(async()=>{
        if(live!==session)return;
        try{
          const response=await request('status/'+session.id,{
            method:'GET',signal:AbortSignal.any([session.controller.signal,AbortSignal.timeout(1600)])
          });
          if(response.status===410){close(session,false);return;}
          if(!response.ok)throw new Error(offline);
          ping(session);
        }catch{fail(session,new Error(offline));}
      },1600);
    }

    async function present(session){
      if(live!==session||session.sending)return;
      session.sending=true;
      try{
        const {canvas,ctx}=session.output;
        const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
        const response=await request('frame/'+session.id,{
          body:pixels,signal:AbortSignal.any([session.controller.signal,AbortSignal.timeout(1800)])
        });
        if(response.status===410){close(session,false);return;}
        if(!response.ok)throw new Error(offline);
        ping(session);
      }catch{fail(session,new Error(offline));}
      finally{
        session.sending=false;
        const repaint=session.repaint;
        session.repaint=null;
        if(live===session)repaint?.();
      }
    }

    async function open(){
      if(!credential||disposed)throw new Error(offline);
      const settings=getSettings();
      const {width,height}=sizes[settings.pipSize]||sizes.compact;
      // An offscreen surface avoids a second DOM canvas while keeping the same pixels.
      const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(width,height):document.createElement('canvas');
      canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      if(!ctx)throw new Error(offline);
      const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),byte=>byte.toString(16).padStart(2,'0')).join('');
      const session={id,controller:new AbortController(),started:false,sending:false,repaint:null,timer:0};
      session.output={
        canvas,ctx,transparent:true,rate:()=>Number(getSettings().pipRate),present:()=>present(session),
        ready(repaint){
          if(live!==session)return false;
          if(!session.sending)return true;
          session.repaint=repaint;
          return false;
        }
      };
      live=session;
      try{
        const path=['start',id,width,height,settings.pipCorner,settings.pipRemember?'1':'0'].join('/');
        // Once start succeeds, an overlapping close can release this exact window.
        const response=await request(path,{signal:AbortSignal.timeout(1900)});
        if(!response.ok)throw new Error(offline);
        session.started=true;
        if(live!==session){
          request('stop/'+id,{keepalive:true,signal:AbortSignal.timeout(1500)}).catch(()=>{});
          return;
        }
        onChange(session.output);
        ping(session);
      }catch{
        if(live!==session)return;
        close(session);
        throw new Error(offline);
      }
    }

    return {
      supported:()=>credential,
      active:()=>Boolean(live),
      toggle:()=>live?(close(live),Promise.resolve()):open(),
      destroy(){disposed=true;if(live)close(live);}
    };
  }

  return {create};
})();
