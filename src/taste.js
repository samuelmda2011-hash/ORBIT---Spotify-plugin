/* Local music preferences, listening observations and verified discoveries. */
const OrbitTaste=(()=>{
  const C=OrbitCore,KEY='orbit:neuro:v1',LISTENING_KEY='orbit:listening:v1';
  const MAX_TASTES=12,MAX_LEARNED=6,MAX_TRACKS=72,MAX_HISTORY=2000,MIN_HEARD=30000;
  const isSpotifyTrack=uri=>typeof uri==='string'&&uri.length<160&&/^spotify:track:[a-z0-9]+$/i.test(uri);
  const catalogCover=value=>typeof value==='string'&&value.length<=600&&/^https:\/\/i\.scdn\.co\//i.test(value)?C.coverURL(value):'';
  const normalizeBoldness=value=>Number.isInteger(value)?Math.max(0,Math.min(4,value)):2;
  const safeText=(value,limit)=>C.str(value,limit).replace(/[\u0000-\u001f\u007f]/g,' ').trim();
  const standard=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'')
    .toLocaleLowerCase('pt-BR').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function trackKey(title,artist){return canonicalTitle(title)+'|'+standard(String(artist||'').split(', ')[0]);}
  function canonicalTitle(title){
    return standard(String(title||'').replace(/\s*\([^)]*(?:remaster|feat\.|ft\.|explicit)[^)]*\)\s*$/i,'')
      .replace(/\s+-\s+(?:\d{4}\s+)?remaster(?:ed)?(?:\s+\d{4})?\s*$/i,''));
  }
  const sameTrack=(a,b)=>a?.uri===b?.uri||trackKey(a?.title,a?.artist)===trackKey(b?.title,b?.artist);
  const knownFeedback=value=>['like','skip','later','known'].includes(value)?value:'';
  function song(value){
    if(!isSpotifyTrack(value?.uri))return null;
    const title=safeText(value.title,160),artist=safeText(value.artist,120);
    return title&&artist?{uri:value.uri,title,artist}:null;
  }
  const artistId=artist=>'heard:'+standard(artist);
  const qualified=row=>row.studied||row.heardMs>=MIN_HEARD;
  function audioFacts(track){
    if(!track||typeof track!=='object')return {};
    const facts={};
    const fields=[['tempo','tempo',25,300],['timeSignature','time_signature',1,12],['key','key',0,11],['mode','mode',0,1]];
    for(const [name,api,min,max] of fields){
      const value=track[api]??track[name];
      if(Number.isFinite(value)&&value>=min&&value<=max&&(name==='tempo'||Number.isInteger(value)))facts[name]=Math.round(value);
    }
    return facts;
  }

  class Listening{
    constructor(saved=C.safeRead(LISTENING_KEY,null)){
      this.enabled=saved?.enabled!==false;
      this.rows=new Map();
      this.previous=null;
      this.revision=0;
      this.dirty=false;
      for(const raw of Array.isArray(saved?.rows)?saved.rows.slice(0,120):[]){
        const track=this.track(raw);
        if(!track)continue;
        const heardMs=C.clamp(raw.heardMs,0,86400000,0);
        this.rows.set(track.uri,{...track,heardMs,studied:raw.studied===true,facts:audioFacts(raw.facts)});
      }
    }
    data(){return {enabled:this.enabled,rows:[...this.rows.values()].filter(qualified)};}
    restore(saved){
      const replacement=new Listening(saved);
      this.rows=replacement.rows;
      this.enabled=replacement.enabled;
      this.resetSample();
      this.dirty=true;
      this.revision++;
      return this.save();
    }
    track(value){
      if(!isSpotifyTrack(value?.uri))return null;
      const title=safeText(value.title,160),artist=safeText(value.artist,120).split(', ')[0];
      if(!title||!artist)return null;
      return {uri:value.uri,title,artist,album:safeText(value.album,160)};
    }
    save(){
      if(!this.dirty)return true;
      const saved=C.safeWrite(LISTENING_KEY,this.data());
      if(saved)this.dirty=false;
      return saved;
    }
    resetSample(){this.previous=null;}
    setEnabled(enabled){
      this.enabled=enabled;
      this.resetSample();
      this.dirty=true;
      this.revision++;
      return this.save();
    }
    clear(){
      this.rows.clear();
      this.resetSample();
      this.dirty=true;
      this.revision++;
      return this.save();
    }
    put(track){
      let row=this.rows.get(track.uri);
      if(row)return row;
      if(this.rows.size>=120){
        const oldest=[...this.rows.values()].find(item=>!qualified(item))||this.rows.values().next().value;
        this.rows.delete(oldest.uri);
        if(qualified(oldest)){this.revision++;this.dirty=true;}
      }
      row={...track,heardMs:0,studied:false,facts:{}};
      this.rows.set(track.uri,row);
      return row;
    }
    sample(state,now=performance.now()){
      if(!this.enabled)return;
      const previous=this.previous;
      const id=isSpotifyTrack(state.uri)?state.uri:'';
      const track=(previous?.id===id&&previous.track)||this.track(state);
      this.previous={id,track,now,playing:state.playing,progress:state.progress};
      const credit=C.playbackCredit(previous,state,now,id);
      if(!credit||!previous?.track)return;
      const row=this.put(previous.track),wasQualified=qualified(row);
      row.heardMs+=credit;
      if(qualified(row))this.dirty=true;
      if(!wasQualified&&qualified(row))this.revision++;
    }
    study(value,facts){
      const track=this.track(value);
      if(!track)return null;
      const row=this.put(track);
      row.studied=true;
      Object.assign(row.facts,audioFacts(facts));
      this.dirty=true;
      this.revision++;
      this.save();
      return row;
    }
    learned(){
      return [...this.rows.values()].filter(qualified).sort((a,b)=>b.heardMs-a.heardMs);
    }
  }

  function matchesTrack(item,idea){
    if(item?.kind!=='track'||!item.playable||OrbitMusic.uriKind(item.uri)!=='track'||!/^spotify:track:[a-z0-9]+$/i.test(item.uri))return false;
    const title=canonicalTitle(idea.title),artist=standard(idea.artist);
    if(!title||!artist||canonicalTitle(item.title)!==title)return false;
    return [item.artist,...String(item.artist||'').split(/,\s+/)].some(name=>standard(name)===artist);
  }
  class Profile{
    constructor(saved=C.safeRead(KEY,null)){
      this.tastes=[];this.tracks=[];this.seeds=[];this.history=new Map();
      this.guideSeen=saved?.guideSeen===true;
      this.boldness=normalizeBoldness(saved?.boldness);
      this.hidden=new Set(Array.isArray(saved?.hidden)?saved.hidden.filter(id=>typeof id==='string'&&id.startsWith('heard:')).slice(0,60):[]);
      for(const raw of Array.isArray(saved?.history)?saved.history.slice(-MAX_HISTORY):[]){
        const entry=song(raw);
        if(entry)this.history.set(entry.uri,{...entry,feedback:knownFeedback(raw.feedback),earlySkip:raw.earlySkip===true});
      }
      for(const raw of Array.isArray(saved?.seeds)?saved.seeds.slice(0,3):[]){
        const entry=song(raw);
        if(entry&&!this.seeds.some(row=>sameTrack(row,entry)))this.seeds.push({...entry,cover:catalogCover(raw.cover)});
      }
      if(this.seeds.length)this.tastes.push({id:'@favorites',label:'Faixas favoritas',avoid:false,source:'seed'});
      const ids=new Set(this.tastes.map(row=>row.id)),uris=new Set();
      for(const row of Array.isArray(saved?.tastes)?saved.tastes.slice(0,MAX_TASTES+MAX_LEARNED+1):[]){
        const label=safeText(row?.label,100),artist=safeText(row?.artist,100);
        const source=row?.source==='heard'&&artist?'heard':row?.source==='discover'?'discover':'';
        const id=source==='heard'?artistId(artist):source==='discover'?'discover':standard(label);
        if(!id||ids.has(id))continue;
        ids.add(id);
        this.tastes.push({id,label,avoid:row.avoid===true,...(source?{source}:{}),...(source==='heard'?{artist}:{})});
      }
      for(const row of Array.isArray(saved?.tracks)?saved.tracks.slice(0,MAX_TRACKS):[]){
        if(!row||typeof row.uri!=='string'||!/^spotify:track:[a-z0-9]+$/i.test(row.uri)||uris.has(row.uri)||!this.tastes.some(t=>t.id===row.taste&&!t.avoid))continue;
        const title=safeText(row.title,160),artist=safeText(row.artist,120);
        if(!title||!artist)continue;
        uris.add(row.uri);
        const entry={
          uri:row.uri,title,artist,taste:row.taste,cover:catalogCover(row.cover),reason:safeText(row.reason,160),
          feedback:knownFeedback(row.feedback),
          earlySkip:row.earlySkip===true,
          correction:safeText(row.correction,180),
          correctedAt:Number.isFinite(row.correctedAt)?row.correctedAt:0
        };
        this.tracks.push(entry);
        if(!this.history.has(entry.uri))this.log(entry);
      }
    }
    data(){
      return {tastes:this.tastes.filter(taste=>taste.source!=='seed'),tracks:this.tracks,seeds:this.seeds,
        history:[...this.history.values()],guideSeen:this.guideSeen,hidden:[...this.hidden].slice(-60),boldness:this.boldness};
    }
    save(){return C.safeWrite(KEY,this.data());}
    log(track){
      this.history.delete(track.uri);
      this.history.set(track.uri,{...song(track),feedback:knownFeedback(track.feedback),earlySkip:track.earlySkip===true});
      if(this.history.size>MAX_HISTORY)this.history.delete(this.history.keys().next().value);
    }
    replaceSeeds(songs){
      this.seeds=[];
      for(const track of songs.slice(0,3)){
        const entry=song(track);
        if(entry&&!this.seeds.some(row=>sameTrack(row,entry)))this.seeds.push({...entry,cover:catalogCover(track.cover)});
      }
      this.tastes=this.tastes.filter(taste=>taste.source!=='seed');
      if(this.seeds.length)this.tastes.unshift({id:'@favorites',label:'Faixas favoritas',avoid:false,source:'seed'});
      else this.tracks=this.tracks.filter(track=>track.taste!=='@favorites');
      this.guideSeen=true;
      return this.save();
    }
    seedTracks(){return this.seeds.map(track=>({...track,taste:'@favorites',source:'seed',feedback:'like'}));}
    forget(uri){
      this.history.delete(uri);
      this.tracks=this.tracks.filter(row=>row.uri!==uri);
      return this.save();
    }
    markEarlySkip(uri){
      const track=this.tracks.find(row=>row.uri===uri);
      if(!track||track.feedback||track.earlySkip)return true;
      track.earlySkip=true;
      this.log(track);
      return this.save();
    }
    add(label,avoid=false){
      label=safeText(label,100);
      const id=standard(label);
      if(!id)throw new Error(orbitText('Escreva um gosto musical primeiro.'));
      const learned=this.tastes.find(t=>t.id===artistId(label)&&t.source==='heard');
      const existing=this.tastes.find(t=>t.id===id);
      if(!existing&&this.tastes.filter(t=>!t.source).length>=MAX_TASTES){
        throw new Error(orbitText('Remova um gosto antes de adicionar outro. O mapa guarda até 12.'));
      }
      if(learned&&avoid){
        this.tastes=this.tastes.filter(t=>t!==learned);
        this.tracks=this.tracks.filter(t=>t.taste!==learned.id);
      }
      if(existing){
        existing.label=label;existing.avoid=avoid;
        if(avoid)this.tracks=this.tracks.filter(t=>t.taste!==id);
      }else{
        this.tastes.push({id,label,avoid});
      }
      return this.save();
    }
    remove(id){
      if(id==='@favorites')return this.replaceSeeds([]);
      if(id.startsWith('heard:'))this.hidden.add(id);
      this.tastes=this.tastes.filter(row=>row.id!==id);
      this.tracks=this.tracks.filter(row=>row.taste!==id);
      return this.save();
    }
    clear(){
      this.tastes=[];this.tracks=[];this.seeds=[];this.history.clear();this.hidden.clear();
      this.boldness=2;this.guideSeen=false;
      return this.save();
    }
    feedback(uri,value){
      const row=this.tracks.find(entry=>entry.uri===uri);
      if(!row||!knownFeedback(value))return true;
      row.feedback=row.feedback===value?'':value;
      this.log(row);
      return this.save();
    }
    setBoldness(value){this.boldness=normalizeBoldness(value);}
    correct(uri,note){
      const row=this.tracks.find(track=>track.uri===uri);
      if(!row)return true;
      row.correction=safeText(note,180);
      row.correctedAt=row.correction?Date.now():0;
      return this.save();
    }
    corrections(){
      return this.tracks.filter(track=>track.correction).sort((a,b)=>b.correctedAt-a.correctedAt)
        .slice(0,6).map(({title,artist,correction})=>({title:title.slice(0,90),artist:artist.slice(0,70),note:correction}));
    }
    syncLearned(listening){
      const slots=MAX_LEARNED-this.tastes.filter(taste=>taste.source==='heard').length;
      if(slots<=0)return [];
      const known=new Set([...this.tastes.map(taste=>taste.artist?artistId(taste.artist):artistId(taste.label)),...this.hidden]);
      const fresh=[];
      for(const row of listening.learned()){
        const id=artistId(row.artist);
        if(known.has(id))continue;
        known.add(id);
        const taste={id,label:safeText(row.artist,100),artist:safeText(row.artist,100),avoid:false,source:'heard'};
        this.tastes.push(taste);
        fresh.push(id);
        if(fresh.length===slots)break;
      }
      if(fresh.length)this.save();
      return fresh;
    }
    discoveryBranch(){
      let branch=this.tastes.find(taste=>taste.id==='discover');
      if(!branch){
        branch={id:'discover',label:'Descobertas',avoid:false,source:'discover'};
        this.tastes.push(branch);
      }
      return branch;
    }
    heardTracks(listening){
      const artists=new Map(this.tastes.filter(t=>!t.avoid).map(t=>[artistId(t.artist||t.label),t.id]));
      const discovered=new Set(this.tracks.map(t=>t.uri));
      return listening.learned().filter(row=>!discovered.has(row.uri)&&artists.has(artistId(row.artist)))
        .slice(0,30).map(row=>({...row,taste:artists.get(artistId(row.artist)),source:'heard'}));
    }
    payload(anchors=this.tastes,listening=null){
      const rows=listening?.learned()||[];
      return anchors.map(({id,label,avoid,source,artist})=>{
        const examples=source==='heard'?rows.filter(row=>artistId(row.artist)===artistId(artist)).slice(0,2)
          .map(row=>({title:row.title.slice(0,90),artist:row.artist.slice(0,70),...row.facts})):[];
        return {
          label,avoid,
          liked:this.tracks.filter(t=>t.taste===id&&t.feedback==='like').length,
          skipped:this.tracks.filter(t=>t.taste===id&&t.feedback==='skip').length,
          ...(examples.length?{examples}:{})
        };
      });
    }
    previousIdeas(){
      const recent=[...this.history.values()].reverse();
      const rejected=recent.filter(row=>row.feedback==='skip').slice(0,10);
      const used=new Set(rejected.map(row=>row.uri));
      return [...rejected,...recent.filter(row=>!used.has(row.uri))].slice(0,32)
        .map(({title,artist,feedback,earlySkip})=>({
          title:title.slice(0,80),artist:artist.slice(0,60),
          ...(feedback==='skip'?{rejected:true}:earlySkip&&!feedback?{earlySkip:true}:{})
        }));
    }
    remember(ideas){
      const past=[...this.history.values(),...this.tracks,...this.seeds];
      const byUri=new Set(past.map(t=>t.uri));
      const byName=new Set(past.map(t=>trackKey(t.title,t.artist)));
      const fresh=[];
      for(const entry of ideas){
        const {track,idea,taste}=entry;
        if(!this.tastes.some(t=>t.id===taste&&!t.avoid)||!matchesTrack(track,idea))continue;
        const name=trackKey(track.title,track.artist);
        if(byUri.has(track.uri)||byName.has(name))continue;
        byUri.add(track.uri);byName.add(name);
        fresh.push({uri:track.uri,title:safeText(track.title,160),artist:safeText(track.artist,120),taste,
          cover:catalogCover(track.cover),reason:safeText(idea.reason,160),feedback:''});
      }
      for(const track of fresh)this.log(track);
      this.tracks=[...fresh,...this.tracks].slice(0,MAX_TRACKS);
      return {fresh,saved:this.save()};
    }
  }
  return {KEY,Listening,Profile,artistId,audioFacts,isSpotifyTrack,matchesTrack,trackKey,standard,sameTrack};
})();
