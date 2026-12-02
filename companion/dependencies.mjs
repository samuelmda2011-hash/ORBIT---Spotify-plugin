import {createWriteStream} from 'node:fs';
import {access,mkdir,mkdtemp,readdir,rename,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {homedir} from 'node:os';
import path from 'node:path';
import {Readable,Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {runLocal} from './local-process.mjs';

export const windows=process.platform==='win32';
export const dataRoot=path.join(windows?(process.env.LOCALAPPDATA||homedir()):homedir(),windows?'ORBIT':'.orbit');
export const hasFile = value => access(value).then(()=>true,()=>false);
const runtime=path.join(dataRoot,'runtime');
const cliDir=path.join(runtime,'cli');
const npmCLI=path.join(path.dirname(process.execPath),'node_modules','npm','bin','npm-cli.js');

export function privateEnv({includeCLI=true}={}) {
  const env=Object.fromEntries(Object.entries(process.env).filter(([name])=>!/(?:token|key|password|secret|authorization|cookie)/i.test(name)));
  const key=Object.keys(env).find(name=>name.toLowerCase()==='path')||'PATH';
  env[key]=[...(includeCLI?[path.join(cliDir,'node_modules','.bin')]:[]),path.dirname(process.execPath),env[key]].filter(Boolean).join(path.delimiter);
  return env;
}

export async function downloadAsset({url,dest,maxBytes,sha256,signal,progress}) {
  if(new URL(url).protocol!=='https:')throw new Error('A origem do download deve usar HTTPS.');
  const response=await fetch(url,{signal});
  const expected=Number(response.headers.get('content-length'));
  if(!response.ok||!response.body||expected>maxBytes)throw new Error('O arquivo não está disponível para download.');
  let bytes=0;
  const hash=createHash('sha256');
  const guard=new Transform({transform(chunk,_,callback){
    bytes+=chunk.length;
    if(bytes>maxBytes)return callback(new Error('O arquivo passou do tamanho esperado.'));
    hash.update(chunk);
    progress?.(bytes,expected||null);
    callback(null,chunk);
  }});
  await pipeline(Readable.fromWeb(response.body),guard,createWriteStream(dest,{flags:'wx'}),{signal});
  if(!bytes||sha256&&hash.digest('hex')!==sha256.toLowerCase())throw new Error('O arquivo não passou na verificação de integridade.');
}

async function unpackWindowsZip(zip,dest,signal) {
  const script=String.raw`$ErrorActionPreference='Stop'
    Expand-Archive -LiteralPath $env:ORBIT_EXTRACT_FILE -DestinationPath $env:ORBIT_EXTRACT_DEST -Force`;
  const command=await runLocal('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],{
    env:{...privateEnv(),ORBIT_EXTRACT_FILE:zip,ORBIT_EXTRACT_DEST:dest},signal,timeout:120000
  });
  if(command.code!==0)throw new Error('Não consegui extrair a dependência automática.');
}

const uvRelease={repo:'astral-sh/uv',tag:'0.13.10',asset:'uv-x86_64-pc-windows-msvc.zip'};
const llamaRelease={repo:'ggml-org/llama.cpp',tag:'b11865',asset:'llama-b11865-bin-win-cpu-x64.zip',sha256:'06be7290f2e86aec5e86bdc8afda50c211163b30c89d3e01726bfb3fc32552a4'};
const assetURL=release=>'https://github.com/'+release.repo+'/releases/download/'+release.tag+'/'+release.asset;

async function releaseHash(release,signal) {
  if(release.sha256)return release.sha256;
  const url='https://api.github.com/repos/'+release.repo+'/releases/tags/'+release.tag;
  const response=await fetch(url,{signal,redirect:'error',headers:{Accept:'application/vnd.github+json'}});
  if(!response.ok)throw new Error('Não consegui verificar a versão da dependência no GitHub.');
  const metadata=await response.json();
  const file=metadata.assets?.find(asset=>asset.name===release.asset);
  const match=/^sha256:([a-f0-9]{64})$/i.exec(file?.digest||'');
  if(!match||file.browser_download_url!==assetURL(release))throw new Error('A dependência não publicou o checksum esperado.');
  return match[1];
}

async function findExecutable(folder,name,depth=0) {
  for(const item of await readdir(folder,{withFileTypes:true})){
    if(item.isFile()&&item.name.toLowerCase()===name.toLowerCase())return path.join(folder,item.name);
    if(item.isDirectory()&&depth<2){
      const found=await findExecutable(path.join(folder,item.name),name,depth+1);
      if(found)return found;
    }
  }
  return null;
}

const installs=new Map();
function ensureArchive(name,release,executable,{signal,progress}={}) {
  if(!windows)return Promise.reject(new Error('A instalação automática desta dependência está disponível no Windows x64.'));
  if(installs.has(name))return installs.get(name);
  const pending=(async()=>{
    const folder=path.join(runtime,name+'-'+release.tag);
    const existing=await findExecutable(folder,executable).catch(()=>null);
    if(existing)return existing;
    await mkdir(runtime,{recursive:true});
    const temp=await mkdtemp(path.join(runtime,'orbit-download-'));
    const zip=path.join(temp,'runtime.zip');
    try {
      const sha256=await releaseHash(release,signal);
      await downloadAsset({url:assetURL(release),dest:zip,maxBytes:150000000,sha256,signal,progress});
      const expanded=path.join(temp,'unpacked');
      await unpackWindowsZip(zip,expanded,signal);
      const exe=await findExecutable(expanded,executable);
      if(!exe)throw new Error('O pacote não contém o executável esperado.');
      await rename(expanded,folder);
      return path.join(folder,path.relative(expanded,exe));
    } finally {await rm(temp,{recursive:true,force:true});}
  })().finally(()=>installs.delete(name));
  installs.set(name,pending);
  return pending;
}

export const ensureLlama = options => ensureArchive('llama',llamaRelease,'llama-cli.exe',options);
export async function createPortableVenv(destination, {signal,progress}={}) {
  const uv=await ensureArchive('uv',uvRelease,'uv.exe',{signal,progress});
  const pythonRoot=path.join(runtime,'python');
  const env={...privateEnv(),UV_PYTHON_INSTALL_DIR:pythonRoot,UV_CACHE_DIR:path.join(runtime,'python-cache')};
  const result=await runLocal(uv,['--no-config','venv','--allow-existing','--seed','--python','3.12','--managed-python',destination],{signal,env,timeout:300000});
  if(result.code!==0)throw new Error('Não consegui baixar ou preparar o Python 3.12 para esta voz.');
}

export function runCLI(name,args,{env=process.env,...options}={}) {
  if(!windows)return runLocal(name,args,{env,...options});
  // Used only with constant commands and fixed, validated arguments.
  if(![name,...args].every(arg=>/^[\w.:/-]+$/.test(arg)))throw new Error('Argumentos de terminal inválidos.');
  return runLocal('cmd.exe',['/d','/c',name,...args],{env,...options});
}

export async function installCLI(name,signal) {
  if(!await hasFile(npmCLI))throw new Error('Abra Conectar-IA.cmd para preparar o Node.js com npm.');
  const pkg={codex:'@openai/codex',opencode:'@opencode/cli@2'}[name];
  if(!pkg)throw new Error('CLI não reconhecido.');
  await mkdir(cliDir,{recursive:true});
  const result=await runLocal(process.execPath,[npmCLI,'install','--prefix',cliDir,'--registry','https://registry.npmjs.org','--no-audit','--no-fund',pkg],{
    signal,timeout:300000,env:privateEnv(),limit:1000000
  });
  if(result.code!==0)throw new Error('Não consegui instalar o CLI. Confira a conexão com npmjs.org.');
}

export function cliEnv() {
  const pathKey=Object.keys(process.env).find(name=>name.toLowerCase()==='path')||'PATH';
  return {...process.env,[pathKey]:[path.join(cliDir,'node_modules','.bin'),path.dirname(process.execPath),process.env[pathKey]].filter(Boolean).join(path.delimiter)};
}
