import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createProvider} from '../companion/providers.mjs';

test('Gemini and Claude use fixed official origins, send no tools, and parse text', async t => {
 const request=t.mock.method(globalThis,'fetch',async (url,options)=>{
  const body=JSON.parse(options.body);
  assert.equal(body.tools,undefined);
  assert.equal(options.redirect,'error');
  if(new URL(url).hostname==='generativelanguage.googleapis.com'){
   assert.equal(options.headers['x-goog-api-key'],'fixture');
   assert.equal(body.contents[0].parts[0].text,'Olá');
   return Response.json({candidates:[{content:{parts:[{thought:true,text:'ignored'},{text:'Gemini'}]}}]});
  }
  assert.equal(new URL(url).origin,'https://api.anthropic.com');
  assert.equal(options.headers['x-api-key'],'fixture');
  assert.equal(body.messages[0].content,'Olá');
  return Response.json({content:[{type:'text',text:'Claude'}]});
 });
 assert.equal(createProvider('gemini',{}).ready,false);
 assert.equal(await createProvider('gemini',{GEMINI_API_KEY:'fixture'}).reply('Olá'),'Gemini');
 assert.equal(await createProvider('claude',{ANTHROPIC_API_KEY:'fixture'}).reply('Olá'),'Claude');
 assert.equal(request.mock.calls.length,2);
});

test('Codex passes prompts through stdin and reads the final agent message', {skip:process.platform==='win32'}, async t => {
 const {mkdtemp,writeFile,rm}=await import('node:fs/promises');
 const {tmpdir}=await import('node:os');
 const path=await import('node:path');
 const dir=await mkdtemp(path.join(tmpdir(),'orbit-codex-fixture-'));
 const original=process.env.PATH;
 t.after(async()=>{process.env.PATH=original;await rm(dir,{recursive:true,force:true});});
 await writeFile(path.join(dir,'codex'), '#!/bin/sh\nread -r prompt\n[ "$prompt" = "Mensagem de teste" ] || exit 2\nprintf \'%s\\n\' \'{"type":"item.completed","item":{"type":"agent_message","text":"Resposta Codex"}}\'\n', {mode:0o700});
 process.env.PATH=dir+path.delimiter+original;
 assert.equal(await createProvider('codex').reply('Mensagem de teste\n'),'Resposta Codex');
});


test('Overload is retried once, but a rejected quota and ambiguous network failures are not retried',async t=>{
 let result;
 const request=t.mock.method(globalThis,'fetch',async()=>result());
 let attempts=0;
 const provider=createProvider('claude',{ANTHROPIC_API_KEY:'fixture'});
 result=()=>++attempts===1?new Response('overloaded',{status:529,headers:{'retry-after':'0'}})
  :Response.json({content:[{type:'text',text:'Recuperado'}]});
 assert.equal(await provider.reply('Oi'),'Recuperado');
 assert.equal(request.mock.calls.length,2);
 result=()=>new Response('insufficient_quota',{status:429,headers:{'retry-after':'1'}});
 await assert.rejects(provider.reply('Oi'),{code:'QUOTA',status:429});
 assert.equal(request.mock.calls.length,3);
 result=()=>{throw new TypeError('Socket closed');};
 await assert.rejects(provider.reply('Oi'),TypeError);
 assert.equal(request.mock.calls.length,4);
});
