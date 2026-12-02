/* Imported symbols are decoded to a small PNG; SVG source is never inserted into the page. */
const OrbitAssets=(()=>{
  const tags=new Set(['svg','g','path','circle','ellipse','rect','polygon','polyline','line','defs','linearGradient','radialGradient','stop','clipPath']);
  const attrs=new Set(['xmlns','viewBox','width','height','d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','fill-opacity','stroke-opacity','transform','cx','cy','r','rx','ry','x','y','x1','x2','y1','y2','points','offset','stop-color','stop-opacity','gradientUnits','gradientTransform','id','clip-path','fill-rule']);
  function sanitizeSVG(source){if(source.length>500000||/<!DOCTYPE|<!ENTITY/i.test(source))throw new Error(orbitText('SVG grande ou com conteúdo incompatível.'));const doc=new DOMParser().parseFromString(source,'image/svg+xml');if(doc.querySelector('parsererror')||doc.documentElement.localName!=='svg')throw new Error(orbitText('SVG inválido.'));
    for(const el of [...doc.querySelectorAll('*')]){if(!tags.has(el.localName)){el.remove();continue;}for(const a of [...el.attributes]){if(!attrs.has(a.name)||/[<>]/.test(a.value)||(/url\s*\(/i.test(a.value)&&!/^url\(#[\w-]+\)$/.test(a.value))||/(?:javascript:|data:|https?:|@import|expression\s*\()/i.test(a.value))el.removeAttribute(a.name);}}
    const root=doc.documentElement;root.setAttribute('xmlns','http://www.w3.org/2000/svg');root.setAttribute('width','512');root.setAttribute('height','512');if(!root.hasAttribute('viewBox'))root.setAttribute('viewBox','0 0 512 512');return new XMLSerializer().serializeToString(root);
  }
  function fileURL(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(new Error(orbitText('Não foi possível ler o arquivo.')));r.readAsDataURL(file);});}
  async function prepareSymbol(file){if(file.size>4000000)throw new Error(orbitText('Use uma imagem de até 4 MB.'));const svg=file.type==='image/svg+xml'||/\.svg$/i.test(file.name);if(!svg&&!/^image\/(png|jpeg|webp)$/.test(file.type))throw new Error(orbitText('Escolha PNG, JPG, WebP ou SVG.'));const src=svg?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sanitizeSVG(await file.text())):await fileURL(file);return raster(src,true);}
  async function prepareCover(file){if(file.size>8000000||!/^image\/(png|jpeg|webp)$/.test(file.type))throw new Error(orbitText('Escolha uma capa PNG, JPG ou WebP de até 8 MB.'));return raster(await fileURL(file),false);}
  function raster(src,trim){return new Promise((resolve,reject)=>{const img=new Image(),timeout=setTimeout(()=>reject(new Error(orbitText('A imagem demorou para abrir.'))),6000);img.onload=()=>{clearTimeout(timeout);try{const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');if(!ctx)throw new Error(orbitText('Seu navegador não oferece preparação de imagem.'));const fit=Math.min(256/img.width,256/img.height);ctx.drawImage(img,(256-img.width*fit)/2,(256-img.height*fit)/2,img.width*fit,img.height*fit);let x=0,y=0,w=256,h=256;if(trim){const pixels=ctx.getImageData(0,0,256,256).data;let minX=256,minY=256,maxX=0,maxY=0;for(let j=0;j<256;j++)for(let i=0;i<256;i++)if(pixels[(j*256+i)*4+3]>20){minX=Math.min(minX,i);minY=Math.min(minY,j);maxX=Math.max(maxX,i);maxY=Math.max(maxY,j);}if(minX===256)throw new Error(orbitText('A imagem está transparente.'));x=minX;y=minY;w=maxX-minX+1;h=maxY-minY+1;}
      const out=document.createElement('canvas');out.width=out.height=192;const o=out.getContext('2d');const scale=(trim?148:192)/Math.max(w,h);o.drawImage(c,x,y,w,h,(192-w*scale)/2,(192-h*scale)/2,w*scale,h*scale);resolve(out.toDataURL('image/png'));}catch(e){reject(e);}};img.onerror=()=>{clearTimeout(timeout);reject(new Error(orbitText('Esse arquivo não pôde ser convertido.')));};img.src=src;});}
  async function prepareWallpaper(file){
    if(file.size>8000000||!/^image\/(png|jpeg|webp)$/.test(file.type)){
      throw new Error(orbitText('Escolha um fundo PNG, JPG ou WebP de até 8 MB.'));
    }
    const src=await fileURL(file),image=new Image();
    image.src=src;
    try{await image.decode();}
    catch{throw new Error(orbitText('Esse arquivo não pôde ser convertido.'));}
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,1280/Math.max(image.naturalWidth,image.naturalHeight));
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    const context=canvas.getContext('2d');
    if(!context)throw new Error(orbitText('Seu navegador não oferece preparação de imagem.'));
    context.drawImage(image,0,0,canvas.width,canvas.height);
    return canvas.toDataURL('image/webp',.80);
  }
  async function palette(src,fallback){return new Promise(resolve=>{const img=new Image();const timer=setTimeout(()=>resolve([fallback,'#a992e8','#ef9970']),1800);img.crossOrigin='anonymous';img.onload=()=>{clearTimeout(timer);try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.drawImage(img,0,0,24,24);const p=x.getImageData(0,0,24,24).data,bins=new Map();for(let i=0;i<p.length;i+=4){const r=Math.round(p[i]/48)*48,g=Math.round(p[i+1]/48)*48,b=Math.round(p[i+2]/48)*48;if(Math.max(r,g,b)-Math.min(r,g,b)<25||r+g+b<100)continue;const key=[r,g,b].map(n=>Math.min(255,n).toString(16).padStart(2,'0')).join('');bins.set(key,(bins.get(key)||0)+1);}const colors=[...bins].sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>'#'+x[0]);resolve(colors.length===3?colors:[fallback,'#a992e8','#ef9970']);}catch(_){resolve([fallback,'#a992e8','#ef9970']);}};img.onerror=()=>{clearTimeout(timer);resolve([fallback,'#a992e8','#ef9970']);};img.src=src;});}
  return {sanitizeSVG,prepareSymbol,prepareCover,prepareWallpaper,palette};
})();
