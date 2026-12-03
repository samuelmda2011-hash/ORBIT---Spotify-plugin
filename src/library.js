/* Music navigation. Remote metadata is always inserted as text, never as markup. */
const OrbitLibrary=(()=>{
  'use strict';
  const C=OrbitCore,labels={track:orbitText('Músicas'),playlist:orbitText('Playlists'),album:orbitText('Álbuns'),artist:orbitText('Artistas')};
  function mount(app,service,{navigate,notify,signal,demo,onImport,onNative}){
    const $=s=>app.querySelector(s),make=(tag,cls,value)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(value!==undefined)node.textContent=value;return node;};
    let lastPlaybackId='',currentPlayback={},creating=false,adding=false,disposed=false,run=0,current='home',query='',type='all',kind='playlist',next=null,collection=null,libraryItems=[],searchGroups=[],detailItems=[],debounce=null;const history=[];
    const homeBatch=12,visitBatch=9;
    const homeState={playlists:[],playlistLimit:homeBatch,next:null,visitLimit:visitBatch,loading:false,loaded:false};
    const expandedShelves=new Map();
    const combine=(previous,incoming)=>[...new Map([...previous,...incoming].map(item=>[item.uri,item])).values()];
    const isCurrent=id=>!disposed&&id===run;
    const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal});
    function art(item,cls='collection-art'){const box=make('span',cls);if(item.cover){const img=make('img');img.src=C.coverURL(item.cover);img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{img.remove();box.textContent='♫';};box.append(img);}else{box.textContent='♫';box.setAttribute('aria-hidden','true');}if(item.kind==='artist')box.classList.add('artist-art');return box;}
    function empty(target,title,body,action){target.removeAttribute('aria-busy');target.replaceChildren();const box=make('div','empty-state');box.append(make('h3','',title),make('p','',body));if(action){const b=make('button','chip',action.label);b.dataset.library=action.cmd;box.append(b);}target.append(box);}
    function loading(target){target.replaceChildren(make('p','load-state',orbitText('Carregando…')));target.setAttribute('aria-busy','true');}
    function error(target,e){target.removeAttribute('aria-busy');empty(target,orbitText('Não foi possível carregar'),e.message||orbitText('Tente novamente.'),{cmd:'retry',label:orbitText('Tentar novamente')});if(onNative){const b=make('button','text-button',orbitText('Abrir no Spotify'));b.dataset.library='native';target.firstChild.append(b);}}
    function cards(target,items){target.replaceChildren();const grid=make('div','collection-grid');items.forEach(item=>{const card=make('button','collection-card');card._orbitEntity=item;card.dataset.library=item.kind==='track'?'play':'open';card.disabled=item.kind==='track'&&!item.playable;card.append(art(item));const title=make('b','',item.title);title.title=item.title;card.append(title,make('span','collection-subtitle',item.subtitle));card.setAttribute('aria-label',(item.kind==='track'?orbitText('Tocar '):orbitText('Abrir '))+item.title);grid.append(card);});target.append(grid);target.removeAttribute('aria-busy');}
    function tracks(target,items,offset=0){target.replaceChildren();const list=make('div','track-list');list.setAttribute('role','list');items.forEach((item,i)=>{const row=make('button','music-row');row.dataset.library='play';row._orbitEntity=item;row.disabled=!item.playable;row.dataset.current=String(item.uri===lastPlaybackId);if(item.uri===lastPlaybackId)row.setAttribute('aria-current','true');row.setAttribute('aria-label',orbitText('Tocar ')+item.title+' · '+item.artist);const n=make('span','track-number',String((item.position??offset+i)+1));const meta=make('span','music-meta');meta.append(make('b','',item.title),make('span','',item.artist||item.subtitle));const album=make('span','music-album',item.album);row.append(n,art(item,'row-art'),meta,album,make('span','music-duration',item.duration?C.time(item.duration):'—'));const entry=make('div');entry.setAttribute('role','listitem');entry.append(row);list.append(entry);});target.append(list);target.removeAttribute('aria-busy');}
    async function play(item,button){if(!service?.play){notify(orbitText('A reprodução de coleções não está disponível nesta versão do Spotify.'));return;}if(button)button.disabled=true;try{await service.play(item,current==='collection'&&item.kind==='track'?collection:null);}catch(e){if(!disposed)notify(e.message);}finally{if(button?.isConnected&&!disposed)button.disabled=!item.playable;}}
    const createForm=$('.playlist-create-form'),createButton=$('[data-library=create-playlist]');
    const savedDraftKey='orbit:playlist-editor-draft:v1';
    let draft=C.safeRead(savedDraftKey,null);
    createButton.hidden=!service.savePlaylist;
    if(draft)createButton.textContent=orbitText('Concluir playlist');
    listen(createForm,'submit',async event=>{
      event.preventDefault();
      if(creating||!service.savePlaylist)return;
      const button=createForm.querySelector('button[type=submit]'),name=createForm.querySelector('input[type=text]').value.trim();
      if(!draft&&!name)return;
      creating=true;button.disabled=true;
      try{
        const chosen=createForm.querySelector('input[type=checkbox]').checked?[currentPlayback]:[];
        await service.savePlaylist(chosen,draft,value=>{draft=value;C.safeWrite(savedDraftKey,draft);},{name,allowEmpty:true});
        draft=null;C.safeWrite(savedDraftKey,null);
        createButton.textContent=orbitText('Criar playlist');
        createForm.reset();createForm.hidden=true;
        homeState.loaded=false;show(current);
        notify(orbitText('Playlist privada criada no Spotify.'));
      }catch(error){
        if(!disposed){if(draft)createButton.textContent=orbitText('Concluir playlist');notify(error.message);}
      }finally{creating=false;button.disabled=false;}
    });
    async function addCurrent(){
      const id=/^spotify:playlist:([a-z0-9]+)$/i.exec(collection?.uri||'')?.[1];
      if(adding||!id||!/^spotify:track:[a-z0-9]+$/i.test(currentPlayback.uri||''))return;
      const button=$('[data-library=add-current]');adding=true;button.disabled=true;
      try{await service.addPlaylistItems(id,[currentPlayback.uri]);notify(orbitText('Faixa adicionada à playlist.'));if(collection?.uri==='spotify:playlist:'+id)show(current);}
      catch(error){if(!disposed)notify(error.message);}
      finally{adding=false;button.disabled=false;}
    }
    function more(selector,offset){const b=$(selector);b.hidden=offset===null;b.disabled=false;}
    function homeRecent(){
      const items=service?.recent?.()||[];
      $('.home-recent-section').hidden=!items.length;
      if(items.length)cards($('.home-recent'),items.slice(0,homeState.visitLimit));
      $('[data-library=home-recent-more]').hidden=items.length<=homeState.visitLimit;
    }
    function renderHomePlaylists(){
      const {playlists,playlistLimit,next}=homeState;
      const target=$('.home-library');
      if(playlists.length)cards(target,playlists.slice(0,playlistLimit));
      else empty(target,demo?orbitText('Escolha suas músicas'):orbitText('Nenhuma playlist por aqui'),
        demo?orbitText('Abra arquivos de áudio para experimentar a navegação e o player.'):orbitText('Suas playlists salvas no Spotify aparecem aqui.'),
        demo?{cmd:'import',label:orbitText('Abrir músicas locais')}:{cmd:'native',label:orbitText('Abrir no Spotify')});
      const button=$('.home-library-more');
      button.hidden=playlists.length<=playlistLimit&&next===null;
      button.disabled=false;
    }
    async function homePlaylists(id,append=false){
      if(append&&homeState.loading)return;
      const target=$('.home-library'),status=$('.home-library-status');
      status.textContent='';
      if(append&&homeState.playlistLimit<homeState.playlists.length){
        homeState.playlistLimit+=homeBatch;
        renderHomePlaylists();
        return;
      }
      if(append&&homeState.next===null)return;
      if(!append&&!homeState.playlists.length)loading(target);
      homeState.loading=true;
      $('.home-library-more').disabled=true;
      try{
        const offset=append?homeState.next:0;
        const data=await service.library({kind:'playlist',offset});
        if(!isCurrent(id))return;
        if(append)homeState.playlistLimit+=homeBatch;
        if(append){
          homeState.playlists=combine(homeState.playlists,data.items);
          homeState.next=data.nextOffset>offset?data.nextOffset:null;
        }else{
          homeState.playlists=data.items;
          homeState.next=data.nextOffset;
        }
        homeState.loaded=true;
        renderHomePlaylists();
      }catch(e){
        if(!isCurrent(id))return;
        if(homeState.playlists.length){
          status.textContent=e.message;
          $('.home-library-more').disabled=false;
        }else{
          error(target,e);
          $('.home-library-more').hidden=true;
        }
      }finally{if(isCurrent(id))homeState.loading=false;}
    }
    function shelfActions(container,shelf){
      container.replaceChildren();
      if(shelf.nextOffset!==null&&shelf.uri){
        const more=make('button','chip',orbitText('Carregar mais'));
        more.dataset.library='feed-more';
        more._orbitShelf=shelf;
        container.append(more);
      }
    }
    function appendShelf(target,section){
      const shelf={...section,...expandedShelves.get(section.uri)},wrapper=make('section','home-shelf');
      const heading=make('div','section-heading'), actions=make('div','home-actions');
      const title=shelf.layout==='recent'?orbitText('Recentes do Spotify'):shelf.title||(shelf.layout==='shortcuts'?orbitText('Atalhos do Spotify'):orbitText('Mais do Spotify'));
      const items=make('div',shelf.layout==='shelf'?'home-shelf-items':'home-compact');
      const loadStatus=make('p','subtle');
      loadStatus.setAttribute('role','status');
      shelf.target=items;
      shelf.actions=actions;
      shelf.status=loadStatus;
      heading.append(make('h2','',title),actions);
      wrapper.append(heading,items,loadStatus);
      if(shelf.items.length)cards(items,shelf.items);
      shelfActions(actions,shelf);
      target.append(wrapper);
    }
    async function moreInShelf(button){
      const shelf=button._orbitShelf,id=run,offset=shelf.nextOffset;
      button.disabled=true;
      shelf.status.textContent='';
      try{
        const result=await service.feedMore(shelf.uri,offset);
        if(!isCurrent(id)||!button.isConnected)return;
        if(result){
          const items=combine(shelf.items,result.items);
          if(items.length>shelf.items.length){
            shelf.items=items;
            const rail=shelf.target.firstChild;
            const left=rail?.scrollLeft||0;
            cards(shelf.target,items);
            shelf.target.firstChild.scrollLeft=left;
            shelf.nextOffset=result.nextOffset;
            expandedShelves.set(shelf.uri,{items,nextOffset:result.nextOffset});
            shelfActions(shelf.actions,shelf);
            if(result.nextOffset===null)shelf.status.textContent=orbitText('Todos os itens disponíveis foram carregados.');
            (shelf.actions.firstChild||shelf.target.querySelector('.collection-card:last-child'))?.focus();
            return;
          }
        }
        button.textContent=orbitText('Ver seção no Spotify');
        button.dataset.library='feed-native';
        button.disabled=false;
      }catch(e){
        if(!isCurrent(id)||!button.isConnected)return;
        shelf.status.textContent=e.message;
        button.disabled=false;
      }
    }
    async function showFeed(id,target,recentOnly=false){
      if(demo||!service?.feed)return;
      try{
        const {sections}=await service.feed();
        if(!isCurrent(id))return;
        target.replaceChildren();
        target.removeAttribute('aria-busy');
        if(recentOnly){
          const items=combine([],sections.filter(row=>row.layout==='recent').flatMap(row=>row.items))
            .filter(item=>['playlist','album'].includes(item.kind));
          $('.recent-spotify-section').hidden=!items.length;
          if(items.length)cards(target,items);
          return;
        }
        target.hidden=false;
        for(const layout of ['shortcuts','recent','shelf'])for(const section of sections.filter(row=>row.layout===layout))appendShelf(target,section);
        if(!sections.length)empty(target,orbitText('Recomendações do Spotify'),orbitText('Se o feed ainda estiver carregando, tente novamente. “Início do Spotify” abre a versão nativa.'),{cmd:'feed-retry',label:orbitText('Tentar novamente')});
      }catch(e){
        if(!isCurrent(id)||recentOnly)return;
        target.hidden=false;
        empty(target,orbitText('Recomendações temporariamente indisponíveis'),e.message,{cmd:'feed-retry',label:orbitText('Tentar novamente')});
      }
    }
    function home(id){
      homeState.loading=false;
      homeRecent();
      if(homeState.loaded&&!demo)renderHomePlaylists();else homePlaylists(id);
      if(!demo)showFeed(id,$('.home-feed'));
    }
    async function library(id,append=false){const target=$('.library-results');if(!append)loading(target);$('.library-more').disabled=true;try{const data=await service.library({kind,offset:append?next:0});if(disposed||id!==run)return;libraryItems=append?[...libraryItems,...data.items]:data.items;libraryItems=[...new Map(libraryItems.map(x=>[x.uri,x])).values()];next=data.nextOffset;renderLibrary();more('.library-more',next);}catch(e){if(!disposed&&id===run){error(target,e);$('.library-more').hidden=true;}}}
    function renderLibrary(){const target=$('.library-results'),filter=$('.library-filter').value.toLocaleLowerCase(OrbitLocale.locale),items=libraryItems.filter(x=>(x.title+' '+x.subtitle).toLocaleLowerCase(OrbitLocale.locale).includes(filter));if($('.library-sort').value==='name')items.sort((a,b)=>a.title.localeCompare(b.title,OrbitLocale.locale));if(items.length)cards(target,items);else{target.removeAttribute('aria-busy');empty(target,filter?orbitText('Nenhum resultado nesta lista'):orbitText('Sua biblioteca está vazia'),filter?orbitText('Tente outro nome ou carregue mais itens.'):demo?orbitText('Abra arquivos de áudio para começar.'):orbitText('Salve playlists ou álbuns no Spotify para encontrá-los aqui.'),!filter&&demo?{cmd:'import',label:orbitText('Abrir músicas locais')}:null);}}
    function nativeSearch(target,label='Buscar no Spotify'){
      if(!onNative)return;
      const button=make('button','text-button',label);
      button.type='button';button.dataset.library='native';
      target.append(button);
    }
    function searchNotice(issue,local=false){
      const note=make('div','search-notice');
      note.setAttribute('role','status');
      const message=local
        ? (issue?.retryAt?orbitText('O Spotify limitou a busca. Mostrando itens já carregados no ORBIT.'):orbitText('Mostrando itens já carregados no ORBIT.'))
        : (issue?.retryAt?orbitText('Parte do catálogo está temporariamente limitada.'):orbitText('Algumas categorias do Spotify não responderam.'));
      note.append(make('p','',message));
      nativeSearch(note);
      return note;
    }
    function topResult(groups){
      const fold=value=>String(value||'').toLocaleLowerCase().trim(),wanted=fold(query);
      const items=groups.flatMap(group=>group.items);
      return items.find(item=>item.kind==='artist'&&fold(item.title)===wanted)||items.find(item=>fold(item.title)===wanted)||
        groups.find(group=>group.kind==='artist')?.items[0]||items[0];
    }
    function hero(item){
      const card=make('button','search-hero');
      card.type='button';card._orbitEntity=item;
      card.dataset.library=item.kind==='track'?'play':'open';
      card.disabled=item.kind==='track'&&!item.playable;
      card.setAttribute('aria-label',(item.kind==='track'?orbitText('Tocar '):orbitText('Abrir '))+item.title);
      const text=make('span','hero-text');
      text.append(make('small','',orbitText('Melhor resultado')),make('b','',item.title),make('span','',item.artist||item.subtitle));
      card.append(art(item,'hero-art'),text);
      return card;
    }
    function renderSearch(groups=searchGroups,issue=null,local=false){
      const target=$('.search-results');
      target.replaceChildren();
      target.removeAttribute('aria-busy');
      if(issue||local)target.append(searchNotice(issue,local));
      let count=0;
      const best=type==='all'&&topResult(groups);
      if(best)target.append(hero(best));
      for(const group of groups){
        if(!group.items.length)continue;
        count+=group.items.length;
        const section=make('section','result-group result-'+group.kind);
        section.append(make('h2','',labels[group.kind]));
        const list=make('div');
        if(group.kind==='track')tracks(list,group.items);else cards(list,group.items);
        section.append(list);
        target.append(section);
      }
      if(count)return;
      if(issue){
        empty(target,orbitText('Busca do catálogo incompleta'),orbitText('Abra no Spotify para conferir os resultados desta pesquisa.'));
      }else{
        empty(target,orbitText('Nenhum resultado'),orbitText('Tente outro nome de música, artista, álbum ou playlist.'));
      }
      nativeSearch(target.firstChild);
    }
    function reportSearchError(target,failure,append){
      if(append&&searchGroups.some(group=>group.items.length)){
        renderSearch(searchGroups,failure);
        return;
      }
      const loaded=service.searchLocal?.(query,type);
      if(loaded?.some(group=>group.items.length)){
        renderSearch(loaded,failure,true);
        return;
      }
      if(!failure?.retryAt){error(target,failure);return;}
      const seconds=Math.max(1,Math.ceil((failure.retryAt-Date.now())/1000));
      const wait=seconds<60?seconds+' s':Math.ceil(seconds/60)+' min';
      empty(target,orbitText('Busca temporariamente limitada'),orbitText('O Spotify pediu uma pausa nas consultas. Tente novamente em ')+wait+'.',
        {cmd:'retry',label:orbitText('Tentar novamente')});
      nativeSearch(target.firstChild);
    }
    const SEARCHES='orbit:searches:v1';
    const pastSearches=()=>{const saved=C.safeRead(SEARCHES,[]);return Array.isArray(saved)?saved.filter(x=>typeof x==='string'&&x).slice(0,8):[];};
    function rememberSearch(value){if(value.length>1)C.safeWrite(SEARCHES,[value,...pastSearches().filter(x=>x.toLocaleLowerCase()!==value.toLocaleLowerCase())].slice(0,8));}
    // Suggestions come only from what ORBIT already holds, so they never add to Spotify's limit.
    function suggest(){
      const box=$('.search-suggest'),typed=$('.music-search').value.trim(),low=typed.toLocaleLowerCase();
      const past=pastSearches().filter(x=>x.toLocaleLowerCase().includes(low));
      const found=typed?(service?.searchLocal?.(typed,'all')||[]).flatMap(group=>group.items.slice(0,3)).flatMap(item=>[item.artist,item.title]):(service?.recent?.()||[]).map(item=>item.title);
      const seen=new Set([low]);
      const values=[...past,...found].filter(x=>{const key=String(x||'').toLocaleLowerCase();if(!key||seen.has(key))return false;seen.add(key);return true;}).slice(0,8);
      box.replaceChildren();
      box.hidden=!values.length;
      if(!values.length)return;
      box.append(make('h2','',orbitText('Sugestões')));
      const row=make('div','suggest-row');
      values.forEach((value,i)=>{const chip=make('button','suggest-chip',value);chip.type='button';chip.dataset.library='suggest';chip.dataset.value=value;chip.style.setProperty('--i',i);row.append(chip);});
      box.append(row);
    }
    function skeleton(target){
      target.replaceChildren();
      const box=make('div','search-skeleton');
      box.setAttribute('role','status');
      box.append(make('span','sr-only',orbitText('Carregando…')));
      for(let i=0;i<5;i++){const row=make('div','skeleton-row');row.style.setProperty('--i',i);row.append(make('i'),make('span'));box.append(row);}
      target.append(box);
      target.setAttribute('aria-busy','true');
    }
    async function search(id,append=false){
      suggest();
      const target=$('.search-results'),moreButton=$('.search-more');
      if(!query){
        empty(target,orbitText('O que você quer ouvir?'),orbitText('Busque por músicas, artistas, álbuns ou playlists.'));
        moreButton.hidden=true;
        return;
      }
      if(!append){searchGroups=[];next=null;skeleton(target);}
      moreButton.disabled=true;
      try{
        const data=await service.search(query,{type,offset:append?next:0});
        if(!isCurrent(id))return;
        if(append){
          for(const group of data.groups){
            const existing=searchGroups.find(row=>row.kind===group.kind);
            if(existing)existing.items=combine(existing.items,group.items);
            else searchGroups.push({...group,items:[...group.items]});
          }
        }else searchGroups=data.groups.map(group=>({...group,items:[...group.items]}));
        next=data.nextOffset;
        renderSearch(searchGroups,data.issue);
        more('.search-more',next);
      }catch(failure){
        if(isCurrent(id)){
          reportSearchError(target,failure,append);
          moreButton.hidden=true;
        }
      }
    }
    function recents(id){const items=service?.recent?.()||[];if(items.length)cards($('.recent-results'),items);else empty($('.recent-results'),orbitText('Suas próximas visitas ficam aqui'),orbitText('As playlists e os álbuns que você abrir no ORBIT aparecem aqui.'),{cmd:'browse',label:orbitText('Ver biblioteca')});$('[data-library=clear-recent]').disabled=!items.length;showFeed(id,$('.recent-spotify'),true);}
    async function details(id,append=false){if(!collection)return;const target=$('.collection-results');if(!append)loading(target);$('.collection-more').disabled=true;try{const data=await service.contents(collection,{offset:append?next:0});if(disposed||id!==run)return;detailItems=append?[...detailItems,...data.items]:data.items;next=data.nextOffset;if(detailItems.length){if(collection.kind==='artist')cards(target,detailItems);else tracks(target,detailItems);}else{target.removeAttribute('aria-busy');empty(target,collection.kind==='artist'?orbitText('Nenhum álbum encontrado'):orbitText('Nenhuma faixa disponível'),orbitText('Esta coleção não retornou itens para esta conta.'));}text('.collection-count',collection.kind==='artist'?orbitText('Álbuns e singles'):(data.total!==null?data.total+orbitText(' músicas'):detailItems.length+orbitText(' músicas carregadas')));more('.collection-more',next);}catch(e){if(!disposed&&id===run){error(target,e);$('.collection-more').hidden=true;}}}
    const text=(selector,value)=>{$(selector).textContent=value;};
    function header(){if(!collection)return;$('[data-library=add-current]').hidden=!service.addPlaylistItems||!/^spotify:playlist:/.test(collection.uri);$('.collection-cover').replaceChildren(art(collection));text('.collection-title',collection.title);text('.collection-owner',collection.subtitle);text('.collection-kind',({playlist:'Playlist',album:orbitText('Álbum'),artist:orbitText('Artista')})[collection.kind]);$('.collection-play')._orbitEntity=collection;$('.collection-play').disabled=!collection.playable;text('.collection-count','');}
    function show(name){clearTimeout(debounce);current=name;const id=++run;$('.nav-back').disabled=!history.length;app.dataset.musicPage=name;if(name==='home')home(id);else if(name==='library')library(id);else if(name==='search')search(id);else if(name==='recent')recents(id);else if(name==='collection'){header();details(id);}}
    function open(item){history.push({page:current,entity:collection});collection=item;if(['playlist','album'].includes(item.kind))service.remember?.(item);navigate('collection');}
    function back(){const prev=history.pop();if(prev){collection=prev.entity;navigate(prev.page);}$('.nav-back').disabled=!history.length;}
    listen(app,'click',e=>{const b=e.target.closest('button[data-library]');if(!b||b.disabled)return;switch(b.dataset.library){case 'create-playlist':createForm.hidden=!createForm.hidden;if(!createForm.hidden)createForm.querySelector('input[type=text]').focus();break;case 'add-current':void addCurrent();break;case 'open':open(b._orbitEntity);break;case 'play':play(b._orbitEntity,b);break;case 'back':back();break;case 'suggest':clearTimeout(debounce);query=$('.music-search').value=b.dataset.value;rememberSearch(query);navigate('search');break;case 'retry':service?.invalidate?.();show(current);break;case 'more':{const id=++run;if(current==='search')search(id,true);else if(current==='collection')details(id,true);else library(id,true);break;}case 'kind':kind=b.dataset.kind;$$('[data-library=kind]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));show('library');break;case 'type':type=b.dataset.type;$$('[data-library=type]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));show('search');break;case 'clear-recent':service.clearRecent?.();recents(run);break;
    case 'home-recent-more':homeState.visitLimit+=visitBatch;homeRecent();if(b.hidden)$('.home-recent .collection-card:last-child')?.focus();break;
    case 'home-library-more':homePlaylists(run,true);break;
    case 'feed-more':moreInShelf(b);break;
    case 'feed-native':try{onNative?.(b._orbitShelf);}catch(error){notify(error.message);}break;
    case 'feed-retry':expandedShelves.clear();service?.invalidate?.();showFeed(run,$('.home-feed'));break;case 'browse':navigate('library');break;case 'native':try{onNative?.(current==='collection'?collection:null,current==='search'?query:'');}catch(error){notify(error.message);}break;case 'import':onImport?.();break;}});
    $('[data-feed-native]').hidden=demo||!onNative;
    const $$=selector=>[...app.querySelectorAll(selector)];
    const searchInput=$('.music-search');
    const inputQuery=()=>searchInput.value.trim().slice(0,200);
    listen(searchInput,'input',event=>{
      if(event.isComposing)return;
      query=inputQuery();clearTimeout(debounce);++run;
      if(current==='search')suggest();
      $('.search-more').disabled=true;
      debounce=setTimeout(()=>{
        if(!disposed)navigate('search');
      },query.length<=2?720:515);
    });
    listen($('.search-form'),'submit',event=>{
      event.preventDefault();clearTimeout(debounce);
      query=inputQuery();
      rememberSearch(query);
      navigate('search');
    });
    listen($('.library-filter'),'input',renderLibrary);listen($('.library-sort'),'change',renderLibrary);
    for(const selector of ['.now-cover','.player-cover'])listen($(selector),'error',()=>{if($(selector).getAttribute('src')!==C.FALLBACK)$(selector).src=C.FALLBACK;});
    function paint(state){currentPlayback=state;const available=/^spotify:track:[a-z0-9]+$/i.test(state.uri||'');createForm.querySelector('input[type=checkbox]').disabled=!available;$('[data-library=add-current]').disabled=adding||!available;if(lastPlaybackId!==state.uri){lastPlaybackId=state.uri;$$('.music-row').forEach(row=>{const active=row._orbitEntity?.uri===state.uri;row.dataset.current=String(active);if(active)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current');});}text('.now-title',state.title||orbitText('Escolha uma música'));text('.now-artist',state.artist||orbitText('Abra uma playlist ou faça uma busca'));const src=C.coverURL(state.cover);if($('.now-cover').getAttribute('src')!==src)$('.now-cover').src=src;$('.now-playing').hidden=!state.id;text('.playing-title',state.title||orbitText('Nenhuma música selecionada'));text('.playing-artist',state.artist||'');$('.playing-title').title=state.title||'';$('.playing-artist').title=state.artist||'';$('.now-title').title=state.title||'';$('.now-artist').title=state.artist||'';if($('.player-cover').getAttribute('src')!==src)$('.player-cover').src=src;}
    return {show,paint,refresh(){if(!disposed)show(current);},destroy(){disposed=true;++run;clearTimeout(debounce);}};
  }
  return {mount};
})();
