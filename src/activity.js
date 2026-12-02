/* Atividade de escuta: minutos acompanhados por dia, guardados só neste dispositivo.
   Só conta quando o ORBIT está rodando dentro do Spotify (a prévia independente não registra nada). */
const OrbitActivity=(()=>{
  'use strict';
  const KEY='orbit:activity:v1',KEEP_DAYS=120,DAY_MS=86400000;
  let days=null,dirty=false,timer=0,enabled=false;
  const pad=n=>String(n).padStart(2,'0');
  const keyOf=date=>date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate());
  const valid=key=>/^\d{4}-\d{2}-\d{2}$/.test(key);
  function load(){
    if(days)return days;
    days=Object.create(null);
    const saved=OrbitCore.safeRead(KEY,null);
    if(saved&&typeof saved==='object'&&saved.days&&typeof saved.days==='object'){
      for(const [key,value] of Object.entries(saved.days))if(valid(key))days[key]=OrbitCore.clamp(value,0,DAY_MS,0);
    }
    prune();
    return days;
  }
  function prune(){
    const keys=Object.keys(days).sort();
    while(keys.length>KEEP_DAYS)delete days[keys.shift()];
  }
  function flush(){
    clearTimeout(timer);timer=0;
    if(!dirty||!days)return;
    if(OrbitCore.safeWrite(KEY,{version:1,days}))dirty=false;
  }
  function add(ms){
    if(!enabled||!(ms>0)||ms>60000)return;
    load();
    const key=keyOf(new Date());
    const isNew=!(key in days);
    days[key]=Math.min(DAY_MS,(days[key]||0)+ms);
    if(isNew)prune();
    dirty=true;
    if(!timer)timer=setTimeout(flush,15000);
  }
  /* Últimos `count` dias terminando hoje. Cada item: {key, date, ms}. */
  function series(count=28,now=new Date()){
    load();
    const list=[];
    for(let i=count-1;i>=0;i--){
      const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);
      const key=keyOf(date);
      list.push({key,date,ms:days[key]||0});
    }
    return list;
  }
  /* Resumo: esta semana (7 dias) contra a anterior, dias ativos em 28 dias e total registrado. */
  function summary(now=new Date()){
    const rows=series(14,now),week=rows.slice(7),before=rows.slice(0,7);
    const sum=list=>list.reduce((n,row)=>n+row.ms,0);
    const month=series(28,now);
    return {weekMs:sum(week),previousMs:sum(before),activeDays:month.filter(row=>row.ms>=60000).length,totalMs:sum(month),hasData:Object.values(load()).some(ms=>ms>0)};
  }
  /* Nível de 0 a 4 para o mapa de calor, relativo ao dia mais forte do período. */
  function levels(rows){
    const max=Math.max(0,...rows.map(row=>row.ms));
    return rows.map(row=>row.ms<60000||!max?0:Math.min(4,1+Math.floor((row.ms/max)*3.999)));
  }
  function clear(){days=Object.create(null);dirty=true;flush();}
  return {add,series,summary,levels,clear,flush,keyOf,get enabled(){return enabled;},set enabled(value){enabled=Boolean(value);}};
})();
