const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const ROOT=path.join(__dirname,'..'),bundle=fs.readFileSync(path.join(ROOT,'orbit.js'),'utf8');
function fixture({settings={},reduced=false,manualOpen=true,deferReady=false,musicAPI={},windows=false,modal=false,installKey='',audioKey='',locale='pt-BR',beforeOpen,realClock=false}={}){
 const dom=new JSDOM('<button id="original">Player</button>',{url:'https://orbit.test',runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window;w.matchMedia=()=>({matches:reduced});Object.defineProperty(w.navigator,'platform',{value:windows?'Win32':'Linux x86_64'});if(modal){w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(){this.open=false;};}w.localStorage.setItem('orbit:settings:v1',JSON.stringify({introEnabled:false,...settings}));
 let playing=true,position=0,clock=0,volume=.65,shuffle=false,repeat=0;if(!realClock)Object.defineProperty(w.performance,'now',{value:()=>clock});const events=new Map(),controls=[];const metadata={title:'Track one',artist_name:'Artist one',album_title:'Album one',album_uri:'spotify:album:one',image_large_url:'spotify:image:abcdef'};
 const player={data:{item:{uri:'spotify:track:one',metadata}},isPlaying:()=>playing,getProgress:()=>position,getDuration:()=>180000,getVolume:()=>volume,getShuffle:()=>shuffle,getRepeat:()=>repeat,
  setVolume(value){volume=value;controls.push(['volume',value]);},setShuffle(value){shuffle=value;controls.push(['shuffle',value]);},setRepeat(value){repeat=value;controls.push(['repeat',value]);},
  addEventListener(e,fn){if(!events.has(e))events.set(e,new Set());events.get(e).add(fn);},removeEventListener(e,fn){events.get(e)?.delete(fn);},
  togglePlay(){playing=!playing;controls.push('toggle');emit('onplaypause');},play(){playing=true;controls.push('play');emit('onplaypause');},pause(){playing=false;controls.push('pause');emit('onplaypause');},next(){controls.push('next');if(player.data?.item){player.data.item.uri='spotify:track:advanced';position=0;emit('songchange');}},back(){controls.push('back');},seek(ms){position=ms;controls.push(ms);emit('onprogress');},async playUri(uri,start,options){player.context=start?.contextURI||'';player.data.item.uri=uri;playing=true;controls.push(player.data.item.uri);emit('songchange');}};
 function emit(e){for(const fn of [...events.get(e)||[]])fn();}
 class Button{constructor(label,icon,fn){this.element=w.document.createElement('button');this.element.textContent=label;this.element.onclick=fn;w.document.body.append(this.element);}deregister(){this.element.remove();}}
 const api={Player:player,Playbar:{Button},showNotification:()=>{},...musicAPI};if(!deferReady)w.Spicetify=api;w.document.getElementById('original').focus();beforeOpen?.(w);w.eval(bundle.replace('__ORBIT_INSTALL_KEY__',installKey).replace('__ORBIT_AUDIO_KEY__',audioKey).replace('__ORBIT_INSTALL_LOCALE__',locale));if(manualOpen&&!w.document.getElementById('orbit-extension-root'))w.__orbitExtension.open();
 const shadow=()=>w.document.getElementById('orbit-extension-root')?.shadowRoot;const $=s=>shadow()?.querySelector(s);const click=s=>$(s).click();const setting=(key,value)=>{const el=$('[data-setting='+key+']');if(el.type==='checkbox')el.checked=value;else el.value=String(value);el.dispatchEvent(new w.Event(el.tagName==='TEXTAREA'||el.type==='text'?'change':'input',{bubbles:true}));};
 function close(){w.__orbitExtension?.destroy();w.close();}
 return {dom,w,player,events,controls,metadata,emit,$,click,setting,close,shadow,makeReady(){w.Spicetify=api;},setPosition(ms){position=ms;emit('onprogress');},advance(ms){clock+=ms;position+=ms;emit('onprogress');}};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
test('Spotify startup opens ORBIT once and closing it does not trigger an automatic reopen',()=>{const f=fixture({manualOpen:false});try{assert.ok(f.shadow());assert.equal(f.w.document.querySelectorAll('#orbit-extension-root').length,1);f.w.__orbitExtension.close();f.emit('songchange');f.emit('onplaypause');assert.equal(f.shadow(),undefined);f.w.document.dispatchEvent(new f.w.KeyboardEvent('keydown',{code:'KeyO',altKey:true,shiftKey:true,bubbles:true}));assert.ok(f.shadow());assert.equal(f.w.document.querySelectorAll('#orbit-extension-root').length,1);}finally{f.close();}});
test('Startup preference is saved independently of the comet and preserved across extension reloads',()=>{const f=fixture({manualOpen:false,settings:{openOnStartup:false,accent:'#123456'}});try{assert.equal(f.shadow(),undefined);f.w.__orbitExtension.open();f.setting('openOnStartup',true);f.w.eval(bundle);assert.ok(f.shadow());assert.equal(f.$('[data-setting=openOnStartup]').checked,true);assert.equal(f.$('.intro-layer').hidden,true);assert.equal(f.$('[data-setting=accent]').value,'#123456');f.setting('openOnStartup',false);f.w.eval(bundle);assert.equal(f.shadow(),undefined);}finally{f.close();}});
test('Automatic opening waits for Spicetify readiness',async()=>{const f=fixture({manualOpen:false,deferReady:true});try{assert.equal(f.shadow(),undefined);f.makeReady();await new Promise(resolve=>setTimeout(resolve,350));assert.ok(f.shadow());assert.equal(f.w.document.querySelectorAll('#orbit-extension-root').length,1);}finally{f.close();}});
test('Music home is the default, all navigation destinations and visual modes are accessible',()=>{const f=fixture();try{assert.equal(f.$('[data-page=home]').hidden,false);assert.equal(f.$('.playing-title').textContent,'Track one');for(const name of ['home','search','library','recent','companion','session','atelier','connect','listen']){f.click('.rail [data-tab='+name+']');assert.equal(f.$('[data-page='+name+']').hidden,false);}for(const mode of ['cd','vinyl','waves','art','neurons','terrain','hifi','orbit','halo','dots']){f.click('[data-mode='+mode+'].mode');assert.equal(f.$('.orbit-app').dataset.mode,mode);}assert.equal(f.$('.cover').src,'https://i.scdn.co/image/abcdef');}finally{f.close();}});
test('Comet opening is separate from reveal and can be skipped',()=>{const f=fixture({settings:{introEnabled:true}});try{assert.equal(f.$('.intro-layer').hidden,false);assert.equal(f.$('.reveal-layer').hidden,true);f.click('[data-cmd=skip-intro]');assert.equal(f.$('.intro-layer').hidden,true);f.click('.rail [data-tab=atelier]');f.setting('symbol','diamond');f.click('[data-cmd=intro]');assert.equal(f.$('.intro-layer').hidden,false);assert.equal(f.$('.comet-symbol path').getAttribute('d'),'m12 0 10 12-10 12L2 12z');}finally{f.close();}});
test('Manual appearance choices persist and are not overwritten by personality',()=>{const f=fixture();try{f.click('.rail [data-tab=companion]');f.click('[data-persona=bright]');f.setting('aiPrimary','#123456');f.setting('accent','#123456');assert.equal(f.$('.orbit-app').style.getPropertyValue('--accent-ink'),'#ffffff');f.setting('avatar','numbers');f.setting('voiceMode','silent');f.setting('aiName','Test companion');assert.equal(f.$('.orbit-app').style.getPropertyValue('--ai-primary'),'#123456');f.w.__orbitExtension.close();f.w.__orbitExtension.open();assert.equal(f.$('.avatar').dataset.avatar,'numbers');assert.equal(f.$('[data-setting=aiPrimary]').value,'#123456');assert.equal(f.$('.companion-name').textContent,'Test companion');}finally{f.close();}});
test('Reduced motion shows a stationary opening and leaves animation disabled',()=>{
 const f=fixture({reduced:true,settings:{introEnabled:true}});
 try{
  const layer=f.$('.intro-layer');
  assert.equal(layer.hidden,false);
  assert.equal(layer.classList.contains('is-still'),true);
  assert.equal(layer.classList.contains('animate'),false);
  assert.equal(f.$('.orbit-app').dataset.motion,'off');
  f.click('[data-cmd=skip-intro]');
  assert.equal(layer.hidden,true);
  assert.equal(f.$('.shell').inert,false);
 }finally{f.close();}
});
test('Startup comet waits for visible paint and starts again if Spotify was minimized mid-intro',()=>{
 let hidden=true,serial=0;
 const frames=new Map();
 function frame(){
  const pending=[...frames.values()];
  frames.clear();
  for(const call of pending)call();
 }
 const f=fixture({manualOpen:false,settings:{introEnabled:true},beforeOpen(w){
  Object.defineProperty(w.document,'hidden',{get:()=>hidden});
  w.requestAnimationFrame=callback=>{frames.set(++serial,callback);return serial;};
  w.cancelAnimationFrame=handle=>frames.delete(handle);
 }});
 try{
  const layer=f.$('.intro-layer');
  assert.equal(layer.hidden,true);
  frame();frame();
  assert.equal(layer.classList.contains('animate'),false);
  function changeVisibility(value){
   hidden=value;
   f.w.document.dispatchEvent(new f.w.Event('visibilitychange'));
  }
  changeVisibility(false);
  assert.equal(layer.hidden,false);
  assert.equal(f.$('.shell').inert,true);
  frame();
  assert.equal(layer.classList.contains('animate'),false);
  frame();
  assert.equal(layer.classList.contains('animate'),true);
  changeVisibility(true);
  frame();frame();
  assert.equal(layer.classList.contains('animate'),false);
  changeVisibility(false);
  frame();frame();
  assert.equal(layer.classList.contains('animate'),true);
  const done=new f.w.Event('animationend');
  Object.defineProperty(done,'animationName',{value:'orbit-comet'});
  f.$('.comet-frame').dispatchEvent(done);
  assert.equal(layer.hidden,true);
  assert.equal(f.$('.shell').inert,false);
 }finally{f.close();}
});
test('Installed language translates navigation, startup and playback labels while preserving track metadata',()=>{
 for(const [locale,home,settings,skip,pause] of [
  ['pt-BR','Início','Configurações','Pular abertura','Pausar'],
  ['en-US','Home','Settings','Skip intro','Pause'],
  ['es-ES','Inicio','Ajustes','Saltar introducción','Pausar']
 ]){
  const f=fixture({locale,settings:{introEnabled:true}});
  try{
   assert.equal(f.$('.orbit-app').lang,locale);
   assert.equal(f.$('[data-tab=home]').getAttribute('aria-label'),home);
   assert.equal(f.$('[data-tab=settings]').textContent.trim(),settings);
   assert.equal(f.$('[data-cmd=skip-intro]').textContent,skip);
   assert.equal(f.$('[data-action=toggle]').getAttribute('aria-label'),pause);
   f.metadata.title='Início';f.emit('songchange');
   assert.equal(f.$('.playing-title').textContent,'Início');
  }finally{f.close();}
 }
});
test('Fictional reveal is labelled, skippable and does not replay a real track',async()=>{const f=fixture({settings:{revealSound:false}});try{f.click('.rail [data-tab=session]');f.click('[data-cmd=example]');assert.equal(f.$('.reveal-layer').hidden,false);assert.equal(f.$('.intro-layer').hidden,true);assert.equal(f.$('.reveal-layer').dataset.phase,'prepare');f.click('[data-cmd=skip-reveal]');assert.equal(f.$('.reveal-layer').dataset.phase,'revealed');assert.match(f.$('.reveal-label').textContent,/FICTÍCIO/);assert.equal(f.$('.snippet-button').disabled,true);assert.equal(f.controls.length,0);f.click('[data-cmd=close-reveal]');assert.equal(f.$('.reveal-layer').hidden,true);}finally{f.close();}});
test('Native playback controls and seek still call the Spotify adapter',async()=>{const f=fixture();try{f.click('[data-action=toggle]');f.click('[data-action=next]');f.click('[data-action=back]');const progress=f.$('.progress');progress.value='500';progress.dispatchEvent(new f.w.Event('change'));assert.deepEqual(f.controls,['toggle','next','back',90000]);assert.equal(f.$('.orbit-app').dataset.running,'false');}finally{f.close();}});
test('Metadata is rendered as text, and unsafe covers use the bundled fallback',()=>{const f=fixture();try{f.metadata.title='<img src=x onerror=alert(1)>';f.metadata.image_large_url='javascript:alert(1)';f.emit('songchange');assert.equal(f.$('.visual-track-title').textContent,'<img src=x onerror=alert(1)>');assert.equal(f.$('.track img'),null);assert.ok(f.$('.cover').src.startsWith('data:image/svg+xml'));f.player.data=null;f.emit('songchange');assert.equal(f.$('.visual-track-title').textContent,'Escolha uma música');}finally{f.close();}});
test('SVG import rejects scripts, entities, external references and event handlers',()=>{const f=fixture();try{f.w.eval(fs.readFileSync(path.join(ROOT,'src/locale.js'),'utf8')+'\n'+fs.readFileSync(path.join(ROOT,'src/assets.js'),'utf8')+'\nwindow.assets=OrbitAssets;');const safe=f.w.assets.sanitizeSVG('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>bad()</script><foreignObject/><image href="https://example.com/x"/><path d="M0 0h10v10z" fill="url(https://example.com/x)"/><circle cx="5" cy="5" r="3" fill="#ff0000"/></svg>');assert.doesNotMatch(safe,/script|foreignObject|https:|onload/);assert.match(safe,/<circle/);assert.throws(()=>f.w.assets.sanitizeSVG('<!DOCTYPE svg [<!ENTITY a SYSTEM "file:///x">]><svg/>'));}finally{f.close();}});
test('Closing and reinjecting leave only the deliberate session tracker until session ends',()=>{const f=fixture();try{f.w.__orbitExtension.close();assert.equal(f.shadow(),undefined);assert.ok([...f.events.values()].every(s=>s.size===1));f.w.__orbitExtension.open();assert.ok([...f.events.values()].every(s=>s.size===1));f.w.eval(bundle);assert.ok(f.shadow());assert.equal(f.w.document.querySelectorAll('#orbit-extension-root').length,1);assert.ok([...f.events.values()].every(s=>s.size===1));assert.equal([...f.w.document.querySelectorAll('button')].filter(b=>b.textContent==='Abrir ORBIT').length,1);f.w.__orbitExtension.destroy();assert.ok([...f.events.values()].every(s=>s.size===0));}finally{f.close();}});
test('OpenCode is never faked when connection is unavailable',async()=>{const f=fixture({settings:{aiMode:'opencode',voiceMode:'silent'}});try{f.click('.rail [data-tab=companion]');f.$('#orbit-message').value='Olá';f.$('.chat-form').dispatchEvent(new f.w.Event('submit',{bubbles:true,cancelable:true}));await settle();assert.match(f.$('.toast').textContent,/Conecte/);assert.match(f.$('.chat-feedback').textContent,/Conecte o Companion/);assert.equal(f.$('#orbit-message').value,'Olá');assert.equal(f.$('.ai-status').textContent,'Companion desconectado');}finally{f.close();}});
test('Ending a measured session freezes its ranking and plays the marked excerpt only on reveal',async()=>{const f=fixture({settings:{revealSound:false}});try{for(let i=0;i<3;i++)f.advance(1000);f.click('[data-cmd=mark]');f.click('.end-session');await settle();assert.equal(f.$('.reveal-layer').dataset.phase,'prepare');assert.deepEqual(f.controls,['pause']);assert.equal(f.$('.reveal-title').textContent,'Track one');f.click('[data-cmd=skip-reveal]');await settle();assert.ok(f.controls.some(c=>Array.isArray(c)===false&&c===3000));assert.ok(f.controls.includes('play'));f.advance(30000);assert.equal(f.controls.at(-1),'pause');f.click('[data-cmd=close-reveal]');f.click('.rail [data-tab=session]');assert.equal(f.$('.metric-time').textContent,'0:03');f.w.__orbitExtension.close();assert.ok([...f.events.values()].every(s=>s.size===0));}finally{f.close();}});
test('Generated standalone HTML opens an honest local-music home without simulated listening',async()=>{const errors=[],console=new VirtualConsole();console.on('jsdomError',e=>errors.push(e.message));const dom=new JSDOM(fs.readFileSync(path.join(ROOT,'ORBIT-Preview.html'),'utf8'),{url:'file:///ORBIT-Preview.html',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:console,beforeParse(w){w.matchMedia=()=>({matches:false});}});try{const host=dom.window.document.querySelector('div'),s=host.shadowRoot;assert.ok(s.querySelector('.orbit-app'));assert.equal(s.querySelector('.intro-layer').hidden,false);s.querySelector('[data-cmd=skip-intro]').click();await settle();assert.equal(s.querySelector('[data-page=home]').hidden,false);assert.match(s.querySelector('.home-library').textContent,/Escolha suas músicas/);assert.equal(s.querySelector('.now-playing').hidden,true);assert.equal(s.querySelector('.playing-title').textContent,'Nenhuma música selecionada');s.querySelector('.rail [data-tab=session]').click();s.querySelector('[data-cmd=example]').click();assert.match(s.querySelector('.reveal-label').textContent,/FICTÍCIO/);assert.deepEqual(errors,[]);}finally{dom.window.close();}});
const samplePlaylist=(id='abc',name='Roadtrip')=>({uri:'spotify:playlist:'+id,name,images:[{url:'https://i.scdn.co/image/abcdef'}],owner:{displayName:'Samuel'},type:'playlist'});
const sampleTrack=(id='def',name='Minha música')=>({uri:'spotify:track:'+id,name,artists:[{name:'Minha banda'}],album:{name:'Meu álbum',uri:'spotify:album:abc'},duration:{milliseconds:210000},type:'track'});
test('Real account playlists open track lists, play a selected track, and remain in local viewed history after reopening',async()=>{const calls=[];const f=fixture({musicAPI:{Platform:{RootlistAPI:{async getContents(){calls.push('root');return {items:[samplePlaylist()],totalLength:1};}},PlaylistAPI:{async getContents(uri){calls.push(uri);return {items:[{track:sampleTrack()}],totalLength:1};}}}}});try{await settle();assert.equal(f.$('.home-library .collection-card b').textContent,'Roadtrip');assert.equal(f.$('.home-recent-section').hidden,true);f.click('.home-library .collection-card');await settle();assert.equal(f.$('[data-page=collection]').hidden,false);assert.equal(f.$('.collection-title').textContent,'Roadtrip');assert.equal(f.$('.music-meta b').textContent,'Minha música');assert.equal(f.$('.music-duration').textContent,'3:30');f.click('.collection-results .music-row');await settle();assert.ok(f.controls.includes('spotify:track:def'));assert.equal(f.player.context,'spotify:playlist:abc');f.click('.rail [data-tab=recent]');assert.equal(f.$('.recent-results .collection-card b').textContent,'Roadtrip');f.w.__orbitExtension.close();f.w.__orbitExtension.open();await settle();assert.equal(f.$('.home-recent .collection-card b').textContent,'Roadtrip');assert.equal(calls.filter(x=>x==='root').length,1);f.click('.rail [data-tab=recent]');f.click('[data-library=clear-recent]');assert.match(f.$('.recent-results').textContent,/próximas visitas/);}finally{f.close();}});
test('Library filters and paginates playlists, and saved albums use the account API',async()=>{const f=fixture({musicAPI:{Platform:{RootlistAPI:{async getContents({offset}){return offset?{items:[samplePlaylist('ghi','Metal')],totalLength:2}:{items:[samplePlaylist()],totalLength:2};}}},CosmosAsync:{async get(url){assert.match(url,/\/me\/albums\?/);return {items:[{album:{uri:'spotify:album:xyz',name:'Nightmare',artists:[{name:'Avenged Sevenfold'}]}}],total:1};}}}});try{await settle();f.click('.rail [data-tab=library]');await settle();assert.equal(f.$('.library-more').hidden,false);f.click('.library-more');await settle();assert.equal(f.shadow().querySelectorAll('.library-results .collection-card').length,2);f.$('.library-filter').value='metal';f.$('.library-filter').dispatchEvent(new f.w.Event('input'));assert.equal(f.shadow().querySelectorAll('.library-results .collection-card').length,1);assert.equal(f.$('.library-results .collection-card b').textContent,'Metal');f.$('.library-filter').value='';f.click('[data-kind=album]');await settle();assert.equal(f.$('.library-results .collection-card b').textContent,'Nightmare');assert.equal(f.$('.library-more').hidden,true);}finally{f.close();}});
test('Global search handles all result types, renders hostile titles as text, and plays results',async()=>{const queries=[];const f=fixture({musicAPI:{CosmosAsync:{async get(address){const u=new URL(address);if(u.pathname.endsWith('/me/playlists'))return {items:[],total:0};queries.push(u.searchParams.get('q'));return {tracks:{items:[sampleTrack('abc','<img src=x onerror=alert(1)>')],total:1},playlists:{items:[samplePlaylist()],total:1},albums:{items:[{uri:'spotify:album:xyz',name:'Meu álbum',artists:[{name:'Minha banda'}]}],total:1},artists:{items:[{uri:'spotify:artist:xyz',name:'Minha banda'}],total:1}};}}}});try{await settle();f.$('.music-search').value='Avenged Sevenfold';f.$('.search-form').dispatchEvent(new f.w.Event('submit',{bubbles:true,cancelable:true}));await settle();assert.equal(f.$('[data-page=search]').hidden,false);assert.equal(f.shadow().querySelectorAll('.result-group').length,4);assert.equal(f.$('.music-meta b').textContent,'<img src=x onerror=alert(1)>');assert.equal(f.$('.music-meta img'),null);assert.deepEqual(queries,['Avenged Sevenfold']);f.click('.search-results .music-row');await settle();assert.ok(f.controls.includes('spotify:track:abc'));f.click('[data-type=artist]');await settle();assert.equal(f.shadow().querySelectorAll('.result-group').length,1);assert.equal(f.$('.result-group h2').textContent,'Artistas');}finally{f.close();}});
test('A slow old search cannot replace a newer result or reopen the app after closing',async()=>{let resolveOld;const f=fixture({musicAPI:{CosmosAsync:{async get(address){const u=new URL(address);if(!u.pathname.endsWith('/search'))return {items:[],total:0};if(u.searchParams.get('q')==='old')return await new Promise(resolve=>{resolveOld=resolve;});return {tracks:{items:[sampleTrack('new','Novo resultado')],total:1}};}}}});try{await settle();const search=q=>{f.$('.music-search').value=q;f.$('.search-form').dispatchEvent(new f.w.Event('submit',{bubbles:true,cancelable:true}));};search('old');await settle();search('');assert.equal(f.$('.search-results').hasAttribute('aria-busy'),false);assert.match(f.$('.search-results').textContent,/quer ouvir/);search('new');await settle();assert.equal(f.$('.search-results .music-meta b').textContent,'Novo resultado');resolveOld({tracks:{items:[sampleTrack('old','Antigo')],total:1}});await settle();assert.equal(f.$('.search-results .music-meta b').textContent,'Novo resultado');f.w.__orbitExtension.close();await settle();assert.equal(f.shadow(),undefined);}finally{f.close();}});
test('Query errors have retry and native navigation, with no fake playlists',async()=>{let error=true;const paths=[];const f=fixture({musicAPI:{Platform:{History:{push(path){paths.push(path);}}},CosmosAsync:{async get(url){if(error||url.includes('/playlists/abc/items'))throw {code:403};return {items:[samplePlaylist()],total:1};}}}});try{await settle();assert.match(f.$('.home-library').textContent,/recusou/);assert.equal(f.$('.home-library .collection-card'),null);error=false;f.click('.home-library [data-library=retry]');await settle();assert.equal(f.$('.home-library .collection-card b').textContent,'Roadtrip');f.w.__orbitExtension.close();f.w.__orbitExtension.open();await settle();f.click('.home-library .collection-card');await settle();f.click('.collection-results [data-library=native]');assert.deepEqual(paths,['/playlist/abc']);assert.equal(f.shadow(),undefined);}finally{f.close();}});
test('Native web content is behind a modal layer and Windows reserves its caption area; cancel removes the layer',()=>{const f=fixture({windows:true,modal:true});try{const layer=f.w.document.getElementById('orbit-extension-layer');assert.ok(layer);assert.equal(layer.open,true);assert.equal(f.$('.orbit-app').dataset.nativeFrame,'true');assert.equal(f.$('.reveal-layer').hidden,true);layer.dispatchEvent(new f.w.Event('cancel',{cancelable:true}));assert.equal(f.shadow(),undefined);assert.equal(f.w.document.getElementById('orbit-extension-layer'),null);f.w.__orbitExtension.open();assert.equal(f.w.document.querySelectorAll('#orbit-extension-layer').length,1);}finally{f.close();}});

test('The browser launcher pairs once, detects providers and drives the local voice menu',async()=>{
 const ticket='a'.repeat(32),auth='b'.repeat(32),requests=[];
 let active=null,installed=false;
 const make=(body,status=200)=>({ok:status===200,status,async json(){return body;}});
 const dom=new JSDOM(fs.readFileSync(path.join(ROOT,'ORBIT-Preview.html'),'utf8'),{
  url:'http://127.0.0.1:43821/#orbit-setup='+ticket,runScripts:'dangerously',pretendToBeVisual:true,
  beforeParse(w){
   w.matchMedia=()=>({matches:true});
   w.fetch=async(address,options)=>{
    const route=new URL(address,w.location.href).pathname;
    requests.push(route);
    if(route==='/setup/pair'){
     assert.equal(options.headers.Authorization,'Bearer '+ticket);
     return make({code:auth});
    }
    assert.equal(options.headers.Authorization,'Bearer '+auth);
    if(route==='/health')return make({service:'ORBIT',ready:false});
    if(route==='/setup/providers')return make({
     apps:{opencode:true},endpoints:[{url:'http://127.0.0.1:4096',ready:false,protected:true}],codex:{ready:true},
     configured:{},provider:active,providerName:active?'ChatGPT via Codex':'',defaultURL:'http://127.0.0.1:4096'
    });
    if(route==='/setup/provider'){
     assert.equal(JSON.parse(options.body).provider,'codex');
     active='codex';
     return make({provider:active,providerName:'ChatGPT via Codex',ready:true});
    }
    if(route==='/setup/voices')return make({items:[
     {id:'kokoro-pf_dora',name:'Dora',engine:'kokoro',quality:'24 kHz',size:'142 MB',installed}
    ]});
    if(route==='/setup/voices/install'){
     assert.equal(JSON.parse(options.body).id,'kokoro-pf_dora');
     installed=true;
     return make({id:'kokoro-pf_dora'});
    }
    if(route==='/setup/voices/select')return make({activeVoice:'kokoro-pf_dora'});
    return make({error:'Rota inesperada'},404);
   };
  }
 });
 try{
  await settle();
  const shadow=dom.window.document.querySelector('div').shadowRoot;
  const $=selector=>shadow.querySelector(selector);
  assert.equal(dom.window.location.hash,'');
  assert.equal($('.setup-dashboard').hidden,false);
  assert.match($('.setup-providers').textContent,/Login verificado/);
  assert.match($('.setup-providers').textContent,/Senha necessária/);
  $('[data-choose-provider=codex]').click();
  $('.setup-provider-form').requestSubmit();
  await settle();
  assert.match($('.connection-status').textContent,/ChatGPT via Codex/);
  $('[data-voice-install=kokoro-pf_dora]').click();
  await settle();
  $('[data-voice-use=kokoro-pf_dora]').click();
  await settle();
  assert.match($('.managed-voice-note').textContent,/kokoro-pf_dora/);
  assert.equal(JSON.parse(dom.window.localStorage.getItem('orbit:settings:v1')).voiceMode,'piper');
  assert.equal(requests.filter(x=>x==='/setup/pair').length,1);
 }finally{dom.window.close();}
});

test('Mapa neural adds only verified songs, saves user feedback and filters duplicates on the next round',async()=>{
 const payloads=[],searched=[];
 const f=fixture({musicAPI:{CosmosAsync:{async get(address){
  const url=new URL(address);
  if(url.pathname.endsWith('/me/playlists'))return {items:[],total:0};
  const q=url.searchParams.get('q');
  searched.push(q);
  return {tracks:{total:1,items:q.includes('Lateralus')
   ? [{uri:'spotify:track:correct',name:'Lateralus',artists:[{name:'Tool'}],duration_ms:500000}]
   : [{uri:'spotify:track:wrong',name:'Mesmo nome',artists:[{name:'Outra banda'}],duration_ms:210000}]}};
 }}}});
 const response=data=>({ok:true,status:200,json:async()=>data});
 try{
  f.w.fetch=async(address,options)=>{
   const route=new URL(address).pathname;
   if(route==='/health')return response({service:'ORBIT',ready:true,provider:'codex',providerName:'ChatGPT via Codex'});
   if(route==='/chat'){
    payloads.push(JSON.parse(options.body));
    return response({items:[
     {title:'Lateralus',artist:'Tool',taste:0,reason:'Ritmo que muda'},
     {title:'Memória falsa',artist:'Ninguém',taste:0}
    ]});
   }
   if(route==='/setup/providers')return response({provider:'codex',providerName:'ChatGPT via Codex',apps:{},endpoints:[],codex:{ready:true},configured:{}});
   return response({items:[]});
  };
  f.click('.rail [data-tab=connect]');
  f.$('#orbit-token').value='a'.repeat(32);
  f.$('.connect-form').requestSubmit();
  await settle();
  f.click('.rail [data-tab=neuro]');
  assert.equal(f.$('[data-neuro=recommend]').disabled,false);
  f.$('.neuro-input').value='Metal progressivo';
  f.$('.neuro-preference').requestSubmit();
  assert.match(f.$('.neuro-count').textContent,/1 ramo · 0 músicas/);
  f.click('[data-neuro=recommend]');
  await settle();
  assert.match(f.$('.neuro-count').textContent,/1 ramo · 1 música/);
  assert.match(f.$('.neuro-results').textContent,/Lateralus/);
  assert.match(f.$('.neuro-explanation').textContent,/Por que essa\?.*Ritmo que muda/s);
  const correction=f.$('.neuro-correction-form');
  correction.elements.correction.value='Prefiro a batida, não a voz.';
  correction.requestSubmit();
  assert.match(f.$('.neuro-status').textContent,/Correção salva/);
  const dial=f.$('#orbit-neuro-boldness');
  dial.value='4';
  dial.dispatchEvent(new f.w.Event('input'));
  dial.dispatchEvent(new f.w.Event('change'));
  assert.equal(dial.getAttribute('aria-valuetext'),'Me surpreenda');
  assert.doesNotMatch(f.$('.neuro-results').textContent,/Memória falsa/);
  assert.deepEqual(searched,['Lateralus Tool','Memória falsa Ninguém']);
  f.click('[data-neuro=play]');
  await settle();
  assert.equal(f.controls.at(-1),'spotify:track:correct');
  f.click('[data-feedback=like]');
  assert.equal(f.$('.neuro-liked').textContent,'1 curtida');
  f.click('[data-neuro=recommend]');
  await settle();
  assert.equal(payloads.length,2);
  assert.equal(payloads[0].boldness,2);
  assert.equal(payloads[1].boldness,4);
  assert.deepEqual(payloads[1].corrections,[{title:'Lateralus',artist:'Tool',note:'Prefiro a batida, não a voz.'}]);
  assert.deepEqual(payloads[1].tastes,[{label:'Metal progressivo',avoid:false,liked:1,skipped:0}]);
  assert.deepEqual(payloads[1].previous,[{title:'Lateralus',artist:'Tool'}]);
  assert.equal(payloads[1].track,undefined);
  assert.equal(payloads[1].reference.title,'Track one');
  assert.equal(payloads[1].history,undefined);
  assert.equal(searched.filter(q=>q.includes('Lateralus')).length,1);
  f.w.__orbitExtension.close();
  f.w.__orbitExtension.open();
  f.click('.rail [data-tab=neuro]');
  assert.equal(f.$('[data-feedback=like]').getAttribute('aria-pressed'),'true');
  assert.equal(f.$('#orbit-neuro-boldness').value,'4');
  assert.equal(f.$('.neuro-correction-form').elements.correction.value,'Prefiro a batida, não a voz.');
  f.$('.neuro-correction').open=true;
  f.click('[data-neuro=remove-correction]');
  assert.equal(f.$('.neuro-correction-form').elements.correction.value,'');
  assert.equal(JSON.parse(f.w.localStorage.getItem('orbit:neuro:v1')).tracks[0].correction,'');
  assert.equal(f.$('.neuro-liked').textContent,'1 curtida');
  f.click('[data-neuro=clear]');
  f.click('[data-neuro=confirm-clear]');
  assert.match(f.$('.neuro-count').textContent,/0 ramos/);
  assert.equal(f.$('.neuro-liked').textContent,'0 curtidas');
 }finally{f.close();}
});

test('Home expands beyond the first local visits and saved playlists, and real feed shelves work independently',async()=>{
 const offsets=[],closed=[];
 const feedSection={uri:'spotify:section:made',data:{title:{transformedLabel:'Feito para você'}},
  sectionItems:{items:[{content:{data:{uri:'spotify:playlist:suggestion',name:'Daylist'}}}],pagingInfo:{nextOffset:10}}};
 function feedFor(sections){return {data:{home:{sectionContainer:{sections:{items:sections}}}}};}
 const f=fixture({manualOpen:false,settings:{openOnStartup:false},musicAPI:{
  Platform:{History:{push:path=>closed.push(path)},RootlistAPI:{async getContents({offset}){
   offsets.push(offset);
   return offset?{items:[samplePlaylist('extra','Playlist da próxima página')],totalLength:14}:
    {items:Array.from({length:13},(_,i)=>samplePlaylist('library'+i,'Biblioteca '+i)),totalLength:14};
  }}},
  GraphQL:{Definitions:{home:'home',homeSection:'section'},async Request(operation){
   if(operation==='home')return feedFor([feedSection]);
   return {data:{homeSections:{sections:[{...feedSection,sectionItems:{items:[{content:{data:{uri:'spotify:track:next',name:'Nova faixa'}}}]}}]}}};
  }}
 }});
 try{
  const history=Array.from({length:12},(_,i)=>({uri:'spotify:playlist:visit'+i,title:'Visita '+i}));
  f.w.localStorage.setItem('orbit:viewed:v1',JSON.stringify(history));
  f.w.__orbitExtension.open();
  await settle();
  assert.equal(f.shadow().querySelectorAll('.home-recent .collection-card').length,9);
  f.click('[data-library=home-recent-more]');
  assert.equal(f.shadow().querySelectorAll('.home-recent .collection-card').length,12);
  assert.equal(f.$('[data-library=home-recent-more]').hidden,true);
  assert.equal(f.shadow().querySelectorAll('.home-library .collection-card').length,12);
  f.click('.home-library-more');
  assert.equal(f.shadow().querySelectorAll('.home-library .collection-card').length,13);
  assert.deepEqual(offsets,[0]);
  f.click('.home-library-more');
  await settle();
  assert.equal(f.shadow().querySelectorAll('.home-library .collection-card').length,14);
  assert.deepEqual(offsets,[0,13]);
  assert.equal(f.$('.home-library-more').hidden,true);
  assert.match(f.$('.home-feed').textContent,/Feito para você.*Daylist/);
  f.click('[data-library=feed-more]');
  await settle();
  f.click('.home-feed [aria-label="Tocar Nova faixa"]');
  await settle();
  assert.ok(f.controls.includes('spotify:track:next'));
  f.click('[data-feed-native]');
  assert.deepEqual(closed,['/']);
 }finally{f.close();}
});

test('Home can show the desktop Spotify cards when its GraphQL query is unavailable',async()=>{
 const f=fixture({manualOpen:false,settings:{openOnStartup:false},musicAPI:{
  GraphQL:{Definitions:{home:'home'},async Request(){throw {status:403};}},
  Platform:{History:{location:{pathname:'/'}}}
 }});
 try{
  const main=f.w.document.createElement('main');
  main.className='Root__main-view';
  main.innerHTML='<section><h2>Feito para você</h2><a href="/playlist/localfeed">Mix do desktop</a><a href="https://other.test/playlist/nope">Ignorar</a></section>';
  f.w.document.body.append(main);
  f.w.__orbitExtension.open();
  await settle();
  assert.match(f.$('.home-feed').textContent,/Feito para você.*Mix do desktop/);
  assert.doesNotMatch(f.$('.home-feed').textContent,/Ignorar/);
 }finally{f.close();}
});

test('The player can switch order, adjust volume, mute and restore the last listening volume',async()=>{
 const f=fixture();
 try{
  const volume=f.$('.volume-slider'),order=f.$('.player-order'),mute=f.$('.volume-button');
  assert.equal(volume.value,'65');
  assert.equal(order.getAttribute('aria-pressed'),'false');
  order.click();
  await settle();
  assert.equal(order.getAttribute('aria-pressed'),'true');
  order.click();
  await settle();
  assert.equal(order.getAttribute('aria-pressed'),'false');
  volume.value='42';
  volume.dispatchEvent(new f.w.Event('input',{bubbles:true}));
  await settle();
  assert.equal(volume.getAttribute('aria-valuetext'),'42%');
  mute.click();
  await settle();
  assert.equal(volume.value,'0');
  assert.equal(mute.getAttribute('aria-label'),'Restaurar volume');
  mute.click();
  await settle();
  assert.equal(volume.value,'42');
  assert.deepEqual(f.controls,[['shuffle',true],['shuffle',false],['volume',.42],['volume',0],['volume',.42]]);
  f.click('.rail [data-tab=neuro]');
  assert.equal(f.$('[data-setting=neuroEffects]').checked,true);
  f.click('[data-neuro=expand]');
  assert.equal(f.$('.neuro-page').dataset.expanded,'true');
  f.click('[data-neuro=expand]');
  assert.equal(f.$('.neuro-page').dataset.expanded,'false');
 }finally{f.close();}
});

test('Local preview plays the next file at its end even after the listening session is closed',async()=>{
 const source=fs.readFileSync(path.join(ROOT,'ORBIT-Preview.html'),'utf8');
 let audio,sourceCount=0;
 const dom=new JSDOM(source,{url:'https://orbit.test',runScripts:'dangerously',pretendToBeVisual:true,
  beforeParse(w){
   w.matchMedia=()=>({matches:true});
   w.URL.createObjectURL=()=> 'blob:https://orbit.test/'+(++sourceCount);
   w.URL.revokeObjectURL=()=>{};
   w.Audio=class extends w.EventTarget{
    constructor(){super();audio=this;this.paused=true;this.ended=false;this.duration=18;this.currentTime=0;this.volume=1;}
    load(){this.currentTime=0;this.ended=false;this.dispatchEvent(new w.Event('loadedmetadata'));}
    play(){this.paused=false;this.dispatchEvent(new w.Event('play'));}
    pause(){this.paused=true;this.dispatchEvent(new w.Event('pause'));}
    end(){this.currentTime=this.duration;this.paused=true;this.ended=true;this.dispatchEvent(new w.Event('ended'));}
   };
  }});
 try{
  const w=dom.window,s=w.document.querySelector('div').shadowRoot,$=q=>s.querySelector(q);
  const input=$('.audio-file');
  Object.defineProperty(input,'files',{value:['Primeira','Segunda','Terceira'].map(title=>new w.File(['audio'],title+'.wav',{type:'audio/wav'}))});
  input.dispatchEvent(new w.Event('change'));
  await settle();
  assert.equal($('.playing-title').textContent,'Primeira');
  $('.end-session').click();
  await settle();
  $('[data-cmd=close-reveal]').click();
  $('[data-action=toggle]').click();
  audio.end();
  await settle();
  assert.equal($('.playing-title').textContent,'Segunda');
  assert.equal(audio.paused,false);
  audio.end();
  await settle();
  assert.equal($('.playing-title').textContent,'Terceira');
  audio.end();
  await settle();
  assert.equal($('.playing-title').textContent,'Terceira');
  assert.equal(audio.paused,true);
 }finally{dom.window.close();}
});

test('Visualizer offers the selected modes, follows the current cover, and can switch to a manual color',async()=>{
 const analyses=[],paletteIds=[];
 const f=fixture({musicAPI:{
  async getAudioData(uri){
   analyses.push(uri);
   return {beats:[{start:0,duration:.5,confidence:.8}],segments:[{start:0,loudness_max:-7,pitches:[1]}]};
  },
  async colorExtractor(uri){
   paletteIds.push(uri);
   return {VIBRANT:uri.endsWith(':two')?'#6d4ced':'#ee7533'};
  }
 }});
 try{
  f.click('.rail [data-tab=listen]');
  await settle();
  assert.equal(analyses.length,0);
  assert.equal(f.$('.visual-canvas').hidden,true);
  f.click('.mode[data-mode=vinyl]');
  await settle();
  assert.equal(analyses.length,0);
  assert.equal(f.$('.visual-canvas').hidden,true);
  f.click('.mode[data-mode=waves]');
  await settle();
  assert.equal(f.shadow().querySelectorAll('.mode').length,10);
  assert.doesNotMatch(f.$('.modes').textContent,/Frutiger|2008|90s/);
  assert.equal(f.$('.visual-canvas').hidden,false);
  assert.equal(f.$('.stage').style.getPropertyValue('--visual-color'),'#ee7533');
  assert.match(f.$('.visual-source').textContent,/Análise do Spotify/);
  f.player.data.item.uri='spotify:track:two';
  f.metadata.album_uri='spotify:album:two';
  f.metadata.image_large_url='spotify:image:abc222';
  f.emit('songchange');
  await settle();
  assert.equal(f.$('.stage').style.getPropertyValue('--visual-color'),'#6d4ced');
  assert.deepEqual(analyses,['spotify:track:one','spotify:track:two']);
  assert.deepEqual(paletteIds,['spotify:album:one','spotify:album:two']);
  f.click('[data-color="#d9f99b"]');
  assert.equal(f.$('[data-setting=visualAuto]').checked,false);
  assert.equal(f.$('.stage').style.getPropertyValue('--visual-color'),'#d9f99b');
  f.setting('visualAuto',true);
  assert.equal(f.$('.stage').style.getPropertyValue('--visual-color'),'#6d4ced');
 }finally{f.close();}
});


test('Windows visualizer uses only its independent audio process, then stops reading on pause or navigation',async()=>{
 const audioKey='a'.repeat(43),requests=[];
 let packet={status:'starting'},activeSignal;
 const f=fixture({windows:true,audioKey,realClock:true,beforeOpen(w){
  w.fetch=async(address,options)=>{
   requests.push([address,options.headers.Authorization]);
   activeSignal=options.signal;
   return {ok:true,status:200,json:async()=>packet};
  };
 },musicAPI:{async getAudioData(){throw new Error('analysis unavailable');},async colorExtractor(){return {VIBRANT:'#4455ef'};}}});
 const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const quiet={wave:Array(96).fill(0),bins:Array(32).fill(0),energy:0,bass:0};
 const sound={wave:Array.from({length:96},(_,i)=>Math.sin(i*.4)*.12),bins:Array(32).fill(.27),energy:.08,bass:.18};
 try{
  const stage=f.$('.stage'),cover=f.$('.disc-wrap');
  Object.defineProperties(stage,{clientWidth:{value:400},clientHeight:{value:400}});
  let paths=[];
  f.$('.visual-canvas').getContext=()=>({
   setTransform(){},clearRect(){paths=[];},beginPath(){},moveTo(x,y){paths.push(y);},lineTo(x,y){paths.push(y);},stroke(){}
  });
  f.click('.rail [data-tab=listen]');
  await settle();
  assert.equal(requests.length,0);
  for(const mode of ['neurons','waves','terrain','hifi']){
   f.click('.mode[data-mode='+mode+']');
   assert.equal(cover.hidden,true);
  }
  f.click('.mode[data-mode=art]');
  assert.equal(cover.hidden,false);
  f.click('.mode[data-mode=waves]');
  await settle();
  assert.ok(requests.length);
  assert.ok(requests.every(([url,auth])=>url==='http://127.0.0.1:43822/v1/frame'&&auth==='Bearer '+audioKey));
  assert.match(f.$('.visual-source').textContent,/Conectando/);
  packet=quiet;
  await delay(170);
  assert.match(f.$('.visual-source').textContent,/sem som/);
  const before=paths.slice();
  assert.ok(before.length>100);
  packet=sound;
  await delay(120);
  assert.match(f.$('.visual-source').textContent,/Reagindo ao áudio do Windows/);
  assert.notDeepEqual(paths,before);
  const displacement=values=>Math.max(...values.map((y,i)=>Math.abs(y-before[i])));
  const activeAmplitude=displacement(paths);
  assert.ok(activeAmplitude>10);
  f.player.pause();
  const requestCount=requests.length;
  await delay(140);
  assert.equal(activeSignal.aborted,true);
  assert.equal(requests.length,requestCount);
  assert.match(f.$('.visual-source').textContent,/Pausado/);
  assert.ok(displacement(paths)<activeAmplitude*.2);
  f.player.play();
  await settle();
  assert.ok(requests.length>requestCount);
  f.click('.mode[data-mode=vinyl]');
  assert.equal(f.$('.visual-canvas').hidden,true);
  assert.equal(activeSignal.aborted,true);
  assert.equal(f.$('.visual-canvas').width,1);
  f.click('.mode[data-mode=waves]');
  await settle();
  f.click('.rail [data-tab=home]');
  assert.equal(activeSignal.aborted,true);
  assert.equal(f.$('.visual-canvas').height,1);
  assert.ok(requests.every(([address])=>address==='http://127.0.0.1:43822/v1/frame'));
 }finally{f.close();}
});

test('Companion re-pairs after a restart, keeping the draft until the accepted request produces a response',async()=>{
 const installKey='i'.repeat(43),first='a'.repeat(43),second='b'.repeat(43);
 let current=first,accepted=0,rejected=0,pairs=0,respond;
 const f=fixture({installKey,settings:{aiMode:'opencode',voiceMode:'silent'},beforeOpen(w){
  w.fetch=async(url,options)=>{
   const route=new URL(url).pathname;
   if(route==='/setup/spotify'){
    assert.equal(options.headers.Authorization,'Bearer '+installKey);
    pairs++;
    return Response.json({code:current});
   }
   if(options.headers.Authorization!=='Bearer '+current){
    rejected++;
    return Response.json({error:'Código vencido',code:'INVALID_TOKEN'},{status:401});
   }
   if(route==='/health')return Response.json({service:'ORBIT',provider:'codex',providerName:'Codex',ready:true});
   assert.equal(route,'/chat');
   assert.equal(JSON.parse(options.body).message,'Qual o clima?');
   accepted++;
   return new Promise(resolve=>{respond=resolve;});
  };
 }});
 try{
  f.click('.rail [data-tab=companion]');
  await settle();
  current=second;
  f.$('#orbit-message').value='Qual o clima?';
  f.$('.chat-form').requestSubmit();
  await settle();
  assert.equal(f.$('.avatar').dataset.state,'thinking');
  assert.equal(f.$('#orbit-message').value,'Qual o clima?');
  assert.equal(pairs,2);
  assert.equal(rejected,1);
  assert.equal(accepted,1);
  respond(Response.json({text:'Tem um clima noturno.'}));
  await settle();
  assert.equal(f.$('.avatar').dataset.state,'done');
  assert.equal(f.$('.reply').textContent,'Tem um clima noturno.');
  assert.equal(f.$('#orbit-message').value,'');
 }finally{f.close();}
});

test('Voice presentation follows synthesis events and retains the generated text on voice failure',async()=>{
 let utterance;
 const f=fixture({settings:{voiceMode:'speech'},beforeOpen(w){
  w.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
  w.speechSynthesis={getVoices:()=>[],speak(value){utterance=value;},cancel(){}};
 }});
 try{
  f.click('.rail [data-tab=companion]');
  f.click('[data-cmd=voice-test]');
  assert.equal(f.$('.avatar').dataset.state,'preparing');
  assert.equal(f.$('.reply').textContent,utterance.text);
  utterance.onstart();
  assert.equal(f.$('.avatar').dataset.state,'speaking');
  utterance.onerror();
  assert.equal(f.$('.avatar').dataset.state,'done');
  assert.match(f.$('.voice-feedback').textContent,/Voz indisponível/);
  assert.equal(f.$('.reply').textContent,utterance.text);
  assert.equal(f.$('[data-cmd=stop-speech]').hidden,true);
 }finally{f.close();}
});

test('Cancelling a pending reply aborts the request and leaves the draft ready to resend',async()=>{
 const token='t'.repeat(43);
 let chatSignal;
 const f=fixture({settings:{aiMode:'opencode',voiceMode:'silent'},beforeOpen(w){
  w.fetch=async(url,options)=>{
   const route=new URL(url).pathname;
   if(route==='/health')return Response.json({service:'ORBIT',provider:'codex',providerName:'Codex',ready:true});
   if(route==='/setup/providers')return Response.json({provider:'codex'});
   if(route==='/setup/voices')return Response.json({items:[]});
   assert.equal(route,'/chat');
   chatSignal=options.signal;
   return new Promise((resolve,reject)=>chatSignal.addEventListener('abort',()=>reject(chatSignal.reason),{once:true}));
  };
 }});
 try{
  f.click('.rail [data-tab=connect]');
  f.$('#orbit-token').value=token;
  f.$('.connect-form').requestSubmit();
  await settle();
  f.click('.rail [data-tab=companion]');
  f.$('#orbit-message').value='Pedido em andamento';
  f.$('.chat-form').requestSubmit();
  await settle();
  assert.equal(f.$('.avatar').dataset.state,'thinking');
  f.click('[data-cmd=cancel-chat]');
  await settle();
  assert.equal(chatSignal.aborted,true);
  assert.equal(f.$('.avatar').dataset.state,'idle');
  assert.equal(f.$('.chat-form button').disabled,false);
  assert.equal(f.$('#orbit-message').value,'Pedido em andamento');
 }finally{f.close();}
});

test('Neural map learns from playback and a direct study, using real analysis fields where available',async()=>{
 const requests=[];
 const f=fixture({settings:{voiceMode:'silent'},musicAPI:{
  async getAudioData(uri){requests.push(uri);return {track:{tempo:121.4,time_signature:7,key:2,mode:0}};}
 }});
 try{
  f.click('.rail [data-tab=neuro]');
  for(let i=0;i<29;i++)f.advance(1000);
  assert.match(f.$('.neuro-count').textContent,/0 ramos/);
  f.advance(1000);
  assert.match(f.$('.neuro-count').textContent,/1 ramo/);
  assert.match(f.$('.neuro-results').textContent,/Track one.*Ouvida/s);
  f.$('.neuro-learning').checked=false;
  f.$('.neuro-learning').dispatchEvent(new f.w.Event('change'));
  f.player.data.item.uri='spotify:track:newstudy';
  Object.assign(f.metadata,{title:'Study track',artist_name:'Study artist'});
  f.setPosition(0);
  for(let i=0;i<31;i++)f.advance(1000);
  assert.doesNotMatch(f.$('.neuro-results').textContent,/Study track/);
  f.click('.rail [data-tab=companion]');
  f.click('[data-cmd=study-track]');
  await settle();
  assert.deepEqual(requests,['spotify:track:newstudy']);
  assert.match(f.$('.reply').textContent,/121 BPM.*7 tempos por compasso.*Ré menor/);
  f.w.__orbitExtension.close();
  f.w.__orbitExtension.open();
  f.click('.rail [data-tab=neuro]');
  assert.match(f.$('.neuro-results').textContent,/Study track.*Estudada/s);
  assert.equal(f.$('.neuro-learning').checked,false);
  f.click('[data-neuro=clear]');
  f.click('[data-neuro=confirm-clear]');
  assert.match(f.$('.neuro-count').textContent,/0 ramos/);
  assert.equal(JSON.parse(f.w.localStorage.getItem('orbit:listening:v1')).rows.length,0);
 }finally{f.close();}
});

test('Companion uses its learned profile to play and queue verified discoveries from chat',async()=>{
 const queued=[],requests=[];
 const f=fixture({settings:{aiMode:'opencode',voiceMode:'silent'},musicAPI:{
  async addToQueue(items){queued.push(...items.map(item=>item.uri));},
  CosmosAsync:{async get(address){
   const url=new URL(address);
   if(url.pathname!=='/v1/search')return {items:[],total:0};
   const query=url.searchParams.get('q');
   const fixtures={
    'Faixa nova Band A':{uri:'spotify:track:discoveryA',name:'Faixa nova',artists:[{name:'Band A'}]},
    'Outra faixa Band B':{uri:'spotify:track:discoveryB',name:'Outra faixa',artists:[{name:'Band B'}]}
   };
   const item=fixtures[query];
   return {tracks:{items:item?[item]:[],total:item?1:0}};
  }}
 },beforeOpen(w){
  w.fetch=async(address,options)=>{
   const route=new URL(address).pathname;
   if(route==='/health')return Response.json({service:'ORBIT',provider:'codex',providerName:'Codex',ready:true});
   if(route==='/chat'){
    const body=JSON.parse(options.body);
    assert.equal(body.kind,'recommend');
    requests.push(body);
    const items=requests.length===1
      ?[{title:'Faixa nova',artist:'Band A',taste:0}]
      :[{title:'Outra faixa',artist:'Band B',taste:0},{title:'Falsa',artist:'Band B',taste:0}];
    return Response.json({items});
   }
   return Response.json({items:[]});
  };
 }});
 try{
  f.click('.rail [data-tab=connect]');
  f.$('#orbit-token').value='t'.repeat(43);
  f.$('.connect-form').requestSubmit();
  await settle();
  for(let i=0;i<31;i++)f.advance(1000);
  f.click('.rail [data-tab=companion]');
  f.$('#orbit-message').value='Toca algo diferente';
  f.$('.chat-form').requestSubmit();
  await settle();
  assert.equal(f.controls.at(-1),'spotify:track:discoveryA');
  assert.equal(requests[0].tastes[0].examples[0].title,'Track one');
  assert.match(f.$('.reply').textContent,/Tocando Faixa nova/);
  assert.equal(requests[0].hint,'');
  assert.deepEqual(queued,[]);
  f.$('#orbit-message').value='Coloca músicas novas na fila';
  f.$('.chat-form').requestSubmit();
  await settle();
  assert.equal(f.controls.at(-1),'spotify:track:discoveryA');
  assert.deepEqual(queued,['spotify:track:discoveryB']);
  assert.match(f.$('.reply').textContent,/Na fila do Spotify: Outra faixa/);
  f.click('.rail [data-tab=neuro]');
  assert.match(f.$('.neuro-results').textContent,/Outra faixa.*Faixa nova/s);
  assert.doesNotMatch(f.$('.neuro-results').textContent,/Falsa/);
 }finally{f.close();}
});

test('Companion can discover other catalog tracks by the current artist during a provider outage',async()=>{
 const f=fixture({settings:{aiMode:'opencode',voiceMode:'silent'},musicAPI:{
  CosmosAsync:{async get(address){
   const url=new URL(address);
   if(url.pathname!=='/v1/search')return {items:[],total:0};
   assert.equal(url.searchParams.get('q'),'Artist one');
   return {tracks:{total:3,items:[
    {uri:'spotify:track:one',name:'Track one',artists:[{name:'Artist one'}]},
    {uri:'spotify:track:twobyone',name:'Track two',artists:[{name:'Artist one'}]},
    {uri:'spotify:track:unrelated',name:'Track three',artists:[{name:'Other artist'}]}
   ]}};
  }}
 }});
 try{
  f.click('.rail [data-tab=companion]');
  f.click('[data-cmd=discover]');
  await settle();
  assert.match(f.$('.reply').textContent,/Encontrei no Spotify: Track two/);
  assert.equal(f.controls.length,0);
  f.click('.rail [data-tab=neuro]');
  assert.match(f.$('.neuro-count').textContent,/1 ramo · 1 música/);
  assert.doesNotMatch(f.$('.neuro-results').textContent,/Track three|Track one/);
 }finally{f.close();}
});

test('Mobile HTML imports files, finds accent-insensitive titles, and selects the intended library row',{skip:!fs.existsSync(path.join(ROOT,'ORBIT-Mobile-0.15.1.html'))},async()=>{
 const source=fs.readFileSync(path.join(ROOT,'ORBIT-Mobile-0.15.1.html'),'utf8');
 const actions=new Map();
 let audio,media,sourceCount=0;
 const dom=new JSDOM(source,{url:'file:///ORBIT-Mobile-0.15.1.html',runScripts:'dangerously',pretendToBeVisual:true,
  beforeParse(w){
   w.matchMedia=()=>({matches:true});
   media={setActionHandler:(name,fn)=>actions.set(name,fn)};
   Object.defineProperty(w.navigator,'mediaSession',{value:media});
   w.MediaMetadata=class{constructor(data){Object.assign(this,data);}};
   w.URL.createObjectURL=()=> 'blob:https://orbit.test/'+(++sourceCount);
   w.URL.revokeObjectURL=()=>{};
   w.Audio=class extends w.EventTarget{
    constructor(){super();audio=this;this.paused=true;this.ended=false;this.duration=120;this.currentTime=0;this.volume=1;}
    load(){this.dispatchEvent(new w.Event('loadedmetadata'));}
    play(){this.paused=false;this.dispatchEvent(new w.Event('play'));}
    pause(){this.paused=true;this.dispatchEvent(new w.Event('pause'));}
   };
  }});
 try{
  const w=dom.window,s=w.document.querySelector('div').shadowRoot,$=selector=>s.querySelector(selector);
  assert.match(w.document.querySelector('meta[name=viewport]').content,/viewport-fit=cover/);
  $('.mobile-more').open=true;
  $('.mobile-more [data-tab=session]').click();
  assert.equal($('.mobile-more').open,false);
  assert.equal($('[data-page=session]').hidden,false);
  const input=$('.audio-file');
  Object.defineProperty(input,'files',{value:[new w.File(['audio'],'Primeira.wav',{type:'audio/wav'}),new w.File(['audio'],'Canção nova.mp3')]});
  input.dispatchEvent(new w.Event('change'));
  await settle();
  assert.equal($('.mobile-nav [data-tab=library]').getAttribute('aria-pressed'),'true');
  $('.library-results .collection-card').click();
  await settle();
  s.querySelectorAll('.collection-results .music-row')[1].click();
  await settle();
  assert.equal($('.playing-title').textContent,'Canção nova');
  assert.equal(media.metadata.title,'Canção nova');
  assert.equal(audio.src,'blob:https://orbit.test/2');
  await actions.get('pause')();
  assert.equal(media.playbackState,'paused');
  $('.mobile-nav [data-tab=search]').click();
  $('.music-search').value='cancao';
  $('.search-form').requestSubmit();
  await settle();
  assert.equal($('.search-results .music-meta b').textContent,'Canção nova');
  $('.mobile-nav [data-tab=listen]').click();
  assert.equal($('[data-page=listen]').hidden,false);
  $('[data-mode=vinyl]').click();
  assert.equal($('.orbit-app').dataset.mode,'vinyl');
 }finally{dom.window.close();}
});

test('The guided map saves three different verified favorites and reloads without reopening the guide',async()=>{
 const favorites=['one','two','three'].map((id,index)=>sampleTrack('seed'+id,'Favorita '+(index+1)));
 const f=fixture({musicAPI:{CosmosAsync:{async get(address){
  const url=new URL(address);
  return url.pathname.endsWith('/search')?{tracks:{items:[...favorites,{...sampleTrack('no','Indisponível'),is_playable:false}],total:4}}:{items:[],total:0};
 }}}});
 try{
  f.click('.rail [data-tab=neuro]');
  assert.equal(f.$('.neuro-guide').hidden,false);
  f.$('#orbit-guide-search').value='Favoritas';
  f.$('.neuro-guide-form').requestSubmit();
  await settle();
  assert.equal(f.shadow().querySelectorAll('[data-neuro=seed-add]').length,3);
  for(const id of ['seedone','seedtwo','seedthree']){
   f.click('[data-neuro=seed-add][data-uri="spotify:track:'+id+'"]');
   assert.equal(f.$('[data-neuro=seed-add][data-uri="spotify:track:'+id+'"]').disabled,true);
  }
  assert.equal(f.$('[data-neuro=guide-save]').disabled,false);
  f.click('[data-neuro=guide-save]');
  assert.equal(f.$('.neuro-guide').hidden,true);
  assert.deepEqual(JSON.parse(f.w.localStorage.getItem('orbit:neuro:v1')).seeds.map(row=>row.uri),
   favorites.map(row=>row.uri));
  assert.equal(f.shadow().querySelectorAll('.neuro-track').length,3);
  assert.match(f.$('.neuro-results-heading').textContent,/Faixas favoritas/);
  f.w.__orbitExtension.close();f.w.__orbitExtension.open();
  f.click('.rail [data-tab=neuro]');
  assert.equal(f.$('.neuro-guide').hidden,true);
  assert.equal(f.shadow().querySelectorAll('.neuro-track').length,3);
 }finally{f.close();}
});

test('The map sends the persistent blocklist and rejects an evicted alternate release before showing it',async()=>{
 const old={uri:'spotify:track:older',title:'Pneuma',artist:'Tool',feedback:'skip'};
 const matched=sampleTrack('new','Nova música');
 const payloads=[],queries=[];
 const f=fixture({beforeOpen(w){
  w.localStorage.setItem('orbit:neuro:v1',JSON.stringify({
   tastes:[{label:'Metal'}],tracks:[],history:[old]
  }));
  w.fetch=async(address,options)=>{
   const route=new URL(address).pathname;
   if(route==='/health')return Response.json({service:'ORBIT',provider:'codex',ready:true});
   if(route==='/chat'){
    payloads.push(JSON.parse(options.body));
    return Response.json({items:[{title:'Pneuma - Remastered 2024',artist:'Tool',taste:0},
     {title:'Nova música',artist:matched.artists[0].name,taste:0}]});
   }
   return Response.json({items:[]});
  };
 },musicAPI:{CosmosAsync:{async get(address){
   const url=new URL(address);
   if(!url.pathname.endsWith('/search'))return {items:[],total:0};
   queries.push(url.searchParams.get('q'));
   return {tracks:{items:[matched],total:1}};
 }}}});
 try{
  f.click('.rail [data-tab=connect]');
  f.$('#orbit-token').value='a'.repeat(32);
  f.$('.connect-form').requestSubmit();await settle();
  f.click('.rail [data-tab=neuro]');
  f.click('[data-neuro=recommend]');await settle();
  assert.equal(queries.length,1);
  assert.deepEqual(payloads[0].previous,[{title:'Pneuma',artist:'Tool',rejected:true}]);
  assert.equal(f.shadow().querySelectorAll('.neuro-track').length,1);
  const play=f.$('[data-neuro=play]');
  play.click();
  await settle();
  f.setPosition(2200);
  f.click('[data-action=next]');
  await settle();
  const afterSkip=JSON.parse(f.w.localStorage.getItem('orbit:neuro:v1')).history.find(row=>row.uri===matched.uri);
  assert.equal(afterSkip.earlySkip,true);
  assert.equal(afterSkip.feedback,'');
  play.dispatchEvent(new f.w.KeyboardEvent('keydown',{key:'3',bubbles:true}));
  assert.equal(f.$('[data-feedback=later]').getAttribute('aria-pressed'),'true');
  play.dispatchEvent(new f.w.KeyboardEvent('keydown',{key:'2',bubbles:true}));
  assert.equal(f.$('[data-feedback=skip]').getAttribute('aria-pressed'),'true');
  const profile=JSON.parse(f.w.localStorage.getItem('orbit:neuro:v1'));
  assert.equal(profile.history.find(row=>row.uri===matched.uri).feedback,'skip');
 }finally{f.close();}
});

test('Music profile import waits for explicit replacement and keeps executable fields out of saved data',async()=>{
 const f=fixture();
 try{
  f.click('.rail [data-tab=neuro]');
  const input=f.$('.neuro-file');
  Object.defineProperty(input,'files',{value:[{size:900,text:async()=>JSON.stringify({
   format:'orbit-music-profile',version:1,token:'secret-test',profile:{
    tastes:[{label:'Metal'}],tracks:[],history:[],boldness:4,apiKey:'secret-test'
   },listening:{enabled:false,rows:[]}
  })}]});
  input.dispatchEvent(new f.w.Event('change'));await settle();
  assert.equal(f.$('.neuro-import-confirm').hidden,false);
  assert.equal(f.w.localStorage.getItem('orbit:neuro:v1'),null);
  f.click('[data-neuro=import-confirm]');
  assert.match(f.$('.neuro-memory-status').textContent,/Perfil importado/);
  const saved=f.w.localStorage.getItem('orbit:neuro:v1');
  assert.doesNotMatch(saved,/secret-test|apiKey/);
  assert.equal(JSON.parse(saved).boldness,4);
  assert.equal(JSON.parse(f.w.localStorage.getItem('orbit:listening:v1')).enabled,false);
 }finally{f.close();}
});

test('Lyrics load on demand, follow and seek in the selected track, and ignore a late response',async()=>{
 const calls=[];
 let finishFirst;
 const f=fixture({musicAPI:{
  colorExtractor:async()=>({DARK_VIBRANT:'#112233',VIBRANT:'#ab4555',LIGHT_VIBRANT:'#8899aa'}),
  CosmosAsync:{async get(address){
   const {pathname}=new URL(address);
   if(!pathname.includes('/color-lyrics/'))return {items:[],total:0};
   calls.push(pathname.split('/').at(-1));
   if(pathname.endsWith('/one'))return new Promise(resolve=>{finishFirst=resolve;});
   return {lyrics:{syncType:'LINE_SYNCED',lines:[
    {startTimeMs:'1000',words:'<b>Primeiro verso</b>'},
    {startTimeMs:'3400',words:'Segundo verso'}
   ]}};
  }}
 }});
 try{
  await settle();
  assert.deepEqual(calls,[]);
  f.click('.player-lyrics');
  await settle();
  assert.deepEqual(calls,['one']);
  f.player.data.item.uri='spotify:track:two';
  f.metadata.title='Segunda faixa';
  f.emit('songchange');
  await settle();
  assert.deepEqual(calls,['one','two']);
  assert.equal(f.$('.lyrics-track').textContent,'Segunda faixa');
  assert.equal(f.$('.lyrics-line').textContent,'<b>Primeiro verso</b>');
  assert.equal(f.$('.lyrics-line b'),null);
  assert.equal(f.$('.page-lyrics').style.getPropertyValue('--lyrics-color-1'),'#112233');
  f.setPosition(1750);
  assert.match(f.$('.lyrics-line[aria-current=true]').textContent,/Primeiro verso/);
  f.$('.lyrics-scroll').dispatchEvent(new f.w.Event('wheel'));
  assert.equal(f.$('.lyrics-follow').getAttribute('aria-pressed'),'false');
  f.click('.lyrics-follow');
  assert.equal(f.$('.lyrics-follow').getAttribute('aria-pressed'),'true');
  f.click('.lyrics-line[data-lyric-index="1"]');
  assert.equal(f.controls.at(-1),3400);
  assert.equal(f.$('.lyrics-line[aria-current=true]').textContent,'Segundo verso');
  finishFirst({lyrics:{lines:[{words:'Letra anterior'}]}});
  await settle();
  assert.doesNotMatch(f.$('.lyrics-list').textContent,/Letra anterior/);
  f.click('.rail [data-tab=home]');
  f.click('.rail [data-tab=lyrics]');
  await settle();
  assert.deepEqual(calls,['one','two']);
 }finally{f.close();}
});

test('An imported LRC follows time tags and is scoped to one track',async()=>{
 const f=fixture({musicAPI:{CosmosAsync:{get:async()=>({items:[],total:0})}}});
 try{
  f.click('.rail [data-tab=lyrics]');
  await settle();
  assert.match(f.$('.lyrics-status').textContent,/indisponível/);
  const input=f.$('.lyrics-file');
  const contents='\uFEFF[ar:Artista]\r\n[offset:+200]\r\n[00:02.50][00:06.50]Refrão\r\n[00:04.005]Segunda linha';
  Object.defineProperty(input,'files',{value:[{name:'faixa.lrc',size:contents.length,text:async()=>contents}]});
  input.dispatchEvent(new f.w.Event('change'));
  await settle();
  assert.match(f.$('.lyrics-credit').textContent,/LRC/);
  assert.deepEqual(Array.from(f.shadow().querySelectorAll('.lyrics-line'),row=>row.textContent),['Refrão','Segunda linha','Refrão']);
  f.setPosition(2000);
  assert.equal(f.$('.lyrics-line[aria-current=true]'),null);
  f.setPosition(2400);
  assert.equal(f.$('.lyrics-line[aria-current=true]').textContent,'Refrão');
  f.click('.lyrics-line[data-lyric-index="1"]');
  assert.equal(f.controls.at(-1),3805);
  f.player.data.item.uri='spotify:track:two';
  f.emit('songchange');
  await settle();
  assert.equal(f.$('.lyrics-remove').hidden,true);
  assert.match(f.$('.lyrics-status').textContent,/indisponível/);
 }finally{f.close();}
});

test('The lyric fallback opens the existing Spotify control',()=>{
 const f=fixture();
 try{
  const bar=f.w.document.createElement('div');
  bar.dataset.testid='now-playing-bar';
  const native=f.w.document.createElement('button');
  native.dataset.testid='lyrics-button';
  let clicked=0;
  native.onclick=()=>{clicked++;};
  bar.append(native);
  f.w.document.body.append(bar);
  f.click('.player-lyrics');
  f.click('.lyrics-native');
  assert.equal(clicked,1);
  assert.equal(f.shadow(),undefined);
 }finally{f.close();}
});

test('Spotify lyrics use the current track with its native cover and accept a boxed response',async()=>{
 const requests=[];
 const track='6qQGxKyy6LcyZVsWn93lyS';
 const cover='https://i.scdn.co/image/ab67616d0000b2733a2cc8e712b68ad250b63f8d';
 const f=fixture({musicAPI:{CosmosAsync:{async get(address){
  const url=new URL(address);
  if(!url.pathname.includes('/color-lyrics/'))return {items:[],total:0};
  requests.push(url);
  if(!url.pathname.includes('/image/'))throw {status:404};
  return {status:200,body:JSON.stringify({lyrics:{syncType:'SYLLABLE_SYNCED',lines:[
   {words:'Verso fictício um',startTimeMs:'1000'},
   {words:'Verso fictício dois',startTimeMs:'3000'}
  ]}})};
 }}}});
 try{
  f.player.data.item.uri='spotify:track:'+track;
  f.player.data.item.images=[{label:'large',url:cover}];
  f.emit('songchange');
  f.click('.player-lyrics');
  await settle();
  assert.equal(requests.length,1);
  const url=requests[0];
  assert.equal(url.origin,'https://spclient.wg.spotify.com');
  assert.equal(url.pathname,'/color-lyrics/v2/track/'+track+'/image/'+encodeURIComponent(cover));
  assert.equal(url.searchParams.get('format'),'json');
  assert.match(f.$('.lyrics-credit').textContent,/Spotify .* sincronizada/);
  f.setPosition(3200);
  assert.equal(f.$('.lyrics-line[aria-current=true]').textContent,'Verso fictício dois');
 }finally{f.close();}
});

test('A negative Spotify lyrics lookup can retry, and never substitutes another track',async()=>{
 let unavailable=true;
 const requests=[];
 const f=fixture({musicAPI:{CosmosAsync:{async get(address){
  const url=new URL(address);
  if(!url.pathname.includes('/color-lyrics/'))return {items:[],total:0};
  requests.push(url.pathname);
  if(url.pathname.includes('/image/'))return {status:404};
  if(unavailable)throw {code:404};
  return {lyrics:{syncType:'UNSYNCED',lines:[{words:'Letra em texto'}]}};
 }}}});
 try{
  f.metadata.image_large_url='spotify:image:'+('a'.repeat(40));
  f.emit('songchange');
  f.click('.player-lyrics');
  await settle();
  assert.equal(f.$('.lyrics-retry').hidden,false);
  assert.match(f.$('.lyrics-status').textContent,/indisponível/);
  unavailable=false;
  f.click('.lyrics-retry');
  await settle();
  assert.equal(f.$('.lyrics-line').textContent,'Letra em texto');
  assert.equal(f.$('.lyrics-retry').hidden,true);
  assert.equal(requests.length,4);
  assert.ok(requests.every(path=>/^\/color-lyrics\/v2\/track\/one(?:\/|$)/.test(path)));
 }finally{f.close();}
});

test('When Spotify caps lyrics, the panel uses only the permitted preview and skips fallback',async()=>{
 const requests=[];
 let restricted=false;
 const f=fixture({musicAPI:{CosmosAsync:{async get(address){
  const url=new URL(address);
  if(!url.pathname.includes('/color-lyrics/'))return {items:[],total:0};
  requests.push(url.pathname);
  if(restricted)return {status:403,body:{error:{status:403}}};
  return {lyrics:{capStatus:'CAPPED',syncType:'LINE_SYNCED',
   lines:[{words:'Parte indisponível',startTimeMs:'2000'}],
   previewLines:[{words:'Prévia disponível',startTimeMs:'2000'}]
  }};
 }}}});
 try{
  f.metadata.image_large_url='spotify:image:'+('b'.repeat(40));
  f.emit('songchange');
  f.click('.player-lyrics');
  await settle();
  assert.equal(f.$('.lyrics-line').textContent,'Prévia disponível');
  assert.match(f.$('.lyrics-status').textContent,/prévia/);
  assert.equal(f.$('.lyrics-follow').hidden,true);
  assert.equal(requests.length,1);
  restricted=true;
  f.player.data.item.uri='spotify:track:two';
  f.emit('songchange');
  await settle();
  assert.match(f.$('.lyrics-status').textContent,/recusou/);
  assert.equal(f.$('.lyrics-line'),null);
  assert.equal(requests.length,2);
 }finally{f.close();}
});

test('Redesigned navigation keeps Portuguese labels, a clear active state, stroke icons and full track titles',()=>{
  const f=fixture();
  try{
    const labels=[...f.shadow().querySelectorAll('.rail [data-tab] .nav-label')].map(node=>node.textContent);
    assert.deepEqual(labels,['Início','Buscar','Biblioteca','Recentes','Letras','Visualizador','Mapa neural','Companhia','Sessão','Configurações','Personalizar','Conexões']);
    assert.equal(f.$('.rail [data-tab=home]').getAttribute('aria-pressed'),'true');
    f.click('.rail [data-tab=lyrics]');
    assert.equal(f.$('.rail [data-tab=lyrics]').getAttribute('aria-pressed'),'true');
    assert.equal(f.$('.rail [data-tab=home]').getAttribute('aria-pressed'),'false');
    for(const selector of ['.rail [data-tab=home] svg.ico','.player-lyrics svg.ico','.player-visualizer svg.ico','.player-order svg.ico','.volume-button svg.ico','.nav-back svg.ico','.close svg.ico'])assert.ok(f.$(selector),selector);
    assert.equal(f.$('.transport .play svg').hasAttribute('data-solid'),true);
    assert.match(f.$('.progress').style.getPropertyValue('--fill'),/%$/);
    assert.match(f.$('.volume-slider').style.getPropertyValue('--fill'),/%$/);
    assert.equal(f.$('.playing-title').title,'Track one');
    assert.equal(f.$('.playing-artist').title,'Artist one');
    assert.equal(f.$('.home-recent-section [data-tab=recent]').getAttribute('aria-label'),'Abrir Recentes');
    assert.ok(f.$('.tile-now .now-playing'));
  }finally{f.close();}
});

test('Settings persist ORBIT preferences and synchronize playback and native Spotify options',async()=>{
  let normalized=true,streaming=2;
  const routes=[];
  const f=fixture({musicAPI:{Platform:{
    History:{push(route){routes.push(route);}},
    SettingsAPI:{quality:{
      normalizeVolume:{getValue:()=>normalized,setValue(value){normalized=value;}},
      streamingQuality:{getValue:()=>streaming,setValue(value){streaming=value;}}
    }}
  }}});
  const change=(selector,value)=>{
    const control=f.$(selector);
    assert.equal(control.disabled,false);
    if(control.type==='checkbox')control.checked=value;
    else control.value=String(value);
    control.dispatchEvent(new f.w.Event('change',{bubbles:true}));
  };
  const panel=category=>f.click('[data-settings-tab='+category+']');
  try{
    f.click('.rail [data-tab=settings]');
    await settle();
    assert.equal(f.$('[data-settings-player=volume]').value,'65');
    change('[data-settings-player=volume]',38);
    change('[data-settings-spotify=normalize]',false);
    await settle();
    assert.equal(f.player.getVolume(),.38);
    assert.equal(f.$('.volume-slider').value,'38');
    assert.equal(normalized,false);
    assert.equal(f.$('[data-settings-spotify=mono]').disabled,true);
    panel('performance');
    const lite=f.$('.orbit-settings [data-setting=lite]');
    lite.click();
    const rate=f.$('[data-setting=visualRate]');
    rate.value='24';rate.dispatchEvent(new f.w.Event('input',{bubbles:true}));
    assert.equal(f.$('.orbit-app').dataset.lite,'false');
    assert.equal(f.$('.page-listen [data-setting=lite]').checked,false);
    assert.equal(JSON.parse(f.w.localStorage.getItem('orbit:settings:v1')).visualRate,'24');
    panel('spotify');
    await settle();
    change('[data-settings-player=shuffle]',true);
    change('[data-settings-player=repeat]',2);
    change('[data-settings-spotify=streaming]',3);
    await settle();
    assert.equal(f.player.getShuffle(),true);
    assert.equal(f.player.getRepeat(),2);
    assert.equal(streaming,3);
    f.click('[data-settings-panel=spotify] [data-settings-native]');
    assert.deepEqual(routes,['/preferences']);
    assert.equal(f.shadow(),undefined);
  }finally{f.close();}
});

test('Document Picture-in-Picture keeps drawing after Spotify navigation and closes cleanly',async()=>{
  const draws=[];
  let popup;
  const f=fixture({settings:{pipTrack:true},realClock:true,beforeOpen(w){
    const ctx=new Proxy({}, {get(target,key){
      if(key==='fillText')return text=>draws.push(text);
      if(key==='createRadialGradient')return ()=>({addColorStop(){}});
      return target[key]||(()=>{});
    }});
    w.HTMLCanvasElement.prototype.getContext=()=>ctx;
    w.documentPictureInPicture={
      async requestWindow({width,height}){
        assert.equal(width,336);assert.equal(height,224);
        const frame=new JSDOM('<body></body>',{pretendToBeVisual:true});
        popup=frame.window;
        const close=popup.close.bind(popup);
        popup.close=()=>{
          if(popup.closed)return;
          popup.closed=true;
          popup.dispatchEvent(new popup.Event('pagehide'));
          close();
        };
        return popup;
      }
    };
  }});
  try{
    f.click('.rail [data-tab=listen]');
    f.click('.page-listen [data-cmd=pip]');
    await settle();
    assert.ok(popup.document.querySelector('canvas'));
    assert.equal(f.$('.page-listen [data-cmd=pip]').getAttribute('aria-pressed'),'true');
    f.click('.rail [data-tab=home]');
    f.w.__orbitExtension.close();
    assert.equal(f.shadow(),undefined);
    assert.equal(Boolean(popup.closed),false);
    f.metadata.title='Playing outside ORBIT';
    f.player.data.item.uri='spotify:track:two';
    f.emit('songchange');
    for(let attempt=0;attempt<30&&!draws.includes('Playing outside ORBIT');attempt++){
      await new Promise(resolve=>setTimeout(resolve,16));
    }
    assert.ok(draws.includes('Playing outside ORBIT'));
    f.w.__orbitExtension.open();
    assert.equal(f.$('.playing-title').textContent,'Playing outside ORBIT');
    f.click('.rail [data-tab=listen]');
    f.click('.page-listen [data-cmd=pip]');
    assert.equal(popup.closed,true);
    assert.equal(f.$('.page-listen [data-cmd=pip]').getAttribute('aria-pressed'),'false');
  }finally{f.close();popup?.close();}
});

test('Video Picture-in-Picture takes over when a document window is denied and releases its stream',async()=>{
  let media=null,stops=0,captureRate;
  const f=fixture({realClock:true,beforeOpen(w){
    w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({}, {get:()=>()=>{}});
    w.HTMLCanvasElement.prototype.captureStream=rate=>{captureRate=rate;return {getTracks:()=>[{stop(){stops++;}}]};};
    w.documentPictureInPicture={async requestWindow(){throw new Error('Document window unavailable');}};
    Object.defineProperty(w.document,'pictureInPictureEnabled',{value:true});
    Object.defineProperty(w.document,'pictureInPictureElement',{get:()=>media});
    w.HTMLVideoElement.prototype.play=async()=>{};
    w.HTMLVideoElement.prototype.pause=()=>{};
    w.HTMLVideoElement.prototype.requestPictureInPicture=async function(){media=this;};
    w.document.exitPictureInPicture=async()=>{
      const video=media;
      media=null;
      video?.dispatchEvent(new w.Event('leavepictureinpicture'));
    };
  }});
  try{
    f.click('.rail [data-tab=settings]');
    f.click('[data-settings-tab=floating]');
    f.click('.orbit-settings [data-cmd=pip]');
    await settle();
    assert.equal(f.$('.orbit-settings [data-cmd=pip]').getAttribute('aria-pressed'),'true');
    assert.equal(media?.tagName,'VIDEO');
    assert.equal(captureRate,24);
    f.w.__orbitExtension.close();
    assert.equal(media?.tagName,'VIDEO');
    await f.w.document.exitPictureInPicture();
    assert.equal(stops,1);
    assert.equal(f.w.document.querySelector('video'),null);
    f.w.__orbitExtension.open();
    assert.equal(f.$('.orbit-settings [data-cmd=pip]').getAttribute('aria-pressed'),'false');
  }finally{f.close();}
});

test('Windows overlay sends a transparent scene and lives outside the ORBIT panel',async()=>{
  const requests=[],fills=[];
  const key='V'.repeat(43);
  const f=fixture({
    settings:{startupPage:'listen',mode:'vinyl',pipCorner:'top-left',pipRemember:false,pipSize:'roomy'},
    windows:true,audioKey:key,realClock:true,
    beforeOpen(w){
      w.HTMLCanvasElement.prototype.getContext=function(){
        const canvas=this;
        return new Proxy({}, {get(target,operation){
          if(operation==='getImageData')return (x,y,width,height)=>({data:new w.Uint8ClampedArray(width*height*4)});
          if(operation==='fillRect')return (...args)=>fills.push({args,canvas,operation});
          if(operation==='fillText')return (...args)=>fills.push({args,canvas,operation});
          if(operation==='createRadialGradient')return ()=>({addColorStop(){}});
          return target[operation]||(()=>{});
        }});
      };
      w.fetch=async(url,request)=>{
        const route=new URL(url);
        assert.equal(route.port,'43822');
        const {pathname}=route;
        assert.equal(request.headers.Authorization,'Bearer '+key);
        requests.push({pathname,method:request.method,body:request.body?.length||0});
        return {ok:true,status:pathname.includes('/frame/')?204:200};
      };
    }
  });
  try{
    assert.equal(f.$('[data-page=listen]').hidden,false);
    f.click('.page-listen [data-cmd=pip]');
    for(let attempt=0;attempt<25&&!requests.some(r=>r.pathname.includes('/frame/'));attempt++){
      await new Promise(resolve=>setTimeout(resolve,16));
    }
    const start=requests.find(r=>r.pathname.includes('/start/'));
    const frame=requests.find(r=>r.pathname.includes('/frame/'));
    assert.match(start.pathname,/^\/v1\/overlay\/start\/[\da-f]{32}\/400\/320\/top-left\/0$/);
    assert.equal(frame.body,400*320*4);
    assert.equal(f.$('.page-listen [data-cmd=pip]').getAttribute('aria-pressed'),'true');
    const canvasPaints=fills.filter(entry=>entry.canvas.width===400);
    assert.ok(canvasPaints.some(entry=>entry.operation==='fillRect'));
    assert.ok(!canvasPaints.some(entry=>entry.operation==='fillText'||entry.args.join(',')==='0,0,400,320'));
    f.w.__orbitExtension.close();
    assert.equal(f.shadow(),undefined);
    assert.ok(!requests.some(r=>r.pathname.includes('/stop/')));
    f.w.__orbitExtension.open();
    f.click('.page-listen [data-cmd=pip]');
    await settle();
    assert.ok(requests.some(r=>r.pathname.includes('/stop/')));
    assert.equal(f.$('.page-listen [data-cmd=pip]').getAttribute('aria-pressed'),'false');
  }finally{f.close();}
});

test('Expanded settings drive the visualizer, label their ranges and stay in sync',()=>{
  const f=fixture();
  try{
    f.click('.rail [data-tab=settings]');
    f.click('[data-settings-tab=visual]');
    const control=f.$('[data-setting=mode]');
    control.value='neurons';control.dispatchEvent(new f.w.Event('input',{bubbles:true}));
    assert.equal(f.$('.orbit-app').dataset.mode,'neurons');
    assert.equal(f.$('.mode[data-mode=neurons]').getAttribute('aria-pressed'),'true');
    f.setting('visualGain',1.7);
    const settings=JSON.parse(f.w.localStorage.getItem('orbit:settings:v1'));
    assert.equal(settings.visualGain,1.7);
    assert.equal(f.$('[data-setting-value=visualGain]').value,'1,7×');
    assert.equal(f.$('[data-settings-panel=visual]').hidden,false);
    f.click('.rail [data-tab=listen]');
    assert.equal(f.$('.disc-wrap').hidden,true);
    f.click('[data-cmd=floating-settings]');
    assert.equal(f.$('[data-settings-panel=floating]').hidden,false);
  }finally{f.close();}
});

test('Lyrics fullscreen falls back to the ORBIT surface and Escape restores the panel',()=>{
  const f=fixture();
  try{
    f.click('.player-lyrics');
    f.click('.lyrics-full');
    assert.equal(f.$('.orbit-app').dataset.lyricsFull,'true');
    assert.equal(f.$('.lyrics-full').getAttribute('aria-pressed'),'true');
    assert.equal(f.$('.player-bar').inert,true);
    f.$('.lyrics-full').dispatchEvent(new f.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    assert.equal(f.$('.orbit-app').dataset.lyricsFull,'false');
    assert.equal(f.$('.player-bar').inert,false);
    assert.equal(f.$('.page-lyrics').hidden,false);
  }finally{f.close();}
});

test('Next uses the native control once and reports when Spotify disables it',async()=>{
  const f=fixture();
  let skips=0;
  try{
    const native=f.w.document.createElement('button');
    native.dataset.testid='control-button-skip-forward';
    delete f.player.next;
    native.onclick=()=>{
      skips++;
      f.player.data.item.uri='spotify:track:native';
      f.emit('songchange');
    };
    f.w.document.body.append(native);
    f.click('[data-action=next]');
    await settle();
    assert.equal(skips,1);
    assert.ok(!f.controls.includes('next'));
    native.disabled=true;
    f.click('[data-action=next]');
    await settle();
    assert.equal(skips,1);
    assert.match(f.$('.toast').textContent,/não permite avançar/);
  }finally{f.close();}
});

test('Transparent window waits for the current frame upload before drawing again off the player',async()=>{
  const key='P'.repeat(43);
  let frameCount=0, finishFirst;
  const f=fixture({
    settings:{mode:'vinyl',startupPage:'listen'},windows:true,audioKey:key,realClock:true,
    beforeOpen(w){
      w.HTMLCanvasElement.prototype.getContext=function(){
        return new Proxy({}, {get(target,operation){
          if(operation==='getImageData')return (x,y,width,height)=>({data:new w.Uint8ClampedArray(width*height*4)});
          if(operation==='createRadialGradient')return ()=>({addColorStop(){}});
          return target[operation]||(()=>{});
        }});
      };
      w.fetch=async url=>{
        if(!url.includes('/v1/overlay/frame/'))return {ok:true,status:200};
        frameCount++;
        if(frameCount===1)return new Promise(resolve=>{finishFirst=resolve;});
        return {ok:true,status:204};
      };
    }
  });
  try{
    f.click('.page-listen [data-cmd=pip]');
    for(let i=0;i<30&&frameCount===0;i++)await new Promise(resolve=>setTimeout(resolve,16));
    assert.equal(frameCount,1);
    f.w.__orbitExtension.close();
    await new Promise(resolve=>setTimeout(resolve,105));
    assert.equal(frameCount,1);
    finishFirst({ok:true,status:204});
    for(let i=0;i<30&&frameCount<2;i++)await new Promise(resolve=>setTimeout(resolve,16));
    assert.ok(frameCount>=2);
  }finally{finishFirst?.({ok:true,status:204});f.close();}
});

test('Next checks the player state and selects the indicated playlist entry when the same song restarts',async()=>{
  const f=fixture({realClock:true});
  const moves=[];
  try{
    f.player.data.context={uri:'spotify:playlist:road'};
    f.player.data.item.uid='before';
    f.player.origin={skipToNext(){
      moves.push('next');
      f.setPosition(0);
      return Promise.resolve();
    }};
    f.w.Spicetify.Queue={track:{contextTrack:{uri:'spotify:track:one',uid:'before'}},nextTracks:[
      {provider:'context',contextTrack:{uri:'spotify:track:upnext',uid:'right-entry'}}
    ]};
    const play=f.player.playUri.bind(f.player);
    f.player.playUri=(uri,context,options)=>{
      moves.push({uri,context,options});
      return play(uri,context,options);
    };
    f.setPosition(43000);
    f.click('[data-action=next]');
    f.click('[data-action=next]');
    for(let i=0;i<30&&moves.length<2;i++)await new Promise(resolve=>setTimeout(resolve,50));
    assert.deepEqual(moves.map(move=>move.uri||move),['next','spotify:track:upnext']);
    assert.equal(moves[1].context.contextURI,'spotify:playlist:road');
    assert.equal(moves[1].options.skipTo.trackUid,'right-entry');
    assert.equal(f.player.data.item.uri,'spotify:track:upnext');
  }finally{f.close();}
});

test('Spotify search shows native hits even when a startup library load is rate limited',async()=>{
  const calls=[];
  const f=fixture({musicAPI:{
    GraphQL:{Definitions:{searchDesktop:{}},async Request(_,variables){
      calls.push(variables.searchTerm);
      return {data:{searchV2:{tracksV2:{items:[sampleTrack('av','Avenged Sevenfold')],totalCount:1}}}};
    }},
    CosmosAsync:{async get(url){
      return {status:429,body:{error:{status:429}},headers:{'retry-after':'15'}};
    }}
  }});
  try{
    await settle();
    f.$('.music-search').value='av';
    f.$('.search-form').requestSubmit();
    await settle();
    assert.deepEqual(calls,['av']);
    assert.match(f.$('.search-results').textContent,/Avenged Sevenfold/);
    assert.match(f.$('.search-notice').textContent,/temporariamente limitada/);
    assert.ok(f.$('.search-results [data-library=native]'));
  }finally{f.close();}
});

test('ORBIT softens mouse-wheel steps and fades once per tab change',async()=>{
  const animations=[];
  const f=fixture({beforeOpen(w){
    w.HTMLElement.prototype.animate=function(frames,options){
      animations.push({page:this.dataset.page,frames,options});
      return {cancel(){}};
    };
  }});
  try{
    const pages=f.$('.pages');
    Object.defineProperties(pages,{clientHeight:{value:400},scrollHeight:{value:1200}});
    const wheel=new f.w.WheelEvent('wheel',{deltaY:3,deltaMode:1,bubbles:true,cancelable:true});
    pages.dispatchEvent(wheel);
    assert.equal(wheel.defaultPrevented,true);
    assert.equal(pages.scrollTop,0);
    await new Promise(resolve=>f.w.requestAnimationFrame(resolve));
    assert.ok(pages.scrollTop>0&&pages.scrollTop<57);
    const touchpad=new f.w.WheelEvent('wheel',{deltaY:3.5,bubbles:true,cancelable:true});
    pages.dispatchEvent(touchpad);
    assert.equal(touchpad.defaultPrevented,false);
    f.click('.rail [data-tab=search]');
    f.$('.search-form').requestSubmit();
    assert.deepEqual(animations.map(item=>item.page),['search']);
    assert.equal(animations[0].options.duration,145);
    assert.equal(pages.scrollTop,0);
    f.setting('motion',false);
    f.click('.rail [data-tab=lyrics]');
    assert.equal(animations.length,1);
    const still=new f.w.WheelEvent('wheel',{deltaY:3,deltaMode:1,bubbles:true,cancelable:true});
    pages.dispatchEvent(still);
    assert.equal(still.defaultPrevented,false);
  }finally{f.close();}
});

test('Next can continue a collection already opened in ORBIT when the active Spotify queue is empty',async()=>{
  const calls=[],collection=samplePlaylist('road','Estrada');
  const f=fixture({realClock:true,musicAPI:{Platform:{
    RootlistAPI:{async getContents(){return {items:[collection],totalLength:1};}},
    PlaylistAPI:{async getContents(){
      return {items:[{track:sampleTrack('start','Primeira')},{track:sampleTrack('later','Segunda')}],totalLength:2};
    }}
  }}});
  try{
    f.player.origin={skipToNext(){calls.push('skip');f.setPosition(0);}};
    const play=f.player.playUri.bind(f.player);
    f.player.playUri=(uri,context,options)=>{
      calls.push(uri);
      return play(uri,context,options);
    };
    f.click('.rail [data-tab=library]');
    await settle();
    f.click('.library-results .collection-card');
    await settle();
    f.click('.collection-results .music-row');
    await settle();
    f.setPosition(28000);
    f.click('[data-action=next]');
    for(let i=0;i<32&&calls.length<3;i++)await new Promise(resolve=>setTimeout(resolve,50));
    assert.deepEqual(calls,['spotify:track:start','skip','spotify:track:later']);
    assert.equal(f.player.data.item.uri,'spotify:track:later');
    assert.equal(f.player.context,'spotify:playlist:road');
    assert.equal(f.$('[data-action=next]').getAttribute('aria-busy'),null);
  }finally{f.close();}
});

test('Home is a bento dashboard that keeps the music hooks and shows honest empty states',()=>{
 const f=fixture();
 try{
  assert.equal(f.$('[data-page=home] .tile-hello h1').textContent,'Início');
  assert.ok(f.$('.tile-now .now-playing'));
  for(const tile of ['hello','now','activity','taste','ai'])assert.ok(f.$('.tile-'+tile),tile);
  assert.equal(f.shadow().querySelectorAll('.tile-stat').length,3);
  assert.ok(f.$('.hello-greeting').textContent.length>3);
  const cells=f.shadow().querySelectorAll('.heat-cell');
  assert.ok(cells.length>=28&&cells.length%7===0);
  assert.equal(f.shadow().querySelectorAll('.heat-cell[data-level="1"],.heat-cell[data-level="2"],.heat-cell[data-level="3"],.heat-cell[data-level="4"]').length,0);
  assert.equal(f.$('.activity-empty').hidden,false);
  assert.equal(f.$('[data-activity=clear]').hidden,true);
  assert.equal(f.$('.taste-empty').hidden,false);
  assert.equal(f.$('.stat-week').textContent,'0 min');
  assert.equal(f.$('.now-empty').hidden,true,'a faixa atual esconde o aviso de nada tocando');
 }finally{f.close();}
});
test('Listening activity is recorded inside Spotify, drawn on the heat map and can be erased',()=>{
 const f=fixture();
 try{
  for(let i=0;i<8;i++)f.advance(10000);
  const today=f.$('.heat-cell[data-today=true]');
  assert.ok(today,'o dia de hoje aparece no mapa');
  assert.equal(today.dataset.level,'4');
  assert.equal(f.$('.activity-empty').hidden,true);
  assert.equal(f.$('.stat-week').textContent,'1 min');
  f.w.__orbitExtension.close?.();
  f.w.__orbitExtension.open();
  const stored=JSON.parse(f.w.localStorage.getItem('orbit:activity:v1')||'null');
  assert.ok(stored&&Object.values(stored.days).some(ms=>ms>=60000),'a atividade foi gravada neste dispositivo');
  f.click('[data-activity=clear]');
  assert.equal(f.$('.activity-confirm').hidden,false);
  f.click('[data-activity=cancel-clear]');
  assert.equal(f.$('.activity-confirm').hidden,true);
  f.click('[data-activity=clear]');f.click('[data-activity=confirm-clear]');
  assert.equal(f.$('.activity-empty').hidden,false);
  assert.deepEqual(Object.values(JSON.parse(f.w.localStorage.getItem('orbit:activity:v1')).days),[]);
 }finally{f.close();}
});
test('Appearance controls change surface, density, corner radius, focus rings and accent, and persist',()=>{
 const f=fixture();
 try{
  f.click('.rail [data-tab=atelier]');
  const app=f.$('.orbit-app'),saved=()=>JSON.parse(f.w.localStorage.getItem('orbit:settings:v1'));
  assert.equal(app.dataset.surface,'graphite');
  assert.equal(f.$('button[data-surface=graphite]').getAttribute('aria-pressed'),'true');
  f.click('button[data-surface=ink]');
  assert.equal(app.dataset.surface,'ink');
  assert.equal(f.$('button[data-surface=ink]').getAttribute('aria-pressed'),'true');
  assert.equal(f.$('button[data-surface=graphite]').getAttribute('aria-pressed'),'false');
  assert.equal(saved().surface,'ink');
  f.setting('density',2);
  assert.equal(app.dataset.density,'2');
  assert.equal(f.$('[data-density-name]').textContent,'Compacta');
  f.setting('radius',26);
  assert.equal(app.style.getPropertyValue('--radius'),'26px');
  assert.equal(f.$('[data-setting-value=radius]').value,'26 px');
  f.setting('boldFocus',true);
  assert.equal(app.dataset.focus,'bold');
  f.click('.appearance-card [data-color="#6ea8ff"]');
  assert.equal(saved().accent,'#6ea8ff');
  assert.equal(saved().visualAuto,false);
  assert.equal(f.$('.appearance-card [data-color="#6ea8ff"]').getAttribute('aria-pressed'),'true');
  f.click('button[data-surface=glass]');
  assert.equal(app.dataset.surface,'glass');
  assert.equal(app.dataset.lite,'true','Vidro só desfoca com o Modo leve desligado');
 }finally{f.close();}
});
test('Appearance values are clamped and unknown surfaces fall back to Grafite',()=>{
 const f=fixture({settings:{surface:'neon',density:9,radius:-4,boldFocus:'yes'}});
 try{
  const app=f.$('.orbit-app');
  assert.equal(app.dataset.surface,'graphite');
  assert.equal(app.dataset.density,'2');
  assert.equal(app.style.getPropertyValue('--radius'),'6px');
  assert.equal(app.dataset.focus,'normal');
 }finally{f.close();}
});

test('The sidebar mark changes shape without navigating, including with reduced motion',()=>{
 const f=fixture({reduced:true,beforeOpen(w){
  w.Element.prototype.animate=()=>{throw new Error('Reduced motion must suppress the bounce');};
 }});
 try{
  const brand='.rail [data-brand-button]';
  assert.equal(f.$(brand).dataset.shape,'planet');
  f.click(brand);
  assert.equal(f.$(brand).dataset.shape,'eclipse');
  assert.equal(f.$('[data-page=home]').hidden,false);
  f.w.__orbitExtension.close();f.w.__orbitExtension.open();
  assert.equal(f.$(brand).dataset.shape,'eclipse');
 }finally{f.close();}
});
test('Rapid clicks replace a running bounce with one that starts at its current transform',()=>{
 const rendered=[];
 const f=fixture({beforeOpen(w){
  w.Element.prototype.animate=function(frames,options){
   const run={cancelled:false,cancel(){this.cancelled=true;}};
   if(this.classList.contains('brand-mark'))rendered.push({frames,options,run,el:this});
   return run;
  };
 }});
 try{
  const brand='.rail [data-brand-button]';
  f.click(brand);
  rendered[0].el.style.transform='matrix(1, 0, 0, 1, 0, -4)';
  f.click(brand);
  assert.equal(f.$(brand).dataset.shape,'gel');
  assert.equal(rendered.length,2);
  assert.equal(rendered[0].run.cancelled,true);
  assert.equal(rendered[1].frames[0].transform,'matrix(1, 0, 0, 1, 0, -4)');
  assert.equal(rendered[1].options.duration,450);
 }finally{f.close();}
});
test('Appearance changes persist and the keyboard escape disables custom rules',()=>{
 const f=fixture();
 try{
  f.click('.rail [data-tab=settings]');
  f.click('[data-settings-tab=appearance]');
  f.click('[data-theme=blue]');
  assert.equal(f.$('.orbit-app').style.getPropertyValue('--look-bg'),'#0c1423');
  const input=f.$('[data-paint=bg]');
  input.value='#191921';
  input.dispatchEvent(new f.w.Event('input',{bubbles:true}));
  input.dispatchEvent(new f.w.Event('change',{bubbles:true}));
  assert.equal(f.$('.orbit-app').style.getPropertyValue('--look-bg'),'#191921');
  f.click('[data-revert-paint=bg]');
  assert.equal(f.$('.orbit-app').style.getPropertyValue('--look-bg'),'#0c1423');
  f.click('[data-studio-tab=advanced]');
  const css=f.$('.studio-css'),saved=()=>JSON.parse(f.w.localStorage.getItem('orbit:appearance:v1'));
  css.value='@import "https://example.test/bad.css";';
  f.click('[data-studio-action=apply-css]');
  assert.equal(saved().css,'');
  css.value='.orbit-app .tile { border-width: 2px; }';
  f.click('[data-studio-action=apply-css]');
  assert.equal(saved().values.cssOn,true);
  f.w.document.dispatchEvent(new f.w.KeyboardEvent('keydown',{altKey:true,shiftKey:true,code:'Backspace',bubbles:true}));
  assert.equal(saved().values.cssOn,false);
  f.w.__orbitExtension.close();f.w.__orbitExtension.open();
  assert.equal(f.$('.orbit-app').style.getPropertyValue('--look-bg'),'#0c1423');
 }finally{f.close();}
});
test('Desktop themes remember the selection and let the user override it',()=>{
 const f=fixture({settings:{accent:'#648ace'},locale:'en-US'});
 try{
  const openStudio=()=>{
   f.click('.rail [data-tab=settings]');
   f.click('[data-settings-tab=appearance]');
  };
  openStudio();
  assert.equal(f.$('.studio-themes').querySelectorAll('.studio-theme-card').length,12);
  f.click('[data-theme=dunes]');
  const app=f.$('.orbit-app');
  assert.equal(f.$('[data-theme=dunes] strong').textContent,'Rose Dunes');
  assert.equal(app.dataset.lookTheme,'dunes');
  assert.equal(app.dataset.lookLight,'true');
  assert.equal(app.dataset.lookThemeAccent,'true');
  assert.equal(app.style.getPropertyValue('--accent'),'#648ace');
  const accent=f.$('[data-look=themeAccent]');
  accent.checked=false;
  accent.dispatchEvent(new f.w.Event('input',{bubbles:true}));
  accent.dispatchEvent(new f.w.Event('change',{bubbles:true}));
  assert.equal(app.dataset.lookThemeAccent,'false');
  f.w.__orbitExtension.close();
  f.w.__orbitExtension.open();
  openStudio();
  assert.equal(f.$('[data-theme=dunes]').getAttribute('aria-pressed'),'true');
  assert.equal(f.$('[data-look=themeAccent]').checked,false);
  f.click('[data-theme=original]');
  assert.equal(f.$('.orbit-app').dataset.lookLight,'false');
  assert.equal(f.$('.orbit-app').style.getPropertyValue('--look-bg'),'');
 }finally{f.close();}
});
test('Desktop materials follow a preset, allow an override and survive reopening',()=>{
 const f=fixture();
 try{
  f.click('.rail [data-tab=settings]');
  f.click('[data-settings-tab=appearance]');
  f.click('[data-theme=cyanotype]');
  assert.equal(f.$('.orbit-app').dataset.lookMaterial,'blueprint');
  const choose=value=>{
   const field=f.$('[data-look=material]');
   field.value=value;
   field.dispatchEvent(new f.w.Event('input',{bubbles:true}));
   field.dispatchEvent(new f.w.Event('change',{bubbles:true}));
  };
  assert.equal(f.$('[data-look=material]').options.length,24);
  choose('ascii');
  f.click('[data-theme=folio]');
  assert.equal(f.$('.orbit-app').dataset.lookMaterial,'ascii');
  f.w.__orbitExtension.close();f.w.__orbitExtension.open();
  assert.equal(f.$('.orbit-app').dataset.lookMaterial,'ascii');
  choose('plain');
  assert.equal(f.$('.orbit-app').dataset.lookMaterial,'plain');
  choose('auto');
  assert.equal(f.$('.orbit-app').dataset.lookMaterial,'paper');
 }finally{f.close();}
});

test('Motion blur scales with intensity, respects motion settings and stays off by default',()=>{
 const runs=[];
 const f=fixture({beforeOpen(w){
  w.HTMLElement.prototype.animate=function(frames){runs.push({target:this,frames});return {cancel(){}};};
 }});
 try{
  const preview=()=>f.click('.blur-preview');
  assert.equal(f.$('[data-setting-value=motionBlur]').value,'0%');
  f.setting('motionBlur',.5);
  assert.equal(f.$('[data-setting-value=motionBlur]').value,'50%');
  preview();
  assert.match(runs.at(-1).frames[0].filter,/drop-shadow\(-1px/);
  f.setting('lite',false);
  f.click('.rail [data-brand-button]');
  assert.match(runs.at(-1).frames[3].filter,/drop-shadow/);
  assert.equal(runs.at(-1).frames.at(-1).filter,'none');
  f.click('.rail [data-tab=search]');
  const title=runs.find(r=>r.target.tagName==='H1');
  assert.match(title.frames[0].filter,/drop-shadow\(-2\.5px/);
  assert.equal(title.frames.at(-1).filter,'none');
  f.w.__orbitExtension.close();f.w.__orbitExtension.open();
  assert.equal(f.$('[data-setting=motionBlur]').value,'0.5');
  f.setting('motion',false);
  assert.equal(f.$('.blur-preview').disabled,true);
  const before=runs.length;preview();assert.equal(runs.length,before);
 }finally{f.close();}
 const reduced=fixture({settings:{motion:true,motionBlur:1},reduced:true});
 try{assert.equal(reduced.$('[data-setting=motionBlur]').disabled,true);}finally{reduced.close();}
});
test('Windows caption preferences persist and the island restores the previous ORBIT size',()=>{
 const f=fixture({windows:true});
 try{
  const bar=f.$('.native-titlebar'),controls=bar.querySelectorAll('button');
  assert.equal(controls.length,3);
  assert.equal(f.$('.header .orbit-window-buttons'),null);
  assert.equal(f.$('.orbit-app').dataset.windowStyle,'lines');
  f.click('.rail [data-tab=settings]');f.click('[data-settings-tab=appearance]');f.click('[data-studio-tab=window]');
  for(const [key,value] of Object.entries({windowStyle:'dots',captionSide:'left',captionClose:'#aabbcc'})){
   const el=f.$('[data-look='+key+']');el.value=value;
   for(const event of ['input','change'])el.dispatchEvent(new f.w.Event(event,{bubbles:true}));
  }
  controls[1].click();controls[0].click();
  assert.equal(f.$('.orbit-app').dataset.window,'minimized');
  f.click('.island-return');
  assert.equal(f.$('.orbit-app').dataset.window,'restored');
  assert.equal(controls[1].title,'Maximizar ORBIT');
  controls[1].click();
  assert.equal(f.$('.orbit-app').dataset.window,'');
  controls[2].click();
  assert.equal(f.shadow(),undefined);
  f.w.__orbitExtension.open();
  assert.equal(f.$('.orbit-app').dataset.captionSide,'left');
  assert.equal(f.$('.orbit-app').dataset.windowStyle,'dots');
  assert.equal(f.$('.orbit-app').style.getPropertyValue('--look-caption-close'),'#aabbcc');
 }finally{f.close();}
});
