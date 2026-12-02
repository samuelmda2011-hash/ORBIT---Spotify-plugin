const OrbitSettings=(()=>{
  'use strict';

  function mount(app,{adapter,signal,notify}){
    const page=app.querySelector('.orbit-settings');
    const tabs=[...page.querySelectorAll('[data-settings-tab]')];
    const panels=[...page.querySelectorAll('[data-settings-panel]')];
    const player=[...page.querySelectorAll('[data-settings-player]')];
    const spotify=[...page.querySelectorAll('[data-settings-spotify]')];
    const unavailable=page.querySelector('.settings-feedback');
    const volumeValue=page.querySelector('[data-settings-value=volume]');
    const pending=new Set();
    let current='audio',shown=false,run=0,native=null,state={},volumeQueued=null;

    function setControl(control,value){
      const available=control.type==='checkbox'?typeof value==='boolean':Number.isFinite(value);
      control.disabled=!available;
      if(control.type==='checkbox')control.checked=available&&value;
      else if(control.tagName==='SELECT')control.value=available?String(value):'';
      else if(available&&control!==app.getRootNode().activeElement)control.value=String(value);
    }

    function paintPlayer(next){
      state=next;
      if(!shown)return;
      for(const control of player){
        if(pending.has(control))continue;
        const key=control.dataset.settingsPlayer;
        const value=key==='volume'&&Number.isFinite(next.volume)?Math.round(next.volume*100):next[key];
        setControl(control,value);
        if(key==='volume'&&control!==app.getRootNode().activeElement)volumeValue.value=Number.isFinite(value)?value+'%':'—';
      }
    }

    function paintSpotify(){
      const usesSpotify=current==='audio'||current==='spotify';
      const available=spotify.filter(control=>control.closest('[data-settings-panel]').dataset.settingsPanel===current);
      const missing=available.some(control=>native?.[control.dataset.settingsSpotify]===undefined);
      unavailable.hidden=!usesSpotify||!missing;
      if(!unavailable.hidden){
        unavailable.textContent=!adapter.readSpotifySettings?orbitText('Preferências do Spotify disponíveis na extensão para PC.'):
          !native?orbitText('Lendo preferências do Spotify…'):orbitText('Opções indisponíveis aqui podem aparecer nas preferências do Spotify.');
      }
      for(const control of spotify){
        if(pending.has(control))continue;
        setControl(control,native?.[control.dataset.settingsSpotify]);
      }
    }

    async function refreshSpotify(){
      paintSpotify();
      if(!adapter.readSpotifySettings)return;
      const id=++run;
      try{
        const result=await adapter.readSpotifySettings();
        if(!signal.aborted&&id===run)native=result||{};
      }catch{
        if(!signal.aborted&&id===run)native={};
      }
      if(shown&&!signal.aborted&&id===run)paintSpotify();
    }

    function select(category){
      if(current!==category)page.closest('.pages').scrollTop=0;
      current=category;
      for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.settingsTab===category));
      for(const panel of panels)panel.hidden=panel.dataset.settingsPanel!==category;
      if(category==='audio'||category==='spotify')refreshSpotify();
      else paintSpotify();
    }

    async function save(control,action,repaint){
      pending.add(control);
      // Keep a range keyboard-focusable so successive arrow keys can adjust it.
      if(control.type!=='range')control.disabled=true;
      try{await action();}
      catch(error){if(!signal.aborted)notify(error.message||orbitText('O Spotify recusou a alteração.'));}
      finally{
        pending.delete(control);
        if(!signal.aborted)await repaint();
      }
    }

    for(const tab of tabs)tab.addEventListener('click',()=>select(tab.dataset.settingsTab),{signal});
    const setters={volume:adapter.setVolume,shuffle:adapter.setShuffle,repeat:adapter.setRepeat};
    for(const control of player){
      const key=control.dataset.settingsPlayer;
      if(key==='volume'){
        control.addEventListener('input',()=>{volumeValue.value=control.value+'%';},{signal});
        control.addEventListener('blur',()=>{if(!pending.has(control))paintPlayer(state);},{signal});
      }
      control.addEventListener('change',()=>{
        if(!setters[key])return;
        if(key==='volume'){
          // Serialize volume writes, coalescing updates made while a write is in flight.
          volumeQueued=Number(control.value)/100;
          if(!pending.has(control))save(control,async()=>{
            while(volumeQueued!==null&&!signal.aborted){
              const value=volumeQueued;
              volumeQueued=null;
              await setters.volume(value);
            }
          },()=>{volumeQueued=null;paintPlayer(adapter.getState());});
          return;
        }
        save(control,()=>setters[key](control.type==='checkbox'?control.checked:Number(control.value)),()=>paintPlayer(adapter.getState()));
      },{signal});
    }
    for(const control of spotify)control.addEventListener('change',()=>{
      if(!adapter.writeSpotifySetting)return;
      const key=control.dataset.settingsSpotify;
      const value=control.type==='checkbox'?control.checked:Number(control.value);
      save(control,async()=>{
        await adapter.writeSpotifySetting(key,value);
        // Discard any earlier read before refreshing the settings that the client accepted.
        ++run;
      },refreshSpotify);
    },{signal});
    for(const button of page.querySelectorAll('[data-settings-native]')){
      button.disabled=!adapter.openNativeSettings;
      button.addEventListener('click',()=>{
        try{adapter.openNativeSettings?.();}
        catch(error){notify(error.message);}
      },{signal});
    }

    return {
      paint:paintPlayer,select,
      show(value){
        shown=value;
        if(shown){paintPlayer(adapter.getState());select(current);}
      }
    };
  }

  return {mount};
})();
