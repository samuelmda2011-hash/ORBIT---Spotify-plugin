import {spawn} from 'node:child_process';
import {access,mkdir,readdir} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import path from 'node:path';
import net from 'node:net';
import {setTimeout as delay} from 'node:timers/promises';
import {cliEnv,dataRoot,installCLI,runCLI,windows} from './dependencies.mjs';
import {runLocal} from './local-process.mjs';
import {checkOpenCode} from './discovery.mjs';

const work=path.join(dataRoot,'opencode-workspace');

async function desktopExecutables() {
  if(!windows||!process.env.APPDATA)return [];
  const directory=path.join(process.env.APPDATA,'ai.opencode.desktop','cli');
  const children=await readdir(directory,{withFileTypes:true}).catch(()=>[]);
  return children.filter(entry=>entry.isDirectory()).map(entry=>path.join(directory,entry.name,'opencode-cli.exe')).reverse();
}

function launch(program,args,env,cwd,visible=false) {
  if(windows&&(program==='codex'||program==='opencode')){
    // Args are selected by the Companion, not supplied by the browser or by a model.
    return spawn('cmd.exe',['/d','/c',program,...args],{env,cwd,windowsHide:!visible,detached:visible,stdio:'ignore'});
  }
  return spawn(program,args,{env,cwd,windowsHide:!visible,detached:visible,stdio:'ignore'});
}

function portIsFree(port){
  return new Promise(resolve=>{
    const socket=net.createServer();
    socket.once('error',()=>resolve(false));
    socket.listen(port,'127.0.0.1',()=>socket.close(()=>resolve(true)));
  });
}

export function createProviderTools() {
  let server,authWindow,recovery;
  async function locateOpenCode(signal) {
    for(const executable of ['opencode',...await desktopExecutables()]){
      try{
        if(executable!=='opencode')await access(executable);
        const result=executable==='opencode'?await runCLI(executable,['--version'],{env:cliEnv(),signal,timeout:5000}):
          await runLocal(executable,['--version'],{env:cliEnv(),signal,timeout:5000});
        if(result.code===0&&/\b2\.\d+\.\d+\b/.test(result.stdout))return executable;
      }catch{}
    }
    return null;
  }

  async function openCode(progress,signal){
    if(server?.child.exitCode===null&&server.child.signalCode===null&&!server.child.killed)return server.connection;
    progress('Procurando OpenCode v2');
    let program=await locateOpenCode(signal);
    if(!program){
      progress('Instalando o OpenCode v2');
      await installCLI('opencode',signal);
      program=await locateOpenCode(signal);
    }
    if(!program)throw new Error('O OpenCode v2 foi instalado mas não abriu.');
    const port=await portIsFree(4097)?4097:await portIsFree(4096)?4096:0;
    if(!port)throw new Error('As portas locais 4096 e 4097 estão ocupadas. Selecione um servidor detectado.');
    const url='http://127.0.0.1:'+port;
    const password=randomBytes(24).toString('base64url');
    const auth='Basic '+Buffer.from('opencode:'+password).toString('base64');
    await mkdir(work,{recursive:true});
    progress('Iniciando OpenCode local');
    const env={...cliEnv(),OPENCODE_PASSWORD:password};
    const child=launch(program,['serve','--hostname','127.0.0.1','--port',String(port)],env,work);
    let crashed=false;
    child.once('error',()=>{crashed=true;});
    const startup=AbortSignal.any([AbortSignal.timeout(25000),signal].filter(Boolean));
    try{
      while(!crashed&&child.exitCode===null){
        if((await checkOpenCode(url,auth,startup)).ready){
          server={child,program,env,connection:{url,auth}};
          return server.connection;
        }
        await delay(350,undefined,{signal:startup});
      }
      throw new Error('O OpenCode v2 iniciou mas não abriu o servidor local.');
    }catch(error){stopChild(child);throw error;}
  }

  function recoverOpenCode(signal) {
    if(recovery)return recovery;
    const bounded=signal?AbortSignal.any([signal,AbortSignal.timeout(30000)]):AbortSignal.timeout(30000);
    if(server){
      stopChild(server.child);
      server=null;
    }
    recovery=openCode(()=>{},bounded).finally(()=>{recovery=null;});
    return recovery;
  }

  async function codex(progress,signal){
    progress('Verificando login do Codex');
    const version=()=>runCLI('codex',['--version'],{env:cliEnv(),signal,timeout:6000}).catch(()=>null);
    if((await version())?.code!==0){
      progress('Instalando Codex CLI');
      await installCLI('codex',signal);
    }
    if((await version())?.code!==0)throw new Error('O Codex CLI não abriu após a instalação.');
    const status=await runCLI('codex',['login','status'],{env:cliEnv(),signal,timeout:6000});
    if(status.code===0)return {loginRequired:false};
    if(!authWindow||authWindow.exitCode!==null){
      authWindow=launch('codex',['login'],cliEnv(),undefined,true);
      authWindow.once('error',()=>{authWindow=null;});
      authWindow.unref();
    }
    progress('Autorize o Codex no navegador. O ORBIT aguarda o login.');
    const deadline=Date.now()+175000;
    while(Date.now()<deadline&&!signal?.aborted){
      await delay(3000,undefined,{signal});
      const state=await runCLI('codex',['login','status'],{env:cliEnv(),signal,timeout:6000}).catch(()=>null);
      if(state?.code===0)return {loginRequired:false};
      if(authWindow&&authWindow.exitCode!==null&&authWindow.exitCode!==0)break;
    }
    return {loginRequired:true};
  }

  async function openCodeLogin(signal){
    const program=server?.program||await locateOpenCode(signal);
    if(!program)throw new Error('Clique em Usar esta IA para preparar o OpenCode primeiro.');
    const session=server?.connection;
    await mkdir(work,{recursive:true});
    const child=launch(program,session?['--server',session.url]:[],server?.env||cliEnv(),work,true);
    child.once('error',()=>{});
    child.unref();
  }

  function stopChild(child){
    if(!child?.pid||child.exitCode!==null)return;
    if(windows){
      const killer=spawn('taskkill.exe',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,stdio:'ignore'});
      killer.once('error',()=>child.kill());
      killer.unref();
    }else child.kill();
  }

  return {openCode,recoverOpenCode,codex,openCodeLogin,dispose(){stopChild(server?.child);},managedURL(){return server?.connection.url;}};
}
