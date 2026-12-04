/* The Windows audio process is independent of Companion and uses its own local key. */
const OrbitWindowsAudio=(()=>{
  const base='http://127.0.0.1:43822';
  async function read(key,signal,onFrame,lite=()=>true,away=()=>false){
    if(!/^[A-Za-z0-9_-]{43}$/.test(key||''))throw new Error(orbitText('Rode Instalar-ORBIT.cmd para preparar o áudio do Windows.'));
    const headers={Authorization:'Bearer '+key};
    let heard=-Infinity;
    while(!signal.aborted){
      const clock=performance.now();
      let response;
      try{
        const timeout=AbortSignal.any([signal,AbortSignal.timeout(1800)]);
        response=await fetch(base+'/v1/frame',{headers,signal:timeout,cache:'no-store',credentials:'omit',redirect:'error'});
      }catch(error){
        if(signal.aborted)return;
        throw new Error(orbitText('Áudio do ORBIT offline. Abra Ativar-Audio.cmd e tente reconectar.'));
      }
      if(response.status===401)throw new Error(orbitText('A chave de áudio mudou. Rode Instalar-ORBIT.cmd outra vez.'));
      if(!response.ok)throw new Error(orbitText('O áudio do ORBIT não respondeu corretamente.'));
      const packet=await response.json();
      if(signal.aborted)return;
      if(packet.error)throw new Error(packet.error);
      if(packet.status!=='starting'){
        if(packet.energy>.004||packet.bass>.025)heard=clock;
        onFrame(packet);
      }
      const wanted=packet.status==='starting'||clock-heard>700?96:lite()?54:42;
      // Drawing is capped at 15 fps while another window has focus, so ask no faster than that.
      const cadence=away()?Math.max(66,wanted):wanted;
      const delay=Math.max(15,cadence-(performance.now()-clock));
      await new Promise(resolve=>{
        function done(){clearTimeout(timer);signal.removeEventListener('abort',done);resolve();}
        const timer=setTimeout(done,delay);
        signal.addEventListener('abort',done,{once:true});
        if(signal.aborted)done();
      });
    }
  }
  return {read};
})();
