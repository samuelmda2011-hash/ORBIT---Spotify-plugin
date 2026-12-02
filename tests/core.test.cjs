const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const context=vm.createContext({URL,performance,Date});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/locale.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'../src/core.js'),'utf8')+'\nglobalThis.C=OrbitCore;',context);
const C=context.C;
const track=(id='a',progress=0,playing=true)=>({id,uri:id,title:'Music '+id,album:'Album',albumId:'album',artist:'Artist',duration:180000,progress,playing});
test('Session ranking counts forward playback, excludes pauses, seeks and long gaps',()=>{
 const s=new C.SessionTracker().start();s.sample(track('a',0),0);s.sample(track('a',1000),1000);s.sample(track('a',2000),2000);
 s.sample(track('a',2000,false),3000);s.sample(track('a',2000,false),4000);s.sample(track('a',2000,true),5000);s.sample(track('a',3000),6000);
 assert.equal(s.summary().totalMs,3000);
 s.sample(track('a',120000),7000);assert.equal(s.summary().totalMs,3000);
 s.sample(track('a',121000),8000);assert.equal(s.summary().totalMs,4000);
 s.sample(track('a',170000),90000);assert.equal(s.summary().totalMs,4000);
 const done=s.finish('track');s.sample(track('a',180000),100000);assert.equal(done.totalMs,4000);assert.equal(s.summary().totalMs,4000);
});
test('Album aggregation can select a different winner than the single top track',()=>{
 const saved={active:true,startedAt:1,tracks:[{...track('a'),heardMs:60000,album:'One',albumId:'one'},{...track('b'),heardMs:40000,album:'Two',albumId:'two'},{...track('c'),heardMs:40000,album:'Two',albumId:'two'}]};
 const s=new C.SessionTracker(saved);assert.equal(s.summary('track').winner.id,'a');assert.equal(s.summary('album').album.title,'Two');assert.equal(s.summary('album').album.heardMs,80000);assert.equal(s.summary('album').winner.id,'b');
});
test('A restored session never counts the offline gap',()=>{
 const s=new C.SessionTracker({active:true,startedAt:1,tracks:[{...track('a'),heardMs:2000}]});s.sample(track('a',90000),999999);assert.equal(s.summary().totalMs,2000);s.sample(track('a',91000),1000999);assert.equal(s.summary().totalMs,3000);
});
test('Marked snippets override suggestions and always fit within track duration',()=>{
 assert.equal(C.excerpt({...track(),mark:170000}).start,150000);assert.equal(C.excerpt({...track(),duration:12000,mark:9000}).length,12000);assert.equal(C.excerpt({...track(),duration:12000,mark:9000}).start,0);
 assert.equal(C.excerpt({...track(),bins:{2:1000,5:4000}}).start,75000);assert.equal(C.excerpt({...track(),mark:10000,bins:{5:9999}}).start,10000);assert.equal(C.excerpt({...track(),duration:0}).length,0);
});
test('Appearance settings and artwork URLs reject active content',()=>{
 const s=C.normalizeSettings({accent:'url(javascript:x)',aiPrimary:'red;position:fixed',speed:999,symbolData:'data:image/svg+xml,<svg onload="x"/>'});assert.equal(s.accent,'#d9f99b');assert.equal(s.speed,40);assert.equal(s.symbolData,'');assert.equal(C.coverURL('javascript:alert(1)'),C.FALLBACK);assert.equal(C.coverURL('https://user:password@example.com/a'),C.FALLBACK);assert.equal(C.coverURL('spotify:image:abcdef'),'https://i.scdn.co/image/abcdef');assert.equal(C.normalizeSettings(null,true).motion,false);
});

test('Visualizer signal follows track position and reads real audio samples',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../src/visual-signal.js'),'utf8');
 const context=vm.createContext({});
 vm.runInContext(source+'\nglobalThis.S=OrbitVisualSignal;',context);
 const S=context.S,signal=S.frame();
 const analysis=S.prepare({beats:[{start:0,duration:.5,confidence:1},{start:.5,duration:.5,confidence:1}],
  segments:[{start:0,duration:1,loudness_start:-4,loudness_max:-4,pitches:[1]}]});
 assert.ok(S.readAnalysis(analysis,.51,signal).drums>.8);
 assert.equal(signal.bass,0);
 assert.ok(S.readAnalysis(analysis,.83,signal).drums<.15);
 const analyser={getByteFrequencyData(out){out.fill(0);out[1]=255;},getByteTimeDomainData(out){out.fill(160);}};
 S.readLive(analyser,new Uint8Array(1024),new Uint8Array(2048),signal);
 assert.ok(signal.bins[0]>0&&signal.wave[0]===.25&&signal.energy>.5);
 assert.equal(S.decodeLive({bins:[],wave:[]},signal),false);
 assert.equal(S.decodeLive({bins:Array(32).fill(.7),wave:Array(96).fill(-.3),energy:.6,bass:.4},signal),true);
 assert.equal(signal.bass,.4);
});

test('Live features distinguish an attack from a sustained middle-frequency peak',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../src/visual-signal.js'),'utf8');
 const context=vm.createContext({});
 vm.runInContext(source+'\nglobalThis.S=OrbitVisualSignal;',context);
 const S=context.S,meter=new S.Features(),sample=S.frame(),out=S.frame();
 meter.update(sample,out,30);
 sample.energy=.25;
 for(let i=20;i<32;i++)sample.bins[i]=.8;
 meter.update(sample,out,60);
 assert.ok(out.drums>.8);
 assert.equal(out.melody,0);
 sample.bins.fill(0);sample.bins[12]=.8;
 for(let t=90;t<=420;t+=30)meter.update(sample,out,t);
 assert.ok(out.melody>.6);
 assert.ok(out.drums<.1);
 meter.reset();meter.update(sample,out,600);
 assert.equal(out.drums,0);
 assert.equal(out.melody,0);
});

test('Halo uses only rays, Matriz uses only points and Neurônios sends moving signals through the network',()=>{
 const api=vm.createContext({});
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/locale.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'../src/visual-modes.js'),'utf8')+'\nglobalThis.M=OrbitVisualModes;',api);
 const draw=(mode,{time=0,energy=.5,bass=.35}={})=>{
  const commands=[];
  const ctx=Object.fromEntries(['clearRect','save','restore','translate','beginPath','arc','fill','moveTo','lineTo','stroke'].map(
   name=>[name,(...args)=>commands.push([name,...args])]));
  api.M.draw(ctx,420,420,mode,{time,energy,bass,lite:true,hue:217,saturation:75,bins:Array(32).fill(energy)});
  return commands;
 };
 for(const mode of ['cd','vinyl']){
   assert.equal(api.M.usesSignal(mode),false);
   assert.equal(draw(mode).length,1);
 }
 const dots=draw('dots');
 assert.ok(dots.some(([name])=>name==='arc'));
 assert.equal(dots.some(([name])=>name==='lineTo'),false);
 assert.notDeepEqual(dots,draw('dots',{energy:0}));
 const halo=draw('halo');
 assert.ok(halo.some(([name])=>name==='lineTo'));
 assert.equal(halo.some(([name])=>name==='arc'),false);
 assert.notDeepEqual(halo,draw('halo',{energy:0}));
 const signal=draw('neurons');
 assert.notDeepEqual(signal,draw('neurons',{time:1}));
 assert.ok(signal.filter(([name])=>name==='stroke').length>draw('neurons',{energy:0,bass:0}).filter(([name])=>name==='stroke').length);
});

function activityWorld(seed){
 const store=new Map(seed?[['orbit:activity:v1',JSON.stringify(seed)]]:[]);
 const localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
 const ctx=vm.createContext({URL,performance,Date,localStorage,setTimeout:()=>0,clearTimeout:()=>{},Intl});
 vm.runInContext(['locale.js','core.js','activity.js'].map(n=>fs.readFileSync(path.join(__dirname,'../src/'+n),'utf8')).join('\n')+'\nglobalThis.C=OrbitCore;globalThis.A=OrbitActivity;',ctx);
 return {C:ctx.C,A:ctx.A,store};
}
const NOW=new Date(2026,10,27,15,0,0);
test('Activity stays off until the Spotify adapter enables it and ignores impossible credits',()=>{
 const {A}=activityWorld();
 A.add(5000);assert.equal(A.summary(NOW).hasData,false);
 A.enabled=true;A.add(0);A.add(-5);A.add(90000);assert.equal(A.summary(NOW).hasData,false,'créditos de 0, negativos ou acima de 60 s não contam');
 A.add(4000);assert.equal(A.summary().hasData,true);
});
test('Activity series, weekly totals and heat levels use real recorded days only',()=>{
 const day=n=>{const d=new Date(2026,10,27-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
 const {A}=activityWorld({version:1,days:{[day(0)]:3600000,[day(2)]:1800000,[day(9)]:900000,'lixo':5,'2026-13-99x':7}});
 const rows=A.series(28,NOW);
 assert.equal(rows.length,28);assert.equal(rows.at(-1).key,day(0));assert.equal(rows[0].key,day(27));
 const summary=A.summary(NOW);
 assert.equal(summary.weekMs,3600000+1800000);assert.equal(summary.previousMs,900000);assert.equal(summary.activeDays,3);
 const levels=A.levels(rows);
 assert.equal(levels.at(-1),4);assert.equal(levels[rows.length-3],2,'metade do pico cai no nível 2');assert.equal(levels[0],0);
 assert.equal(Math.max(...levels),4);
});
test('Activity persists on flush, drops old days and can be cleared',()=>{
 const seed={version:1,days:{}};for(let i=0;i<150;i++){const d=new Date(2026,5,1+i);seed.days[d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')]=60000;}
 const {A,store}=activityWorld(seed);
 A.enabled=true;A.add(3000);A.flush();
 const saved=JSON.parse(store.get('orbit:activity:v1'));
 assert.ok(Object.keys(saved.days).length<=120,'guarda no máximo 120 dias');
 A.clear();assert.deepEqual(JSON.parse(store.get('orbit:activity:v1')).days,{});assert.equal(A.summary(NOW).hasData,false);
});
test('Session playback credit feeds listening activity',()=>{
 const {C,A}=activityWorld();A.enabled=true;
 const s=new C.SessionTracker().start();s.sample(track('a',0),0);s.sample(track('a',1000),1000);s.sample(track('a',2000),2000);
 assert.equal(A.series(1)[0].ms,2000);
});
test('Appearance settings are normalized: surface, density, radius and focus rings',()=>{
 const d=C.normalizeSettings({});
 assert.equal(d.surface,'graphite');assert.equal(d.density,1);assert.equal(d.radius,20);assert.equal(d.boldFocus,false);
 const v=C.normalizeSettings({surface:'copper',density:1.6,radius:99,boldFocus:true});
 assert.equal(v.surface,'copper');assert.equal(v.density,2);assert.equal(v.radius,30);assert.equal(v.boldFocus,true);
 const bad=C.normalizeSettings({surface:'<script>',density:'x',radius:'y',boldFocus:1});
 assert.equal(bad.surface,'graphite');assert.equal(bad.density,1);assert.equal(bad.radius,20);assert.equal(bad.boldFocus,false);
});
