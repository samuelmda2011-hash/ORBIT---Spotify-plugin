/* Local companion client. Pairing token stays in memory. */
const OrbitConnection=(()=>{
  class ConnectionError extends Error {
    constructor(message,code,status) {
      super(message);
      this.code=code;
      this.status=status;
    }
  }

  class Client {
    constructor() {
      this.url='http://127.0.0.1:43821';
      this.requests=new Set();
      this.pairAttempt=0;
      this.token='';
      this.disposed=false;
      this.clearConnection();
    }

    clearConnection() {
      this.connected=false;
      this.ready=false;
      this.provider='';
      this.providerName=orbitText('IA');
      this.model='';
      this.piperReady=false;
    }

    async exchange(path,body,signal,token) {
      if(signal?.aborted||this.disposed)throw new DOMException(orbitText('Cancelado'),'AbortError');
      const abort=new AbortController();
      this.requests.add(abort);
      const onAbort=()=>abort.abort();
      signal?.addEventListener('abort',onAbort,{once:true});
      const duration={
        '/health':5500,'/chat':165000,'/setup/provider':1210000,
        '/setup/voices/install':715000,'/voices/download':150000
      }[path]||100000;
      const timeout=setTimeout(onAbort,duration);
      try {
        const response=await fetch(this.url+path,{
          method:body===undefined?'GET':'POST',
          headers:{Authorization:'Bearer '+token,...(body===undefined?{}:{'Content-Type':'application/json'})},
          body:body===undefined?undefined:JSON.stringify(body),
          signal:abort.signal,credentials:'omit',redirect:'error'
        });
        if(!response.ok) {
          const info=await response.json().catch(()=>null);
          const code=info?.code||(response.status===401?'INVALID_TOKEN':undefined);
          throw new ConnectionError(info?.error||orbitText('O Companion retornou HTTP ')+response.status+'.',code,response.status);
        }
        return path==='/speech'?await response.blob():await response.json();
      } catch(error) {
        if(signal?.aborted||this.disposed)throw new DOMException(orbitText('Cancelado'),'AbortError');
        if(abort.signal.aborted)throw new ConnectionError(orbitText('O Companion demorou demais para responder.'),'TIMEOUT');
        if(error instanceof TypeError)throw new ConnectionError(orbitText('O Companion ficou inacessível. Confira se Conectar-IA está aberto.'),'OFFLINE');
        if(error instanceof SyntaxError)throw new ConnectionError(orbitText('O Companion retornou uma resposta inválida.'),'INVALID_RESPONSE');
        throw error;
      } finally {
        clearTimeout(timeout);
        signal?.removeEventListener('abort',onAbort);
        this.requests.delete(abort);
      }
    }

    async request(path,body,signal) {
      if(signal?.aborted||this.disposed)throw new DOMException(orbitText('Cancelado'),'AbortError');
      if(!this.connected)await this.recover?.();
      const token=this.token;
      if(!this.connected||!token)throw new ConnectionError(orbitText('Conecte o Companion em Conexões ou abra Conectar-IA.'),'UNPAIRED');
      const selection=[this.provider,this.model];
      try {
        return await this.exchange(path,body,signal,token);
      } catch(error) {
        const rejected=error.code==='INVALID_TOKEN',offline=error.code==='OFFLINE';
        if((rejected||offline)&&this.token===token) {
          if(rejected)this.token='';
          this.clearConnection();
          this.onDisconnect?.(error);
        }
        if(!rejected)throw error;
        // Authentication is checked before the server reads or dispatches the operation.
        if(!this.connected)await this.recover?.();
        if(!this.connected||!this.token||this.token===token)throw error;
        if(path==='/chat'&&(selection[0]!==this.provider||selection[1]!==this.model)) {
          throw new ConnectionError(orbitText('A seleção da IA mudou. Confira Conexões e envie novamente.'),'PROVIDER_CHANGED',409);
        }
        return this.exchange(path,body,signal,this.token);
      }
    }

    async connect(value,signal) {
      const token=String(value||'').trim();
      if(!/^[A-Za-z0-9_-]{24,120}$/.test(token)) {
        throw new ConnectionError(orbitText('Cole o código de conexão mostrado no terminal.'),'INVALID_TOKEN');
      }
      const attempt=++this.pairAttempt;
      try {
        const info=await this.exchange('/health',undefined,signal,token);
        if(this.disposed||attempt!==this.pairAttempt)return null;
        if(info?.service!=='ORBIT')throw new ConnectionError(orbitText('A porta local não está respondendo como ORBIT.'),'INVALID_RESPONSE');
        this.token=token;
        this.connected=true;
        this.ready=info.ready===true||info.opencode===true;
        this.provider=info.provider||'';
        this.providerName=info.providerName||orbitText('IA');
        this.model=info.model||'';
        this.piperReady=info.piper===true;
        return info;
      } catch(error) {
        if(attempt===this.pairAttempt&&this.token===token) {
          if(error.code==='INVALID_TOKEN')this.token='';
          this.clearConnection();
          this.onDisconnect?.(error);
        }
        throw error;
      }
    }

    dispose() {
      this.disposed=true;
      for(const request of this.requests)request.abort();
      this.requests.clear();
      this.token='';
      this.clearConnection();
    }
  }
  return {Client,ConnectionError};
})();
