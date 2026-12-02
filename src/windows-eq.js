/* Sends the ORBIT curve to Equalizer APO through the local Windows audio process. */
const OrbitWindowsEQ=(()=>{
  'use strict';
  const base='http://127.0.0.1:43822/v1/eq/';
  const valid=key=>/^[A-Za-z0-9_-]{43}$/.test(key||'');
  const known={
    'Sem permissao para gravar na pasta config do Equalizer APO.':'Sem permissão para gravar na pasta config do Equalizer APO. Libere a escrita nessa pasta e tente outra vez.',
    'Equalizer APO nao encontrado.':'Equalizer APO não encontrado.',
    'Nao foi possivel gravar o perfil do Equalizer APO.':'Não foi possível gravar o perfil do Equalizer APO.'
  };
  async function call(key,path,body){
    let response;
    try{
      response=await fetch(base+path,{
        method:body===undefined?'GET':'POST',body,
        headers:body===undefined?{Authorization:'Bearer '+key}:{Authorization:'Bearer '+key,'Content-Type':'text/plain'},
        signal:AbortSignal.timeout(3000),cache:'no-store',credentials:'omit',redirect:'error'
      });
    }catch{throw new Error(orbitText('Áudio do ORBIT offline. Abra Ativar-Audio.cmd e tente reconectar.'));}
    if(response.status===401)throw new Error(orbitText('A chave de áudio mudou. Rode Instalar-ORBIT.cmd outra vez.'));
    if(response.status===404)throw new Error(orbitText('O áudio do ORBIT precisa ser atualizado. Rode Instalar-ORBIT.cmd.'));
    let data={};
    try{data=await response.json();}catch{}
    if(!response.ok)throw new Error(orbitText(known[data.error]||'Não foi possível aplicar o equalizador.'));
    return data;
  }
  return {
    supported:valid,
    async status(key){const data=await call(key,'status');return {installed:Boolean(data.installed),linked:Boolean(data.linked)};},
    async apply(key,text){await call(key,'apply',text);}
  };
})();
