/* Início em blocos: saudação, tocando agora, atividade, números, gostos e companhia.
   Só mostra dados que o ORBIT realmente tem; sem dado, mostra um estado vazio honesto. */
const OrbitDashboard=(()=>{
  'use strict';
  const C=OrbitCore;
  const WEEKDAY_BASE=2024,WEEKDAY_MONTH=0,WEEKDAY_DAY=1; /* 1 jan 2024 foi uma segunda-feira */
  const minutes=ms=>{const m=Math.round(ms/60000);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0')+' min':'');};
  function greeting(date=new Date()){
    const hour=date.getHours();
    return hour<5?orbitText('Boa madrugada'):hour<12?orbitText('Bom dia'):hour<18?orbitText('Boa tarde'):orbitText('Boa noite');
  }
  /* Posição de cada dia no mapa de calor: coluna = semana, linha = dia da semana (segunda primeiro). */
  function heatCells(rows){
    const offset=(rows[0].date.getDay()+6)%7;
    const cells=Array.from({length:offset},()=>null).concat(rows);
    while(cells.length%7)cells.push(null);
    return cells;
  }
  function mount(app,options={}){
    const $=selector=>app.querySelector(selector);
    const settings=options.getSettings||(()=>({}));
    const locale=OrbitLocale.locale;
    const dayName=new Intl.DateTimeFormat(locale,{weekday:'short',day:'numeric',month:'short'});
    const longDate=new Intl.DateTimeFormat(locale,{weekday:'long',day:'numeric',month:'long'});
    const narrow=new Intl.DateTimeFormat(locale,{weekday:'narrow'});
    let heatSignature='',tasteSignature='',statSignature='',lastDay='';
    const put=(selector,value)=>{const el=$(selector);if(el&&el.textContent!==String(value))el.textContent=String(value);};

    function paintHello(){
      const now=new Date(),key=OrbitActivity.keyOf(now)+':'+now.getHours();
      if(key===lastDay)return;
      lastDay=key;
      put('.hello-greeting',greeting(now));
      put('.hello-date',longDate.format(now));
    }
    function paintNow(){
      const playing=$('.now-playing'),empty=$('.now-empty');
      if(empty&&playing)empty.hidden=!playing.hidden;
    }
    function paintHeat(){
      const grid=$('.heat-grid');
      if(!grid)return;
      const rows=OrbitActivity.series(28),levels=OrbitActivity.levels(rows),summary=OrbitActivity.summary();
      const signature=JSON.stringify([rows.map(row=>Math.floor(row.ms/60000)),summary.hasData,OrbitActivity.enabled]);
      if(signature===heatSignature)return;
      heatSignature=signature;
      const cells=heatCells(rows),byKey=new Map(rows.map((row,index)=>[row.key,index]));
      const fragment=document.createDocumentFragment();
      const todayKey=OrbitActivity.keyOf(new Date());
      for(const row of cells){
        const cell=document.createElement('span');cell.className='heat-cell';
        if(row){
          const level=levels[byKey.get(row.key)];
          cell.dataset.level=String(level);
          if(row.key===todayKey)cell.dataset.today='true';
          cell.title=dayName.format(row.date)+' · '+(row.ms<60000?orbitText('sem escuta registrada'):minutes(row.ms));
        }else cell.dataset.level='x';
        fragment.append(cell);
      }
      grid.replaceChildren(fragment);
      const labels=$('.heat-days');
      if(labels&&!labels.childElementCount){
        for(let i=0;i<7;i++){const span=document.createElement('span');span.textContent=narrow.format(new Date(WEEKDAY_BASE,WEEKDAY_MONTH,WEEKDAY_DAY+i));labels.append(span);}
      }
      const active=rows.filter(row=>row.ms>=60000).length;
      const wrap=$('.heat-wrap');
      if(wrap)wrap.setAttribute('aria-label',orbitText('Atividade dos últimos 28 dias: ')+active+(active===1?orbitText(' dia com escuta'):orbitText(' dias com escuta')));
      const empty=$('.activity-empty');
      if(empty){
        empty.hidden=summary.hasData;
        empty.textContent=OrbitActivity.enabled?orbitText('O mapa se preenche conforme você ouve música com o ORBIT aberto. O registro começa nesta versão e fica só neste dispositivo.'):orbitText('Abra o ORBIT no Spotify para registrar sua atividade. A prévia não guarda esse histórico.');
      }
      const clear=$('[data-activity=clear]');if(clear)clear.hidden=!summary.hasData;
    }
    function paintStats(){
      const week=OrbitActivity.summary(),session=options.adapter?.getSummary?.(settings().revealType)||{totalMs:0,count:0};
      const signature=JSON.stringify([Math.floor(week.weekMs/1000),Math.floor(week.previousMs/60000),week.activeDays,Math.floor(session.totalMs/1000),session.count]);
      if(signature===statSignature)return;
      statSignature=signature;
      put('.stat-week',week.weekMs?minutes(week.weekMs):'0 min');
      const delta=$('.stat-delta');
      if(delta){
        if(week.previousMs>=60000&&week.weekMs>0){
          const percent=Math.round((week.weekMs-week.previousMs)/week.previousMs*100);
          delta.textContent=(percent>0?'+':'')+percent+'% '+orbitText('em relação à semana anterior');
          delta.dataset.trend=percent>0?'up':percent<0?'down':'flat';
        }else{delta.textContent=orbitText('Ainda sem semana anterior para comparar');delete delta.dataset.trend;}
      }
      put('.stat-days',String(week.activeDays));
      put('.stat-session',C.time(session.totalMs));
      put('.stat-session-count',session.count+' '+(session.count===1?orbitText('música'):orbitText('músicas')));
    }
    function paintTaste(){
      const list=$('.taste-cloud');
      if(!list)return;
      const saved=C.safeRead('orbit:neuro:v1',null),tastes=Array.isArray(saved?.tastes)?saved.tastes.slice(0,12):[];
      const signature=JSON.stringify(tastes.map(t=>[t.label,t.avoid===true]));
      if(signature===tasteSignature)return;
      tasteSignature=signature;
      const fragment=document.createDocumentFragment();
      for(const taste of tastes){
        const label=C.str(taste?.label,60);if(!label)continue;
        const item=document.createElement('li');item.className='taste-chip';if(taste.avoid===true)item.dataset.avoid='true';
        item.textContent=label;
        if(taste.avoid===true){const note=document.createElement('small');note.textContent=orbitText('evitar');item.append(note);}
        fragment.append(item);
      }
      list.replaceChildren(fragment);
      const empty=$('.taste-empty');if(empty)empty.hidden=list.childElementCount>0;
    }
    function paintCompanion(){
      const name=settings().aiName||'Aura';
      put('.tile-ai .ai-name',name);
      const status=$('.ai-status');
      if(status)put('.tile-ai .ai-state',status.textContent);
    }
    function refresh(){paintHello();paintNow();paintHeat();paintStats();paintTaste();paintCompanion();}
    function onClick(event){
      const button=event.target.closest('[data-activity]');
      if(!button)return;
      const box=$('.activity-confirm');
      if(button.dataset.activity==='clear'&&box){box.hidden=false;box.querySelector('[data-activity=confirm-clear]')?.focus();}
      if(button.dataset.activity==='cancel-clear'&&box){box.hidden=true;$('[data-activity=clear]')?.focus();}
      if(button.dataset.activity==='confirm-clear'){OrbitActivity.clear();heatSignature='';statSignature='';if(box)box.hidden=true;refresh();options.notify?.(orbitText('Atividade apagada neste dispositivo.'));}
    }
    app.addEventListener('click',onClick,{signal:options.signal});
    refresh();
    return {refresh,live(){paintHello();paintNow();paintStats();paintHeat();paintCompanion();}};
  }
  return {mount,greeting,heatCells,minutes};
})();
