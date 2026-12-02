import {createWriteStream} from 'node:fs';
import {access,mkdir,mkdtemp,readFile,rename,rm,stat,writeFile} from 'node:fs/promises';
import {homedir,tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Readable,Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {runLocal} from './local-process.mjs';
import {createPortableVenv,windows} from './dependencies.mjs';

const worker = fileURLToPath(new URL('./voice-worker.py',import.meta.url));
const kokoroBase = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/';
const engineSetup = {piper:'piper-tts==1.8.0',kokoro:'kokoro-onnx==0.6.1'};
const available = file => access(file).then(()=>true,()=>false);
const pythonEnv = () => ({
  ...Object.fromEntries(Object.entries(process.env).filter(([key])=>!/(?:token|key|password|secret|authorization|cookie)/i.test(key))),
  OMP_NUM_THREADS:'2',OPENBLAS_NUM_THREADS:'2'
});
const pythonName = process.platform==='win32'?'Scripts/python.exe':'bin/python';
export const voiceCatalog = [
  {id:'pt_BR-cadu-medium',name:'Cadu',engine:'piper',size:'63 MB',quality:'22 kHz • qualidade média'},
  {id:'pt_BR-edresson-low',name:'Edresson',engine:'piper',size:'63 MB',quality:'16 kHz • qualidade baixa'},
  {id:'pt_BR-faber-medium',name:'Faber',engine:'piper',size:'63 MB',quality:'22 kHz • qualidade média'},
  {id:'pt_BR-jeff-medium',name:'Jeff',engine:'piper',size:'63 MB',quality:'22 kHz • qualidade média'},
  {id:'kokoro-pf_dora',name:'Dora',engine:'kokoro',size:'142 MB compartilhados',quality:'24 kHz • modelo INT8',speaker:'pf_dora'},
  {id:'kokoro-pm_alex',name:'Alex',engine:'kokoro',size:'142 MB compartilhados',quality:'24 kHz • modelo INT8',speaker:'pm_alex'},
  {id:'kokoro-pm_santa',name:'Santa',engine:'kokoro',size:'142 MB compartilhados',quality:'24 kHz • modelo INT8',speaker:'pm_santa'},
];

const rootDefault = path.join(process.platform==='win32'?(process.env.LOCALAPPDATA||homedir()):homedir(),
  process.platform==='win32'?'ORBIT':'.orbit','voices');

async function findPython(signal) {
  const candidates = process.platform==='win32'?[['py','-3.12'],['py','-3.11'],['py','-3.13'],['py','-3.10'],['python']]:[['python3.12'],['python3'],['python']];
  for (const [command,...prefix] of candidates) {
    if (signal?.aborted) throw signal.reason;
    try {
      const check = await runLocal(command,[...prefix,'-I','-c','import sys,struct; print(sys.version_info[0]==3 and 10<=sys.version_info[1]<=13); print(struct.calcsize("P"))'],{timeout:2500,signal,env:pythonEnv()});
      if (check.code===0 && /^True\s+8\s*$/.test(check.stdout)) return [command,prefix];
    } catch {}
  }
  return null;
}

async function download(url, dest, maxBytes, signal) {
  const bound = AbortSignal.any([AbortSignal.timeout(180000),signal].filter(Boolean));
  const response = await fetch(url,{signal:bound});
  if (!response.ok || !response.body || Number(response.headers.get('content-length'))>maxBytes) throw new Error('Download indisponível na origem.');
  let bytes=0;
  const guard = new Transform({transform(chunk,_,next){
    bytes+=chunk.length;
    if(bytes>maxBytes) next(new Error('Arquivo excedeu o tamanho esperado.'));
    else next(null,chunk);
  }});
  await pipeline(Readable.fromWeb(response.body),guard,createWriteStream(dest,{flags:'wx'}),{signal:bound});
  if (!bytes) throw new Error('Arquivo vazio.');
}

export function createManagedVoices({root=rootDefault}={}) {
  let job=null, rendering=false;
  const measured=new Map();
  const modelPath = voice => path.join(root,'models',voice.engine==='kokoro'?'kokoro-int8':voice.id);
  const enginePath = engine => path.join(root,engine);
  const ready = voice => Promise.all([
    available(path.join(enginePath(voice.engine),'orbit-ready')),
    available(path.join(enginePath(voice.engine),pythonName)),
    available(path.join(modelPath(voice),'orbit-ready'))
  ]).then(parts=>parts.every(Boolean));
  const row = async voice => ({...voice,installed:await ready(voice),last:measured.get(voice.id)||null});
  const status = async () => ({items:await Promise.all(voiceCatalog.map(row)),job:job?{...job}:null});
  async function assets(voice,signal) {
    if (await available(path.join(modelPath(voice),'orbit-ready'))) return;
    const models=path.join(root,'models');
    await mkdir(models,{recursive:true});
    const temp=await mkdtemp(path.join(models,'orbit-part-'));
    try {
      if (voice.engine==='piper') {
        const [,name,tier]=voice.id.split('-');
        const base='https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/'+name+'/'+tier+'/'+voice.id;
        await download(base+'.onnx',path.join(temp,voice.id+'.onnx'),90000000,signal);
        await download(base+'.onnx.json',path.join(temp,voice.id+'.onnx.json'),100000,signal);
      } else {
        await download(kokoroBase+'kokoro-v1.0.int8.onnx',path.join(temp,'kokoro-v1.0.int8.onnx'),145000000,signal);
        await download(kokoroBase+'voices-v1.0.bin',path.join(temp,'voices-v1.0.bin'),34000000,signal);
      }
      await writeFile(path.join(temp,'orbit-ready'),'1');
      await rename(temp,modelPath(voice));
    } finally { await rm(temp,{recursive:true,force:true}); }
  }

  async function install(id,signal) {
    const voice=voiceCatalog.find(v=>v.id===id);
    if (!voice) throw new Error('Escolha uma voz deste catálogo.');
    if (job||rendering) throw new Error('Aguarde o trabalho de voz atual.');
    job={id,phase:'Verificando Python'};
    try {
      if (await ready(voice)) return await row(voice);
      const venv=enginePath(voice.engine), python=path.join(venv,pythonName);
      const bound=AbortSignal.any([AbortSignal.timeout(700000),signal].filter(Boolean));
      if (!await available(path.join(venv,'orbit-ready')) || !await available(python)) {
        const bootstrap=await findPython(bound);
        await mkdir(root,{recursive:true});
        if(!bootstrap&&windows){
          job.phase='Baixando Python para o ORBIT';
          await createPortableVenv(venv,{signal:bound,progress:(bytes,total)=>{job.bytes=bytes;job.total=total;}});
          delete job.bytes;delete job.total;
        }else if(!bootstrap){
          throw new Error('Instale Python 3.10–3.13 x64. A preparação automática do Python é para Windows.');
        }else if((await runLocal(bootstrap[0],[...bootstrap[1],'-I','-m','venv',venv],{signal:bound,timeout:90000,env:pythonEnv()})).code!==0){
          if(!windows)throw new Error('Falha ao criar o ambiente Python da voz.');
          job.phase='Preparando Python portátil para o ORBIT';
          await createPortableVenv(venv,{signal:bound});
        }
        job.phase='Instalando motor '+voice.engine;
        const install=await runLocal(python,['-I','-m','pip','--isolated','install','--index-url','https://pypi.org/simple','--disable-pip-version-check','--no-input','--only-binary=:all:',engineSetup[voice.engine]],{signal:bound,timeout:290000,limit:1000000,env:pythonEnv()});
        if (install.code!==0) throw new Error('O motor '+voice.engine+' não foi instalado. Confira a conexão, o Python x64 e o espaço em disco.');
        const check=await runLocal(python,['-I','-c',voice.engine==='piper'?'from piper import PiperVoice':'from kokoro_onnx import Kokoro'],{signal:bound,timeout:20000,env:pythonEnv()});
        if(check.code!==0) throw new Error('O motor não abriu no Python. Confira a instalação do Python x64.');
        await writeFile(path.join(venv,'orbit-ready'),'1');
      }
      job.phase='Baixando modelo de voz';
      await assets(voice,bound);
      return await row(voice);
    } finally {job=null;}
  }

  async function speak(id,text,speed,signal) {
    const voice=voiceCatalog.find(v=>v.id===id);
    if (!voice||!await ready(voice)) throw new Error('Instale esta voz em Conexões primeiro.');
    if (job||rendering) throw new Error('Aguarde o trabalho de voz atual.');
    rendering=true;
    let temp;
    try {
      temp=await mkdtemp(path.join(tmpdir(),'orbit-speech-'));
      const out=path.join(temp,'speech.wav');
      const time=performance.now();
      const result=await runLocal(path.join(enginePath(voice.engine),pythonName),['-I','-X','utf8',worker,voice.engine,voice.speaker||voice.id,modelPath(voice),out],{
        signal,timeout:70000, input:JSON.stringify({text,speed}), env:pythonEnv()
      });
      if (result.code!==0) throw new Error('O motor '+voice.engine+' não conseguiu gerar a voz.');
      const details=JSON.parse(result.stdout.trim().split('\n').at(-1));
      measured.set(id,{...details,totalMs:Math.round(performance.now()-time)});
      if ((await stat(out)).size>16000000) throw new Error('A voz gerou um arquivo grande demais.');
      const wav=await readFile(out);
      if (wav.toString('ascii',0,4)!=='RIFF') throw new Error('O motor retornou áudio inválido.');
      return wav;
    } finally {
      rendering=false;
      if(temp)await rm(temp,{recursive:true,force:true});
    }
  }
  return {status,install,speak};
}
