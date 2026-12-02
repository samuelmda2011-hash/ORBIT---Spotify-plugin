import {spawn} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';
import {cliEnv} from './dependencies.mjs';

export const providerNames = {opencode:'OpenCode', codex:'ChatGPT via Codex', gemini:'Gemini', claude:'Claude',local:'Modelo no PC'};

function providerError(status,code) {
  return Object.assign(new Error('O provedor recusou a geração.'),{status,code});
}

function classifyFailure(detail) {
  if(/insufficient.quota|quota exceeded|insufficient.balance|billing|credit.balance/i.test(detail))return 'QUOTA';
  if(/rate.?limit|too many requests|overload/i.test(detail))return 'RATE_LIMIT';
  if(/invalid.api.key|authenticat|login required|unauthori[sz]ed|\b401\b/i.test(detail))return 'AUTH';
  if(/model.?not.?found|unknown model|model.*not (?:available|supported)/i.test(detail))return 'MODEL';
  return undefined;
}

async function request(url, headers, body, signal) {
  const deadline=AbortSignal.timeout(90000);
  const bounded=signal?AbortSignal.any([signal,deadline]):deadline;
  for(let attempt=0;attempt<2;attempt++){
    const response=await fetch(url,{
      method:'POST',headers:{...headers,'Content-Type':'application/json'},
      body:JSON.stringify(body),redirect:'error',signal:bounded
    });
    if(response.ok)return response.json();
    const [status,retryAfter]=[response.status,response.headers.get('retry-after')];
    const stream=response.body?.getReader();
    let detail='';
    if(stream){
      try{
        const chunk=await stream.read();
        if(chunk.value)detail=new TextDecoder().decode(chunk.value.subarray(0,8192));
      }finally{await stream.cancel().catch(()=>{});}
    }
    const code=classifyFailure(detail);
    const wait=retryAfter===null?1000:/^\d+(?:\.\d+)?$/.test(retryAfter)
      ?Number(retryAfter)*1000:Date.parse(retryAfter)-Date.now();
    const canRetry=status===503||status===529||status===429&&retryAfter!==null;
    if(attempt||!canRetry||code==='QUOTA'||!Number.isFinite(wait)||wait>4500)throw providerError(status,code);
    // Repeat only an explicit overload rejection. Never retry a dropped or timed-out POST.
    try{await delay(Math.max(250,wait),undefined,{signal:bounded});}
    catch(error){if(!signal?.aborted&&deadline.aborted)throw deadline.reason;throw error;}
  }
}

async function codexReply(prompt, signal, model) {
  if(model&&!/^[a-zA-Z0-9][a-zA-Z0-9_.:/-]{0,249}$/.test(model))throw providerError(undefined,'MODEL');
  const cwd = await mkdtemp(path.join(tmpdir(), 'orbit-codex-'));
  try {
    const args = ['exec','--ignore-user-config','-c','approval_policy=never','--sandbox','read-only','--skip-git-repo-check','--ephemeral','--json',...(model?['--model',model]:[]),'-'];
    // The optional model is a validated identifier. Send the prompt through stdin.
    const deadline=AbortSignal.timeout(105000);
    const bounded=signal?AbortSignal.any([signal,deadline]):deadline;
    const {output,code} = await new Promise((resolve,reject) => {
      const child = spawn('codex', args, {cwd, env:cliEnv(), signal:bounded, shell:process.platform==='win32', windowsHide:true, stdio:['pipe','pipe','ignore']});
      let collected = '';
      child.stdout.setEncoding('utf8');
      child.stdout.on('data', chunk => {
        collected += chunk;
        if (collected.length > 1000000) {
          child.kill();
          reject(new Error('Resposta muito grande'));
        }
      });
      child.stdin.on('error',error=>{if(error.code!=='EPIPE')reject(error);});
      child.on('error', reject);
      child.on('close', code => resolve({output:collected,code}));
      child.stdin.end(prompt, 'utf8');
    }).catch(error=>{if(!signal?.aborted&&deadline.aborted)throw deadline.reason;throw error;});
    let reply = '',failure;
    for (const line of output.split('\n')) {
      let event;
      try { event = JSON.parse(line); } catch { continue; }
      if (event.type==='item.completed' && event.item?.type==='agent_message') reply = event.item.text;
      if(event.type==='error'||event.type==='turn.failed'){
        const detail=String(event.error?.message||event.message||'').slice(0,8192);
        failure=classifyFailure(detail)||failure;
      }
    }
    if(code!==0||!reply&&failure)throw providerError(undefined,failure);
    return reply;
  } finally {
    await rm(cwd,{recursive:true,force:true}).catch(()=>{});
  }
}

export function createProvider(name, env=process.env, selection='') {
  if (name==='codex') return {ready:true, reply:(prompt,signal)=>codexReply(prompt,signal,selection)};

  if (name==='gemini') {
    const key = env.GEMINI_API_KEY;
    const model = selection || env.ORBIT_GEMINI_MODEL || 'gemini-2.5-flash';
    return {ready:!!key, async reply(prompt, signal) {
      if (!key) throw new Error('Configure GEMINI_API_KEY');
      const result = await request('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent', {'x-goog-api-key':key}, {contents:[{parts:[{text:prompt}]}]}, signal);
      return result.candidates?.[0]?.content?.parts?.filter(part=>!part.thought).map(part=>part.text||'').join('\n');
    }};
  }
  if (name==='claude') {
    const key = env.ANTHROPIC_API_KEY;
    const model = selection || env.ORBIT_CLAUDE_MODEL || 'claude-sonnet-4-6';
    return {ready:!!key, async reply(prompt, signal) {
      if (!key) throw new Error('Configure ANTHROPIC_API_KEY');
      const result = await request('https://api.anthropic.com/v1/messages', {'x-api-key':key,'anthropic-version':'2023-06-01'}, {model,max_tokens:700,messages:[{role:'user',content:prompt}]}, signal);
      return result.content?.filter(part=>part.type==='text').map(part=>part.text).join('\n');
    }};
  }
  return null;
}

export async function listRemoteModels(provider, key, signal) {
  const gemini=provider==='gemini';
  if(!gemini&&provider!=='claude')throw new Error('Este provedor não oferece catálogo remoto neste menu.');
  const url=gemini?'https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000':'https://api.anthropic.com/v1/models?limit=100';
  const headers=gemini?{'x-goog-api-key':key}:{'x-api-key':key,'anthropic-version':'2023-06-01'};
  const bounded=AbortSignal.any([signal,AbortSignal.timeout(15000)].filter(Boolean));
  const response=await fetch(url,{headers,signal:bounded,redirect:'error'});
  if(!response.ok)throw new Error('O catálogo do provedor retornou HTTP '+response.status+'.');
  const data=await response.json();
  const models=gemini?(data.models||[]).filter(model=>model.supportedGenerationMethods?.includes('generateContent')).map(model=>({
    id:model.name?.replace(/^models\//,''),label:model.displayName
  })):(data.data||[]).map(model=>({id:model.id,label:model.display_name}));
  return models.filter(model=>/^[a-zA-Z0-9][a-zA-Z0-9_.:/-]{0,249}$/.test(model.id||''))
    .slice(0,100).map(model=>({id:model.id,label:typeof model.label==='string'?model.label.slice(0,100):model.id}));
}
