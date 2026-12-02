/* The installer selects the language for ORBIT's own interface. */
const OrbitLocale=(()=>{
  'use strict';
  const supported=['pt-BR','en-US','es-ES'];
  const locale=typeof ORBIT_INSTALL_LOCALE==='string'&&supported.includes(ORBIT_INSTALL_LOCALE)?
    ORBIT_INSTALL_LOCALE:'pt-BR';
  const column=supported.indexOf(locale)-1;
  const dictionary=typeof ORBIT_TRANSLATIONS==='object'?ORBIT_TRANSLATIONS:{};

  function text(value){
    if(column<0||typeof value!=='string')return value;
    const key=value.trim();
    if(!Object.hasOwn(dictionary,key))return value;
    const translation=dictionary[key][column];
    if(!translation)return value;
    const start=value.indexOf(key);
    return value.slice(0,start)+translation+value.slice(start+key.length);
  }

  function markup(root){
    if(column<0)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
      acceptNode(node){
        return node.parentElement?.closest('style,script')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
      }
    });
    while(walker.nextNode()){
      const node=walker.currentNode,translated=text(node.data);
      if(node.data!==translated)node.data=translated;
    }
    const attributes=['aria-label','title','placeholder','alt'];
    for(const element of root.querySelectorAll(attributes.map(name=>'['+name+']').join(','))){
      for(const name of attributes){
        const value=element.getAttribute(name);
        if(value!==null&&text(value)!==value)element.setAttribute(name,text(value));
      }
    }
  }

  return {locale,text,markup};
})();
const orbitText=OrbitLocale.text;
