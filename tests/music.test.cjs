const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
function fixture(api={}){const stored=new Map(),context=vm.createContext({URL,performance,setTimeout,clearTimeout,DOMException,localStorage:{getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v)}});vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/locale.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'../src/core.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'../src/music.js'),'utf8')+'\nglobalThis.M=OrbitMusic;',context);return {M:context.M,service:context.M.createSpotify(api),stored};}
const playlist=(id='abc')=>({uri:'spotify:playlist:'+id,name:'Minha playlist '+id,images:[{url:'spotify:image:abcdef'}],owner:{displayName:'Samuel'},type:'playlist'});
const track=(id='def')=>({uri:'spotify:track:'+id,name:'Faixa '+id,artists:[{name:'Artista'}],album:{name:'Álbum',uri:'spotify:album:abc'},duration:{milliseconds:180000},type:'track'});
test('Rootlist reads nested saved playlists, normalizes images, and caches repeated reads',async()=>{let reads=0;const {service}=fixture({Platform:{RootlistAPI:{async getContents(options){reads++;assert.equal(options.flatten,true);return {items:[{type:'folder',items:[playlist('abc')]},playlist('xyz')],totalLength:2};}}}});const [a,b]=await Promise.all([service.library(),service.library()]);assert.equal(reads,1);assert.equal(a.items.length,2);assert.equal(a.items[0].subtitle,'Samuel');assert.equal(a.items[0].cover,'https://i.scdn.co/image/abcdef');assert.equal(a,b);assert.equal(a.nextOffset,null);service.dispose();});
test('Missing native rootlist falls back to the current-user Spotify endpoint and keeps pagination',async()=>{const urls=[],{service}=fixture({CosmosAsync:{async get(url){urls.push(url);return {items:[playlist()],total:51,next:'https://api.spotify.com/v1/me/playlists?offset=50'};}}});const page=await service.library();assert.equal(page.nextOffset,1);assert.equal(urls[0],'https://api.spotify.com/v1/me/playlists?limit=50&offset=0');await service.library({offset:page.nextOffset});assert.match(urls[1],/offset=1$/);service.dispose();});
test('Search encodes user input on one trusted origin, uses current result limits, and tolerates null entries',async()=>{let address;const {service}=fixture({CosmosAsync:{async get(url){address=url;return {tracks:{items:[null,{...track(),is_playable:false}],total:1},playlists:{items:[playlist()],total:1},albums:{items:[],total:0},artists:{items:[],total:0}};}}});const result=await service.search('test & https://evil.example/?q=<b>');const url=new URL(address);assert.equal(url.origin,'https://api.spotify.com');assert.equal(url.searchParams.get('q'),'test & https://evil.example/?q=<b>');assert.equal(url.searchParams.get('limit'),'10');assert.equal(result.groups[0].items.length,1);assert.equal(result.groups[0].items[0].playable,false);assert.equal(result.nextOffset,null);service.dispose();});
test('Native playlist contents accept wrapped and direct tracks and preserve duration and parent artwork',async()=>{const {service}=fixture({Platform:{PlaylistAPI:{async getContents(uri,options){assert.equal(uri,'spotify:playlist:abc');assert.equal(options.offset,100);return {items:[{track:track('abc')},track('def')],totalLength:103};}}}});const page=await service.contents({uri:'spotify:playlist:abc',kind:'playlist',title:'Minha playlist',cover:'https://i.scdn.co/image/abcdef'},{offset:100});assert.equal(page.items.length,2);assert.equal(page.items[0].duration,180000);assert.equal(page.items[0].cover,'https://i.scdn.co/image/abcdef');assert.equal(page.nextOffset,102);service.dispose();});
test('API fallback uses the new playlist items route and does not trust remote next URLs',async()=>{const calls=[],{service}=fixture({CosmosAsync:{async get(url){calls.push(url);return {items:[{item:track()}],total:2,next:'https://evil.example/steal'};}}});const entity={uri:'spotify:playlist:abc',title:'Lista'};const page=await service.contents(entity);await service.contents(entity,{offset:page.nextOffset});assert.match(calls[0],/^https:\/\/api.spotify.com\/v1\/playlists\/abc\/items\?/);assert.ok(calls.every(x=>new URL(x).origin==='https://api.spotify.com'));service.dispose();});
test('A native library rate limit prevents repeating the same call while native search remains available',async()=>{
  for(const denial of [{code:429},{response:{status:429}}]){
    let native=0,web=0;
    const {service}=fixture({
      Platform:{RootlistAPI:{async getContents(){native++;throw denial;}}},
      GraphQL:{Definitions:{searchDesktop:{}},async Request(){
        return {data:{searchV2:{tracksV2:{items:[track('abc')],totalCount:1}}}};
      }},
      CosmosAsync:{async get(){web++;}}
    });
    try{
      await assert.rejects(service.library(),/limitou/);
      await assert.rejects(service.library(),/limitou/);
      assert.equal((await service.search('test',{type:'track'})).groups[0].items[0].uri,'spotify:track:abc');
      assert.equal(native,1);
      assert.equal(web,0);
    }finally{service.dispose();}
  }
});
test('Viewed collections are real visits, deduplicated, bounded and safe after reload',()=>{const {M,stored}=fixture();assert.equal(M.recent().length,0);for(let i=0;i<210;i++)M.remember(M.normalize(playlist(String(i))));assert.equal(M.recent().length,200);M.remember(M.normalize(playlist('2')));assert.equal(M.recent()[0].uri,'spotify:playlist:2');assert.equal(M.recent()[0].subtitle,'Samuel');M.remember({uri:'javascript:alert(1)',kind:'playlist',title:'bad'});assert.equal(M.recent().length,200);stored.set('orbit:viewed:v1',JSON.stringify([{uri:'spotify:playlist:abc',title:'<img onerror=bad()>',cover:'javascript:bad()'}]));assert.equal(M.recent()[0].cover,'');assert.equal(M.recent()[0].title,'<img onerror=bad()>');});
test('Playback allows catalog URIs, rejects unavailable and arbitrary targets, and disposal stops future reads',async()=>{const calls=[],{service}=fixture({Player:{async playUri(uri){calls.push(uri);}}});await service.play(playlist());assert.equal(calls[0],'spotify:playlist:abc');await assert.rejects(service.play({uri:'https://evil.example'}),/não está disponível/);await assert.rejects(service.play({...track(),playable:false}),/não está disponível/);service.dispose();await assert.rejects(service.library(),/fechado/);});
test('Disposal cancels a pending read and prevents requests queued before teardown from starting',async()=>{let reads=0;const {service}=fixture({CosmosAsync:{get(){reads++;return new Promise(()=>{});}}});const queued=service.library();service.dispose();await assert.rejects(queued,/fechado/);assert.equal(reads,0);const live=fixture({CosmosAsync:{get(){return new Promise(()=>{});}}}).service;const pending=live.search('test');await new Promise(setImmediate);live.dispose();await assert.rejects(pending,/fechado/);});

test('Spotify Home reads current feed wrappers, recent list identities and paginated shelves',async()=>{
  const home={},homeSection={},calls=[];
  const playlistCard={uri:'spotify:playlist:one',content:{data:{
    uri:'spotify:playlist:one',name:'Descobertas da Semana',images:{items:[{sources:[{url:'spotify:image:abcdef'}]}]},
    ownerV2:{data:{name:'Spotify'}}
  }}};
  const lastPlayed={content:{data:{items:{items:[
    {entity:{_uri:'spotify:playlist:played',data:{identityTrait:{name:'Visitada antes do ORBIT'}}}},
    {entity:{_uri:'spotify:collection:tracks',data:{identityTrait:{name:'Músicas curtidas'}}}},
    {entity:{_uri:'https://not.spotify.test',data:{identityTrait:{name:'Irrelevante'}}}}
  ]}}}};
  const section=(uri,type,title,items,offset)=>({uri,data:{__typename:type,title:{transformedLabel:title}},
    sectionItems:{items,pagingInfo:{nextOffset:offset}}});
  const made=section('spotify:section:mixes','HomeGenericSectionData','Feito para você',[playlistCard,playlistCard],10);
  const {service}=fixture({GraphQL:{Definitions:{home,homeSection},async Request(def,vars){
    calls.push([def,vars]);
    if(def===home)return {data:{home:{sectionContainer:{sections:{items:[
      made,section('spotify:section:recent','HomeRecentlyPlayedSectionData','Recentes',[lastPlayed]),
      section('spotify:section:ad','HomeGenericSectionData','Propaganda',[{content:{data:{name:'Anúncio',uri:'https://example.test'}}}])
    ]}}}}};
    return {data:{homeSections:{sections:[section(made.uri,'HomeGenericSectionData','Feito para você',[
      {content:{data:{uri:'spotify:album:second',name:'Nightmare'}}}
    ])]}}};
  }}});
  try{
    const feed=await service.feed();
    assert.equal(feed.source,'spotify');
    assert.equal(feed.sections.length,2);
    assert.equal(feed.sections[0].items.length,1);
    assert.equal(feed.sections[0].items[0].cover,'https://i.scdn.co/image/abcdef');
    assert.equal(feed.sections[0].items[0].subtitle,'Spotify');
    assert.equal(feed.sections[1].layout,'recent');
    assert.deepEqual(Array.from(feed.sections[1].items,item=>item.title),['Visitada antes do ORBIT','Músicas curtidas']);
    assert.equal(feed.sections[0].nextOffset,10);
    const page=await service.feedMore(made.uri,10);
    assert.equal(page.items[0].title,'Nightmare');
    assert.equal(calls[1][1].offset,10);
    assert.equal(page.nextOffset,null);
    assert.equal(await service.feedMore('https://not.spotify.test',10),null);
  }finally{service.dispose();}
});

test('Playing a playlist or album row keeps the native queue and starts at the selected row',async()=>{
  const calls=[];
  const {service}=fixture({Player:{async playUri(...args){calls.push(args);}}});
  try{
    const album={uri:'spotify:album:abc'},list={uri:'spotify:playlist:abc'};
    await service.play({...track(),uid:'track-row-id'},list);
    assert.equal(calls[0][0],'spotify:track:def');
    assert.equal(calls[0][1].contextURI,list.uri);
    assert.equal(calls[0][1].trackUri,'spotify:track:def');
    assert.equal(calls[0][2].skipTo.trackUid,'track-row-id');
    await service.play(track('xyz'),album);
    assert.equal(calls[1][0],'spotify:track:xyz');
    assert.equal(calls[1][1].contextURI,album.uri);
    assert.equal(calls[1][2].skipTo.trackUri,'spotify:track:xyz');
    await service.play({uri:'spotify:track:def',name:'Faixa isolada'},{uri:'https://external.test'});
    assert.deepEqual(calls[2],['spotify:track:def']);
  }finally{service.dispose();}
});

test('Desktop search keeps native track hits and falls back to Web API only for missing categories',async()=>{
 const calls=[],definition={};
 const {service}=fixture({GraphQL:{Definitions:{searchDesktop:definition},async Request(entry,vars){
  assert.equal(entry,definition);assert.equal(vars.searchTerm,'Minha faixa');
  return {data:{searchV2:{tracksV2:{totalCount:12,items:[{item:{data:{
   uri:'spotify:track:chosen',name:'Minha faixa',artists:{items:[{profile:{name:'Minha banda'}}]},
   trackDuration:{totalMilliseconds:231000}
  }}}]}}}};
 }},CosmosAsync:{async get(url){
  calls.push(new URL(url).searchParams.get('type'));
  return {playlists:{items:[]},albums:{items:[]},artists:{items:[]}};
 }}});
 const result=await service.search('Minha faixa');
 assert.deepEqual(calls,['playlist,album,artist']);
 assert.equal(result.groups[0].items[0].uri,'spotify:track:chosen');
 assert.equal(result.groups[0].items[0].artist,'Minha banda');
 assert.equal(result.groups[0].items[0].duration,231000);
 assert.equal(result.nextOffset,10);
 service.dispose();
});

test('Playlist playback passes the selected track URI, preserves the raw row index, and corrects a wrong start',async()=>{
 const calls=[],player={data:{item:{uri:'spotify:track:previous'}},async playUri(uri,context){
  calls.push({uri,context});
  this.data.item.uri=context?'spotify:track:first':uri;
 }};
 const {service}=fixture({Player:player,Platform:{PlaylistAPI:{async getContents(){
  return {items:[null,{uid:'entry-specific',track:track('chosen')}],totalLength:103};
 }}}});
 const collection=playlist(),result=await service.contents(collection,{offset:100});
 await service.play(result.items[0],collection);
 assert.equal(calls[0].uri,'spotify:track:chosen');
 assert.equal(calls[0].context.contextURI,collection.uri);
 assert.equal(calls[0].context.index,101);
 assert.equal(calls[0].context.trackUid,'entry-specific');
 assert.equal(calls[1].uri,'spotify:track:chosen');
 assert.equal(calls[1].context,undefined);
 service.dispose();
});

test('Playlist creation only posts verified track URIs and a retry reuses the same private playlist',async()=>{
 const writes=[];
 const {service}=fixture({CosmosAsync:{
  async post(url,body){
   writes.push([url,JSON.parse(JSON.stringify(body))]);
   if(url.endsWith('/me/playlists'))return {id:'saved'};
   if(writes.length===2)throw Error('Interrupted after submitting the first item');
   return {snapshot_id:'updated'};
  },
  async get(url){
   assert.match(url,/\/playlists\/saved\/items\?limit=50&offset=0$/);
   return {items:[{item:track('one')}]};
  }
 }});
 let draft;
 const songs=[track('one'),track('two'),{uri:'https://example.com/track'}];
 await assert.rejects(service.savePlaylist(songs,null,value=>{draft=value;}),/Concluir playlist privada/);
 assert.equal(draft.id,'saved');
 await service.savePlaylist(songs,draft,()=>assert.fail('A retry must not create a playlist'));
 assert.deepEqual(writes,[
  ['https://api.spotify.com/v1/me/playlists',{name:'Descobertas do ORBIT',public:false}],
  ['https://api.spotify.com/v1/playlists/saved/items',{uris:['spotify:track:one','spotify:track:two']}],
  ['https://api.spotify.com/v1/playlists/saved/items',{uris:['spotify:track:two']}]
 ]);
 service.dispose();
});

test('Search tries the alternate desktop definition and normalizes wrapped catalog results',async()=>{
  const calls=[],primary={},alternate={};
  const {service}=fixture({GraphQL:{Definitions:{searchDesktop:primary,search:alternate},async Request(definition){
    calls.push(definition);
    if(definition===primary)return {data:{searchV2:{artists:{items:[{notAResult:true}]}}}};
    return {body:{data:{search:{artists:{items:[{item:{_uri:'spotify:artist:someartist',data:{profile:{name:'Minha banda'}}}}]}}}}};
  }}});
  try{
    const result=await service.search('Minha banda',{type:'artist'});
    assert.deepEqual(calls,[primary,alternate]);
    assert.equal(result.groups[0].items[0].title,'Minha banda');
    assert.equal(result.groups[0].items[0].uri,'spotify:artist:someartist');
  }finally{service.dispose();}
});

test('Search does not call another endpoint after an explicit GraphQL rate limit',async()=>{
  let fallback=0;
  const {service}=fixture({
    GraphQL:{Definitions:{searchDesktop:{}},async Request(){return {errors:[{extensions:{code:'RATE_LIMITED'}}]};}},
    CosmosAsync:{async get(){fallback++;}}
  });
  try{
    await assert.rejects(service.search('catalog'),/limitou/);
    assert.equal(fallback,0);
  }finally{service.dispose();}
});

test('Search reuses native hits across categories and retains them when the Web API returns 429',async()=>{
  const web=[],native=[];
  const {service}=fixture({
    GraphQL:{Definitions:{searchDesktop:{}},async Request(_,variables){
      native.push(variables.searchTerm);
      return {data:{searchV2:{
        tracksV2:{items:[track('abc')],totalCount:1},
        artists:{items:[],totalCount:0}
      }}};
    }},
    CosmosAsync:{async get(url){
      web.push(new URL(url).pathname);
      return {status:429,headers:{'retry-after':'12'},body:{error:{status:429}}};
    }}
  });
  try{
    const start=Date.now(),report=await service.search('av');
    assert.equal(report.groups[0].items[0].uri,'spotify:track:abc');
    assert.ok(report.issue.retryAt>=start+12000);
    assert.deepEqual(web,['/v1/search']);
    assert.equal((await service.search('av',{type:'track'})).groups[0].items.length,1);
    assert.deepEqual(native,['av']);
    await assert.rejects(service.search('av',{type:'album'}),error=>error.status===429&&error.retryAt===report.issue.retryAt);
    assert.deepEqual(web,['/v1/search']);
  }finally{service.dispose();}
});

test('Rate-limited search can show matching local catalog items already read by ORBIT',async()=>{
  const {service}=fixture({
    Platform:{RootlistAPI:{async getContents(){return {items:[playlist('av')],totalLength:1};}}},
    CosmosAsync:{async get(){return {code:429};}}
  });
  try{
    await service.library();
    await assert.rejects(service.search('av'),/limitou/);
    const local=service.searchLocal('minha playlist av','all');
    assert.equal(local.find(group=>group.kind==='playlist').items[0].uri,'spotify:playlist:av');
  }finally{service.dispose();}
});

test('The next collection row is available after selecting a track even if Spotify has no queue',async()=>{
  const source=playlist('road');
  const {service}=fixture({
    Platform:{PlaylistAPI:{async getContents(){return {items:[track('first'),track('second')],totalLength:2};}}},
    Player:{data:{item:{uri:'spotify:track:first'}},async playUri(){}}
  });
  try{
    const rows=await service.contents(source);
    await service.play(rows.items[0],source);
    const next=service.followingInCollection('spotify:track:first','');
    assert.equal(next.item.uri,'spotify:track:second');
    assert.equal(next.source,'spotify:playlist:road');
    assert.equal(service.followingInCollection('spotify:track:first','spotify:album:other'),null);
  }finally{service.dispose();}
});

test('Track links resolve exactly without sending a URL as a text search',async()=>{
 const seen=[];
 const {service}=fixture({CosmosAsync:{async get(url){seen.push(url);return {body:track('linked')};}}});
 try{
  const result=await service.search('https://open.spotify.com/intl-pt/track/linked?si=redacted');
  assert.equal(result.groups[0].items[0].uri,'spotify:track:linked');
  assert.deepEqual(seen,['https://api.spotify.com/v1/tracks/linked']);
 }finally{service.dispose();}
});

test('A named empty private playlist handles a wrapped create response',async()=>{
 const writes=[];
 const {service}=fixture({CosmosAsync:{async post(url,body){writes.push([url,body.name,body.public]);return {body:{id:'private'}};}}});
 try{
  const result=await service.savePlaylist([],null,()=>{},{name:'  Para estudar  ',allowEmpty:true});
  assert.equal(result.id,'private');
  assert.deepEqual(writes,[['https://api.spotify.com/v1/me/playlists','Para estudar',false]]);
 }finally{service.dispose();}
});
