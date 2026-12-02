import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createCompanion,localURL} from '../companion/server.mjs';

async function listen(server){await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));return 'http://127.0.0.1:'+server.address().port;}
async function close(server){server.closeIdleConnections?.();await new Promise(resolve=>server.close(resolve));}
async function waitFor(check,timeout=1500){const started=Date.now();while(!check()){if(Date.now()-started>timeout)throw new Error('Tempo esgotado aguardando a chamada simulada.');await new Promise(resolve=>setTimeout(resolve,5));}}
async function fixture(options={}){
 const calls=[],installed={'pt_BR-test-medium':{}},catalog={...installed,'pt_BR-new-medium':{}};
 const workspace=await mkdtemp(path.join(os.tmpdir(),'orbit-companion-test-'));
 let releaseMessage=null;
 const messageGate=options.holdMessage?new Promise(resolve=>{releaseMessage=resolve;}):null;
 const mock=http.createServer(async(req,res)=>{let raw='';for await(const c of req)raw+=c;const body=raw?JSON.parse(raw):null;calls.push({method:req.method,url:req.url,body,auth:req.headers.authorization});res.setHeader('Content-Type','application/json');
  if(req.url==='/api/info'||req.url==='/info'){res.end(JSON.stringify({version:'test'}));return;}
  if(req.url==='/api/session'){assert.deepEqual(body.permissions,[{action:'*',resource:'*',effect:'deny'}]);res.end(JSON.stringify({data:{id:'ses_fixture'}}));return;}
  if(req.url==='/api/session/ses_fixture/model'){res.writeHead(204);res.end();return;}
  if(req.url==='/api/session/ses_fixture/prompt'){
   if(options.promptStatus){
    res.writeHead(options.promptStatus,options.promptHeaders||{});
    res.end(options.promptBody||'{}');
    return;
   }
   res.end(JSON.stringify({data:{id:'inbox_fixture'}}));return;
  }
  if(req.url.startsWith('/api/session/ses_fixture/interrupt')){
   if(releaseMessage){releaseMessage();releaseMessage=null;}
   res.end('{}');return;
  }
  if(req.url==='/api/experimental/session/ses_fixture/wait'){res.writeHead(options.waitStatus||204);res.end();return;}
  if(req.url.startsWith('/api/session/ses_fixture/message')){
   if(messageGate)await messageGate;
   if(options.emptyReply){res.end(JSON.stringify({data:[]}));return;}
   if(options.delayedReply&&calls.filter(call=>call.url===req.url).length===1){res.end(JSON.stringify({data:[{type:'assistant',content:[]}]}));return;}
   res.end(JSON.stringify({data:[{type:'assistant',finish:options.delayedReply?'stop':undefined,error:options.replyError,content:[{type:'reasoning',text:'internal'},{type:'text',text:'Resposta do modelo de teste.'}]}],cursor:{}}));return;}
  if(req.url==='/voices'){res.end(JSON.stringify(installed));return;}if(req.url==='/all-voices'){res.end(JSON.stringify(catalog));return;}
  if(req.url==='/download'){installed[body.voice]={};res.end(JSON.stringify(body.voice));return;}
  if(req.url==='/synthesize'){res.setHeader('Content-Type','audio/wav');res.end(Buffer.from('RIFF0000WAVE'));return;}
  res.writeHead(404);res.end('{}');
 });
 const upstream=await listen(mock),token='fixture_token_'.repeat(3),{server}=createCompanion({token,opencodeURL:upstream,piperURL:upstream,workspace,...options});const url=await listen(server);
 const request=(route,body,extra={})=>{const {signal,...headers}=extra;return fetch(url+route,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+token,Origin:'null',...(body===undefined?{}:{'Content-Type':'application/json'}),...headers},body:body===undefined?undefined:JSON.stringify(body),signal});};
 return {url,token,calls,request,async dispose(){await close(server);await close(mock);await rm(workspace,{recursive:true,force:true});}};
}
test('Companion denies wrong tokens and origins before calling upstream services',async()=>{const f=await fixture();try{let r=await fetch(f.url+'/health');assert.equal(r.status,401);r=await f.request('/health',undefined,{Origin:'https://unrelated.example'});assert.equal(r.status,403);assert.equal(f.calls.length,0);r=await f.request('/health');assert.equal(r.status,200);assert.equal((await r.json()).opencode,true);assert.equal(r.headers.get('access-control-allow-origin'),'null');}finally{await f.dispose();}});
test('Chat uses documented OpenCode v2 create/prompt/wait/message flow with all tools denied',async()=>{const f=await fixture();try{const r=await f.request('/chat',{kind:'chat',message:'Comente a faixa',name:'Aura',personality:'Calma',track:{title:'Local song',artist:'Local artist'},history:[{role:'user',text:'Olá'}]});assert.equal(r.status,200);assert.equal((await r.json()).text,'Resposta do modelo de teste.');const created=f.calls.find(x=>x.url==='/api/session');assert.deepEqual(created.body.permissions,[{action:'*',resource:'*',effect:'deny'}]);assert.ok(f.calls.some(x=>x.url==='/api/experimental/session/ses_fixture/wait'));assert.ok(f.calls.some(x=>x.url.includes('type=assistant')));}finally{await f.dispose();}});
test('Only catalog voice IDs can be downloaded, and only installed voices can speak',async()=>{const f=await fixture();try{let r=await f.request('/voices');const list=await r.json();assert.equal(list.installed[0].id,'pt_BR-test-medium');assert.equal(list.catalog.length,2);
 r=await f.request('/voices/download',{voice:'../../escape'});assert.equal(r.status,400);assert.equal(f.calls.filter(x=>x.url==='/download').length,0);
 r=await f.request('/voices/download',{voice:'unknown-voice'});assert.equal(r.status,400);assert.equal(f.calls.filter(x=>x.url==='/download').length,0);
 r=await f.request('/voices/download',{voice:'pt_BR-new-medium'});assert.equal(r.status,200);assert.equal(f.calls.filter(x=>x.url==='/download').length,1);
 r=await f.request('/speech',{text:'Teste',voice:'pt_BR-new-medium'});assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'audio/wav');assert.equal(Buffer.from(await r.arrayBuffer()).toString().slice(0,4),'RIFF');
 r=await f.request('/speech',{text:'Teste',voice:'not-installed'});assert.equal(r.status,400);
 }finally{await f.dispose();}});
test('Invalid input and arbitrary upstream addresses are rejected',async()=>{assert.throws(()=>localURL('https://example.com'));assert.throws(()=>localURL('http://user:pass@127.0.0.1'));assert.throws(()=>localURL('http://127.0.0.1/file'));const f=await fixture();try{let r=await f.request('/chat',{kind:'shell',message:'run'});assert.equal(r.status,400);assert.equal(f.calls.length,0);r=await f.request('/chat',{kind:'chat',message:''});assert.equal(r.status,400);assert.equal(f.calls.length,0);r=await f.request('/not-a-route',{});assert.equal(r.status,404);}finally{await f.dispose();}});
test('Local OpenCode password becomes Basic authentication and is never returned to the interface',async()=>{const password='fixture-only-not-a-user-password',f=await fixture({opencodePassword:password});try{const response=await f.request('/health'),body=await response.text();assert.equal(response.status,200);assert.equal(f.calls.find(c=>c.url==='/api/info').auth,'Basic '+Buffer.from('opencode:'+password).toString('base64'));assert.equal(body.includes(password),false);assert.equal(body.includes('Basic '),false);}finally{await f.dispose();}});

test('Selected providers handle authenticated chats without calling OpenCode',async()=>{
 for(const provider of ['gemini','claude','codex']){
  let prompt;
  const {server,token}=createCompanion({provider,providerAdapter:{ready:true,async reply(text){prompt=text;return 'Resposta local de teste.';}}});
  const url=await listen(server);
  try{
   const headers={Authorization:'Bearer '+token,'Content-Type':'application/json'};
   const status=await (await fetch(url+'/health',{headers})).json();
   assert.equal(status.provider,provider);
   assert.equal(status.ready,true);
   assert.equal(status.opencode,false);
   const reply=await fetch(url+'/chat',{method:'POST',headers,body:JSON.stringify({kind:'chat',message:'Oi'})});
   assert.equal(reply.status,200);
   assert.equal((await reply.json()).text,'Resposta local de teste.');
   assert.match(prompt,/Pedido: Oi/);
  }finally{await close(server);}
 }
});

test('Explicit OpenCode model is selected before the prompt, without falling back on generation failure',async()=>{
 const model='opencode/deepseek-v4.1-flash-free';
 const privateDetail='fixture credential xyz';
 const f=await fixture({opencodeModel:model, replyError:{status:429,message:'Rate limit. See billing help. '+privateDetail,headers:{'Retry-After':'-1'}}});
 try {
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  const {error}=await response.json();
  assert.equal(response.status,502);
  assert.match(error,/HTTP 429/);
  assert.ok(error.includes(model));
  assert.match(error,/limite de uso/);
  assert.match(error,/não informou o prazo/);
  assert.doesNotMatch(error,/cota|saldo|Retry-After/i);
  assert.ok(!error.includes(privateDetail));
  const called=f.calls.map(call=>call.url);
  const switchAt=called.indexOf('/api/session/ses_fixture/model');
  assert.ok(switchAt>=0&&switchAt<called.indexOf('/api/session/ses_fixture/prompt'));
  assert.deepEqual(f.calls[switchAt].body,{model:{providerID:'opencode',id:'deepseek-v4.1-flash-free'}});
  assert.equal(called.filter(url=>url.endsWith('/prompt')).length,1);
 } finally { await f.dispose(); }
});

test('OpenCode 429 with Retry-After is a temporary refusal, not a confirmed quota, and keeps one prompt',async()=>{
 const model='opencode/deepseek-v4.1-flash-free';
 const f=await fixture({opencodeModel:model,replyError:{
  data:{statusCode:429,message:'Rate limit exceeded',responseHeaders:{'Retry-After':'7'}}
 }});
 try {
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  const {error,code}=await response.json();
  assert.equal(response.status,502);
  assert.equal(code,'RATE_LIMIT');
  assert.match(error,/temporariamente/);
  assert.match(error,/limite de uso/);
  assert.match(error,/7 s/);
  assert.match(error,/Retry-After/);
  assert.doesNotMatch(error,/cota|saldo/i);
  assert.ok(error.includes(model));
  const called=f.calls.map(call=>call.url);
  assert.equal(called.filter(url=>url.endsWith('/prompt')).length,1);
  const switchAt=called.indexOf('/api/session/ses_fixture/model');
  assert.ok(switchAt>=0&&switchAt<called.indexOf('/api/session/ses_fixture/prompt'));
  assert.deepEqual(f.calls[switchAt].body,{model:{providerID:'opencode',id:'deepseek-v4.1-flash-free'}});
 } finally {await f.dispose();}
});

test('OpenCode 429 with a quota signal is reported as confirmed exhaustion without resending',async()=>{
 const model='opencode/deepseek-v4.1-flash-free';
 const f=await fixture({opencodeModel:model,replyError:{status:429,message:'insufficient_quota: free usage exceeded',retryAfter:'30'}});
 try {
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  const {error,code}=await response.json();
  assert.equal(response.status,502);
  assert.equal(code,'QUOTA');
  assert.match(error,/cota|saldo/i);
  assert.match(error,/confirmou/);
  assert.match(error,/30 s/);
  assert.match(error,/Retry-After/);
  assert.doesNotMatch(error,/temporariamente/);
  assert.ok(error.includes(model));
  assert.equal(f.calls.filter(call=>call.url.endsWith('/prompt')).length,1);
 } finally {await f.dispose();}
});

test('OpenCode timeout is diagnosed without resending or changing the selected model',async()=>{
 const model='opencode/deepseek-v4.1-flash-free';
 const f=await fixture({opencodeModel:model,replyError:{name:'TimeoutError',message:'The operation timed out'}});
 try {
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  const {error,code}=await response.json();
  assert.equal(response.status,502);
  assert.equal(code,'TIMEOUT');
  assert.match(error,/demorou demais/);
  assert.ok(error.includes(model));
  assert.equal(f.calls.filter(call=>call.url.endsWith('/prompt')).length,1);
  assert.equal(f.calls.filter(call=>call.url==='/api/session/ses_fixture/model').length,1);
 } finally {await f.dispose();}
});

test('An OpenCode reply that never arrives is reported as a timeout without resending',async()=>{
 const model='opencode/deepseek-v4.1-flash-free';
 const f=await fixture({opencodeModel:model,waitStatus:404,emptyReply:true,replyTimeout:250});
 try {
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  const {error,code}=await response.json();
  assert.equal(response.status,502);
  assert.equal(code,'PROVIDER_TIMEOUT');
  assert.match(error,/ainda não concluiu/);
  assert.equal(f.calls.filter(call=>call.url.endsWith('/prompt')).length,1);
  assert.equal(f.calls.filter(call=>call.url==='/api/session/ses_fixture/model').length,1);
 } finally {await f.dispose();}
});

test('A prompt HTTP 429 with Retry-After is not repeated and reports the temporary wait',async()=>{
 const model='opencode/deepseek-v4.1-flash-free';
 const f=await fixture({opencodeModel:model,promptStatus:429,
  promptHeaders:{'Content-Type':'application/json','Retry-After':'9'},
  promptBody:JSON.stringify({error:{message:'rate limit exceeded'}})});
 try {
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  const {error,code}=await response.json();
  assert.equal(response.status,502);
  assert.equal(code,'RATE_LIMIT');
  assert.match(error,/temporariamente/);
  assert.match(error,/9 s/);
  assert.match(error,/Retry-After/);
  assert.match(error,/não foi repetido/);
  assert.ok(error.includes(model));
  assert.equal(f.calls.filter(call=>call.url.endsWith('/prompt')).length,1);
 } finally {await f.dispose();}
});

test('Cancelling an OpenCode reply interrupts the session once and never resends the prompt',async()=>{
 const f=await fixture({holdMessage:true,opencodeModel:'opencode/test-model'});
 const controller=new AbortController();
 try {
  const pending=f.request('/chat',{kind:'chat',message:'Oi'},{signal:controller.signal});
  await waitFor(()=>f.calls.some(call=>call.url.endsWith('/prompt')));
  await waitFor(()=>f.calls.some(call=>call.url.includes('/message?')));
  controller.abort();
  await assert.rejects(pending,error=>error.name==='AbortError');
  await waitFor(()=>f.calls.some(call=>call.url.startsWith('/api/session/ses_fixture/interrupt')));
  assert.equal(f.calls.filter(call=>call.url.endsWith('/prompt')).length,1);
  assert.equal(f.calls.filter(call=>call.url.startsWith('/api/session/ses_fixture/interrupt')).length,1);
  assert.equal(f.calls.filter(call=>call.url==='/api/session/ses_fixture/model').length,1);
 } finally {controller.abort();await f.dispose();}
});

test('Launcher ticket is local and single use, and changing provider uses verified discovery',async()=>{
 const found={apps:{},codex:{installed:true,ready:true},endpoints:[]};
 const {server,token,startupURL}=createCompanion({awaitSelection:true,discover:async()=>found});
 const url=await listen(server);
 const ticket=new URL(startupURL).hash.split('=')[1];
 try {
  const pair=(origin,secret)=>fetch(url+'/setup/pair',{method:'POST',headers:{Authorization:'Bearer '+secret,Origin:origin}});
  assert.equal((await pair('https://open.spotify.com',ticket)).status,401);
  const result=await pair(url,ticket);
  assert.equal((await result.json()).code,token);
  assert.equal((await pair(url,ticket)).status,401);
  const req=(route,body)=>fetch(url+route,{method:body?'POST':'GET',headers:{
   Authorization:'Bearer '+token,'Content-Type':'application/json'
  },body:body?JSON.stringify(body):undefined});
  assert.equal((await req('/chat',{kind:'chat',message:'Oi'})).status,409);
  assert.equal((await (await req('/setup/providers')).json()).provider,null);
  assert.equal((await req('/setup/provider',{provider:'opencode',url:'https://example.com'})).status,400);
  const selected=await req('/setup/provider',{provider:'codex'});
  assert.equal((await selected.json()).provider,'codex');
  assert.equal((await (await req('/setup/providers')).json()).provider,'codex');
  assert.equal((await req('/chat',{expectedProvider:'opencode',kind:'chat',message:'Oi'})).status,409);
 } finally {await close(server);}
});

test('Managed voices require pairing and only use the selected engine with a bounded speed',async()=>{
 const calls=[];
 const voiceManager={
  async status(){return {items:[{id:'kokoro-pf_dora',installed:true,last:{ramMiB:321}}]};},
  async install(id){calls.push(['install',id]);return {id,installed:true};},
  async speak(id,text,speed){calls.push(['speak',id,text,speed]);return Buffer.from('RIFF0000WAVE');}
 };
 const f=await fixture({voiceManager});
 try {
  assert.equal((await fetch(f.url+'/setup/voices')).status,401);
  assert.equal((await f.request('/setup/voices/select',{id:'unavailable'})).status,400);
  await f.request('/setup/voices/install',{id:'kokoro-pf_dora'});
  await f.request('/setup/voices/select',{id:'kokoro-pf_dora'});
  const info=await (await f.request('/setup/voices')).json();
  assert.equal(info.activeVoice,'kokoro-pf_dora');
  assert.equal(info.items[0].last.ramMiB,321);
  const voice=await f.request('/speech',{voice:'kokoro-pf_dora',managed:true,text:'Oi',speed:99});
  assert.equal(voice.headers.get('content-type'),'audio/wav');
  assert.deepEqual(calls,[['install','kokoro-pf_dora'],['speak','kokoro-pf_dora','Oi',1.6]]);
  assert.equal(f.calls.length,0);
 } finally {await f.dispose();}
});

test('An installed Spotify client can pair automatically with its per-PC key only from an allowed origin',async()=>{
 const key='X'.repeat(43);
 const f=await fixture({installKey:key,awaitSelection:true});
 try{
  async function pair(origin,supplied){
   return fetch(f.url+'/setup/spotify',{method:'POST',headers:{Authorization:'Bearer '+supplied,Origin:origin}});
  }
  assert.equal((await pair('https://example.org',key)).status,403);
  assert.equal((await pair('https://xpui.app.spotify.com','Y'.repeat(43))).status,401);
  const result=await pair('https://xpui.app.spotify.com',key);
  assert.equal(result.status,200);
  assert.equal((await result.json()).code,f.token);
 }finally{await f.dispose();}
});

test('Selecting a text model prepares it once and reports progress while retaining previous provider until it is ready',async()=>{
 const selected=[], status=[];
 let started,finish;
 const preparing=new Promise(resolve=>{started=resolve;});
 const localModels={
  list:async()=>[{id:'qwen-test',name:'Qwen'}],
  async prepare(id,progress){
   selected.push(id);
   progress('Baixando modelo',25,100);
   started();
   await new Promise(resolve=>{finish=resolve;});
   return {ready:true,async reply(prompt){status.push(prompt);return 'Resposta local.';}};
  }
 };
 const f=await fixture({localModels});
 try{
  const request=f.request('/setup/provider',{provider:'local',model:'qwen-test'});
  await preparing;
  const {job}=await (await f.request('/setup/progress')).json();
  assert.equal(job.phase,'Baixando modelo');
  assert.equal(job.bytes,25);
  assert.equal((await (await f.request('/health')).json()).provider,'opencode');
  assert.equal((await f.request('/chat',{kind:'chat',message:'Oi'})).status,409);
  finish();
  assert.equal((await (await request).json()).provider,'local');
  assert.equal((await (await f.request('/chat',{kind:'chat',message:'Oi'})).json()).text,'Resposta local.');
  assert.deepEqual(selected,['qwen-test']);
  assert.match(status[0],/Pedido: Oi/);
 }finally{finish?.();await f.dispose();}
});

test('Automatic OpenCode can select its managed endpoint and never exposes the server password',async()=>{
 const endpoint='http://127.0.0.1:4097',calls=[];
 const f=await fixture({
  verifyOpenCode:async(url,auth)=>{calls.push([url,auth]);return {ready:true};},
  providerTools:{
   async openCode(progress){progress('Iniciando');return {url:endpoint,auth:'Basic fixture'};},
   dispose(){}
  },
  discover:async()=>({apps:{},codex:{ready:false},endpoints:[]})
 });
 try{
  const result=await f.request('/setup/provider',{provider:'opencode',url:'auto',model:'opencode/big-pickle'});
  assert.equal(result.status,200);
  assert.equal((await result.json()).model,'opencode/big-pickle');
  assert.deepEqual(calls,[[endpoint,'Basic fixture']]);
  const status=await (await f.request('/setup/providers')).text();
  assert.ok(!status.includes('Basic fixture'));
 }finally{await f.dispose();}
});

test('Recommendation prompts accept bounded listening examples and exclude unknown branches and links',async()=>{
 let prompt='';
 const {server,token}=createCompanion({provider:'codex',providerAdapter:{
  ready:true,
  async reply(message){
   prompt=message;
   return JSON.stringify({items:[
    {title:'Lateralus',artist:'Tool',taste:0,reason:'Ritmo que muda'},
    {title:'Lateralus',artist:'Tool',taste:0,reason:'Duplicada'},
    {title:'Evitar',artist:'Teste',taste:1,reason:'Ramo excluído'},
    {title:'Erro',artist:'Teste',taste:5,reason:'Ramo inexistente'},
    {title:'https://example.org',artist:'Teste',taste:0,reason:'URL'}
   ]});
  }
 }});
 const url=await listen(server);
 try{
  const response=await fetch(url+'/chat',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:JSON.stringify({
    kind:'recommend',tastes:[{label:'metal progressivo',liked:2,skipped:1,
      examples:[{title:'Schism',artist:'Tool',tempo:105,mode:0,uri:'PRIVATE_URI',timeSignature:300}]},
      {label:'pop',avoid:true}],
    previous:[{title:'Outra faixa',artist:'Outra banda',rejected:true}],
    seeds:[{title:'Minha favorita',artist:'Banda',uri:'PRIVATE_SEED'}],
    hint:'metal em compasso irregular',reference:{title:'Pneuma',artist:'Tool',token:'PRIVATE_TOKEN'},
    boldness:90,corrections:[{title:'Schism',artist:'Tool',note:'Valorizo a batida',uri:'PRIVATE_NOTE_URI'}],
    track:{title:'PRIVATE_CURRENT_TRACK'},summary:{winner:{title:'PRIVATE_WINNER'}},history:[{role:'user',text:'PRIVATE_HISTORY'}]
   })});
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{items:[{title:'Lateralus',artist:'Tool',taste:0,reason:'Ritmo que muda'}]});
  assert.match(prompt,/"label":"metal progressivo","avoid":false,"liked":2,"skipped":1/);
  assert.match(prompt,/"title":"Outra faixa","artist":"Outra banda","rejected":true/);
  assert.match(prompt,/"favorites":\[\{"title":"Minha favorita","artist":"Banda"\}\]/);
  assert.match(prompt,/"title":"Schism","artist":"Tool","tempo":105,"mode":0/);
  assert.match(prompt,/"current":\{"title":"Pneuma","artist":"Tool"\}/);
  assert.match(prompt,/metal em compasso irregular/);
  assert.match(prompt,/Ousadia: Surpresa/);
  assert.match(prompt,/"corrections":\[\{"title":"Schism","artist":"Tool","note":"Valorizo a batida"\}\]/);
  assert.doesNotMatch(prompt,/timeSignature/);
  assert.doesNotMatch(prompt,/PRIVATE_/);
 }finally{await close(server);}
});

test('The Companion does not open a system audio capture endpoint',async()=>{
 const f=await fixture();
 try{
  const response=await f.request('/visual/audio');
  assert.equal(response.status,404);
 }finally{await f.dispose();}
});


test('Queued OpenCode prompt is never duplicated when the wait route is unavailable and the first reply is incomplete',async()=>{
 const f=await fixture({waitStatus:404,delayedReply:true});
 try{
  const response=await f.request('/chat',{kind:'chat',message:'Oi'});
  assert.equal(response.status,200);
  assert.equal((await response.json()).text,'Resposta do modelo de teste.');
  assert.equal(f.calls.filter(call=>call.url.endsWith('/prompt')).length,1);
  assert.equal(f.calls.filter(call=>call.url.includes('/message?')).length,2);
 }finally{await f.dispose();}
});

test('A second launcher reopens the same process using an authenticated one-use ticket',async()=>{
 const installKey='p'.repeat(43);
 const {server,token}=createCompanion({installKey});
 const url=await listen(server);
 const launcher=(headers={})=>fetch(url+'/setup/launcher',{method:'POST',headers});
 try{
  assert.equal((await launcher()).status,401);
  assert.equal((await launcher({Authorization:'Bearer '+installKey,Origin:url})).status,401);
  const response=await launcher({Authorization:'Bearer '+installKey});
  const {ticket}=await response.json();
  assert.notEqual(ticket,token);
  const redeem=()=>fetch(url+'/setup/pair',{method:'POST',headers:{Authorization:'Bearer '+ticket,Origin:url}});
  assert.equal((await (await redeem()).json()).code,token);
  assert.equal((await redeem()).status,401);
 }finally{await close(server);}
});

test('A closed managed OpenCode server is recovered before the prompt is sent',async()=>{
 const gone=http.createServer();
 const oldURL=await listen(gone);
 await close(gone);
 // Use a fresh server to count how many accepted prompts reach the restarted instance.
 let prompts=0,restarts=0;
 const restarted=http.createServer(async(req,res)=>{
  if(req.url==='/api/session'){
   res.end(JSON.stringify({data:{id:'ses_restored'}}));return;
  }
  if(req.url.endsWith('/prompt'))prompts++;
  if(req.url.includes('/message?')){
   res.end(JSON.stringify({data:[{type:'assistant',finish:'stop',content:[{type:'text',text:'Pronto'}]}]}));return;
  }
  res.writeHead(204);res.end();
 });
 const restartedURL=await listen(restarted);
 const workspace=await mkdtemp(path.join(os.tmpdir(),'orbit-companion-recover-'));
 const {server,token}=createCompanion({
  workspace,opencodeURL:oldURL,
  providerTools:{managedURL:()=>oldURL,async recoverOpenCode(){restarts++;return {url:restartedURL,auth:''};},dispose(){}}
 });
 const url=await listen(server);
 try{
  const response=await fetch(url+'/chat',{method:'POST',headers:{
   Authorization:'Bearer '+token,'Content-Type':'application/json'
  },body:JSON.stringify({kind:'chat',message:'Olá'})});
  assert.equal(response.status,200);
  assert.equal((await response.json()).text,'Pronto');
  assert.equal(restarts,1);
  assert.equal(prompts,1);
 }finally{
  await close(server);
  await close(restarted);
  await rm(workspace,{recursive:true,force:true});
 }
});
