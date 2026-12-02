/* Connect the music profile and recommendations to the map and its accessible controls. */
const OrbitNeuro=(()=>{
  const T=OrbitTaste;
  const BOLDNESS=[
    [orbitText('Zona de conforto'),orbitText('Faixas novas bem próximas dos seus gêneros e climas.')],
    [orbitText('Perto do gosto'),orbitText('Artistas diferentes dentro do que você costuma ouvir.')],
    [orbitText('Equilíbrio'),orbitText('Mistura faixas familiares e gêneros vizinhos.')],
    [orbitText('Exploração'),orbitText('Busca estilos vizinhos com algo em comum com seu gosto.')],
    [orbitText('Me surpreenda'),orbitText('Busca outros gêneros ou épocas e explica o que os conecta.')]
  ];
  function node(tag,label,className){
    const el=document.createElement(tag);
    if(label)el.textContent=label;
    if(className)el.className=className;
    return el;
  }
  function control(label,action,detail={}){
    const button=node('button',label,'chip');
    button.type='button';
    Object.assign(button.dataset,{neuro:action,...detail});
    return button;
  }
  function initialize(app,{music,client,signal,notify,ensureConnection,isDemo,motion,lite,mapTone,listening=new T.Listening(),audioAnalysis,getTrack}){
    const $=selector=>app.querySelector(selector);
    const panel=$('[data-page=neuro]');
    let profile=new T.Profile();
    const status=$('.neuro-status'),results=$('.neuro-results'),groups=$('.neuro-groups');
    let selected='',focusedTrack='',loading=false,playing=false,visible=false,learningRevision=-1;
    const queued=new Set(),learning=$('.neuro-learning'),dial=$('#orbit-neuro-boldness');
    let shownHeard=new Set(),guidePicks=[],guideResults=new Map(),guideRun=0,guidePrompted=false;
    let memoryLimit=18,pendingImport=null,savingPlaylist=false,playlistDraft=null;
    const guide=$('.neuro-guide'),memory=$('.neuro-memory'),memoryStatus=$('.neuro-memory-status');
    const mutedFeedback=['skip','known','later'];
    const listen=(target,event,handler)=>target.addEventListener(event,handler,{signal});
    const graph=OrbitNeuroGraph.mount({
      canvas:$('.neuro-canvas'),tooltip:$('.neuro-hint'),signal,motion,lite,mapTone,
      onSelect(hit){
        if(hit.discovery){
          ($(canRecommend()?'[data-neuro=recommend]':'.neuro-input')).focus();
          return;
        }
        selected=hit.taste;
        focusedTrack=hit.uri||'';
        graph.burst(focusedTrack?[focusedTrack]:[selected]);
        render();
        if(hit.uri){
          const target=[...results.querySelectorAll('.neuro-track')].find(card=>card.dataset.neuroTrack===hit.uri);
          target?.querySelector('button')?.focus();
        }
      }
    });
    function saveState(saved){if(!saved)notify(orbitText('Seu navegador não conseguiu salvar o mapa. As alterações valem nesta abertura.'));}
    function statusText(text){status.textContent=text;}
    function paintBoldness(){
      const [name,description]=BOLDNESS[profile.boldness];
      dial.value=profile.boldness;
      dial.setAttribute('aria-valuetext',name);
      dial.style.setProperty('--neuro-slider-fill',(profile.boldness*25)+'%');
      $('.neuro-boldness-name').textContent=name;
      $('.neuro-boldness-help').textContent=description;
    }
    function canRecommend(){return !isDemo&&!loading;}
    function updateLearning(force=false){
      if(isDemo||!force&&(!visible||learningRevision===listening.revision))return;
      learningRevision=listening.revision;
      const newBranches=profile.syncLearned(listening);
      const heard=profile.heardTracks(listening).map(row=>row.uri);
      graph.burst([...newBranches,...heard.filter(uri=>!shownHeard.has(uri))]);
      shownHeard=new Set(heard);
      render();
    }
    function outputTracks(){
      const favorites=profile.seedTracks();
      const others=[...profile.tracks,...profile.heardTracks(listening)];
      return [...favorites,...others.filter(row=>!favorites.some(track=>T.sameTrack(track,row)))];
    }
    function usableDiscoveries(){return profile.tracks.filter(row=>!mutedFeedback.includes(row.feedback));}
    function describeFacts(facts){
      const keys=[orbitText('Dó'),orbitText('Dó♯'),orbitText('Ré'),orbitText('Mi♭'),orbitText('Mi'),orbitText('Fá'),orbitText('Fá♯'),orbitText('Sol'),orbitText('Lá♭'),orbitText('Lá'),orbitText('Si♭'),orbitText('Si')];
      const key=keys[facts.key];
      const mode=facts.mode===1?' maior':facts.mode===0?' menor':'';
      return [facts.tempo&&facts.tempo+' BPM',facts.timeSignature&&facts.timeSignature+orbitText(' tempos por compasso'),key&&key+mode].filter(Boolean);
    }
    function renderGroups(){
      paintBoldness();
      const active=profile.tastes.filter(entry=>!entry.avoid);
      const count=profile.tracks.length+profile.seeds.length;
      $('.neuro-keys').hidden=!profile.tracks.length;
      const map=$('.neuro-map');
      map.dataset.hasSelection=String(Boolean(selected));
      map.style.setProperty('--neuro-selection',OrbitNeuroGraph.colorFor(selected));
      $('.neuro-count').textContent=active.length+' '+(active.length===1?'ramo':'ramos')+' · '+count+' '+(count===1?orbitText('música encontrada'):orbitText('músicas encontradas'));
      const likes=profile.tracks.filter(track=>track.feedback==='like').length;
      $('.neuro-liked').textContent=likes+' '+(likes===1?'curtida':'curtidas');
      $('.neuro-map-empty').hidden=active.length>0;
      learning.checked=listening.enabled;
      learning.disabled=isDemo;
      const heard=listening.learned().length;
      $('.neuro-learned-count').textContent=isDemo?orbitText('Aprendizado disponível no Spotify desktop.'):
        heard?heard+(heard===1?orbitText(' faixa no perfil de escuta.'):orbitText(' faixas no perfil de escuta.')):orbitText('O mapa aprende após 30 segundos de reprodução acompanhada ou ao estudar uma faixa.');
      const all=control(orbitText('Todos'),'filter');
      all.setAttribute('aria-pressed',String(!selected));
      groups.replaceChildren(all);
      for(const entry of profile.tastes){
        const chip=node('div',null,'neuro-taste');
        const button=control(entry.label,entry.avoid?'avoid':'filter',{taste:entry.id});
        const color=OrbitNeuroGraph.colorFor(entry.id);
        if(entry.avoid){
          button.textContent='Evitar: '+entry.label;
          button.disabled=true;
        }else{
          button.style.setProperty('--neuro-color',color);
          button.classList.add('neuro-anchor');
          if(entry.source==='heard')button.title=orbitText('Artista aprendido pela escuta');
          button.setAttribute('aria-pressed',String(selected===entry.id));
        }
        const remove=control('×','remove',{taste:entry.id});
        remove.setAttribute('aria-label',orbitText('Remover ')+entry.label);
        remove.disabled=loading;
        chip.append(button,remove);
        groups.append(chip);
      }
      $('[data-neuro=recommend]').disabled=!canRecommend();
      $('[data-neuro=recommend]').textContent=loading?orbitText('Buscando músicas…'):orbitText('Descobrir músicas');
      $('[data-neuro=clear]').disabled=loading||(!profile.tastes.length&&!listening.rows.size&&!profile.history.size);
      $('[data-neuro=queue-all]').disabled=!music.enqueue||!usableDiscoveries().some(row=>!queued.has(row.uri));
      $('[data-neuro=import-confirm]').disabled=loading;
      $('[data-neuro=save-playlist]').disabled=!music.savePlaylist||savingPlaylist||(!usableDiscoveries().length&&!playlistDraft);
      $('[data-neuro=save-playlist]').textContent=playlistDraft?orbitText('Concluir playlist privada'):orbitText('Salvar em playlist privada');
      for(const entry of panel.querySelectorAll('[data-neuro=guide-open]'))entry.disabled=isDemo;
      $('[data-neuro=companion-queue]').disabled=$('[data-neuro=queue-all]').disabled;
      $('[data-neuro=companion-find]').disabled=!canRecommend();
      $('.neuro-preference').querySelector('button[type=submit]').disabled=loading;
    }
    function explanation(track){
      const block=node('div',null,'neuro-explanation');
      block.append(node('span',orbitText('Por que essa?'),'neuro-reason-label'));
      block.append(node('p',track.reason||orbitText('A Companhia não informou o motivo desta descoberta.'),'neuro-reason'));
      const detail=node('details',null,'neuro-correction');
      detail.append(node('summary',track.correction?orbitText('Ver ou editar correção'):orbitText('Corrigir motivo')));
      const form=node('form',null,'neuro-correction-form');
      form.dataset.uri=track.uri;
      const label=node('label',orbitText('O que chamou sua atenção?'),'field');
      const input=node('textarea');
      input.name='correction';
      input.placeholder=orbitText('Ex.: Foi pela batida e pela energia.');
      input.rows=2;
      input.maxLength=180;
      input.value=track.correction||'';
      label.append(input);
      form.append(label);
      const submit=node('button',orbitText('Salvar correção'),'chip');
      submit.type='submit';
      const remove=node('button',orbitText('Apagar correção'),'text-button');
      remove.type='button';
      remove.dataset.neuro='remove-correction';
      remove.hidden=!track.correction;
      form.append(submit,remove);
      detail.append(form);
      block.append(detail);
      return block;
    }
    function renderResults(){
      let tracks=outputTracks();
      if(selected)tracks=tracks.filter(item=>item.taste===selected);
      const focus=profile.tastes.find(entry=>entry.id===selected);
      $('.neuro-results-heading').textContent=focus?.label||orbitText('Faixas do mapa');
      tracks=tracks.slice().sort((a,b)=>Number(mutedFeedback.includes(a.feedback))-Number(mutedFeedback.includes(b.feedback)));
      const editors=new Map([...results.querySelectorAll('.neuro-correction[open] form')].map(form=>{
        return [form.dataset.uri,form.elements.correction.value];
      }));
      results.replaceChildren();
      if(!tracks.length){
        results.append(node('p',selected?orbitText('Ainda não há músicas encontradas neste ramo.'):orbitText('As recomendações encontradas aparecem aqui e no mapa.'),'subtitle'));
        return;
      }
      for(const track of tracks){
        const card=node('article',null,'neuro-track');
        card.dataset.neuroTrack=track.uri;
        card.dataset.focused=String(track.uri===focusedTrack);
        card.style.setProperty('--neuro-track-color',OrbitNeuroGraph.colorFor(track.taste));
        if(mutedFeedback.includes(track.feedback))card.classList.add('neuro-quiet');
        const header=node('div',null,'neuro-track-main');
        const play=control(orbitText('Tocar'),'play',{uri:track.uri});
        play.setAttribute('aria-label',orbitText('Tocar ')+track.title);
        if(track.cover){
          const cover=node('img',null,'neuro-track-art');
          cover.src=track.cover;
          cover.alt='';
          cover.loading='lazy';
          cover.onerror=()=>cover.remove();
          header.append(cover);
        }
        const titles=node('div',null,'neuro-track-titles');
        titles.append(node('h3',track.title),node('p',track.artist));
        header.append(titles,play);
        card.append(header);
        if(track.source==='seed'){
          card.append(node('p',orbitText('Favorita escolhida por você'),'neuro-reason'));
        }else if(track.source==='heard'){
          card.append(node('p',[track.studied?orbitText('Estudada'):orbitText('Ouvida'),...describeFacts(track.facts)].join(' · '),'neuro-reason'));
        }else{
          const reason=explanation(track);
          if(editors.has(track.uri)){
            reason.querySelector('details').open=true;
            reason.querySelector('textarea').value=editors.get(track.uri);
          }
          card.append(reason);
        }
        const actions=node('div',null,'neuro-feedback');
        const queue=control(queued.has(track.uri)?orbitText('Na fila'):orbitText('Adicionar à fila'),'queue',{uri:track.uri});
        queue.disabled=!music.enqueue||queued.has(track.uri);
        actions.append(queue);
        for(const [value,label] of track.source?[]:[['like',orbitText('Curtir')],['skip',orbitText('Não curtir')],['later',orbitText('Agora não')]]){
          const button=control(label,'feedback',{uri:track.uri,feedback:value});
          button.setAttribute('aria-pressed',String(track.feedback===value));
          button.setAttribute('aria-keyshortcuts',String(['like','skip','later'].indexOf(value)+1));
          actions.append(button);
        }
        card.append(actions);results.append(card);
      }
    }
    function render(){
      if(!profile.tastes.some(entry=>entry.id===selected&&!entry.avoid))selected='';
      renderGroups();renderResults();paintMemory();graph.update(profile.tastes,outputTracks(),selected,focusedTrack);
    }
    async function recommend({hint='',current=getTrack?.(),requestSignal=signal}={}){
      if(!canRecommend())return null;
      loading=true;
      $('.neuro-confirm').hidden=true;
      updateLearning(true);
      renderGroups();
      statusText(orbitText('Pedindo recomendações à Companhia…'));
      let failure,ideas=[],fromCatalog=false,unconfirmed=0;
      const boldness=profile.boldness;
      try{
        requestSignal.throwIfAborted();
        const anchors=profile.tastes.slice();
        if(!anchors.some(taste=>!taste.avoid))anchors.push({id:'discover',label:orbitText('Descobertas'),avoid:false,source:'discover'});
        try{
          await ensureConnection();
          requestSignal.throwIfAborted();
          if(!client.connected||!client.ready)throw new Error(orbitText('Conecte e escolha uma IA em Conexões para receber sugestões.'));
          const response=await client.request('/chat',{
            kind:'recommend',boldness,seeds:profile.seeds.map(({title,artist})=>({title:title.slice(0,90),artist:artist.slice(0,70)})),corrections:profile.corrections(),tastes:profile.payload(anchors,listening),previous:profile.previousIdeas(),
            hint,reference:current?.title&&current?.artist?{title:current.title,artist:current.artist}:undefined,
            expectedProvider:client.provider||undefined,expectedModel:client.provider?client.model:undefined
          },requestSignal);
          if(!Array.isArray(response.items))throw new Error(orbitText('Atualize o Companion para usar o mapa neural.'));
          ideas=response.items.slice(0,4);
        }catch(error){requestSignal.throwIfAborted();failure=error;}
        const hits=[],seen=new Set();
        const past=[...profile.history.values(),...profile.tracks,...profile.seeds,...listening.learned()];
        const known=new Set([...past.map(row=>T.trackKey(row.title,row.artist)),T.trackKey(current?.title,current?.artist)]);
        const unavailable=new Set([...past.map(track=>track.uri),current?.uri]);
        const avoid=new Set(profile.tastes.filter(t=>t.avoid).map(t=>T.standard(t.label)));
        const eligible=track=>!unavailable.has(track.uri)&&!avoid.has(T.standard(track.artist))&&
          !known.has(T.trackKey(track.title,track.artist));
        statusText(orbitText('Conferindo as faixas no catálogo do Spotify…'));
        for(const idea of ideas){
          requestSignal.throwIfAborted();
          const anchor=anchors[idea?.taste];
          if(!anchor||anchor.avoid||typeof idea.title!=='string'||typeof idea.artist!=='string')continue;
          const key=T.trackKey(idea.title,idea.artist);
          if(seen.has(key)||known.has(key)||avoid.has(T.standard(idea.artist)))continue;
          seen.add(key);
          try{
            const report=await music.search((idea.title+' '+idea.artist).slice(0,200),{type:'track'});
            const track=report?.groups?.find(group=>group.kind==='track')?.items?.find(item=>T.matchesTrack(item,idea)&&eligible(item));
            if(track){
              hits.push({track,idea,taste:anchor.id});
              unavailable.add(track.uri);known.add(T.trackKey(track.title,track.artist));
            }else unconfirmed++;
          }catch(error){failure=error;break;}
        }
        requestSignal.throwIfAborted();
        if(!hits.length&&!hint&&boldness<=2){
          const learned=profile.tastes.find(taste=>taste.source==='heard');
          const artist=learned?.artist||current?.artist?.split(', ')[0];
          if(artist&&!avoid.has(T.standard(artist))){
            try{
              const found=await music.search(artist,{type:'track'});
              const matches=found.groups?.find(group=>group.kind==='track')?.items||[];
              for(const track of matches){
                const idea={title:track.title,artist,reason:orbitText('Outra faixa de ')+artist};
                if(!eligible(track)||!T.matchesTrack(track,idea))continue;
                hits.push({track,idea,taste:learned?.id||'discover'});
                unavailable.add(track.uri);known.add(T.trackKey(track.title,track.artist));
                if(hits.length===3)break;
              }
              fromCatalog=hits.length>0;
            }catch(error){failure=error;}
          }
        }
        requestSignal.throwIfAborted();
        if(!hits.length&&failure)throw new Error(failure.message+orbitText(' O mapa e os visualizadores continuam disponíveis.'));
        if(hits.some(hit=>hit.taste==='discover'))profile.discoveryBranch();
        const {fresh,saved}=profile.remember(hits);
        saveState(saved);
        if(fresh.length){
          selected='';focusedTrack='';
          graph.burst(fresh.map(track=>track.uri));
          statusText(fromCatalog?(failure?orbitText('Companhia indisponível. Mostrando outras faixas do artista no Spotify.'):orbitText('Mostrando faixas do artista encontradas diretamente no Spotify.')):
            (fresh.length===1?orbitText('Uma descoberta confirmada e adicionada ao mapa.'):fresh.length+orbitText(' descobertas confirmadas e adicionadas ao mapa.'))+
            (unconfirmed?orbitText(' Sugestões sem correspondência ficaram de fora.'):''));
        }else statusText(orbitText('Nenhuma faixa nova confirmada. Tente outro pedido ou adicione um gosto.'));
        return {fresh,fromCatalog};
      }catch(error){
        if(!requestSignal.aborted)statusText(error.message||orbitText('Não consegui buscar músicas agora.'));
        throw error;
      }finally{
        loading=false;
        if(!signal.aborted)render();
      }
    }

    async function study(track,requestSignal){
      if(isDemo||!listening.track(track))throw new Error(orbitText('Toque uma música do catálogo do Spotify para estudar a faixa.'));
      let timer,facts={};
      try{
        const analysis=await Promise.race([
          Promise.resolve().then(()=>audioAnalysis?.(track.uri)),
          new Promise(resolve=>{timer=setTimeout(()=>resolve(null),5000);})
        ]);
        facts=T.audioFacts(analysis?.track);
      }catch{}finally{clearTimeout(timer);}
      requestSignal.throwIfAborted();
      const row=listening.study(track,facts);
      updateLearning(true);
      const details=describeFacts(row.facts);
      return orbitText('Registrei ')+row.title+' de '+row.artist+orbitText(' no perfil. ')+
        (details.length?orbitText('Dados do Spotify: ')+details.join(', ')+'.':orbitText('O Spotify disponibilizou os dados de catálogo; a análise de áudio desta faixa está indisponível.'));
    }

    async function play(track){
      if(!track)throw new Error(orbitText('Nenhuma descoberta nova está disponível para tocar.'));
      await music.play({...track,kind:'track',playable:true});
    }
    async function enqueue(tracks=usableDiscoveries()){
      if(!music.enqueue)throw new Error(orbitText('A fila requer a extensão do ORBIT no Spotify.'));
      const candidates=tracks.filter(track=>!queued.has(track.uri)).slice(0,4);
      if(!candidates.length)throw new Error(orbitText('Não há novas descobertas para adicionar à fila.'));
      const added=await music.enqueue(candidates);
      for(const uri of added)queued.add(uri);
      if(!signal.aborted)render();
      if(!added.length)throw new Error(orbitText('As faixas escolhidas já estão tocando ou estão na fila.'));
      return added;
    }
    function report(error){
      if(!signal.aborted){statusText(error.message);notify(error.message);}
    }
    function paintGuide(){
      const slots=$('.neuro-guide-slots');
      slots.replaceChildren();
      for(let index=0;index<3;index++){
        const track=guidePicks[index],slot=node('div',null,'neuro-slot');
        if(track){
          slot.append(node('b',track.title),node('small',track.artist));
          const remove=control('×','seed-remove',{uri:track.uri});
          remove.setAttribute('aria-label',orbitText('Remover ')+track.title+orbitText(' da seleção'));
          slot.append(remove);
        }else slot.append(node('span',orbitText('Faixa ')+(index+1)));
        slots.append(slot);
      }
      $('[data-neuro=guide-save]').disabled=guidePicks.length!==3;
      $('[data-neuro=guide-save]').textContent=profile.seeds.length?orbitText('Salvar favoritas'):orbitText('Criar meus neurônios');
      const results=$('.neuro-guide-results');
      results.replaceChildren();
      for(const track of guideResults.values()){
        const button=control(track.title+' · '+track.artist,'seed-add',{uri:track.uri});
        button.disabled=guidePicks.length===3||guidePicks.some(row=>T.sameTrack(row,track));
        results.append(button);
      }
    }
    function openGuide(focus=false){
      if(isDemo)return;
      guideRun++;
      guidePicks=profile.seeds.slice();
      guideResults.clear();
      guide.hidden=false;
      $('#orbit-guide-search').value='';
      $('.neuro-guide-status').textContent='';
      paintGuide();
      if(focus){guide.scrollIntoView?.({block:'nearest'});$('#orbit-guide-search').focus();}
    }
    function closeGuide(){
      guideRun++;
      guide.hidden=true;
      profile.guideSeen=true;
      saveState(profile.save());
    }
    listen($('.neuro-guide-form'),'submit',async event=>{
      event.preventDefault();
      const query=$('#orbit-guide-search').value.trim();
      if(!query)return;
      const run=++guideRun,note=$('.neuro-guide-status');
      guideResults.clear();paintGuide();
      note.textContent=orbitText('Buscando no Spotify…');
      try{
        const result=await music.search(query,{type:'track'});
        if(run!==guideRun||signal.aborted)return;
        const tracks=result.groups?.find(group=>group.kind==='track')?.items||[];
        for(const track of tracks.filter(row=>row.playable&&T.isSpotifyTrack(row.uri)&&row.artist).slice(0,6)){
          guideResults.set(track.uri,track);
        }
        note.textContent=guideResults.size?orbitText('Selecione a faixa certa.'):orbitText('Nenhuma faixa disponível para essa busca.');
        paintGuide();
      }catch(error){if(run===guideRun&&!signal.aborted)note.textContent=error.message;}
    });

    function paintMemory(){
      const tastes=profile.tastes.filter(row=>!row.avoid&&row.source!=='seed').map(row=>row.label);
      const summary=$('.neuro-memory-summary');
      summary.textContent=(tastes.length?orbitText('Gostos ativos: ')+tastes.join(', ')+'. ':'')+
        profile.seeds.length+orbitText(' favoritas · ')+profile.history.size+orbitText(' faixas no histórico.');
      if(!memory.open)return;
      const rows=[...profile.history.values()].reverse(),list=$('.neuro-memory-list');
      list.replaceChildren();
      const labels={like:orbitText('Curtida'),skip:orbitText('Rejeitada'),later:orbitText('Agora não'),known:orbitText('Já conhecida')};
      for(const track of rows.slice(0,memoryLimit)){
        const item=node('li');
        const status=labels[track.feedback]||(track.earlySkip?orbitText('Pulada cedo'):orbitText('Já sugerida'));
        item.append(node('span',track.title+' · '+track.artist),node('small',status));
        const forget=control(orbitText('Esquecer'),'forget',{uri:track.uri});
        forget.setAttribute('aria-label',orbitText('Esquecer ')+track.title+orbitText(' no histórico'));
        const actions=node('div',null,'neuro-memory-actions');
        if(profile.tracks.some(row=>row.uri===track.uri)&&!profile.seeds.some(row=>row.uri===track.uri))actions.append(control(orbitText('Motivo'),'memory-reason',{uri:track.uri}));
        actions.append(forget);
        item.append(actions);list.append(item);
      }
      $('[data-neuro=memory-more]').hidden=rows.length<=memoryLimit;
    }
    listen(memory,'toggle',paintMemory);
    function backup(){
      const data={format:'orbit-music-profile',version:1,profile:profile.data(),listening:listening.data()};
      const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
      const link=node('a');
      link.href=url;link.download='ORBIT-perfil-musical.json';
      memory.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),5000);
      memoryStatus.textContent=orbitText('Backup do perfil preparado.');
    }
    listen($('.neuro-file'),'change',async event=>{
      pendingImport=null;
      $('.neuro-import-confirm').hidden=true;
      const file=event.target.files?.[0];
      event.target.value='';
      if(!file)return;
      try{
        if(file.size>3000000)throw new Error(orbitText('O perfil excede o limite de 3 MB.'));
        const data=JSON.parse(await file.text());
        if(signal.aborted)return;
        if(data?.format!=='orbit-music-profile'||data.version!==1||!Array.isArray(data.profile?.tastes)||
            !Array.isArray(data.profile.tracks)||!Array.isArray(data.listening?.rows)){
          throw new Error(orbitText('Escolha um backup válido do ORBIT.'));
        }
        pendingImport={profile:new T.Profile(data.profile),listening:data.listening};
        $('.neuro-import-confirm').hidden=false;
        $('[data-neuro=import-confirm]').focus();
      }catch(error){if(!signal.aborted)memoryStatus.textContent=error instanceof SyntaxError?orbitText('O arquivo não contém um perfil JSON válido.'):error.message;}
    });
    listen(results,'keydown',event=>{
      if(event.repeat||event.ctrlKey||event.altKey||event.metaKey||
          event.target.closest('input,textarea,select,[contenteditable]'))return;
      const rating={'1':'like','2':'skip','3':'later'}[event.key];
      if(!rating)return;
      const button=event.target.closest('.neuro-track')?.querySelector('[data-feedback='+rating+']');
      if(button){event.preventDefault();button.click();}
    });
    listen(dial,'input',()=>{profile.setBoldness(Number(dial.value));paintBoldness();});
    listen(dial,'change',()=>saveState(profile.save()));
    function saveCorrection(form,note){
      saveState(profile.correct(form.dataset.uri,note));
      const row=profile.tracks.find(track=>track.uri===form.dataset.uri);
      const correction=row?.correction||'';
      form.elements.correction.value=correction;
      form.closest('details').querySelector('summary').textContent=correction?orbitText('Ver ou editar correção'):orbitText('Corrigir motivo');
      const remove=form.querySelector('[data-neuro=remove-correction]');
      remove.hidden=!correction;
      if(!correction)form.elements.correction.focus();
      statusText(correction?orbitText('Correção salva. Ela será usada nas próximas descobertas.'):orbitText('Correção apagada.'));
    }
    listen(results,'submit',event=>{
      const form=event.target.closest('.neuro-correction-form');
      if(!form)return;
      event.preventDefault();
      const note=form.elements.correction.value.trim();
      if(!note){form.elements.correction.focus();return;}
      saveCorrection(form,note);
    });
    listen(learning,'change',()=>{saveState(listening.setEnabled(learning.checked));updateLearning(true);});
    listen($('[data-neuro=companion-queue]'),'click',async()=>{
      try{
        const added=await enqueue();
        notify(added.length+(added.length===1?orbitText(' faixa adicionada à fila.'):orbitText(' faixas adicionadas à fila.')));
      }catch(error){report(error);}
    });
    listen($('.neuro-preference'),'submit',event=>{
      event.preventDefault();
      if(loading)return;
      $('.neuro-confirm').hidden=true;
      const input=$('.neuro-input');
      try{
        const active=new Set(profile.tastes.filter(taste=>!taste.avoid).map(taste=>taste.id));
        saveState(profile.add(input.value,$('.neuro-intent').value==='avoid'));
        graph.burst(profile.tastes.filter(taste=>!taste.avoid&&!active.has(taste.id)).map(taste=>taste.id));
        input.value='';
        statusText(orbitText('Preferência registrada no seu mapa.'));
        render();
      }catch(error){statusText(error.message);}
    });
    listen(panel,'click',async event=>{
      const button=event.target.closest('[data-neuro]');
      if(!button||button.disabled)return;
      const {neuro,uri,taste,feedback}=button.dataset;
      if(neuro==='guide-open'){openGuide(true);return;}
      if(neuro==='guide-close'){closeGuide();return;}
      if(neuro==='seed-add'){
        const track=guideResults.get(uri);
        if(track&&guidePicks.length<3&&!guidePicks.some(row=>T.sameTrack(row,track)))guidePicks.push(track);
        paintGuide();return;
      }
      if(neuro==='seed-remove'){guidePicks=guidePicks.filter(row=>row.uri!==uri);paintGuide();return;}
      if(neuro==='guide-save'&&guidePicks.length===3){
        saveState(profile.replaceSeeds(guidePicks));
        graph.burst(['@favorites',...guidePicks.map(row=>row.uri)]);
        selected='@favorites';focusedTrack='';closeGuide();render();
        statusText(orbitText('Suas três favoritas estão no mapa.'));return;
      }
      if(neuro==='memory-reason'){
        selected='';focusedTrack=uri;render();
        const card=[...results.querySelectorAll('.neuro-track')].find(row=>row.dataset.neuroTrack===uri);
        if(card){
          card.querySelector('details').open=true;
          card.querySelector('textarea').focus();
        }
        return;
      }
      if(neuro==='memory-more'){memoryLimit+=18;paintMemory();return;}
      if(neuro==='forget'){
        saveState(profile.forget(uri));render();
        memoryStatus.textContent=orbitText('Faixa removida do histórico e das descobertas.');return;
      }
      if(neuro==='backup'){backup();return;}
      if(neuro==='import'){$('.neuro-file').click();return;}
      if(neuro==='import-cancel'){pendingImport=null;$('.neuro-import-confirm').hidden=true;return;}
      if(neuro==='import-confirm'&&pendingImport&&!loading){
        profile=pendingImport.profile;
        saveState(profile.save());saveState(listening.restore(pendingImport.listening));
        pendingImport=null;$('.neuro-import-confirm').hidden=true;guide.hidden=true;guideRun++;
        selected='';focusedTrack='';shownHeard.clear();updateLearning(true);render();
        memoryStatus.textContent=orbitText('Perfil importado.');return;
      }
      if(neuro==='save-playlist'){
        if(savingPlaylist)return;
        savingPlaylist=true;renderGroups();
        try{
          await music.savePlaylist(usableDiscoveries(),playlistDraft,draft=>{playlistDraft=draft;});
          playlistDraft=null;
          statusText(orbitText('Playlist privada salva na sua biblioteca.'));
        }catch(error){report(error);}
        finally{savingPlaylist=false;if(!signal.aborted)renderGroups();}
        return;
      }
      if(neuro==='remove-correction'){saveCorrection(button.closest('form'),'');return;}
      if(neuro==='recommend'){recommend().catch(report);return;}
      if(neuro==='queue'||neuro==='queue-all'){
        button.disabled=true;
        try{
          const added=await enqueue(neuro==='queue'?outputTracks().filter(track=>track.uri===uri):undefined);
          statusText(added.length+(added.length===1?orbitText(' faixa adicionada à fila.'):orbitText(' faixas adicionadas à fila.')));
        }catch(error){report(error);if(button.isConnected)button.disabled=false;}
        return;
      }
      if(neuro==='zoom'){graph.zoom(Number(button.dataset.direction));return;}
      if(neuro==='expand'){
        const expanded=panel.dataset.expanded!=='true';
        panel.dataset.expanded=String(expanded);
        button.setAttribute('aria-pressed',String(expanded));
        button.setAttribute('aria-label',expanded?orbitText('Reduzir mapa'):orbitText('Expandir mapa'));
        button.title=button.getAttribute('aria-label');
        graph.refresh();
        return;
      }
      if(neuro==='filter'){
        selected=selected===taste?'':(taste||'');
        focusedTrack='';
        if(selected)graph.burst([selected]);
        render();
        [...groups.querySelectorAll('[data-neuro=filter]')].find(item=>(item.dataset.taste||'')===selected)?.focus();
        return;
      }
      if(neuro==='remove'&&!loading){saveState(profile.remove(taste));render();return;}
      if(neuro==='clear'&&!loading){$('.neuro-confirm').hidden=false;$('.neuro-confirm button').focus();return;}
      if(neuro==='cancel-clear'){$('.neuro-confirm').hidden=true;return;}
      if(neuro==='confirm-clear'&&!loading){saveState(profile.clear());saveState(listening.clear());focusedTrack='';shownHeard.clear();$('.neuro-confirm').hidden=true;statusText(orbitText('Mapa apagado neste dispositivo.'));render();return;}
      if(neuro==='feedback'){
        const card=button.closest('.neuro-track');
        saveState(profile.feedback(uri,feedback));
        const row=profile.tracks.find(entry=>entry.uri===uri);
        if(card){
          if(row){
            for(const choice of card.querySelectorAll('[data-feedback]'))choice.setAttribute('aria-pressed',String(choice.dataset.feedback===row.feedback));
            card.classList.toggle('neuro-quiet',mutedFeedback.includes(row.feedback));
          }
        }
        if(row?.feedback==='like')graph.burst([uri]);
        renderGroups();
        graph.update(profile.tastes,outputTracks(),selected,focusedTrack);
        statusText(row?.feedback?orbitText('Feedback registrado.'):orbitText('Feedback removido.'));
        return;
      }
      if(neuro==='play'&&!playing){
        const track=outputTracks().find(entry=>entry.uri===uri);
        if(!track)return;
        playing=true;button.disabled=true;
        try{await play(track);}
        catch(error){if(!signal.aborted)statusText(error.message||orbitText('Não consegui tocar esta faixa.'));}
        finally{playing=false;button.disabled=false;}
      }
    });
    return {
      refresh:graph.refresh,recommend,study,play,enqueue,updateLearning,
      noteSkip(state){
        if(state?.playing&&state.progress>=0&&state.progress<8000){
          saveState(profile.markEarlySkip(state.uri));paintMemory();
        }
      },
      show(page){
        visible=page==='neuro';
        graph.show(visible);
        if(!visible)return;
        $('.neuro-demo-note').hidden=!isDemo;
        if(!guidePrompted&&!profile.guideSeen&&!profile.tastes.length&&!profile.tracks.length){
          guidePrompted=true;openGuide();
        }
        updateLearning(true);
        if(isDemo)render();
      }
    };
  }
  return {initialize};
})();
