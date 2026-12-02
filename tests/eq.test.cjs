const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const E=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/eq.js'),'utf8')+'\nOrbitEQ');
test('EQ presets bound ten frequencies, gains and Q values',()=>{
 const eq=E.normalize({preamp:8,bands:[{frequency:1,gain:99,q:20,type:'garbage'},{gain:NaN}]});
 assert.equal(eq.bands.length,10);
 assert.equal(eq.preamp,0);
 assert.equal(eq.bands[0].frequency,20);
 assert.equal(eq.bands[0].gain,12);
 assert.equal(eq.bands[0].q,12);
 assert.equal(eq.bands[0].type,'peaking');
 assert.equal(eq.bands[1].gain,0);
});
test('EQ imports supported APO/AutoEq filters and only exports compatible commands',()=>{
 const profile=E.read('Preamp: -4.5 dB\nFilter 1: ON PK Fc 125 Hz Gain 4 dB Q 1.2\nFilter 2: ON HPQ Fc 28 Hz Q 0.707\nFilter 3: ON LSC Fc 100 Hz Gain -2 dB Q 0.71');
 assert.equal(profile.bands[1].type,'highpass');
 assert.equal(profile.bands[2].type,'lowshelf');
 assert.match(E.apo(profile),/Filter 2: ON HPQ Fc 28\.0 Hz Q 0\.707/);
 assert.throws(()=>E.read('Include: config.txt'));
 assert.throws(()=>E.read('{"bands":[]}'));
});
test('The soft limiter is monotonic, symmetric, and peaks below -1 dBFS',()=>{
 const curve=E.limiterCurve();
 assert.equal(curve[1024],0);
 assert.ok(curve.at(-1)<=10**(-1/20));
 assert.equal(curve[0],-curve.at(-1));
 assert.ok(curve.every((x,i)=>i===0||x>=curve[i-1]));
});
test('Every preset has ten bounded gains and unique ids',()=>{
 const ids=E.presetList.map(p=>p.id);
 assert.equal(new Set(ids).size,ids.length);
 assert.ok(ids.length>=40);
 for(const entry of E.presetList){
  assert.equal(entry.gains.length,10,entry.id);
  assert.ok(entry.gains.every(g=>g>=-12&&g<=12),entry.id);
  assert.equal(E.preset(entry.id).bands.length,10);
 }
 assert.equal(E.preset('podcast').bands[0].type,'highpass');
 assert.equal(E.preset('nonexistent').bands[5].gain,0);
});
test('Peak estimate matches a single peaking boost and keeps APO export from clipping',()=>{
 const one=E.normalize({bands:[{frequency:1000,gain:6,q:1.4,type:'peaking'}]});
 assert.ok(Math.abs(E.peak(one)-6)<.3,String(E.peak(one)));
 const shelf=E.normalize({bands:[{frequency:100,gain:6,q:.707,type:'lowshelf'}]});
 assert.ok(E.peak(shelf)>5.5&&E.peak(shelf)<6.6);
 assert.equal(E.peak(E.preset('flat')),0);
 const text=E.apo(one);
 const pre=Number(/Preamp: (-?[\d.]+) dB/.exec(text)[1]);
 assert.ok(pre<=-6&&pre>-7.5,String(pre));
 // Spread boosts overlap far less than their plain sum, so the preamp is no longer over-cautious.
 const wide=E.preset('rock');
 assert.ok(Number(/Preamp: (-?[\d.]+) dB/.exec(E.apo(wide))[1])>-(wide.bands.reduce((s,b)=>s+Math.max(0,b.gain),0)));
});
test('Bypass export is a flat, valid APO file',()=>{
 const text=E.apo(E.preset('rock'),{bypass:true});
 assert.match(text,/Preamp: 0\.00 dB/);
 assert.doesNotMatch(text,/Filter/);
 for(const preset of E.presetList){
  const lines=E.apo(E.preset(preset.id)).split(/\r\n/).filter(Boolean);
  assert.ok(lines.length<=40);
  for(const line of lines)assert.match(line,/^(#.*|Preamp: -?\d+(\.\d+)? dB|Filter \d+: ON (PK|LS|HS|HPQ|LPQ) Fc \d+(\.\d+)? Hz( Gain -?\d+(\.\d+)? dB)?( Q \d+(\.\d+)?)?)$/,line);
 }
});
