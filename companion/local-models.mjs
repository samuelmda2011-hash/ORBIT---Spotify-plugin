import {mkdir,mkdtemp,rename,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {dataRoot,downloadAsset,ensureLlama,hasFile,privateEnv,windows} from './dependencies.mjs';
import {runLocal} from './local-process.mjs';

const models=[
  {id:'qwen2.5-0.5b-instruct-q4_k_m',name:'Qwen 2.5 0.5B',repo:'Qwen/Qwen2.5-0.5B-Instruct-GGUF',
    sha256:'74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db',size:'491 MB',maxBytes:550000000,description:'Modelo menor para respostas breves.'},
  {id:'qwen2.5-1.5b-instruct-q4_k_m',name:'Qwen 2.5 1.5B',repo:'Qwen/Qwen2.5-1.5B-Instruct-GGUF',
    sha256:'6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e',size:'1,12 GB',maxBytes:1230000000,description:'Modelo maior para seguir instruções com mais contexto.'}
];

export function createLocalModels({root=path.join(dataRoot,'text-models')}={}) {
  const gguf=model=>path.join(root,model.id+'.gguf');
  let installing=false;
  async function list(){
    return Promise.all(models.map(async ({repo,sha256,maxBytes,...model})=>({...model,downloaded:await hasFile(gguf(model))})));
  }
  async function prepare(id, progress, signal){
    if(!windows)throw new Error('O instalador de modelos locais deste pacote é para Windows x64.');
    const model=models.find(item=>item.id===id);
    if(!model)throw new Error('Escolha um modelo de texto local do catálogo.');
    if(installing)throw new Error('Aguarde o download atual.');
    installing=true;
    try{
      const llama=await ensureLlama({signal,progress:(received,total)=>progress('Baixando o motor llama.cpp',received,total)});
      if(!await hasFile(gguf(model))){
        await mkdir(root,{recursive:true});
        const stage=await mkdtemp(path.join(root,'orbit-part-'));
        const partial=path.join(stage,'model.gguf');
        try{
          progress('Baixando '+model.name,0,null);
          await downloadAsset({
            url:'https://huggingface.co/'+model.repo+'/resolve/main/'+model.id+'.gguf',
            dest:partial,maxBytes:model.maxBytes,sha256:model.sha256,signal,progress:(received,total)=>progress('Baixando '+model.name,received,total)
          });
          await rename(partial,gguf(model));
        }finally{await rm(stage,{recursive:true,force:true});}
      }
      return {
        ready:true,
        async reply(prompt, abort){
          const work=await mkdtemp(path.join(tmpdir(),'orbit-local-chat-'));
          try{
            const input=path.join(work,'message.txt');
            await writeFile(input,prompt.slice(0,5000),'utf8');
            const result=await runLocal(llama,['-m',gguf(model),'-f',input,'--conversation','--single-turn','--no-display-prompt',
              '--simple-io','--log-disable','-t','2','-c','3072','-n','180','-ngl','0'],{
              cwd:work,env:privateEnv(),signal:abort,timeout:83000,limit:24000
            });
            if(result.code!==0)throw new Error('O motor local não conseguiu abrir o modelo.');
            return result.stdout.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'').trim();
          }finally{await rm(work,{recursive:true,force:true});}
        }
      };
    }finally{installing=false;}
  }
  return {list,prepare};
}
