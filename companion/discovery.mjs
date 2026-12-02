import {runLocal} from './local-process.mjs';
import {cliEnv} from './dependencies.mjs';

const processes = {
  opencode:/\b(?:opencode(?:-cli)?|bloxbot)\b/i,
  codex:/\bcodex\b/i,
  gemini:/\bgemini(?:-cli)?\b/i,
  claude:/\bclaude(?:-code)?\b/i,
};

async function runningApps(signal) {
  const windows=process.platform==='win32';
  try {
    const r=await runLocal(windows?'tasklist.exe':'ps',windows?['/FO','CSV','/NH']:['-eo','comm='],{signal,limit:500000});
    const apps=Object.fromEntries(Object.entries(processes).map(([name,pattern])=>[name,r.code===0&&pattern.test(r.stdout)]));
    if(windows&&(!apps.gemini||!apps.claude)){
      // Read only known process wrappers. Report names, never command lines.
      const probe=String.raw`$ErrorActionPreference='SilentlyContinue'
        $processes=Get-CimInstance Win32_Process -Filter "Name = 'node.exe' OR Name = 'bun.exe'"
        foreach ($p in $processes) {
          if ($p.CommandLine -match '[@]google[\\/]gemini-cli[\\/]') { 'gemini' }
          if ($p.CommandLine -match '[@]anthropic-ai[\\/]claude-code[\\/]') { 'claude' }
        }`;
      try {
        const wrappers=await runLocal('powershell.exe',['-NoProfile','-NonInteractive','-Command',probe],{signal,timeout:3500});
        for(const name of wrappers.stdout.trim().split(/\s+/))if(name==='gemini'||name==='claude')apps[name]=true;
      } catch {}
    }
    return apps;
  } catch { return {}; }
}

async function codexStatus(signal) {
  try {
    const windows=process.platform==='win32';
    const r=await runLocal(windows?'cmd.exe':'codex',windows?['/d','/c','codex login status']:['login','status'],{signal,timeout:5000,env:cliEnv()});
    return {installed:r.code===0||/not logged|unauthenticated/i.test(r.stdout+'\n'+r.stderr),ready:r.code===0};
  } catch { return {installed:false,ready:false}; }
}

export function discoveryPorts(currentURL) {
  const urls=['http://127.0.0.1:4096','http://127.0.0.1:4097','http://127.0.0.1:28894'];
  return [...new Set([currentURL,...urls])];
}

export async function checkOpenCode(url, auth, signal) {
  try {
    const bounded=AbortSignal.any([signal,AbortSignal.timeout(1700)].filter(Boolean));
    const output=await fetch(url+'/api/info',{signal:bounded,redirect:'error',headers:auth?{Authorization:auth}:{}});
    const protectedService=output.status===401;
    const jsonResponse=output.ok&&/application\/json/i.test(output.headers.get('content-type')||'');
    await output.body?.cancel();
    return {url,ready:jsonResponse,protected:protectedService};
  } catch { return {url,ready:false,protected:false}; }
}

export async function discoverProviders(url, auth, signal) {
  const [apps,codex,endpoints]=await Promise.all([
    runningApps(signal),codexStatus(signal),
    Promise.all(discoveryPorts(url).map(address=>checkOpenCode(address,address===url?auth:'',signal)))
  ]);
  return {apps,codex,endpoints:endpoints.filter(row=>row.ready||row.protected)};
}
