'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'..','src','windows-audio.js'),'utf8');

// Counts how often the Windows audio bridge asks for a frame during half a second.
async function requests(away){
  let count=0;
  const sandbox={AbortSignal,AbortController,performance,setTimeout,clearTimeout,orbitText:value=>value,
    fetch:async()=>{count++;return {ok:true,status:200,json:async()=>({status:'ready',energy:.5,bass:.5})};}};
  const bridge=vm.runInNewContext(source+';OrbitWindowsAudio',sandbox);
  const controller=new AbortController();
  const done=bridge.read('a'.repeat(43),controller.signal,()=>{},()=>false,()=>away);
  await new Promise(resolve=>setTimeout(resolve,500));
  controller.abort();await done;
  return count;
}

test('the audio bridge polls less while ORBIT is not focused',async()=>{
  const focused=await requests(false),away=await requests(true);
  assert.ok(away<=9,`away: ${away} requests`);
  assert.ok(focused>away,`focused: ${focused}, away: ${away}`);
});

test('no keyframe animates a property that forces layout',()=>{
  const folder=path.join(__dirname,'..','src');
  for(const file of fs.readdirSync(folder).filter(name=>name.endsWith('.css'))){
    const css=fs.readFileSync(path.join(folder,file),'utf8');
    for(const [frames,name] of css.matchAll(/@keyframes\s+([\w-]+)\s*\{(?:[^{}]*\{[^{}]*\})+[^{}]*\}/g)){
      assert.doesNotMatch(frames,/[{;]\s*(width|height|top|left|right|bottom|margin|padding)[\w-]*\s*:/,`${file}: ${name}`);
    }
  }
});
