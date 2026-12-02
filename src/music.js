/* Catalog adapter: only Spotify-owned API routes receive the session's Cosmos headers. */
const OrbitMusic=(()=>{
  'use strict';
  const C=OrbitCore,RECENT_KEY='orbit:viewed:v1',RECENT_LIMIT=200,LIKED='spotify:collection:tracks',KINDS=['playlist','album','artist','track'];
  const uriKind=uri=>uri===LIKED?'playlist':/^spotify:(playlist|album|artist|track):[a-z0-9]+$/i.exec(uri||'')?.[1]||(/^spotify:local:/.test(uri||'')?'track':'');
  function image(raw){const value=typeof raw==='string'?raw:raw?.url||raw?.sources?.[0]?.url;const safe=C.coverURL(value);return safe===C.FALLBACK?'':safe;}
  function normalize(raw,kind='',parent={}){
    const uid=C.str(raw?.uid||raw?.track?.uid||raw?.item?.uid,160),position=raw?.position;
    const wrapped=raw?.track||raw?.item||raw?.entity||raw;raw=wrapped?.data||wrapped;if(!raw||typeof raw!=='object')return null;
    const uri=C.str(raw.uri||raw._uri||wrapped?._uri||wrapped?.uri||kind&&typeof raw.id==='string'&&'spotify:'+kind+':'+raw.id,300),type=uriKind(uri)||(/^local:/.test(uri)?(kind||raw.kind||'track'):'');if(!type||kind&&type!==kind)return null;
    const artistList=raw.artists?.items||raw.artists;
    const album=raw.albumOfTrack||raw.album;
    const artists=Array.isArray(artistList)?artistList.map(a=>C.str(a?.name||a?.profile?.name,100)).filter(Boolean).join(', '):C.str(raw.artist);
    const cover=image(raw.images?.[0])||image(raw.images?.items?.[0])||image(album?.images?.[0])||image(album?.coverArt?.sources?.[0])||image(raw.coverArt?.sources?.[0])||image(raw.visuals?.avatarImage?.sources?.[0])||image(raw.cover)||image(parent.cover);
    const duration=Number(raw.duration_ms??raw.duration?.milliseconds??raw.trackDuration?.totalMilliseconds??raw.duration)||0;
    return {uri,id:uri,uid,position,kind:type,title:C.str(raw.title||raw.name||raw.profile?.name,200)||orbitText('Sem título'),artist:artists,album:C.str(album?.name||album,200)||C.str(parent.title,200),albumId:C.str(album?.uri||raw.albumId,300)||parent.uri||'',cover,
      subtitle:artists||C.str(raw.owner?.display_name||raw.owner?.displayName||raw.owner?.name||raw.subtitle,120)||({playlist:'Playlist',album:orbitText('Álbum'),artist:orbitText('Artista'),track:orbitText('Música')})[type],duration:C.clamp(duration,0,21600000,0),playable:raw.playable!==false&&raw.is_playable!==false&&raw.isPlayable!==false&&raw.playability?.playable!==false};
  }
  function recent(){const raw=C.safeRead(RECENT_KEY,[]);return Array.isArray(raw)?raw.slice(0,RECENT_LIMIT).map(x=>normalize(x)).filter(x=>x&&['playlist','album'].includes(x.kind)):[];}
  function remember(item){if(!item||!['playlist','album'].includes(item.kind))return;const normalized=normalize(item);if(normalized)C.safeWrite(RECENT_KEY,[normalized,...recent().filter(x=>x.uri!==item.uri)].slice(0,RECENT_LIMIT));}
  function flatten(rows,depth=0){if(!Array.isArray(rows)||depth>8)return [];const result=[];for(const row of rows.slice(0,1000)){if(row?.type==='folder'||/^spotify:folder:/.test(row?.uri||''))result.push(...flatten(row.items,depth+1));else result.push(row);}return result.slice(0,1000);}
  const unique=items=>[...new Map(items.filter(Boolean).map(item=>[item.uri,item])).values()];
  const sectionUri=uri=>typeof uri==='string'&&/^spotify:section:[a-z0-9]+$/i.test(uri);
  function homeEntity(wrapper,fallbackUri){
    const data=wrapper?.data||wrapper;
    if(!data||['NotFound','UnknownType'].includes(data.__typename))return null;
    const typed=data.typedEntity?.data;
    const uri=data.uri||wrapper?._uri||typed?.uri||fallbackUri;
    const identity=data.identityTrait;
    const visual=data.visualIdentityTrait?.squareCoverImage?.image?.data?.sources;
    const name=data.name||typed?.name||data.profile?.name||data.title?.transformedLabel||identity?.name;
    const cover=data.images?.items?.[0]||data.coverArt?.sources?.[0]||data.visuals?.avatarImage?.sources?.[0]||visual?.[0]||typed?.images?.items?.[0];
    if(!name&&uri!==LIKED)return null;
    return normalize({uri,name:name||orbitText('Músicas curtidas'),cover,owner:data.ownerV2?.data||typed?.ownerV2?.data,
      artists:data.artists?.items||typed?.artists?.items||identity?.contributors?.items,playable:data.playability?.playable});
  }
  function homeSection(raw){
    const list=raw?.sectionItems;
    if(!Array.isArray(list?.items))return null;
    const heading=raw.data||{};
    const title=C.str(heading.title?.transformedLabel||heading.title?.translatedBaseText||heading.title?.text||heading.title,150).trim();
    const type=heading.__typename;
    const layout=type==='HomeRecentlyPlayedSectionData'?'recent':type==='HomeShortsSectionData'?'shortcuts':'shelf';
    const items=unique(list.items.flatMap(item=>{
      const content=item?.content;
      const children=content?.data?.items?.items;
      return Array.isArray(children)?children.map(child=>homeEntity(child?.entity,child?.uri)):[homeEntity(content,item?.uri)];
    }));
    const offset=list.pagingInfo?.nextOffset;
    return {uri:sectionUri(raw.uri)?raw.uri:'',title,layout,items,nextOffset:Number.isInteger(offset)&&offset>0?offset:null};
  }
  function homeFeed(response){
    const root=response?.data||response;
    const sections=root?.home?.sectionContainer?.sections?.items;
    if(!Array.isArray(sections))return null;
    return sections.map(homeSection).filter(section=>section&&(section.items.length||section.nextOffset));
  }
  function spotifyPath(uri){
    const kind=uriKind(uri);
    if(uri===LIKED)return '/collection/tracks';
    if(sectionUri(uri))return '/section/'+uri.split(':')[2];
    return kind&&/^spotify:[^:]+:[a-z0-9]+$/i.test(uri)?'/'+kind+'/'+uri.split(':')[2]:'';
  }
  function nativeHome(location){
    if(location&&location.pathname!=='/'&&location.pathname!=='/home')return [];
    const root=typeof document!=='undefined'&&document.querySelector('.Root__main-view');
    if(!root)return [];
    const sections=[];
    for(const section of root.querySelectorAll('section')){
      const heading=section.querySelector('h2');
      const title=C.str(heading?.textContent,150).trim();
      if(!title||heading.closest('section')!==section)continue;
      const items=unique([...section.querySelectorAll('a[href]')].flatMap(link=>{
        if(link.closest('section')!==section)return [];
        const href=link.getAttribute('href')||'';
        const match=/^(?:https:\/\/open\.spotify\.com)?\/(playlist|album|artist|track)\/([a-z0-9]+)(?:[?#].*)?$/i.exec(href);
        const uri=match?'spotify:'+match[1]+':'+match[2]:/^\/collection\/tracks(?:[?#].*)?$/.test(href)?LIKED:'';
        if(!uri)return [];
        const card=link.closest('[data-testid="card"],[data-testid="grid-item"]');
        const image=(card||link).querySelector('img');
        const name=(link.textContent||link.getAttribute('aria-label')||image?.alt||'').trim();
        return name?[normalize({uri,name,cover:image?.getAttribute('src')})]:[];
      }));
      if(items.length)sections.push({uri:'',title,layout:'shelf',items,nextOffset:null});
    }
    return sections;
  }
  function createSpotify(s){
    const queueContext=uri=>['playlist','album'].includes(uriKind(uri));
    const cache=new Map(),pending=new Map(),cancellations=new Set(),cooldowns=new Map();
    let disposed=false;
    const status=error=>Number(error?.response?.status||error?.error?.status||error?.body?.error?.status||
      error?.extensions?.statusCode||error?.extensions?.status||error?.status||error?.code)||0;
    const isLimited=error=>status(error)===429||
      ['RATE_LIMITED','RATE_LIMIT_EXCEEDED','TOO_MANY_REQUESTS'].includes(error?.extensions?.code);
    const payloadOf=reply=>reply?.body??reply;

    function limitError(retryAt){
      return Object.assign(new Error(orbitText('O Spotify limitou estas consultas. Confira a busca no Spotify ou tente novamente depois.')),
        {status:429,retryAt});
    }

    function rememberLimit(scope,error){
      const headers=error?.headers||error?.response?.headers||error?.extensions?.headers;
      const value=headers?.get?.('Retry-After')??headers?.['retry-after']??headers?.['Retry-After'];
      const text=String(value??'').trim();
      const seconds=/^\d+(?:\.\d+)?$/.test(text)?Number(text):NaN;
      const now=Date.now();
      const date=Number.isFinite(seconds)?now+seconds*1000:Date.parse(text);
      const retryAt=Math.max(cooldowns.get(scope)||0,Number.isFinite(date)?Math.max(now+1000,date):now+60000);
      cooldowns.set(scope,retryAt);
      return limitError(retryAt);
    }

    async function readSpotify(scope,request){
      if(disposed)throw new Error(orbitText('ORBIT fechado.'));
      const until=cooldowns.get(scope)||0;
      if(Date.now()<until)throw limitError(until);
      try{
        const response=await request();
        const payload=payloadOf(response);
        const errors=Array.isArray(payload?.errors)?payload.errors:[];
        const limited=errors.find(isLimited);
        if(isLimited(response)||isLimited(payload)||limited){
          throw limited?{...limited,headers:response?.headers??limited.extensions?.headers}:response;
        }
        if(status(response)>=400)throw response;
        if(status(payload)>=400)throw payload;
        return response;
      }catch(error){
        if(isLimited(error))throw rememberLimit(scope,error);
        throw error;
      }
    }

    function failure(error){
      if(error?.retryAt)return error;
      if(isLimited(error))return limitError(Date.now()+60000);
      if([401,403].includes(status(error)))return new Error(orbitText('O Spotify recusou esta consulta. Use “Abrir no Spotify” ou tente novamente após reiniciar o app.'));
      return new Error(orbitText('Não foi possível carregar os dados do Spotify. Confira sua conexão e tente novamente.'));
    }

    async function cached(key,task){
      if(disposed)throw new Error(orbitText('ORBIT fechado.'));
      const saved=cache.get(key);
      if(saved&&Date.now()-saved.at<60000)return saved.value;
      if(pending.has(key))return pending.get(key);
      const operation=(async()=>{
        let timer,cancel;
        try{
          const value=await Promise.race([
            Promise.resolve().then(()=>{
              if(disposed)throw new Error(orbitText('ORBIT fechado.'));
              return task();
            }),
            new Promise((_,reject)=>{
              cancel=()=>reject(new Error(orbitText('ORBIT fechado.')));
              cancellations.add(cancel);
              timer=setTimeout(()=>reject(new Error('timeout')),12000);
            })
          ]);
          if(disposed)throw new Error(orbitText('ORBIT fechado.'));
          cache.set(key,{at:Date.now(),value});
          if(cache.size>24)cache.delete(cache.keys().next().value);
          return value;
        }catch(error){
          if(disposed)throw new Error(orbitText('ORBIT fechado.'));
          throw failure(error);
        }finally{
          clearTimeout(timer);cancellations.delete(cancel);pending.delete(key);
        }
      })();
      pending.set(key,operation);
      return operation;
    }

    async function web(path){
      if(!/^\/(me\/playlists|me\/albums|me\/tracks|search|albums\/[a-z0-9]+(?:\/tracks)?|artists\/[a-z0-9]+\/albums|playlists\/[a-z0-9]+(?:\/items)?|tracks\/[a-z0-9]+|artists\/[a-z0-9]+)(?:\?|$)/i.test(path))throw new Error(orbitText('Consulta não permitida.'));
      if(typeof s.CosmosAsync?.get!=='function')throw new Error(orbitText('Spotify API indisponível.'));
      return payloadOf(await readSpotify('web',()=>s.CosmosAsync.get('https://api.spotify.com/v1'+path)));
    }
    const size=50,offsetOf=n=>Math.floor(C.clamp(n,0,100000,0));
    function page(data,kind,parent={},offset=0,limit=size){const rows=Array.isArray(data?.items)?data.items:[],items=rows.map((x,index)=>{const item=normalize(x,kind,parent);if(item&&parent.uri&&kind==='track')item.position=offset+index;return item;}).filter(Boolean);const total=Number(data?.totalLength??data?.total),more=Number.isFinite(total)?offset+rows.length<total:Boolean(data?.next)||rows.length>=limit;return {items,total:Number.isFinite(total)?total:null,nextOffset:more&&rows.length?offset+rows.length:null};}
    function homeVariables(){
      return {
        timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC',sp_t:'',facet:'',
        homeEndUserIntegration:'INTEGRATION_WEB_PLAYER',includeHomeChapterVideoCards:false,includeEpisodeContentRatingsV2:true,sectionItemsLimit:10
      };
    }
    async function feed(){
      const gql=s.GraphQL;
      if(gql?.Definitions?.home&&typeof gql.Request==='function'){
        try{
          const sections=await cached('home-feed',async()=>{
            const response=payloadOf(await readSpotify('home',()=>gql.Request(gql.Definitions.home,homeVariables())));
            const feed=homeFeed(response);
            if(!feed)throw new Error('home shape');
            return feed;
          });
          if(sections.length)return {sections,source:'spotify'};
        }catch(error){
          const sections=nativeHome(s.Platform?.History?.location);
          if(sections.length)return {sections,source:'desktop'};
          throw error;
        }
      }
      const sections=nativeHome(s.Platform?.History?.location);
      return {sections,source:sections.length?'desktop':''};
    }
    async function feedMore(uri,offset){
      const gql=s.GraphQL;
      if(!sectionUri(uri)||!Number.isInteger(offset)||offset<1||offset>10000||!gql?.Definitions?.homeSection||typeof gql.Request!=='function')return null;
      return cached('home:'+uri+':'+offset,async()=>{
        const response=payloadOf(await readSpotify('home',()=>gql.Request(gql.Definitions.homeSection,{...homeVariables(),uri,offset,limit:10})));
        const root=response?.data||response;
        const sections=root?.homeSections?.sections;
        const raw=(Array.isArray(sections)?sections:sections?.items)?.[0]||root?.homeSection;
        const result=homeSection(raw);
        if(result&&result.nextOffset<=offset)result.nextOffset=null;
        return result;
      });
    }
    let queuePending=false,playGeneration=0,selectedInCollection=null;
    async function enqueue(items){
      if(queuePending)throw new Error(orbitText('A fila já está sendo atualizada.'));
      const enqueueNative=typeof s.addToQueue==='function'?s.addToQueue.bind(s):
        s.Platform?.PlayerAPI?.addToQueue?.bind(s.Platform.PlayerAPI);
      if(!enqueueNative)throw new Error(orbitText('A fila do Spotify não está disponível neste cliente.'));
      const queued=new Set((s.Queue?.nextTracks||[]).filter(track=>track.provider==='queue')
        .map(track=>track.contextTrack?.uri||track.uri));
      const current=s.Player?.data?.item?.uri;
      const uris=[...new Set(items.map(item=>item?.uri).filter(uri=>/^spotify:track:[a-z0-9]+$/i.test(uri||'')))]
        .filter(uri=>uri!==current&&!queued.has(uri)).slice(0,4);
      if(!uris.length)return [];
      queuePending=true;
      try{
        await enqueueNative(uris.map(uri=>({uri})));
        return uris;
      }catch{
        throw new Error(orbitText('O Spotify não confirmou a atualização da fila. Confira a fila e o dispositivo ativo.'));
      }finally{queuePending=false;}
    }
    async function addPlaylistItems(id,uris){
      if(!/^[a-z0-9]+$/i.test(id)||!uris.length||!uris.every(uri=>/^spotify:track:[a-z0-9]+$/i.test(uri)))throw new Error(orbitText('Faixa ou playlist inválida.'));
      const reply=await readSpotify('web',()=>s.CosmosAsync.post('https://api.spotify.com/v1/playlists/'+id+'/items',{uris}));
      if(!payloadOf(reply)?.snapshot_id)throw new Error(orbitText('O Spotify não confirmou as faixas adicionadas'));
      cache.clear();
    }
    async function savePlaylist(tracks,draft,onDraft,{name,allowEmpty=false}={}){
      const cosmos=s.CosmosAsync;
      if(disposed||typeof cosmos?.post!=='function')throw new Error(orbitText('Este cliente do Spotify não disponibiliza criação de playlists.'));
      const base='https://api.spotify.com/v1';
      const uris=[...new Set(tracks.map(row=>row.uri).filter(uri=>/^spotify:track:[a-z0-9]+$/i.test(uri)))].slice(0,72);
      if(!draft&&!uris.length&&!allowEmpty)throw new Error(orbitText('Descubra pelo menos uma faixa para salvar.'));
      let current=draft,missing=uris;
      try{
        if(!current){
          const created=payloadOf(await readSpotify('web',()=>cosmos.post(base+'/me/playlists',{name:C.str(name,100).trim()||orbitText('Descobertas do ORBIT'),public:false})));
          const id=created?.id||/^spotify:playlist:([a-z0-9]+)$/i.exec(created?.uri||'')?.[1];
          if(typeof id!=='string'||!/^[a-z0-9]+$/i.test(id))throw new Error(orbitText('Criação não confirmada'));
          current={id,uris};
          onDraft(current);
        }else{
          const already=new Set();
          for(let offset=0;offset<400;offset+=50){
            const data=await web('/playlists/'+current.id+'/items?limit=50&offset='+offset);
            if(!Array.isArray(data?.items))throw new Error(orbitText('Não foi possível conferir a playlist criada'));
            for(const row of data.items){
              const track=row?.item||row?.track;
              if(track?.uri)already.add(track.uri);
            }
            if(!data.next&&data.items.length<50)break;
            if(offset===350)throw new Error(orbitText('Playlist excede o limite de conferência'));
          }
          missing=current.uris.filter(uri=>!already.has(uri));
        }
        if(disposed)throw new Error(orbitText('ORBIT fechado.'));
        if(missing.length){
          await addPlaylistItems(current.id,missing);
        }
        cache.clear();
        return current;
      }catch(error){
        if(isLimited(error)&&!error?.retryAt)rememberLimit('web',error);
        throw new Error(current?orbitText('A playlist foi criada. Use “Concluir playlist privada” para conferir e incluir as faixas pendentes.'):
          orbitText('O Spotify não confirmou a criação. Confira sua biblioteca e as permissões do cliente.'));
      }
    }
    const searchTypes=['track','playlist','album','artist'];
    const searchNames={track:['tracksV2','tracks'],playlist:['playlistsV2','playlists'],album:['albumsV2','albums'],artist:['artistsV2','artists']};
    const searchLimit=10;
    function searchSections(payload,types,offset,native){
      const groups=new Map();
      for(const kind of types){
        const keys=native?searchNames[kind]:[kind+'s'];
        const section=keys.map(name=>payload?.[name]).find(entry=>Array.isArray(entry?.items));
        if(!section)continue;
        const rows=section.items,items=unique(rows.map(item=>normalize(item,kind)));
        if(rows.some(Boolean)&&!items.length)continue;
        const total=section.totalCount??section.total??null;
        if(!rows.length&&total>offset)continue;
        const step=native?searchLimit:rows.length;
        const more=Number.isFinite(total)?offset+step<total:Boolean(section.next)||rows.length>=searchLimit;
        groups.set(kind,{kind,items,total,nextOffset:rows.length&&more?offset+step:null});
      }
      return groups;
    }

    async function searchNative(query,offset,definitions){
      const gql=s.GraphQL;
      const variables={
        searchTerm:query,offset,limit:searchLimit,numberOfTopResults:5,includeAudiobooks:false,
        includeArtistHasConcertsField:false,includePreReleases:false,includeAlbumPreReleases:false,
        includeEpisodeContentRatingsV2:true,includeLocalConcertsField:false,includeAuthors:false
      };
      return cached('native-search:'+offset+':'+query,async()=>{
        for(const definition of definitions){
          let timer,timedOut=false;
          try{
            const response=await Promise.race([
              readSpotify('search',()=>gql.Request(definition,variables)),
              new Promise((_,reject)=>{
                timer=setTimeout(()=>{timedOut=true;reject(new Error(orbitText('Busca interna demorou.')));},2600);
              })
            ]);
            const payload=payloadOf(response);
            const data=payload?.data??payload;
            const groups=searchSections(data?.searchV2??data?.search,searchTypes,offset,true);
            if(groups.size)return groups;
          }catch(error){
            if(isLimited(error)||disposed)throw error;
            if(timedOut)break;
          }finally{clearTimeout(timer);}
        }
        throw new Error(orbitText('Busca interna indisponível.'));
      });
    }

    async function search(query,{type='all',offset=0}={}){
      query=C.str(query,200).trim().replace(/\s+/g,' ');
      if(!query)return {groups:[],nextOffset:null};
      offset=Math.min(1000,offsetOf(offset));
      const types=searchTypes.includes(type)?[type]:searchTypes;
      let uri=query;
      if(/^https:\/\/open\.spotify\.com\//i.test(query)){
        const path=new URL(query).pathname;
        uri='spotify:'+path.replace(/^\/(?:intl-[a-z-]+\/)?/i,'').replace(/\/$/,'').replace('/',':');
      }
      const exact=uriKind(uri);
      if(exact&&uri!==LIKED&&!uri.startsWith('spotify:local:')){
        if(offset||!types.includes(exact))return {groups:[],nextOffset:null};
        return cached('exact:'+uri,async()=>{
          const item=normalize(await web('/'+exact+'s/'+uri.split(':')[2]),exact);
          return {groups:[{kind:exact,items:item?[item]:[]}],nextOffset:null};
        });
      }
      return cached('search:'+type+':'+offset+':'+query.toLocaleLowerCase(OrbitLocale.locale),async()=>{
        const gql=s.GraphQL,defs=gql?.Definitions;
        const definitions=[...new Set([defs?.searchDesktop,defs?.search,defs?.searchTracks].filter(Boolean))];
        let sections=new Map(),issue=null;
        if(definitions.length&&typeof gql?.Request==='function'){
          try{
            const groups=await searchNative(query,offset,definitions);
            sections=new Map(types.filter(kind=>groups.has(kind)).map(kind=>[kind,groups.get(kind)]));
          }catch(error){
            if(isLimited(error)||disposed)throw error;
          }
        }
        const missing=types.filter(kind=>!sections.has(kind));
        if(missing.length){
          try{
            const data=await web('/search?q='+encodeURIComponent(query)+'&type='+missing.join(',')+'&limit='+searchLimit+'&offset='+offset);
            const groups=searchSections(data?.data??data,missing,offset,false);
            if(!groups.size)throw new Error(orbitText('Formato de busca inválido.'));
            for(const [kind,section] of groups)sections.set(kind,section);
          }catch(error){
            if(!sections.size)throw error;
            issue=error?.retryAt?{retryAt:error.retryAt}:{};
          }
        }
        const groups=types.map(kind=>sections.get(kind)||{kind,items:[],total:null,nextOffset:null});
        const nextOffset=Math.min(...groups.map(group=>group.nextOffset??Infinity));
        return {groups,nextOffset:nextOffset<=1000?nextOffset:null,...(issue?{issue}:{})};
      });
    }

    // If Spotify restarted a track without a queue, use the next row of an open collection.
    function followingInCollection(uri,contextUri){
      const selected=selectedInCollection;
      if(!selected||selected.track.uri!==uri||contextUri&&contextUri!==selected.source&&contextUri!==uri)return null;
      const rows=[...cache.values()].flatMap(({value})=>value?.entity?.uri===selected.source?value.items:[]);
      const position=selected.track.position??rows.find(row=>row.uri===uri)?.position;
      if(!Number.isInteger(position))return null;
      const item=rows.filter(row=>row.kind==='track'&&row.playable&&row.uri!==uri&&row.position>position)
        .sort((a,b)=>a.position-b.position)[0];
      return item?{item,source:selected.source}:null;
    }

    function searchLocal(query,type){
      const fold=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR');
      const words=fold(query).trim().split(/\s+/).filter(Boolean);
      if(!words.length)return [];
      const items=recent();
      for(const {value} of cache.values()){
        if(value instanceof Map){
          for(const group of value.values())items.push(...group.items);
        }else if(Array.isArray(value)){
          for(const section of value)if(Array.isArray(section?.items))items.push(...section.items);
        }else if(Array.isArray(value?.groups)){
          for(const group of value.groups)items.push(...group.items);
        }else if(Array.isArray(value?.items))items.push(...value.items);
      }
      const matches=unique(items).filter(item=>{
        if(type!=='all'&&item.kind!==type)return false;
        const label=fold([item.title,item.artist,item.album,item.subtitle].join(' '));
        return words.every(word=>label.includes(word));
      });
      return searchTypes.map(kind=>({kind,items:matches.filter(item=>item.kind===kind).slice(0,10)}));
    }

    let playPending=Promise.resolve();
    return {
      addPlaylistItems:typeof s.CosmosAsync?.post==='function'?addPlaylistItems:null,savePlaylist:typeof s.CosmosAsync?.post==='function'?savePlaylist:null,enqueue,feed,feedMore,recent,remember,clearRecent(){C.safeWrite(RECENT_KEY,[]);},
      async library({kind='playlist',offset=0}={}){offset=offsetOf(offset);return cached('library:'+kind+':'+offset,async()=>{if(kind==='album'){const data=await web('/me/albums?limit=50&offset='+offset);return page({...data,items:(data.items||[]).map(x=>x.album)},'album',{},offset);}
        if(s.Platform?.RootlistAPI?.getContents){try{const data=await readSpotify('rootlist',()=>s.Platform.RootlistAPI.getContents({flatten:true,limit:100,offset}));if(!Array.isArray(data?.items))throw new Error('shape');const rows=flatten(data.items);const result=page({...data,items:rows},'playlist',{},offset,100);return result;}catch(error){if(isLimited(error))throw error;}}
        return page(await web('/me/playlists?limit=50&offset='+offset),'playlist',{},offset);
      });},
      search,searchLocal,followingInCollection,
      async contents(item,{offset=0}={}){const normalized=normalize(item);if(!normalized||!['playlist','album','artist'].includes(normalized.kind))throw new Error(orbitText('Coleção inválida.'));offset=offsetOf(offset);const id=normalized.uri.split(':')[2];return cached('contents:'+normalized.uri+':'+offset,async()=>{
        if(normalized.uri===LIKED){
          if(s.Platform?.LibraryAPI?.getTracks){try{
            const data=await readSpotify('liked',()=>s.Platform.LibraryAPI.getTracks({offset,limit:size}));
            if(Array.isArray(data?.items))return {...page(data,'track',normalized,offset),entity:normalized};
          }catch(error){if(isLimited(error))throw error;}}
          return {...page(await web('/me/tracks?limit=50&offset='+offset),'track',normalized,offset),entity:normalized};
        }
        if(normalized.kind==='artist'){const data=await web('/artists/'+id+'/albums?limit=50&offset='+offset);return {...page(data,'album',normalized,offset),entity:normalized};}
        if(normalized.kind==='playlist'&&s.Platform?.PlaylistAPI?.getContents){try{const data=await readSpotify('playlist',()=>s.Platform.PlaylistAPI.getContents(normalized.uri,{offset,limit:100}));if(!Array.isArray(data?.items))throw new Error('shape');return {...page(data,'track',normalized,offset,100),entity:normalized};}catch(error){if(isLimited(error))throw error;}}
        const path=normalized.kind==='playlist'?'/playlists/'+id+'/items?limit=50&offset=':'/albums/'+id+'/tracks?limit=50&offset=';return {...page(await web(path+offset),'track',normalized,offset),entity:normalized};
      });},
      play(item,context){
        const generation=++playGeneration;
        const play=playPending.then(async()=>{
        if(disposed||generation!==playGeneration)return;
        const entity=normalize(item);
        if(!entity||!entity.playable)throw new Error(orbitText('Esta música não está disponível para reprodução.'));
        const player=s.Player,source=context?.uri;
        const active=()=>player.origin?._state?.item||player.data?.item;
        selectedInCollection=entity.kind==='track'&&queueContext(source)?{track:entity,source}:null;
        if(entity.kind!=='track'||!queueContext(source)||source===LIKED){
          return player.playUri(entity.uri);
        }
        const start={trackUri:entity.uri};
        if(Number.isInteger(entity.position)&&entity.position>=0)start.index=entity.position;
        if(entity.uid)start.trackUid=entity.uid;
        // The playable URI is the selected row. The collection only supplies context.
        const previous=active()?.uri;
        try{
          const reply=await player.playUri(entity.uri,{contextURI:source,...start},{skipTo:start});
          if(reply===false||status(reply)>=400)throw Object.assign(new Error('Playback rejected'),{status:status(reply)});
        }catch(error){
          if(disposed||generation!==playGeneration||status(error)===429)throw error;
          return player.playUri(entity.uri);
        }
        if(active()?.uri===previous&&previous!==entity.uri&&player.addEventListener&&player.removeEventListener){
          await new Promise(resolve=>{
            const done=()=>{clearTimeout(timer);player.removeEventListener('songchange',done);cancellations.delete(done);resolve();};
            const timer=setTimeout(done,900);
            cancellations.add(done);
            player.addEventListener('songchange',done);
          });
        }
        const current=active()?.uri;
        if(!disposed&&generation===playGeneration&&current&&current!==entity.uri)await player.playUri(entity.uri);
        });
        playPending=play.catch(()=>{});
        return play;
      },
      invalidate(){cache.clear();},dispose(){disposed=true;cache.clear();for(const cancel of cancellations)cancel();cancellations.clear();}
    };
  }
  return {normalize,uriKind,spotifyPath,createSpotify,recent,remember};
})();
