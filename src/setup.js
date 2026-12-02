/* Local provider and downloadable voice menu shared by Spotify and the browser launcher. */
const OrbitSetup = (() => {
  const names = {opencode:'OpenCode',codex:'ChatGPT via Codex',gemini:'Gemini',claude:'Claude',local:orbitText('Modelo no PC')};
  const descriptions = {
    opencode:orbitText('Usa um servidor OpenCode v2 neste PC.'),
    codex:orbitText('Usa a conta ChatGPT conectada no Codex CLI.'),
    gemini:orbitText('Usa a API do Google com a sua chave.'),
    claude:orbitText('Usa a API da Anthropic com a sua chave.'),
    local:orbitText('Baixa um modelo Qwen e responde no PC, sem conta nem GPU dedicada.')
  };
  const providerTerms={
    opencode:[orbitText('Consulte as regras e a idade mínima do provedor que fornece o modelo.'), 'https://opencode.ai/docs/providers/'],
    codex:[orbitText('Use apenas com a idade exigida pela OpenAI no seu país. Menores de 18 precisam de autorização do responsável.'), 'https://openai.com/pt-BR/policies/terms-of-use/'],
    gemini:[orbitText('A API do Gemini exige 18 anos ou mais e aplica restrições de uso próprias.'), 'https://ai.google.dev/gemini-api/terms'],
    claude:[orbitText('Confira os termos da sua conta e da API Anthropic. O acesso individual ao Claude exige 18 anos ou mais.'), 'https://www.anthropic.com/legal']
  };
  const formatMs = ms => Number.isFinite(ms) ? (ms / 1000).toLocaleString(OrbitLocale.locale,{maximumFractionDigits:2})+' s' : '—';
  function element(tag, text, className) {
    const node=document.createElement(tag);
    if(text)node.textContent=text;
    if(className)node.className=className;
    return node;
  }
  function mount(root, client, {signal,showMessage,providerChanged,useVoice,previewVoice,getVoice}) {
    const $=selector=>root.querySelector(selector);
    const providerList=$('.setup-providers');
    const voiceList=$('.setup-voices');
    const form=$('.setup-provider-form');
    let data=null, picking='', busy=false, refreshing=false, loadingVoices=false, voiceBusy=false;
    let voiceData=[];
    const listen=(node,event,action)=>node.addEventListener(event,action,{signal});
    function status(selector,message){$(selector).textContent=message;}
    function providerStatus(id) {
      if(id==='opencode') {
        const endpoint=data.endpoints.find(row=>row.ready)||data.endpoints[0];
        if(endpoint)return endpoint.ready?orbitText('Servidor local disponível'):orbitText('Porta respondeu. Senha necessária.');
        return data.apps.opencode?orbitText('Aplicativo em execução. Inicie o servidor local.'):orbitText('Servidor local não detectado');
      }
      if(id==='codex'){
        if(data.codex.ready)return orbitText('Login verificado no CLI');
        if(data.codex.installed)return orbitText('CLI instalado. Rode codex login.');
        return data.apps.codex?orbitText('Aplicativo em execução. Instale ou conecte o CLI.'):orbitText('CLI sem login detectado');
      }
      if(id==='local')return orbitText('Qwen 0.5B ou 1.5B · CPU x64 · funciona offline depois de instalado');
      if(data.configured[id])return orbitText('Chave configurada para esta abertura');
      return data.apps[id]?orbitText('Aplicativo em execução. A integração precisa de chave API.'):orbitText('Chave API necessária');
    }
    function cards(){
      providerList.replaceChildren();
      for(const id of Object.keys(names)){
        const card=element('article',null,'setup-choice');
        const label=element('h3',names[id]);
        const description=element('p',descriptions[id]);
        const state=element('p',providerStatus(id),'setup-state');
        const button=element('button',data.provider===id?orbitText('Selecionado · configurar'):orbitText('Escolher'),'chip');
        button.type='button';button.dataset.chooseProvider=id;
        if(data.provider===id)card.dataset.active='true';
        card.append(label,description,state,button);
        providerList.append(card);
      }
    }
    function addModel(value,label){
      const option=element('option',label);
      option.value=value;
      $('.setup-model').append(option);
    }
    function updateModel(){
      const custom=$('.setup-model').value==='__custom__';
      $('.setup-custom-model-field').hidden=!custom;
      $('.setup-custom-model').required=custom;
      if(picking==='local'){
        const item=data?.localModels?.find(model=>model.id===$('.setup-model').value);
        if(item)status('.setup-form-note',item.description+' Download: '+item.size+orbitText(' para o modelo, mais o motor CPU. Usa até dois threads na CPU. A RAM varia com o contexto e o modelo.'));
      }
    }
    function pick(id){
      picking=id;
      form.hidden=false;
      status('.setup-form-title',names[id]);
      const terms=providerTerms[id],termsLink=$('.setup-provider-terms a');
      $('.setup-provider-terms').hidden=!terms;
      if(terms){status('.setup-provider-terms span',terms[0]);termsLink.href=terms[1];}
      else termsLink.removeAttribute('href');
      const isOC=id==='opencode', isLocal=id==='local', needsKey=['gemini','claude'].includes(id);
      $('.setup-url-field').hidden=!isOC;
      $('.setup-load-models').hidden=!needsKey;
      $('.setup-open-auth').hidden=!isOC;
      const keyLink=$('.setup-key-link');
      keyLink.hidden=!needsKey;
      if(needsKey)keyLink.href=id==='gemini'?'https://aistudio.google.com/apikey':'https://platform.claude.com/';
      $('.setup-secret').value='';
      $('.setup-custom-model').value='';
      status('.setup-secret-label',isOC?orbitText('Senha do servidor detectado'):orbitText('Chave de API'));
      status('.setup-form-note',isOC?orbitText('A opção automática prepara e inicia um OpenCode só para o ORBIT. Use a senha apenas para um servidor que você já abriu.'):
        needsKey?orbitText('Use a chave da sua conta. Ela fica na memória do Companion e a cota é do provedor.'):
        isLocal?orbitText('Escolha o arquivo que deseja baixar.'):orbitText('Se o CLI ou o login estiverem faltando, o ORBIT prepara e abre o login no navegador.'));
      const select=$('.setup-url');
      select.replaceChildren();
      const automatic=element('option',orbitText('Automático · preparar servidor'));
      automatic.value='auto';select.append(automatic);
      for(const url of [...new Set([...data.endpoints.map(entry=>entry.url),data.defaultURL])]){
        const option=element('option',url);option.value=url;select.append(option);
      }
      if(data.provider===id&&isOC&&data.defaultURL)select.value=data.defaultURL;
      $('.setup-secret-field').hidden=!needsKey&&(!isOC||select.value==='auto');
      $('.setup-model').replaceChildren();
      if(!isLocal)addModel('',orbitText('Padrão do provedor'));
      if(isOC){
        addModel('opencode/deepseek-v4.1-flash-free','DeepSeek V4.1 Flash Free');
        addModel('opencode/big-pickle','Big Pickle');
      }
      if(isLocal){
        for(const item of data.localModels||[])addModel(item.id,item.name+' · '+(item.downloaded?'baixado':item.size));
      }else addModel('__custom__',orbitText('Digitar identificador'));
      if(data.provider===id&&data.model){
        if([...$('.setup-model').options].some(option=>option.value===data.model))$('.setup-model').value=data.model;
        else if(!isLocal){$('.setup-model').value='__custom__';$('.setup-custom-model').value=data.model;}
      }
      updateModel();
      form.querySelector('button[type=submit]').disabled=busy;
    }
    async function refresh(){
      if(!client.connected||refreshing||signal.aborted)return;
      refreshing=true;
      status('.setup-detection',orbitText('Procurando serviços locais e verificando o Codex…'));
      try{
        data=await client.request('/setup/providers',undefined,signal);
        if(signal.aborted)return;
        data.apps ||= {};
        cards();
        if(data.provider&&(data.provider!==client.provider||data.model!==undefined&&data.model!==client.model))providerChanged(data);
        status('.setup-detection',data.provider?'Selecionado: '+data.providerName:orbitText('Escolha qual IA vai responder em Companhia.'));
        if(picking)pick(picking);
      }catch(error){
        if(!signal.aborted)status('.setup-detection',error.message);
      }finally{refreshing=false;}
    }
    function printVoices(){
      voiceList.replaceChildren();
      for(const engine of ['piper','kokoro']){
        const group=element('section',null,'voice-engine');
        group.append(
          element('h3',engine==='piper'?'Piper':'Kokoro INT8'),
          element('p',engine==='piper'?orbitText('Síntese local em PT-BR. Uma voz por modelo. Melhor ponto de partida para PCs modestos.'):
            orbitText('Síntese local em PT-BR. Dora, Alex e Santa compartilham o mesmo modelo. Requer mais espaço e pode demorar mais na CPU.')),
          element('p',orbitText('CPU x64 · sem GPU dedicada. O ORBIT usa o Python compatível do PC ou baixa o Python 3.12 automaticamente no Windows. O motor encerra após cada fala.'),'setup-state')
        );
        for(const voice of voiceData.filter(row=>row.engine===engine)){
          const row=element('article',null,'voice-option');
          if(getVoice()===voice.id)row.dataset.active='true';
          row.append(element('h4',voice.name),element('p',voice.quality+' · '+voice.size,'setup-state'));
          const actions=element('div',null,'voice-actions');
          if(voice.installed){
            const test=element('button',orbitText('Ouvir amostra'),'chip');
            test.dataset.voicePreview=voice.id;
            const use=element('button',getVoice()===voice.id?orbitText('Em uso'):orbitText('Usar voz'),'chip');
            use.dataset.voiceUse=voice.id;
            use.disabled=getVoice()===voice.id||voiceBusy;
            test.disabled=voiceBusy;
            actions.append(test,use);
          } else {
            const install=element('button',orbitText('Baixar e instalar'),'chip');
            install.dataset.voiceInstall=voice.id;
            install.disabled=voiceBusy;
            actions.append(install);
          }
          row.append(actions);
          const metrics=voice.last;
          const averageCores=Number.isFinite(metrics?.cpuMs)&&metrics.synthesisMs>0
            ? (metrics.cpuMs/metrics.synthesisMs).toLocaleString(OrbitLocale.locale,{maximumFractionDigits:1}) : '—';
          const detail=metrics
            ? orbitText('Último uso: pico de ')+(metrics.ramMiB??'—')+orbitText(' MiB de RAM, ')+formatMs(metrics.cpuMs)+orbitText(' de CPU (')+averageCores+orbitText(' núcleos em média), ')+formatMs(metrics.totalMs)+orbitText(' até gerar ')+formatMs(metrics.audioMs)+orbitText(' de áudio.')
            : orbitText('RAM e CPU aparecem depois de gerar uma amostra.');
          row.append(element('p',detail,'voice-usage'));
          group.append(row);
        }
        voiceList.append(group);
      }
    }
    async function refreshVoices(){
      if(!client.connected||loadingVoices||signal.aborted)return;
      loadingVoices=true;
      try{
        const result=await client.request('/setup/voices',undefined,signal);
        if(signal.aborted)return;
        voiceData=result.items;
        if(result.activeVoice&&getVoice()!==result.activeVoice)useVoice(result.activeVoice);
        printVoices();
        if(!voiceBusy&&result.job)status('.setup-voice-status',result.job.phase);
      }catch(error){
        if(!signal.aborted)status('.setup-voice-status',error.message);
      }finally{loadingVoices=false;}
    }
    listen($('.setup-detect'),'click',refresh);
    listen($('.setup-refresh-voices'),'click',refreshVoices);
    listen(providerList,'click',event=>{
      const id=event.target.closest('[data-choose-provider]')?.dataset.chooseProvider;
      if(id&&data&&!busy)pick(id);
    });
    listen($('.setup-model'),'change',updateModel);
    listen($('.setup-url'),'change',()=>{
      $('.setup-secret-field').hidden=$('.setup-url').value==='auto';
      if($('.setup-secret-field').hidden)$('.setup-secret').value='';
    });
    listen($('.setup-load-models'),'click',async()=>{
      if(busy)return;
      const name=picking;
      const button=$('.setup-load-models');
      button.disabled=true;
      try {
        const catalogue=await client.request('/setup/models',{provider:name,secret:$('.setup-secret').value},signal);
        if(signal.aborted||name!==picking)return;
        $('.setup-model').replaceChildren();
        addModel('',orbitText('Padrão do provedor'));
        for(const item of catalogue.items)addModel(item.id,item.label);
        addModel('__custom__',orbitText('Digitar identificador'));
        updateModel();
        status('.setup-form-note',catalogue.items.length+orbitText(' modelos disponíveis nesta conta.'));
      }catch(error){if(!signal.aborted)status('.setup-form-note',error.message);}
      finally{button.disabled=false;}
    });
    listen($('.setup-open-auth'),'click',async()=>{
      try{
        await client.request('/setup/opencode/login',{},signal);
        if(!signal.aborted)status('.setup-form-note',orbitText('No OpenCode, use /connect para autorizar o provedor do modelo.'));
      }catch(error){if(!signal.aborted)status('.setup-form-note',error.message);}
    });
    listen(form,'submit',async event=>{
      event.preventDefault();
      if(!picking||busy)return;
      busy=true;
      const button=form.querySelector('button[type=submit]');
      button.disabled=true;
      status('.setup-form-note',orbitText('Preparando…'));
      const timer=setInterval(async()=>{
        try{
          const {job}=await client.request('/setup/progress',undefined,signal);
          if(!busy||signal.aborted||!job)return;
          const count=job.bytes&&job.total?' '+Math.floor(100*job.bytes/job.total)+'%':'';
          status('.setup-form-note',job.phase+count);
        }catch{}
      },2000);
      try{
        const model=$('.setup-model').value==='__custom__'?$('.setup-custom-model').value:$('.setup-model').value;
        const info=await client.request('/setup/provider',{
          provider:picking,url:$('.setup-url').value,model,secret:$('.setup-secret').value
        },signal);
        if(signal.aborted)return;
        if(info.loginRequired){status('.setup-form-note',info.message);return;}
        $('.setup-secret').value='';
        form.hidden=true;picking='';
        providerChanged(info);
        status('.setup-detection',info.providerName+orbitText(' selecionado. Teste em Companhia.'));
        await refresh();
      }catch(error){
        if(!signal.aborted)status('.setup-form-note',error.message);
      }finally{clearInterval(timer);busy=false;button.disabled=false;}
    });
    listen(voiceList,'click',async event=>{
      const button=event.target.closest('button');
      if(!button||voiceBusy)return;
      const {voiceInstall,voicePreview,voiceUse}=button.dataset;
      if(voiceUse){
        voiceBusy=true;printVoices();
        try {
          await client.request('/setup/voices/select',{id:voiceUse},signal);
          if(signal.aborted)return;
          useVoice(voiceUse);
          showMessage(orbitText('Voz selecionada para a Companhia.'));
        } catch(error){if(!signal.aborted)showMessage(error.message);}
        finally{voiceBusy=false;if(!signal.aborted)printVoices();}
        return;
      }
      if(!voiceInstall&&!voicePreview)return;
      voiceBusy=true;printVoices();
      status('.setup-voice-status',voiceInstall?orbitText('Instalando motor e baixando a voz. A primeira instalação pode demorar.'):orbitText('Gerando a amostra e medindo o consumo…'));
      let progressTimer;
      try{
        if(voiceInstall){
          progressTimer=setInterval(async()=>{
            try{
              const progress=await client.request('/setup/voices',undefined,signal);
              if(voiceBusy&&progress.job?.id===voiceInstall&&!signal.aborted)status('.setup-voice-status',progress.job.phase+'…');
            }catch{}
          },3000);
          await client.request('/setup/voices/install',{id:voiceInstall},signal);
          if(!signal.aborted)status('.setup-voice-status',orbitText('Voz pronta. Use “Ouvir amostra” ou “Usar voz”.'));
        }else{
          const started=await previewVoice(voicePreview);
          if(!signal.aborted)status('.setup-voice-status',started?orbitText('Medição da amostra registrada abaixo da voz.'):orbitText('Amostra cancelada.'));
        }
      }catch(error){
        if(!signal.aborted){status('.setup-voice-status',error.message);showMessage(error.message);}
      }
      finally{
        clearInterval(progressTimer);
        voiceBusy=false;
        if(!signal.aborted)await refreshVoices();
      }
    });
    return {
      refresh,refreshVoices,
      open(){
        $('.setup-dashboard').hidden=!client.connected;
        if(client.connected){
          if(!voiceData.length)status('.setup-voice-status',orbitText('Carregando catálogo…'));
          refresh();refreshVoices().then(()=>{
            if(voiceData.length&&$('.setup-voice-status').textContent==='Carregando catálogo…')
              status('.setup-voice-status',orbitText('Escolha uma voz e ouça a amostra para medir o consumo.'));
          });
        }
      }
    };
  }
  return {mount};
})();
