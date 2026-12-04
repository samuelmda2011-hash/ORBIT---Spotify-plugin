/* Appearance preferences and the clickable ORBIT mark. */
const OrbitAppearance=(()=>{
  'use strict';
  const KEY='orbit:appearance:v1';
  const shapes={
    planet:'Planeta', eclipse:'Eclipse', gel:'Gel iridescente', spectrum:'Espectro',
    flare:'Erupção solar', halo:'Halo cromado', gem:'Cristal', pearl:'Pérola',
    vortex:'Vórtice', prism:'Prisma', bloom:'Flor de luz', pixel:'Pixel'
  };
  const shapeKeys=Object.keys(shapes);
  const palette={
    bg:['Fundo principal','#121212'], rail:['Barra lateral','#0d0d0d'], surface:['Cartões','#1a1a1a'],
    raised:['Superfícies elevadas','#222222'], control:['Controles','#2b2b2b'],
    ink:['Texto principal','#f5f5f5'], muted:['Texto secundário','#b8b8b8'],
    faint:['Texto discreto','#939393'], line:['Bordas','#434343'], player:['Barra do player','#181818'],
    search:['Campo de busca','#222222'], transport:['Botão de reprodução','#ffffff'],
    transportInk:['Ícone de reprodução','#121212'], good:['Indicadores positivos','#6fe3a0'],
    bad:['Indicadores de erro','#ff8a80'], hover:['Realce ao passar o mouse','#363636']
  };
  const surfaces={
    graphite:{},ink:{bg:'#0e0e16',rail:'#0a0a11',surface:'#171722',raised:'#1f1f2d',control:'#29293b'},
    copper:{bg:'#110f0d',rail:'#0c0a09',surface:'#1b1714',raised:'#241f1b',control:'#2f2823'},
    glass:{bg:'#0f1114',rail:'#191b1e',surface:'#1f2124',raised:'#25272a',control:'#2e3033'}
  };
  const classicPresets=[
    {id:'original',name:'Original',colors:{}},
    {id:'obsidian',name:'Obsidiana',colors:{bg:'#07090b',rail:'#0b0d10',surface:'#11151a',raised:'#1a2028',control:'#232a34',faint:'#8f9da9',line:'#2e3846',player:'#10151c'}},
    {id:'blue',name:'Noite azul',colors:{bg:'#0c1423',rail:'#10192c',surface:'#16213a',raised:'#1e2d49',control:'#263c58',ink:'#edf4ff',muted:'#b4c8e8',faint:'#9aaece',line:'#344f72',player:'#101e33',transport:'#b5d6ff'}},
    {id:'ember',name:'Brasa',colors:{bg:'#190f11',rail:'#1d1014',surface:'#2a181c',raised:'#382023',control:'#502b30',ink:'#fff0e6',muted:'#e3bcb2',faint:'#c59d96',line:'#643c3d',player:'#2a161a',transport:'#ffb891'}},
    {id:'forest',name:'Bosque',colors:{bg:'#0c1712',rail:'#0e1b14',surface:'#14271e',raised:'#20372b',control:'#2b4437',ink:'#eaf6e9',muted:'#bed7c2',faint:'#96b39d',line:'#355542',player:'#13241b',transport:'#c6efb8'}},
    {id:'lavender',name:'Lavanda',colors:{bg:'#161120',rail:'#1a1328',surface:'#231a33',raised:'#322347',control:'#422f58',ink:'#f5ebff',muted:'#d6c5e8',faint:'#b2a0c5',line:'#514265',player:'#221832',transport:'#ead2ff'}}
  ];
  const desktopPresets=[
    {id:'cyanotype',name:'Cianotipia',description:'Desenho técnico em azul da Prússia',material:'blueprint',accent:'#f6c58b',colors:{
      bg:'#0c1c30',rail:'#112238',surface:'#162d48',raised:'#213e57',control:'#2a4b63',
      ink:'#f2f5eb',muted:'#c2d2d6',faint:'#a7bcc8',line:'#3c6176',player:'#132a43',
      transport:'#f6c58b',transportInk:'#18273a',hover:'#335772'
    }},
    {id:'thermo',name:'Termograma',description:'Tinta violeta, coral e âmbar',material:'thermal',accent:'#ffa775',colors:{
      bg:'#191321',rail:'#211829',surface:'#2a1c34',raised:'#372441',control:'#492d50',
      ink:'#fbf1e8',muted:'#d9c3d6',faint:'#c2acc4',line:'#64425d',player:'#281b32',
      transport:'#ffa775',transportInk:'#2d1923',hover:'#52324e'
    }},
    {id:'folio',name:'Encarte',description:'Papel creme e tinta de ameixa',material:'paper',light:true,accent:'#673757',colors:{
      bg:'#eee4d2',rail:'#f4ead8',surface:'#fff5e3',raised:'#eaddc7',control:'#e2cfb6',
      ink:'#352735',muted:'#594855',faint:'#6d5863',line:'#c3aa92',player:'#f7ecda',
      transport:'#673757',transportInk:'#fff9ed',hover:'#e6d6c1',search:'#fff5e3',good:'#285742',
      bad:'#933844'
    }},
    {id:'lagoon',name:'Maré de Vidro',description:'Verde profundo e água gravada',material:'water',accent:'#a4e1cf',colors:{
      bg:'#101e22',rail:'#13272b',surface:'#193238',raised:'#22434a',control:'#2d555a',
      ink:'#edf7f0',muted:'#c2d9d1',faint:'#a1beb7',line:'#3d696b',player:'#183035',
      transport:'#a4e1cf',transportInk:'#122b2d',hover:'#345b5e'
    }},
    {id:'dunes',name:'Dunas Rosadas',description:'Arenito, rosa e vidro fosco',light:true,accent:'#913c51',colors:{
      bg:'#f1e2d9',rail:'#f7eee8',surface:'#fff5ec',raised:'#f2ddd4',control:'#e9c8c1',
      ink:'#2d2024',muted:'#67464d',faint:'#785a5c',line:'#d7afa7',player:'#fbede4',
      search:'#fff5ee',transport:'#352329',transportInk:'#fff5ee',hover:'#ebd2cb',good:'#265b47',bad:'#9e2c42'
    }},
    {id:'eclipse',name:'Eclipse',description:'Preto, azul profundo e âmbar',accent:'#f0b780',colors:{
      bg:'#0c0e16',rail:'#10111a',surface:'#161922',raised:'#1e2332',control:'#292f42',
      ink:'#f6f2ec',muted:'#c1c3d2',faint:'#a1a5bd',line:'#363d53',player:'#151822',
      transport:'#f0b780',transportInk:'#1d151b',hover:'#303548'
    }},
    {id:'onyx',name:'Onyx',description:'Grafite mineral',accent:'#e5e0d8',colors:{
      bg:'#020202',rail:'#0a0a0a',surface:'#101010',raised:'#191919',control:'#252525',
      ink:'#f4f1ec',muted:'#bcbab6',faint:'#a2a09d',line:'#353535',player:'#0d0d0d',
      transport:'#e5e0d8',transportInk:'#111111',hover:'#292929'
    }},
    {id:'candy-blue',name:'Candy Blue',description:'Azul glacê e branco frio',light:true,accent:'#235871',colors:{
      bg:'#dbeaf4',rail:'#e9f4fa',surface:'#eff8fc',raised:'#d4e7f1',control:'#b2d5e5',
      ink:'#142e3c',muted:'#375768',faint:'#476375',line:'#97b9cf',player:'#e5f2f8',
      search:'#f4faff',transport:'#b2d5e5',transportInk:'#102e3d',hover:'#c9e1ef',good:'#1d6456',bad:'#97334a'
    }},
    {id:'golden-hour',name:'Hora Dourada',description:'Campo pintado e títulos serifados',accent:'#ecc587',colors:{
      bg:'#141918',rail:'#181e1b',surface:'#202721',raised:'#2b342b',control:'#39463a',
      ink:'#faf0dc',muted:'#cdc8b2',faint:'#b1ae98',line:'#485443',player:'#1d2520',
      transport:'#f2d193',transportInk:'#22261c',hover:'#3b483c'
    }},
    {id:'pixel-grid',name:'Pixel Grid',description:'Planeta em pixels e verde-lima',accent:'#b6ff83',colors:{
      bg:'#111613',rail:'#161b17',surface:'#1b221d',raised:'#232d26',control:'#303c33',
      ink:'#eef8ec',muted:'#b5c9b6',faint:'#9fb5a1',line:'#44594a',player:'#1b251e',
      transport:'#b6ff83',transportInk:'#102011',hover:'#304236'
    }},
    {id:'cloudline',name:'Linha do Céu',description:'Nuvens pintadas sobre azul noturno',accent:'#a4d5fb',colors:{
      bg:'#111823',rail:'#141f2a',surface:'#1a2836',raised:'#233547',control:'#30465c',
      ink:'#f0f7fc',muted:'#bdccdd',faint:'#9db3c9',line:'#415872',player:'#182635',
      transport:'#a4d5fb',transportInk:'#102634',hover:'#304962'
    }}
  ];
  const range=(key,label,min,max,step,value,unit)=>({key,label,min,max,step,value,unit,type:'range'});
  const select=(key,label,options)=>({key,label,options,value:Object.keys(options)[0],type:'select'});
  const check=(key,label,value=true)=>({key,label,value,type:'checkbox'});
  const color=(key,label,value)=>({key,label,value,type:'color'});
  const groups={
    layout:[
      select('font','Família da fonte',{system:'Sistema',segoe:'Segoe UI',humanist:'Humanista',serif:'Serifada',mono:'Monoespaçada'}),
      range('textSize','Escala do texto',85,125,1,100,'%'),
      range('railSize','Largura da barra lateral',175,300,1,232,' px'),
      select('railMode','Navegação lateral',{normal:'Ícones e texto',icons:'Só ícones'}),
      select('dock','Posição do player',{floating:'Flutuante',wide:'Largura inteira',flush:'Encostado na base'}),
      range('dockSize','Altura do player',70,110,1,80,' px'),
      range('cardGap','Distância entre blocos',6,28,1,14,' px'),
      range('cardPad','Espaço dentro dos cartões',10,32,1,20,' px'),
      range('borderSize','Espessura das bordas',0,3,1,1,' px'),
      range('coverRadius','Cantos das capas',0,30,1,12,' px'),
      select('cardShape','Proporção dos cartões de coleção',{square:'Quadrada',wide:'Panorâmica',portrait:'Vertical'}),
      range('shadow','Sombra dos cartões',0,50,1,0,'%'),
      check('railLabels','Mostrar títulos das seções'),
      check('wordmark','Mostrar texto ORBIT'),
      check('version','Mostrar versão'),
      check('sessionClock','Mostrar relógio da sessão')
    ],
    window:[
      select('windowStyle','Botões da janela',{lines:'Linhas',plain:'Discretos',round:'Redondos',dots:'Coloridos'}),
      select('captionSide','Posição dos botões',{right:'Direita',left:'Esquerda'}),
      range('captionWidth','Largura dos botões',30,64,2,50,' px'),
      range('captionWeight','Espessura das linhas',2,6,1,3,' px'),
      color('captionMin','Cor de minimizar','#59dd84'),
      color('captionSize','Cor de maximizar e restaurar','#f3cd56'),
      color('captionClose','Cor de fechar','#ff6469'),
      select('captionFill','Superfície da barra',{dark:'Preta',theme:'Do tema',custom:'Cor própria'}),
      color('captionBg','Cor de fundo da barra','#0a0b0d')
    ],
    symbol:[
      select('logoMode','Troca de forma',{cycle:'Em sequência',shuffle:'Aleatória',fixed:'Forma fixa'}),
      select('form','Forma atual',{...shapes,custom:'Imagem própria'}),
      select('logoTint','Paleta do símbolo',{original:'De cada forma',accent:'Cor de destaque',custom:'Duas cores próprias'}),
      color('logoA','Primeira cor do símbolo','#72efff'),color('logoB','Segunda cor do símbolo','#ec9645'),
      select('logoMotion','Estilo do quique',{spring:'Mola',soft:'Suave',flip:'Giro curto'}),
      range('logoSize','Tamanho do símbolo',24,44,1,30,' px'),
      range('bounce','Altura do quique',0,20,1,10,' px'),
      range('bounceTime','Duração do quique',160,780,10,450,' ms'),
      range('logoGlow','Brilho do símbolo',0,100,1,32,'%')
    ],
    wallpaper:[
      range('wallpaperStrength','Intensidade do fundo',0,100,1,28,'%'),
      select('wallpaperFit','Enquadramento do fundo',{cover:'Preencher',contain:'Ajustar',repeat:'Repetir'})
    ],
    lyrics:[
      color('lyricsBg','Fundo das letras','#151817'),color('lyricsInk','Versos inativos','#a1a9a2'),
      color('lyricsActive','Verso em destaque','#ffffff'),range('lyricsSize','Tamanho dos versos',75,130,1,100,'%'),
      range('lyricsGap','Espaço entre versos',6,28,1,12,' px'),
      select('lyricsAlign','Alinhamento dos versos',{left:'Esquerda',center:'Centro',right:'Direita'}),
      check('lyricsAlbum','Usar cores da capa nas letras')
    ],
    player:[
      color('stageBg','Fundo do visualizador','#0b0e12'),range('stageSize','Escala do visualizador',70,115,1,100,'%'),
      range('stageLight','Brilho atrás do visualizador',0,100,1,100,'%'),
      range('avatarSize','Tamanho do avatar',150,420,5,290,' px'),
      color('mapDot','Brilho do mapa neural','#d9f99b')
    ],
    scenes:[
      color('introBg','Fundo da abertura','#000000'),color('introMark','Cor do cometa','#d9f99b'),
      range('cometSize','Escala do cometa',60,140,1,100,'%'),
      color('revealBg','Fundo da revelação','#000000'),color('revealInk','Texto da revelação','#f5f5f5'),
      range('revealArt','Tamanho da capa na revelação',120,360,5,260,' px'),
      range('revealLight','Intensidade do degradê da revelação',0,100,1,100,'%')
    ]
  };
  const defs=Object.values(groups).flat();
  const fonts={
    system:'system-ui,-apple-system,"Segoe UI",sans-serif',segoe:'"Segoe UI",system-ui,sans-serif',
    humanist:'"Trebuchet MS",Verdana,system-ui,sans-serif',serif:'Georgia,"Times New Roman",serif',
    mono:'"Cascadia Mono",Consolas,ui-monospace,monospace'
  };
  const layoutVars={
    textSize:['type-scale','ratio'],railSize:['rail-size','px'],dockSize:['dock-size','px'],
    cardGap:['gap','px'],cardPad:['pad','px'],borderSize:['border-size','px'],coverRadius:['cover-radius','px'],
    shadow:['card-shadow','pct'],lyricsGap:['lyrics-gap','px'],lyricsSize:['lyrics-size','ratio'],
    stageSize:['stage-size','ratio'],stageLight:['stage-light','ratio'],avatarSize:['avatar-size','px'],
    cometSize:['comet-size','ratio'],revealArt:['reveal-art','px'],revealLight:['reveal-light','pct'],
    logoSize:['mark-size','px'],logoGlow:['mark-glow','pct'],wallpaperStrength:['wallpaper-strength','pct']
  };
  const sharedVisual=[
    'accent','surface','density','radius','boldFocus','motion','motionBlur','lite','mode','speed','visualAuto',
    'visualFocus','visualRate','visualQuality','visualGain','visualSmooth','neuroEffects','pipSize',
    'pipGlow','pipTrack','pipCover','pipRate','introEnabled','introCorner','introDuration','introGlow',
    'introTrail','symbol','symbolData','avatar','aiPrimary','aiSecondary','revealDuration'
  ];
  // Positions correspond to the four-column material artwork.
  const materials={
    felt:'Feltro',
    fluted:'Vidro canelado',
    thermal:'Gradiente térmico',
    water:'Ondas na água',
    graphite:'Grafite salpicado',
    landscape:'Serra monocromática',
    blueprint:'Papel milimetrado',
    halftone:'Retícula de impressão',
    grain:'Degradê granulado',
    grass:'Relva',
    dither:'Trama de dois tons',
    paper:'Papel de fibra',
    contour:'Curvas de nível',
    clouds:'Céu de nuvens',
    mosaic:'Mosaico de pixels',
    lens:'Lente de vidro',
    stipple:'Pontilhismo',
    dots:'Grade de pontos',
    blur:'Paisagem desfocada',
    iridescence:'Anéis iridescentes',
    paint:'Pinceladas',
    ascii:'Campo ASCII'
  };
  const materialKeys=Object.keys(materials);
  const materialControl=select('material','Material do painel',{auto:'Do tema',plain:'Sem textura',...materials});
  const themeAccent=check('themeAccent','Usar a cor de destaque do tema');
  const specKeys=new Set([...defs.map(def=>def.key),'themeAccent','cssOn','material']);
  const isObject=value=>value&&typeof value==='object'&&!Array.isArray(value);
  const validColor=value=>typeof value==='string'&&/^#[\da-f]{6}$/i.test(value);
  const imageData=(value,max)=>typeof value==='string'&&value.length<=max&&/^data:image\/(png|webp|jpeg);base64,[\da-z+/=]+$/i.test(value)?value:'';
  const colorValue=(record,key,fallback)=>validColor(record[key])?record[key]:fallback;
  const colorVar=key=>key.replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase());
  const displayShape=key=>orbitText(shapes[key]||'Imagem própria');

  function safeCSS(source){
    if(typeof source!=='string'||source.length>20000)return null;
    const check=source.replace(/\/\*[\s\S]*?\*\//g,'');
    // Keep the sheet local to the extension. Paths and remote images go through the file pickers.
    if(/[\\]/.test(check)||/@\s*(?:import|font-face|namespace|document)\b|:host\b|::slotted\b|\b(?:url|src|image|(?:-webkit-)?image-set)\s*\(/i.test(check))return null;
    return source.trim();
  }
  function normalize(data,presets){
    const raw=isObject(data)?data:{},values=isObject(raw.values)?raw.values:{},colors=isObject(raw.colors)?raw.colors:{};
    const clean={values:{},colors:{},shapes:[],logo:imageData(raw.logo,200000),wallpaper:imageData(raw.wallpaper,550000),
      css:safeCSS(raw.css)||'',theme:presets.some(p=>p.id===raw.theme)?raw.theme:'original'};
    for(const key of Object.keys(palette))if(validColor(colors[key]))clean.colors[key]=colors[key];
    for(const def of defs){
      const value=values[def.key];
      if(def.type==='range'&&typeof value==='number'&&Number.isFinite(value))clean.values[def.key]=Math.min(def.max,Math.max(def.min,Math.round(value)));
      if(def.type==='select'&&typeof value==='string'&&Object.hasOwn(def.options,value))clean.values[def.key]=value;
      if(def.type==='checkbox'&&typeof value==='boolean')clean.values[def.key]=value;
      if(def.type==='color'&&validColor(value))clean.values[def.key]=value;
    }
    if(!clean.logo&&clean.values.form==='custom')delete clean.values.form;
    const available=clean.logo?[...shapeKeys,'custom']:shapeKeys;
    clean.shapes=Array.isArray(raw.shapes)?raw.shapes.filter((key,index,all)=>available.includes(key)&&all.indexOf(key)===index):[...available];
    if(!clean.shapes.length)clean.shapes=[...available];
    if(Object.hasOwn(materialControl.options,values.material))clean.values.material=values.material;
    if(typeof values.themeAccent==='boolean')clean.values.themeAccent=values.themeAccent;
    clean.values.cssOn=Boolean(clean.css&&values.cssOn===true);
    return clean;
  }

  function mount(app,{signal,preferences,commitPreferences,motion,notify,desktop}){
    const root=app.getRootNode(),studio=app.querySelector('.appearance-studio');
    const presets=desktop?[classicPresets[0],...desktopPresets,...classicPresets.slice(1)]:classicPresets;
    const mobileWindowStyle=select('windowStyle','Botões da janela',{plain:'Discretos',round:'Redondos',dots:'Coloridos'});
    const controls=desktop?[...defs,themeAccent,materialControl]:[...defs.filter(def=>!groups.window.includes(def)),mobileWindowStyle];
    if(desktop){
      const bar=app.querySelector('.native-titlebar');
      bar.removeAttribute('aria-hidden');
      bar.append(app.querySelector('.orbit-window-buttons'));
      studio.querySelector('[data-studio-tab=window]').hidden=false;
    }
    app.dataset.lookDesktop=String(desktop);
    const style=document.createElement('style');
    root.append(style);
    let look=normalize(OrbitCore.safeRead(KEY,null),presets),imageRun=0,wallpaperRun=0,themeRun=0,saveTimer;
    const find=selector=>studio.querySelector(selector);
    const nodes=selector=>[...studio.querySelectorAll(selector)];
    const logoButtons=[...app.querySelectorAll('[data-brand-button]')];
    const animation=new Map();
    let themeReveal;
    const cssEditor=find('.studio-css');
    function setProp(key,value){
      const current=app.style.getPropertyValue(key);
      if(value===undefined){if(current)app.style.removeProperty(key);}
      else if(value!==current)app.style.setProperty(key,value);
    }
    const report=message=>{find('.studio-status').textContent=orbitText(message);notify(orbitText(message));};
    const on=(target,event,fn)=>target.addEventListener(event,fn,{signal});
    const form=()=>look.values.form||'planet';
    function save(){
      clearTimeout(saveTimer);saveTimer=undefined;
      if(!OrbitCore.safeWrite(KEY,look)&&!signal.aborted)report('Não foi possível salvar a aparência.');
    }
    function saveSoon(){
      clearTimeout(saveTimer);
      saveTimer=setTimeout(save,140);
    }

    function control(def){
      const row=document.createElement('label');
      row.className='studio-field';
      const title=document.createElement('span');
      title.textContent=orbitText(def.label);
      row.append(title);
      const input=document.createElement(def.type==='select'?'select':'input');
      input.dataset.look=def.key;
      if(def.options){
        for(const [value,label] of Object.entries(def.options)){
          const option=document.createElement('option');
          option.value=value;option.textContent=orbitText(label);input.append(option);
        }
      }else input.type=def.type;
      if(def.type==='checkbox')input.className='settings-switch';
      if(def.type==='range'){
        for(const key of ['min','max','step'])input[key]=def[key];
        const value=document.createElement('output'),wrap=document.createElement('span');
        value.dataset.lookValue=def.key;wrap.className='settings-range';
        wrap.append(input,value);row.append(wrap);
      }else row.append(input);
      return row;
    }

    for(const [group,list] of Object.entries(groups)){
      if(group!=='window'||desktop)find('[data-studio-fields='+group+']').append(...list.map(control));
    }
    if(desktop)find('[data-studio-fields=colors]').after(control(themeAccent));
    else find('[data-studio-fields=layout]').append(control(mobileWindowStyle));
    for(const [key,[name]] of Object.entries(palette)){
      const row=document.createElement('div'),label=document.createElement('label');
      row.className='studio-color';
      label.className='studio-field';
      label.textContent=orbitText(name);
      const input=document.createElement('input');
      input.type='color';input.dataset.paint=key;
      label.append(input);
      const reset=document.createElement('button');
      reset.type='button';reset.className='studio-revert';reset.dataset.revertPaint=key;
      reset.textContent='↶';reset.title=orbitText('Restaurar cor')+' · '+orbitText(name);
      reset.setAttribute('aria-label',reset.title);
      row.append(label,reset);find('.studio-colors').append(row);
    }
    const gallery=find('.studio-presets');
    function placeMaterial(target,id){
      const index=materialKeys.indexOf(id);
      if(index<0){
        target.style.removeProperty('--material-position');
        return;
      }
      target.style.setProperty('--material-position',((index%4)*100/3)+'% '+(Math.floor(index/4)*20)+'%');
    }
    let materialPreview;
    let classics=gallery;
    if(desktop){
      const details=document.createElement('details'),summary=document.createElement('summary');
      summary.textContent=orbitText('Paletas clássicas');
      classics=document.createElement('div');classics.className='studio-presets';
      details.className='studio-classic';details.append(summary,classics);gallery.after(details);
      const field=control(materialControl);
      materialPreview=document.createElement('div');
      materialPreview.className='studio-material-preview';
      materialPreview.setAttribute('aria-hidden','true');
      details.after(field,materialPreview);
      details.open=classicPresets.slice(1).some(preset=>preset.id===look.theme);
    }
    for(const preset of presets){
      const button=document.createElement('button'),swatches=document.createElement('span');
      button.type='button';button.className='studio-preset';button.dataset.theme=preset.id;
      const featured=desktop&&(preset.id==='original'||preset.description);
      if(featured){
        const sample=document.createElement('span');
        sample.className='theme-preview';
        if(preset.material){
          sample.classList.add('material-swatch');
          placeMaterial(sample,preset.material);
        }
        sample.setAttribute('aria-hidden','true');
        sample.style.setProperty('--preview-bg',colorValue(preset.colors,'bg',palette.bg[1]));
        sample.style.setProperty('--preview-surface',colorValue(preset.colors,'surface',palette.surface[1]));
        sample.style.setProperty('--preview-ink',colorValue(preset.colors,'ink',palette.ink[1]));
        sample.style.setProperty('--preview-accent',preset.accent||'#d9f99b');
        const chip=document.createElement('span');chip.className='theme-preview-album';
        sample.append(chip);
        const name=document.createElement('strong');name.textContent=orbitText(preset.name);
        const description=document.createElement('span');description.className='theme-description';
        description.textContent=orbitText(preset.description||'O visual padrão do ORBIT');
        button.classList.add('studio-theme-card');
        button.append(sample,name,description);gallery.append(button);
        continue;
      }
      swatches.className='studio-preset-palette';
      swatches.setAttribute('aria-hidden','true');
      for(const key of ['bg','surface','control','transport']){
        const chip=document.createElement('i');
        chip.style.background=colorValue(preset.colors,key,palette[key][1]);swatches.append(chip);
      }
      button.append(swatches,orbitText(preset.name));classics.append(button);
    }
    for(const key of [...shapeKeys,'custom']){
      const button=document.createElement('button');
      button.type='button';button.className='studio-shape';button.dataset.shapePick=key;button.dataset.shape=key;
      const mark=document.createElement('span'),art=document.createElement('span'),name=document.createElement('span');
      mark.className='brand-mark';mark.setAttribute('aria-hidden','true');art.className='mark-art';mark.append(art);
      name.textContent=displayShape(key);
      const used=document.createElement('span');used.className='studio-shape-check';used.textContent='✓';used.setAttribute('aria-hidden','true');
      button.append(mark,name,used);find('.studio-shapes').append(button);
    }
    function styleSymbol(){
      const key=form(),gallery=find('[data-shape-pick=custom]');
      for(const button of logoButtons){
        button.dataset.shape=key;
        const label=orbitText(button.classList.contains('studio-logo-button')?'Experimentar símbolo do ORBIT':'Mudar símbolo do ORBIT')+' · '+displayShape(key);
        button.setAttribute('aria-label',label);
        button.title=label;
      }
      for(const target of [...logoButtons,gallery]){
        const mark=target.querySelector('.mark-art');
        if(look.logo&&(target===gallery||key==='custom')){
          const image=mark.querySelector('img')||document.createElement('img');
          image.alt='';if(image.getAttribute('src')!==look.logo)image.src=look.logo;
          if(!mark.contains(image))mark.append(image);
        }else if(mark.firstChild)mark.replaceChildren();
      }
      gallery.hidden=!look.logo;
      find('[data-look=form] option[value=custom]').hidden=!look.logo;
      find('[data-brand-name]').textContent=displayShape(key);
    }

    function refresh(){
      const v=look.values,surface=preferences().surface;
      const theme=presets.find(item=>item.id===look.theme);
      const paints={...theme.colors,...look.colors};
      app.dataset.lookTheme=theme.id;
      if(desktop){
        app.dataset.captionSide=v.captionSide||'right';
        app.dataset.captionFill=v.captionFill||'dark';
        setProp('--caption-width',(v.captionWidth??50)+'px');
        setProp('--caption-weight',(v.captionWeight??3)+'px');
        find('[data-look=captionBg]').disabled=v.captionFill!=='custom';
        find('[data-look=captionWeight]').disabled=(v.windowStyle||'lines')!=='lines';
        const choice=v.material||'auto';
        const material=choice==='auto'?theme.material:choice;
        app.dataset.lookMaterial=materialKeys.includes(material)?material:choice==='plain'?'plain':'theme';
        placeMaterial(app,material);
        materialPreview.classList.toggle('material-swatch',materialKeys.includes(material));
        materialPreview.dataset.plain=String(choice==='plain');
      }
      app.dataset.lookLight=String(Boolean(theme.light));
      const accent=v.themeAccent!==false?theme.accent:undefined;
      app.dataset.lookThemeAccent=String(Boolean(accent));
      setProp('--look-theme-accent',accent);
      setProp('--look-theme-accent-ink',accent?(theme.light?'#ffffff':'#101610'):undefined);
      for(const key of Object.keys(palette))setProp('--look-'+colorVar(key),paints[key]);
      for(const [key,[name,unit]] of Object.entries(layoutVars)){
        const value=v[key];
        setProp('--look-'+name,value===undefined?undefined:
          unit==='ratio'?String(value/100):value+(unit==='pct'?'%':'px'));
      }
      for(const def of defs.filter(def=>def.type==='color'))setProp('--look-'+colorVar(def.key),v[def.key]);
      setProp('--look-font',v.font?fonts[v.font]:undefined);
      setProp('--look-lyrics-align',v.lyricsAlign);setProp('--look-wallpaper',look.wallpaper?'url("'+look.wallpaper+'")':undefined);
      app.dataset.lookBg=String(Boolean(paints.bg));
      app.dataset.lookTextSize=String(v.textSize!==undefined);
      app.dataset.lookCoverRadius=String(v.coverRadius!==undefined);
      app.dataset.lookStageSize=String(v.stageSize!==undefined);
      app.dataset.lookRevealArt=String(v.revealArt!==undefined);
      app.dataset.lookRevealLight=String(v.revealLight!==undefined);
      app.dataset.lookRail=v.railMode||'normal';app.dataset.windowStyle=v.windowStyle||(desktop?'lines':'plain');app.dataset.lookDock=v.dock||'floating';
      app.dataset.lookCard=v.cardShape||'square';app.dataset.lookTint=v.logoTint||'original';
      app.dataset.lookWallpaper=look.wallpaper?v.wallpaperFit||'cover':'off';
      for(const [key,name] of [['wordmark','Wordmark'],['railLabels','RailLabels'],['version','Version'],['sessionClock','Clock'],['lyricsAlbum','LyricsAlbum']]){
        app.dataset['look'+name]=String(v[key]!==false);
      }
      const applied=v.cssOn?look.css:'';
      if(style.textContent!==applied)style.textContent=applied;
      for(const input of nodes('[data-paint]')){
        const key=input.dataset.paint;
        if(root.activeElement!==input)input.value=paints[key]||surfaces[surface]?.[key]||palette[key][1];
      }
      for(const button of nodes('[data-revert-paint]'))button.disabled=!Object.hasOwn(look.colors,button.dataset.revertPaint);
      const number=new Intl.NumberFormat(OrbitLocale.locale);
      for(const def of controls){
        const input=find('[data-look='+def.key+']'),value=v[def.key]??def.value;
        if(def.type==='checkbox')input.checked=value;
        else if(root.activeElement!==input)input.value=value;
        if(def.type==='range')find('[data-look-value='+def.key+']').value=number.format(value)+def.unit;
      }
      if(desktop)find('[data-look=themeAccent]').disabled=!theme.accent;
      find('[data-look=cssOn]').checked=v.cssOn===true;
      find('[data-look=cssOn]').disabled=!look.css;
      for(const button of nodes('[data-theme]'))button.setAttribute('aria-pressed',String(button.dataset.theme===look.theme));
      for(const button of nodes('[data-shape-pick]'))button.setAttribute('aria-pressed',String(look.shapes.includes(button.dataset.shapePick)));
      find('[data-studio-action=remove-logo]').hidden=!look.logo;
      find('[data-studio-action=remove-wallpaper]').hidden=!look.wallpaper;
      styleSymbol();
      if(!motion())stopBounce();
      if(!motion()||preferences().lite)themeReveal?.cancel();
    }

    function stopBounce(){
      for(const run of animation.values())run.cancel();
      animation.clear();
    }

    function bounce(button){
      const mark=button.querySelector('.brand-mark'),height=look.values.bounce??10;
      if(!motion()||!height||typeof mark.animate!=='function')return;
      const previous=animation.get(button),style=look.values.logoMotion||'spring';
      const start=previous?getComputedStyle(mark).transform:'none';
      previous?.cancel();
      const turn=style==='flip'?30:style==='soft'?0:9;
      const land=style==='soft'?0:height*.18;
      const frames=[
        {transform:start,opacity:.9,offset:0,easing:'cubic-bezier(.2,.75,.45,1)'},
        {transform:'translateY(2px) scale(1.11,.82)',opacity:1,offset:.11,easing:'cubic-bezier(.1,.56,.32,1)'},
        {transform:'translateY(-'+height+'px) rotate(-'+turn+'deg) scale(.94,1.07)',offset:.43,easing:'cubic-bezier(.61,.01,.9,.55)'},
        {transform:'translateY(1px) scale(1.08,.89)',offset:.72,easing:'cubic-bezier(.2,.66,.34,1)'},
        {transform:'translateY(-'+land+'px) scale(1,1.025)',offset:.86,easing:'ease-in'},
        {transform:'none',offset:1}
      ];
      const strength=desktop?OrbitComfort.blurRadius(preferences()):0;
      if(strength){
        // The trail switches sides as the mark reverses direction, then settles sharp.
        const trail=[0,-.35,0,-.85,.35,0];
        for(let i=0;i<frames.length;i++)frames[i].filter=OrbitComfort.trailFilter(0,strength*trail[i]);
      }
      const run=mark.animate(frames,{duration:look.values.bounceTime??450});
      animation.set(button,run);
      run.onfinish=()=>{if(animation.get(button)===run)animation.delete(button);};
    }
    function cycle(button){
      const mode=look.values.logoMode||'cycle',current=form(),list=look.shapes;
      let next=current;
      if(mode==='cycle')next=list[(list.indexOf(current)+1)%list.length];
      if(mode==='shuffle'){
        const others=list.filter(key=>key!==current);
        if(others.length)next=others[Math.floor(Math.random()*others.length)];
      }
      if(next!==current){
        look.values.form=next;styleSymbol();saveSoon();
        find('[data-look=form]').value=next;
      }
      bounce(button);
    }

    function exportTheme(){
      const all=preferences(),visual=Object.fromEntries(sharedVisual.map(key=>[key,all[key]]));
      const file=new Blob([JSON.stringify({format:'orbit-appearance',version:1,studio:look,visual},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(file),download=document.createElement('a');
      download.href=url;download.download='ORBIT-aparencia.json';studio.append(download);download.click();download.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      report('Aparência exportada.');
    }
    async function loadFile(kind,file){
      const run=kind==='logo'?++imageRun:kind==='wallpaper'?++wallpaperRun:++themeRun;
      try{
        if(kind==='theme'){
          if(file.size>1200000)throw new Error(orbitText('O arquivo de aparência é grande demais.'));
          const data=JSON.parse(await file.text());
          if(data?.format!=='orbit-appearance'||data.version!==1||!isObject(data.studio))throw new Error(orbitText('Escolha um JSON de aparência do ORBIT.'));
          if(signal.aborted||run!==themeRun)return;
          ++imageRun;++wallpaperRun;
          look=normalize(data.studio,presets);
          const visual=isObject(data.visual)?data.visual:{};
          commitPreferences(Object.fromEntries(sharedVisual.filter(key=>Object.hasOwn(visual,key)).map(key=>[key,visual[key]])));
          cssEditor.value=look.css;
          report('Aparência importada.');
        }else{
          const result=kind==='logo'?await OrbitAssets.prepareSymbol(file):await OrbitAssets.prepareWallpaper(file);
          if(signal.aborted||run!==(kind==='logo'?imageRun:wallpaperRun))return;
          const accepted=imageData(result,kind==='logo'?200000:550000);
          if(!accepted)throw new Error(orbitText('A imagem preparada ficou grande demais.'));
          look[kind]=accepted;
          if(kind==='logo'){
            if(!look.shapes.includes('custom'))look.shapes.push('custom');
            look.values.form='custom';
          }
          report(kind==='logo'?'Imagem do símbolo aplicada.':'Papel de parede aplicado.');
        }
        refresh();save();
      }catch(error){
        if(!signal.aborted&&run===(kind==='logo'?imageRun:kind==='wallpaper'?wallpaperRun:themeRun)){
          report(error instanceof SyntaxError?'Escolha um JSON de aparência do ORBIT.':error.message);
        }
      }
    }

    for(const button of logoButtons)on(button,'click',()=>cycle(button));
    on(studio,'click',event=>{
      const button=event.target.closest('button');
      if(!button||button.disabled)return;
      const {studioTab,theme,revertPaint,shapePick,studioAction}=button.dataset;
      if(studioTab){
        for(const tab of nodes('[data-studio-tab]'))tab.setAttribute('aria-pressed',String(tab===button));
        for(const panel of nodes('[data-studio-panel]'))panel.hidden=panel.dataset.studioPanel!==studioTab;
        return;
      }
      const themeChanged=theme&&look.theme!==theme;
      if(theme)look.theme=theme;
      else if(revertPaint)delete look.colors[revertPaint];
      else if(shapePick){
        if(look.shapes.includes(shapePick)){
          if(look.shapes.length===1){report('Mantenha pelo menos uma forma na rotação.');return;}
          look.shapes=look.shapes.filter(key=>key!==shapePick);
        }else look.shapes.push(shapePick);
      }else if(studioAction==='remove-logo'){
        ++imageRun;look.logo='';look.shapes=look.shapes.filter(key=>key!=='custom');
        if(!look.shapes.length)look.shapes=['planet'];
        if(form()==='custom')look.values.form='planet';
      }else if(studioAction==='remove-wallpaper'){++wallpaperRun;look.wallpaper='';}
      else if(studioAction==='apply-css'){
        const code=safeCSS(cssEditor.value);
        if(code===null){report('Use CSS local sem referências externas.');return;}
        look.css=code;look.values.cssOn=Boolean(code);report('CSS atualizado.');
      }else if(studioAction==='export'){
        exportTheme();return;
      }else if(studioAction==='reset'){
        if(!window.confirm(orbitText('Restaurar as configurações visuais do ORBIT?')))return;
        ++imageRun;++wallpaperRun;++themeRun;
        look=normalize(null,presets);cssEditor.value='';
        const defaults=OrbitCore.normalizeSettings(null,matchMedia('(prefers-reduced-motion: reduce)').matches);
        commitPreferences(Object.fromEntries(sharedVisual.map(key=>[key,defaults[key]])));
        report('Aparência original restaurada.');
      }else return;
      refresh();save();
      if(themeChanged&&motion()&&!preferences().lite){
        const preview=button.querySelector('.theme-preview');
        themeReveal?.cancel();
        themeReveal=preview?.animate?.(
          [{clipPath:'inset(0 11% 0 0 round 8px)',opacity:.65},{clipPath:'inset(0 0% 0 0 round 8px)',opacity:1}],
          {duration:230,easing:'cubic-bezier(.2,.75,.4,1)'}
        );
      }
    });
    on(studio,'input',event=>{
      const input=event.target,key=input.dataset.look,paint=input.dataset.paint;
      if(paint&&Object.hasOwn(palette,paint)&&validColor(input.value))look.colors[paint]=input.value;
      else if(specKeys.has(key)){
        look.values[key]=input.type==='checkbox'?input.checked:input.type==='range'?Number(input.value):input.value;
        if(key==='logoA'||key==='logoB')look.values.logoTint='custom';
      }
      else return;
      refresh();
    });
    on(studio,'change',event=>{
      const input=event.target;
      if(input.dataset.look||input.dataset.paint)save();
      else if(input.dataset.studioFile&&input.files?.[0]){
        const file=input.files[0];input.value='';loadFile(input.dataset.studioFile,file);
      }
    });
    on(document,'keydown',event=>{
      if(event.altKey&&event.shiftKey&&event.code==='Backspace'&&look.values.cssOn){
        event.preventDefault();look.values.cssOn=false;refresh();save();report('CSS personalizado desligado.');
      }
    });
    on(window,'pagehide',()=>{if(saveTimer!==undefined)save();});
    signal.addEventListener('abort',()=>{
      stopBounce();
      themeReveal?.cancel();
      if(saveTimer!==undefined)save();
    },{once:true});
    cssEditor.value=look.css;
    refresh();
    return {sync:refresh,stopBounce};
  }
  return {mount};
})();
