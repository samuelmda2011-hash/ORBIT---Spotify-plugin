'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const appearance=read('src/appearance.js');
const block=appearance.match(/const materials=\{([\s\S]*?)\};/)[1];
const materials=[...block.matchAll(/(\w+):'([^']+)'/g)].map(([,id,name])=>({id,name}));

test('the material list offers the six surface materials',()=>{
  for(const id of ['wood','marble','metal','carbon','linen','concrete'])assert.ok(materials.some(m=>m.id===id),id);
});

test('the material sheet, the CSS and the positions agree on the number of rows',()=>{
  const rows=Math.ceil(materials.length/4);
  // Lossy WebP: the frame height is a 14-bit little-endian value at byte 28.
  const sheet=fs.readFileSync(path.join(__dirname,'..','theme-art','materials.webp'));
  assert.equal(sheet.toString('ascii',12,16),'VP8 ');
  assert.equal(sheet.readUInt16LE(28)&0x3fff,rows*160);
  const sizes=[...read('src/desktop-themes.css').matchAll(/var\(--material-position\) \/ 400% (\d+)%/g)];
  assert.ok(sizes.length>0);
  for(const [,height] of sizes)assert.equal(Number(height),rows*100);
  assert.ok(appearance.includes(`Math.floor(index/4)*100/${rows-1}`),'row position');
});

test('every material name is translated',()=>{
  const words=JSON.parse(read('src/locales.json'));
  for(const {name} of materials)assert.equal(words[name]?.length,2,name);
});
