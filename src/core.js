/* ORBIT 0.2: settings, session accounting and deterministic excerpt selection. */
const OrbitCore = (() => {
  'use strict';
  const KEY='orbit:settings:v1', SESSION_KEY='orbit:session:v2';
  const FALLBACK='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#242424"/><circle cx="150" cy="150" r="88" fill="none" stroke="#777" stroke-width="2"/><circle cx="150" cy="150" r="18" fill="none" stroke="#aaa" stroke-width="3"/><circle cx="150" cy="150" r="66" fill="none" stroke="#383838" stroke-width="12"/></svg>');
  const clamp=(v,min,max,fallback=min)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):fallback;
  const choice=(v,options,fallback)=>options.includes(v)?v:fallback;
  const str=(v,max=200)=>typeof v==='string'?v.slice(0,max):'';
  const hex=(v,fallback)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:fallback;
  const png=v=>typeof v==='string'&&v.length<200000&&/^data:image\/(png|webp|jpeg);base64,[a-z0-9+/=]+$/i.test(v)?v:'';
  function normalizeSettings(value,reduced=false){
    const v=value&&typeof value==='object'?value:{};
    const bool=(key,fallback)=>typeof v[key]==='boolean'?v[key]:fallback;
    return {mode:choice(v.mode,['cd','vinyl','waves','art','neurons','terrain','hifi','orbit','halo','dots'],'cd'),visualFocus:choice(v.visualFocus,['auto','bass','drums','melody'],'auto'),visualAuto:bool('visualAuto',true),visualWindowsAudio:bool('visualWindowsAudio',true),accent:hex(v.accent,'#d9f99b'),speed:clamp(v.speed,8,40,18),lite:bool('lite',true),visualRate:choice(v.visualRate,['auto','24','30','60'],'auto'),visualQuality:choice(v.visualQuality,['auto','low','balanced','high'],'auto'),visualGain:clamp(v.visualGain,.5,2,1),visualSmooth:bool('visualSmooth',true),visualAnalysis:bool('visualAnalysis',true),
      pipSize:choice(v.pipSize,['compact','roomy','large'],'compact'),pipGlow:clamp(v.pipGlow,0,1,.32),pipTrack:bool('pipTrack',false),
      pipCover:bool('pipCover',true),pipRemember:bool('pipRemember',true),islandAuto:bool('islandAuto',true),pipCorner:choice(v.pipCorner,['bottom-right','bottom-left','top-right','top-left'],'bottom-right'),
      pipRate:choice(v.pipRate,['15','24','30'],'24'),pipBackend:choice(v.pipBackend,['windows','browser'],'windows'),neuroEffects:bool('neuroEffects',true),surface:choice(v.surface,['graphite','ink','copper','glass'],'graphite'),density:Math.round(clamp(v.density,0,2,1)),radius:Math.round(clamp(v.radius,6,30,20)),boldFocus:bool('boldFocus',false),motion:bool('motion',!reduced),motionBlur:clamp(v.motionBlur,0,1,0),
      openOnStartup:bool('openOnStartup',true),startupPage:choice(v.startupPage,['home','listen','lyrics','library'],'home'),introEnabled:bool('introEnabled',true),introCorner:choice(v.introCorner,['bottom-right','bottom-left','top-right','top-left'],'bottom-right'),introDuration:clamp(v.introDuration,1200,5000,2400),introGlow:clamp(v.introGlow,.1,1,.7),introTrail:clamp(v.introTrail,.1,1,.6),symbol:choice(v.symbol,['star','spark','diamond','custom'],'star'),symbolData:png(v.symbolData),
      avatar:choice(v.avatar,['fluid','aura','particles','numbers'],'fluid'),aiName:str(v.aiName,30)||'Aura',personality:str(v.personality,800)||orbitText('Calma, curiosa e próxima. Fale em português brasileiro, com respostas curtas sobre música.'),
      aiPrimary:hex(v.aiPrimary,'#b4a2ff'),aiSecondary:hex(v.aiSecondary,'#ffa477'),aiMode:choice(v.aiMode,['demo','opencode'],'demo'),voiceMode:choice(v.voiceMode,['beeps','speech','silent','piper'],'beeps'),localVoice:str(v.localVoice,100),voiceURI:str(v.voiceURI,300),voiceRate:clamp(v.voiceRate,.5,2,1),voicePitch:clamp(v.voicePitch,0,2,1),voiceVolume:clamp(v.voiceVolume,0,1,.35),beepPitch:clamp(v.beepPitch,180,1400,520),
      revealType:choice(v.revealType,['track','album'],'track'),revealDuration:clamp(v.revealDuration,2000,8000,4500),revealSound:bool('revealSound',true),revealVolume:clamp(v.revealVolume,0,.8,.3),revealAuto:bool('revealAuto',true)};
  }
  function coverURL(value){
    if(typeof value!=='string')return FALLBACK;
    if(value===FALLBACK||png(value))return value;
    if(/^spotify:image:[a-f0-9]+$/i.test(value))return 'https://i.scdn.co/image/'+value.split(':')[2];
    try{const u=new URL(value);if((u.protocol==='https:'&&!u.username&&!u.password)||u.protocol==='blob:')return u.href;}catch(_){}
    return FALLBACK;
  }
  function time(ms){const n=Math.max(0,Math.floor((Number(ms)||0)/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
  function durationLabel(ms){return ms<60000?Math.max(0,Math.floor(ms/1000))+' s':Math.floor(ms/60000)+' min '+Math.floor(ms/1000%60)+' s';}
  function safeRead(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch(_){return fallback;}}
  function safeWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}}
  function trackInfo(s){return {id:str(s?.id||s?.uri,200),uri:str(s?.uri,200),title:str(s?.title)||orbitText('Sem título'),artist:str(s?.artist)||orbitText('Artista desconhecido'),album:str(s?.album)||orbitText('Sem álbum'),albumId:str(s?.albumId)||str(s?.album)+'|'+str(s?.artist),cover:coverURL(s?.cover),duration:clamp(s?.duration,0,21600000,0),heardMs:0,bins:{},mark:null};}
  function playbackCredit(previous,state,now,id){
    if(!previous?.playing)return 0;
    const elapsed=now-previous.now;
    if(elapsed<=0||elapsed>12000)return 0;
    if(previous.id!==id)return id&&elapsed<=2000?elapsed:0;
    const delta=(Number(state.progress)||0)-previous.progress;
    return delta>=0&&Math.abs(delta-elapsed)<=1600?Math.min(elapsed,delta):0;
  }
  class SessionTracker{
    constructor(saved=null){this.active=false;this.startedAt=null;this.tracks=new Map();this.prev=null;this.lastSummary=null;
      if(saved&&saved.active===true&&Array.isArray(saved.tracks)){this.active=true;this.startedAt=clamp(saved.startedAt,0,Date.now(),Date.now());for(const row of saved.tracks.slice(0,200)){const t=trackInfo(row);if(!t.id)continue;t.heardMs=clamp(row.heardMs,0,129600000,0);t.mark=Number.isFinite(row.mark)?clamp(row.mark,0,t.duration,0):null;for(const [k,v] of Object.entries(row.bins||{}).slice(0,1440)){if(/^\d{1,4}$/.test(k)&&Number(k)<1440)t.bins[k]=clamp(v,0,129600000,0);}this.tracks.set(t.id,t);}}
    }
    start(){if(!this.active){this.active=true;this.startedAt=Date.now();this.tracks.clear();this.prev=null;}return this;}
    sample(s,now=performance.now()){
      if(!this.active){this.prev=null;return;}
      const t=trackInfo(s);const old=this.prev;
      if(t.id&&!this.tracks.has(t.id)&&this.tracks.size<200)this.tracks.set(t.id,t);
      const current=this.tracks.get(t.id);if(current){for(const key of ['title','artist','album','albumId','cover','duration','uri'])current[key]=t[key];}
      const credit=playbackCredit(old,s,now,t.id);
      const previous=credit?this.tracks.get(old.id):null;
      if(previous){
        previous.heardMs+=credit;if(typeof OrbitActivity!=='undefined')OrbitActivity.add(credit);
        const bucket=Math.min(1439,Math.floor(old.progress/15000));
        previous.bins[bucket]=(previous.bins[bucket]||0)+credit;
      }
      this.prev={id:t.id,playing:Boolean(s?.playing),progress:clamp(s?.progress,0,21600000,0),now};
    }
    mark(id,position){const t=this.tracks.get(id);if(t)t.mark=clamp(position,0,Math.max(0,t.duration-30000),0);}
    summary(type='track'){
      const tracks=[...this.tracks.values()].filter(t=>t.heardMs>0).sort((a,b)=>b.heardMs-a.heardMs||a.id.localeCompare(b.id));
      const albums=new Map();for(const t of tracks){const id=t.albumId||t.album+'|'+t.artist;const a=albums.get(id)||{id,title:t.album,artist:t.artist,cover:t.cover,heardMs:0,track:t};a.heardMs+=t.heardMs;albums.set(id,a);}
      const album=[...albums.values()].sort((a,b)=>b.heardMs-a.heardMs||a.id.localeCompare(b.id))[0]||null;
      return {startedAt:this.startedAt,endedAt:Date.now(),type,totalMs:tracks.reduce((n,t)=>n+t.heardMs,0),count:tracks.length,tracks,album,winner:type==='album'?album?.track||null:tracks[0]||null};
    }
    finish(type='track'){this.lastSummary=this.summary(type);this.active=false;this.prev=null;return this.lastSummary;}
    serialize(){return {active:this.active,startedAt:this.startedAt,tracks:[...this.tracks.values()]};}
  }
  function excerpt(track){const duration=clamp(track?.duration,0,21600000,0),length=Math.min(30000,duration);let start=Number.isFinite(track?.mark)?track.mark:null;let reason=orbitText('Trecho marcado por você');
    if(start===null){const best=Object.entries(track?.bins||{}).sort((a,b)=>b[1]-a[1]||Number(a[0])-Number(b[0]))[0];start=best?Number(best[0])*15000:duration*.25;reason=best?orbitText('Parte com mais tempo acompanhado'):orbitText('Trecho sugerido');}
    return {start:clamp(start,0,Math.max(0,duration-length),0),length,reason};
  }
  const DEMO=()=>{const t={id:'demo:after-hours',uri:'demo:after-hours',title:orbitText('Depois da meia-noite'),artist:'ORBIT SESSIONS',album:'After Hours · Vol. 02',albumId:'demo:album',cover:FALLBACK,duration:228000,heardMs:463000,bins:{4:40000,5:80000,6:60000},mark:null};return {demo:true,type:'track',totalMs:1145000,count:7,tracks:[t],winner:t,album:{title:t.album,artist:t.artist,cover:FALLBACK,heardMs:780000,track:t}};};
  return {KEY,SESSION_KEY,FALLBACK,normalizeSettings,coverURL,time,durationLabel,safeRead,safeWrite,playbackCredit,SessionTracker,excerpt,DEMO,clamp,hex,str};
})();
