const OrbitEQPanel=(()=>{
  'use strict';
  const E=OrbitEQ,C=OrbitCore,key='orbit:eq:v1';
  const typeNames={peaking:'Sino',lowshelf:'Prateleira grave',highshelf:'Prateleira aguda',highpass:'Passa-alta',lowpass:'Passa-baixa'};
  function mount(app,{adapter,signal,propose,audioKey=''}){
    const panel=app.querySelector('[data-settings-panel=eq]'),find=s=>panel.querySelector(s),on=(el,event,fn)=>el.addEventListener(event,fn,{signal});
    const canvas=find('.eq-curve'),stored=C.safeRead(key,{})||{};
    let current=E.normalize(stored.eq),profiles=Array.isArray(stored.profiles)?stored.profiles.filter(p=>p&&typeof p.name==='string'&&typeof p.id==='string').slice(0,40):[];
    let original=false,match=stored.match!==false,auto=stored.auto===true,quality=['high','balanced','light'].includes(stored.quality)?stored.quality:'high',apoLive=stored.apoLive!==false,apoState='unknown',apoTimer,apoRun=0,lastArtist='',artistBase=null,candidate=null,mode='simple',selected=0,drag=-1,draft=false;
    let sampleContext,reference,compare,frequency,actual,comparison,ctx,dirty=true,saveTimer;
    const simple=find('.eq-simple'),bands=find('.eq-bands'),list=find('.eq-profiles'),text=find('.eq-feedback');
    const model=()=>current;
    const say=value=>{text.textContent=orbitText(value);};
    const persist=()=>{
      clearTimeout(saveTimer);saveTimer=undefined;
      if(!C.safeWrite(key,{eq:artistBase||current,profiles,match,auto,quality,apoLive}))say('Não foi possível salvar o EQ.');
    };
    const saveSoon=()=>{clearTimeout(saveTimer);saveTimer=setTimeout(persist,170);};
    const apoSupported=OrbitWindowsEQ.supported(audioKey);
    const hasWebEQ=Boolean(adapter.equalizer);
    find('.eq-source').textContent=orbitText(apoSupported?'EQ do Spotify · o ORBIT envia a curva ao Equalizer APO, que processa a saída de som do Windows.':hasWebEQ?'EQ do áudio local · os filtros atuam durante a reprodução.':'Editor para Equalizer APO · rode Instalar-ORBIT.cmd para ligar o EQ ao Spotify.');
    const apoCard=find('.eq-apo-card'),apoStatus=find('.eq-apo-status'),apoSwitch=find('.eq-apo-live');
    apoCard.hidden=!apoSupported;
    find('.eq-quality-card').hidden=!hasWebEQ&&!apoSupported;
    const ab=find('.eq-ab');ab.hidden=!hasWebEQ&&!apoSupported;
    find('.eq-match').checked=match;find('.eq-match').closest('label').hidden=!hasWebEQ;
    find('.eq-artist').checked=auto;find('.eq-artist').closest('label').hidden=!hasWebEQ;
    const optimizeBtn=find('.eq-optimize-spotify');
    if(optimizeBtn){
      optimizeBtn.hidden=!adapter.writeSpotifySetting;
      on(optimizeBtn,'click',async()=>{
        optimizeBtn.disabled=true;
        try{
          await adapter.writeSpotifySetting('streaming',4);
          await adapter.writeSpotifySetting('normalize',false);
          say('Qualidade do Spotify ajustada para Muito alta e normalização desligada.');
        }catch(error){
          say(error.message||'Abra as preferências do Spotify para ajustar a qualidade.');
        }finally{optimizeBtn.disabled=false;}
      });
    }

    function input(type,target,min,max,step){
      const el=document.createElement('input');
      Object.assign(el,{type,min,max,step});el.dataset.param=target;return el;
    }
    function label(caption,el){
      const row=document.createElement('label');row.append(orbitText(caption),el);return row;
    }
    const groups=[[0,4,'Graves'],[4,7,'Médios'],[7,10,'Agudos']];
    for(const [start,end,title] of groups){
      const slider=input('range','gain',-12,12,.5);
      simple.append(label(title,slider));
      on(slider,'input',()=>{
        for(let i=start;i<end;i++)current.bands[i].gain=Number(slider.value);
        custom();changed();
      });
    }
    const presetSelect=find('.eq-preset');
    for(const group of [...new Set(E.presetList.map(p=>p.group))]){
      const section=document.createElement('optgroup');section.label=orbitText(group);
      for(const entry of E.presetList.filter(p=>p.group===group)){
        const option=document.createElement('option');option.value=entry.id;option.textContent=orbitText(entry.name);section.append(option);
      }
      presetSelect.append(section);
    }
    const custom=()=>{presetSelect.value='';};
    const bandSelect=find('.eq-band-select');
    for(const [i,center] of E.centers.entries()){
      const field=document.createElement('fieldset'),legend=document.createElement('legend'),select=document.createElement('select');
      legend.textContent=orbitText('Banda')+' '+(i+1);field.append(legend);select.dataset.param='type';
      const entry=document.createElement('option');entry.value=i;entry.textContent=center+' Hz';bandSelect.append(entry);
      for(const type of E.types){const option=document.createElement('option');option.value=type;option.textContent=orbitText(typeNames[type]);select.append(option);}
      for(const [caption,el] of [['Tipo',select],['Hz',input('number','frequency',20,20000,1)],
        ['dB',input('number','gain',-12,12,.1)],['Q',input('number','q',.15,12,.05)]]){
        field.append(label(caption,el));
        on(el,'change',()=>{if(el.value!=='')current.bands[i][el.dataset.param]=el.type==='number'?Number(el.value):el.value;custom();changed();});
      }
      bands.append(field);
    }
    function chooseBand(index){
      selected=index;bandSelect.value=index;dirty=true;
      [...bands.children].forEach((row,i)=>{row.hidden=i!==selected;});
    }
    on(bandSelect,'change',()=>chooseBand(Number(bandSelect.value)));
    function setMode(value){
      mode=value;
      for(const b of panel.querySelectorAll('[data-eq-mode]'))b.setAttribute('aria-pressed',String(b.dataset.eqMode===mode));
      simple.hidden=mode!=='simple';bands.parentElement.hidden=mode!=='advanced';
      canvas.dataset.drag=String(mode==='advanced');dirty=true;
    }
    function sync(){
      [...simple.querySelectorAll('input')].forEach((el,i)=>{
        const [start,end]=groups[i],group=current.bands.slice(start,end);
        el.value=group.reduce((sum,b)=>sum+b.gain,0)/group.length;
        el.setAttribute('aria-valuetext',Number(el.value).toFixed(1)+' dB');
      });
      [...bands.children].forEach((row,i)=>{
        const band=current.bands[i];
        for(const el of row.querySelectorAll('[data-param]')){
          el.value=band[el.dataset.param];
          if(el.dataset.param==='q')el.disabled=band.type.endsWith('shelf');
          if(el.dataset.param==='gain')el.disabled=band.type.endsWith('pass');
        }
      });
      find('.eq-preamp').value=current.preamp;
      const webHeadroom=adapter.equalizer?.headroom?.();
      const value=Number.isFinite(webHeadroom)?webHeadroom:apoSupported&&!original?Math.min(current.preamp,-E.peak(current)-.5):NaN;
      find('.eq-headroom').textContent=Number.isFinite(value)?orbitText('Pré-ganho efetivo')+' '+value.toFixed(1)+' dB':'';
      find('.eq-candidate').hidden=!candidate;
    }
    function compute(){
      if(!reference)return;
      E.applyBands(reference,current,sampleContext.sampleRate);
      actual=E.response(reference,frequency);dirty=true;
      comparison=null;
      if(candidate){
        E.applyBands(compare,candidate,sampleContext.sampleRate);
        comparison=E.response(compare,frequency);
      }
    }
    function changed(save=true){
      current=E.normalize(current);
      adapter.equalizer?.update(current,original,match);
      sync();compute();
      if(apoSupported&&apoLive)scheduleApo();
      if(save)saveSoon();
    }
    function paintApo(text){apoStatus.textContent=orbitText(text);}
    function scheduleApo(){clearTimeout(apoTimer);apoTimer=setTimeout(()=>{applyApo();},320);}
    async function applyApo(){
      if(!apoSupported||signal.aborted)return;
      const run=++apoRun;
      try{
        await OrbitWindowsEQ.apply(audioKey,E.apo(current,{bypass:original}));
        if(run!==apoRun||signal.aborted)return;
        apoState='on';paintApo(original?'Equalizer APO ligado, com a curva do ORBIT desligada (original).':'Curva enviada ao Equalizer APO. O Spotify já toca com ela.');
      }catch(error){if(run===apoRun&&!signal.aborted){apoState='error';paintApo(error.message);}}
    }
    async function checkApo(){
      if(!apoSupported)return;
      paintApo('Procurando o Equalizer APO…');
      try{
        const info=await OrbitWindowsEQ.status(audioKey);
        if(signal.aborted)return;
        if(!info.installed){apoState='missing';apoSwitch.checked=false;apoSwitch.disabled=true;paintApo('Equalizer APO não encontrado. Instale o Equalizer APO (gratuito), marque a saída de som que o Spotify usa no Configurator e use Verificar de novo.');return;}
        apoSwitch.disabled=false;apoState='ready';
        if(apoLive)applyApo();
        else paintApo(info.linked?'Equalizer APO encontrado. Ligue a opção abaixo para o Spotify usar a curva do ORBIT.':'Equalizer APO encontrado. Ligue a opção abaixo para o ORBIT incluir o ORBIT-EQ.txt na configuração dele.');
      }catch(error){if(!signal.aborted){apoState='error';paintApo(error.message);}}
    }
    apoSwitch.checked=apoLive;
    on(apoSwitch,'change',()=>{apoLive=apoSwitch.checked;persist();if(apoLive)applyApo();else{apoRun++;paintApo('Aplicação automática desligada. O último perfil enviado continua ativo no Equalizer APO até você ligar de novo e escolher Plano.');}});
    on(find('.eq-apo-now'),'click',()=>{apoLive=true;apoSwitch.checked=true;persist();applyApo();});
    on(find('.eq-apo-check'),'click',checkApo);
    const qualitySelect=find('.eq-quality');qualitySelect.value=quality;
    adapter.equalizer?.quality?.(quality);
    on(qualitySelect,'change',()=>{quality=qualitySelect.value;adapter.equalizer?.quality?.(quality);persist();});
    const xMap=f=>Math.log(f/20)/Math.log(1000)*canvas.width;
    const yMap=db=>(18-db)/36*canvas.height;
    function context(){
      if(ctx)return;
      const VisualContext=window.OfflineAudioContext||window.webkitOfflineAudioContext;
      if(!VisualContext){canvas.hidden=true;return;}
      try{
        ctx=canvas.getContext('2d');
        if(!ctx)return;
        sampleContext=new VisualContext(1,4,48000);
        reference=E.filters(sampleContext);compare=E.filters(sampleContext);
        frequency=E.frequencies(20000,256);compute();
      }catch{canvas.hidden=true;}
    }
    function curve(values,color){
      if(!values)return;
      ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=2;
      for(let i=0;i<values.length;i++){
        const y=yMap(Math.max(-18,Math.min(18,20*Math.log10(values[i]))));
        if(i)ctx.lineTo(xMap(frequency[i]),y);else ctx.moveTo(xMap(frequency[i]),y);
      }
      ctx.stroke();
    }
    chooseBand(0);
    const shown=()=>!panel.hidden&&!panel.closest('[data-page]').hidden&&app.dataset.visible!=='false'&&!document.hidden;
    function render(){
      if(!shown())return;
      context();
      if(!ctx||!frequency)return;
      const spectrum=adapter.equalizer?.spectrum();
      if(!dirty&&!spectrum)return;
      dirty=Boolean(spectrum);
      const w=canvas.width,h=canvas.height;
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle='#ffffff17';ctx.lineWidth=1;ctx.beginPath();
      for(const hz of [31.5,125,500,2000,8000]){ctx.moveTo(xMap(hz),0);ctx.lineTo(xMap(hz),h);}
      for(const db of [-12,-6,0,6,12]){ctx.moveTo(0,yMap(db));ctx.lineTo(w,yMap(db));}
      ctx.stroke();
      if(spectrum){
        ctx.fillStyle='#81b9f53b';ctx.beginPath();ctx.moveTo(0,h);
        for(const f of frequency)ctx.lineTo(xMap(f),h*(1-(spectrum.bins[Math.round(f/spectrum.rate*spectrum.fft)]||0)/255));
        ctx.lineTo(w,h);ctx.closePath();ctx.fill();
      }
      const accent=getComputedStyle(app).getPropertyValue('--accent').trim()||'#d9f99b';
      curve(actual,accent);curve(comparison,'#b6a0ff');
      if(mode==='advanced')for(const [index,b] of current.bands.entries()){
        ctx.beginPath();ctx.fillStyle=index===selected?'#f1ffe0':accent;ctx.arc(xMap(b.frequency),yMap(b.gain),index===selected?6:4,0,Math.PI*2);ctx.fill();
      }
    }
    function point(e){
      const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*canvas.width,y:(e.clientY-r.top)/r.height*canvas.height};
    }
    function nearest(p){
      let index=-1,distance=22;
      current.bands.forEach((b,i)=>{const d=Math.hypot(p.x-xMap(b.frequency),p.y-yMap(b.gain));if(d<distance){index=i;distance=d;}});
      return index;
    }
    on(canvas,'pointerdown',e=>{
      if(mode!=='advanced')return;
      drag=nearest(point(e));if(drag>=0){e.preventDefault();chooseBand(drag);canvas.setPointerCapture(e.pointerId);}
    });
    on(canvas,'pointermove',e=>{
      if(drag<0)return;
      const p=point(e),b=current.bands[drag];b.frequency=Math.round(20*1000**(p.x/canvas.width));b.gain=Math.round((18-p.y/canvas.height*36)*10)/10;custom();changed();
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])on(canvas,event,()=>{drag=-1;});
    canvas.addEventListener('wheel',e=>{
      if(mode!=='advanced')return;
      const i=nearest(point(e));if(i<0||current.bands[i].type.endsWith('shelf'))return;
      e.preventDefault();current.bands[i].q=+(current.bands[i].q*(e.deltaY<0?1.12:.89)).toFixed(2);changed();
    },{signal,passive:false});

    function profileList(){
      const selection=list.value;
      list.replaceChildren();
      for(const profile of profiles){
        const option=document.createElement('option');option.value=profile.id;option.textContent=profile.context+' · '+profile.name;list.append(option);
      }
      if(profiles.some(p=>p.id===selection))list.value=selection;
      for(const selector of ['.eq-load','.eq-delete'])find(selector).disabled=!profiles.length;
    }
    function selectArtist(state){
      const artist=String(state?.artist||'').trim();
      if(!adapter.equalizer||!auto||lastArtist===artist)return;
      lastArtist=artist;
      const profile=profiles.find(p=>p.context==='artista'&&p.name.toLocaleLowerCase()===artist.toLocaleLowerCase());
      if(profile){
        artistBase??=current;current=E.normalize(profile.eq);changed(false);
      }else if(artistBase){current=artistBase;artistBase=null;changed(false);}
    }
    on(find('.eq-profile-form'),'submit',e=>{
      e.preventDefault();
      const name=find('.eq-profile-name').value.trim(),context=find('.eq-context').value;
      if(!name){say('Dê um nome ao perfil.');return;}
      const id=context+'/'+name.toLocaleLowerCase();
      profiles=[{id,name,context,eq:E.normalize(current)},...profiles.filter(p=>p.id!==id)].slice(0,40);
      profileList();list.value=id;persist();
    });
    on(find('.eq-load'),'click',()=>{const profile=profiles.find(p=>p.id===list.value);if(profile){artistBase=null;current=E.normalize(profile.eq);changed();}});
    on(find('.eq-delete'),'click',()=>{profiles=profiles.filter(p=>p.id!==list.value);profileList();persist();});
    on(find('.eq-artist'),'change',e=>{
      auto=e.target.checked;lastArtist='';
      if(!auto&&artistBase){current=artistBase;artistBase=null;changed(false);}
      selectArtist(adapter.getState());persist();
    });
    for(const b of panel.querySelectorAll('[data-eq-mode]'))on(b,'click',()=>setMode(b.dataset.eqMode));
    on(presetSelect,'change',e=>{if(e.target.value){current=E.preset(e.target.value);changed();}});
    on(find('.eq-preamp'),'change',e=>{current.preamp=Number(e.target.value);changed();});
    on(find('.eq-match'),'change',e=>{match=e.target.checked;changed();});
    on(ab,'click',()=>{original=!original;ab.setAttribute('aria-pressed',String(original));ab.textContent=orbitText(original?'Original':'Com EQ');changed(false);});
    function download(name,body){
      const url=URL.createObjectURL(new Blob([body],{type:'text/plain'})),a=document.createElement('a');
      a.href=url;a.download=name;panel.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    on(find('.eq-export'),'click',()=>download('ORBIT-EQ.json',JSON.stringify(model(),null,2)));
    on(find('.eq-apo'),'click',()=>download('ORBIT-EQ.txt',E.apo(model())));
    on(find('.eq-file'),'change',async e=>{
      const file=e.target.files?.[0];e.target.value='';if(!file)return;
      try{if(file.size>40000)throw new Error('Arquivo de EQ grande demais.');const loaded=E.read(await file.text());if(!signal.aborted){current=loaded;changed();say('Preset importado.');}}
      catch(error){say(error.message);}
    });
    on(find('.eq-ask'),'submit',async e=>{
      e.preventDefault();if(draft)return;
      draft=true;candidate=null;changed(false);say('Preparando uma proposta…');
      try{
        const raw=await propose(e.target.querySelector('input').value.trim(),current);
        if(!raw)throw new Error('Conecte a Companhia para propor um EQ.');
        const obj=JSON.parse(raw.replace(/^\s*```(?:json)?|\s*```\s*$/gi,'').trim());
        if(!Array.isArray(obj.gains)||obj.gains.length!==10||!obj.gains.every(n=>typeof n==='number'&&Number.isFinite(n)))throw new Error('A Companhia devolveu uma curva inválida.');
        if(signal.aborted)return;
        candidate=E.normalize({...current,bands:current.bands.map((b,i)=>({...b,gain:obj.gains[i]}))});
        sync();compute();say('A curva lilás mostra a proposta. Aplique para ouvir.');
      }catch(error){if(!signal.aborted)say(error.message);}
      finally{draft=false;}
    });
    on(find('.eq-accept'),'click',()=>{if(candidate){current=candidate;candidate=null;changed();say('Curva aplicada.');}});
    on(find('.eq-discard'),'click',()=>{candidate=null;changed(false);say('Proposta descartada.');});
    const tick=setInterval(render,65);
    signal.addEventListener('abort',()=>{clearInterval(tick);clearTimeout(apoTimer);if(saveTimer!==undefined)persist();},{once:true});
    profileList();setMode('simple');changed(false);checkApo();
    return {paint:selectArtist};
  }
  return {mount};
})();
