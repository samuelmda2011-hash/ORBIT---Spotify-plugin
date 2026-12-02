/* Canvas interpretations of the selected modes from the supplied visualizers. */
const OrbitVisualModes=(()=>{
  const tau=Math.PI*2;
  const color=(style,alpha,light=62,offset=0)=>'hsla('+((style.hue+offset+360)%360)+','+style.saturation+'%,'+light+'%,'+alpha+')';
  const response=(s,natural)=>s[s.focus==='auto'||!s.focus?natural:s.focus]||0;
  function glow(ctx,x,y,r,style,strength){
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color(style,strength));grad.addColorStop(1,color(style,0));
    ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  // The two radial modes share their frequency layout, and draw their own marks.
  const spokes=Array.from({length:64},(_,index)=>{
    const angle=index*tau/64-Math.PI/2;
    return {x:Math.cos(angle),y:Math.sin(angle),bin:Math.min(31,Math.floor(Math.min(index,64-index)))};
  });
  const dotAngles=Array.from({length:48},(_,index)=>{
    const angle=index*tau/48-Math.PI/2;
    return {x:Math.cos(angle),y:Math.sin(angle),bin:Math.floor(Math.min(index,48-index)*31/24)};
  });
  function halo(ctx,w,h,s,r){
    const attack=response(s,'drums'),first=r*(.347+attack*.012);
    ctx.save();
    ctx.translate(w/2,h/2);
    ctx.lineCap='round';
    for(let group=0;group<5;group++){
      ctx.beginPath();
      for(let i=0;i<spokes.length;i+=s.lite?2:1){
        const {x,y,bin}=spokes[i],value=s.bins[bin];
        if(Math.min(4,Math.floor(value*5))!==group)continue;
        const end=first+r*(.017+value*.114+attack*.048);
        ctx.moveTo(x*first,y*first);ctx.lineTo(x*end,y*end);
      }
      ctx.strokeStyle=color(s,.28+group*.155,54+group*6,group*5);
      ctx.lineWidth=1.2+group*.28+attack*.9;
      ctx.stroke();
    }
    ctx.restore();
  }
  function matrix(ctx,w,h,s,r){
    const beat=response(s,'drums');
    ctx.save();ctx.translate(w/2,h/2);
    for(let row=0;row<4;row++){
      for(let group=0;group<4;group++){
        ctx.beginPath();
        for(let i=0;i<dotAngles.length;i++){
          if(s.lite&&i%2)continue;
          const {x,y,bin}=dotAngles[i],value=s.bins[bin];
          const lit=Math.min(4,Math.floor(value*5))>row;
          const strength=lit?1+Math.min(2,Math.floor(value*3)):0;
          if(strength!==group)continue;
          const offset=r*(.31+row*.045+value*.012);
          const radius=Math.max(1.1,r*.0045)+group*.49+beat*(row+1)*.28;
          ctx.moveTo(x*offset+radius,y*offset);
          ctx.arc(x*offset,y*offset,radius,0,tau);
        }
        ctx.fillStyle=color(s,group===0?.24+row*.035:.45+group*.11+beat*.18,49+group*12,row*8+beat*24);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function orbits(ctx,w,h,s,r){
    ctx.save();ctx.translate(w/2,h/2);
    const paths=s.lite?2:3,lead=response(s,'melody');
    for(let i=0;i<paths;i++){
      const value=i===0?s.bass:s.bins[i*7+5];
      const major=r*(.326+i*.058+value*.020),minor=major*(1-i*.03-lead*(i+1)*.042);
      const angle=s.time*(i%2?-.63:.48)+i*2.17;
      ctx.beginPath();ctx.ellipse(0,0,major,minor,0,angle-.7,angle+tau-.7);
      ctx.strokeStyle=color(s,.30+value*.54,50+i*9,i*17);
      ctx.lineWidth=1+value*1.4;ctx.stroke();
      const x=Math.cos(angle)*major,y=Math.sin(angle)*minor;
      ctx.beginPath();ctx.arc(x,y,2.3+value*3.1+lead*2.3,0,tau);
      ctx.fillStyle=color(s,.68+value*.29,72+value*15,i*17);ctx.fill();
    }
    ctx.restore();
  }
  function waves(ctx,w,h,s){
    const lead=response(s,'melody');
    for(let line=0;line<3;line++){
      ctx.beginPath();
      for(let i=0;i<s.wave.length;i++){
        const x=i/(s.wave.length-1),envelope=Math.sin(Math.PI*x)**1.6;
        const y=h*(.5+(line-1)*.115)+s.wave[(i+line*7)%s.wave.length]*envelope*h*(.26-line*.043+lead*.14);
        if(i)ctx.lineTo(w*(.04+.92*x),y);else ctx.moveTo(w*.04,y);
      }
      ctx.strokeStyle=color(s,line===0?.94:.54,line===0?80:66,line*20-14+lead*38);
      ctx.lineWidth=line===0?2:1.3;ctx.stroke();
    }
  }
  const stars=Array.from({length:58},(_,i)=>{
    const y=1-2*(i+.5)/58,r=Math.sqrt(1-y*y),depth=.57+(i*.618%1)*.43;
    return [Math.cos(i*2.39996)*r*depth,y*depth,Math.sin(i*2.39996)*r*depth];
  });
  const links=stars.flatMap((point,i)=>stars.map((other,j)=>({j,d:Math.hypot(point[0]-other[0],point[1]-other[1],point[2]-other[2])}))
    .filter(edge=>edge.j!==i).sort((a,b)=>a.d-b.d).slice(0,4).map(edge=>[Math.min(i,edge.j),Math.max(i,edge.j)]))
    .filter(([a,b],index,edges)=>edges.findIndex(edge=>edge[0]===a&&edge[1]===b)===index);
  const xs=new Float32Array(stars.length),ys=new Float32Array(stars.length),depths=new Float32Array(stars.length);
  const edgeLevel=new Uint8Array(links.length);
  function neurons(ctx,w,h,s,radius){
    const impact=response(s,'drums'),r=radius*(.416+impact*.015);
    const yaw=s.time*1.13,pitch=s.time*.67;
    const c=Math.cos(yaw),sin=Math.sin(yaw),tilt=Math.sin(pitch)*.57;
    const cp=Math.cos(tilt),sp=Math.sin(tilt);
    for(let i=0;i<stars.length;i++){
      const [x,y,z]=stars[i],sector=s.bins[(i*7)%32];
      const xr=x*c+z*sin,zr=z*c-x*sin,yr=y*cp-zr*sp;
      const depth=1/(1.04-(y*sp+zr*cp)*.245);
      const reach=depth*r*(1+sector*.12);
      xs[i]=w/2+xr*reach;ys[i]=h/2+yr*reach;depths[i]=depth;
    }
    const hop=s.lite?2:1;
    for(let i=0;i<links.length;i+=hop){
      const [a,b]=links[i],tone=s.bins[(a*3+b)%32];
      edgeLevel[i]=Math.min(3,Math.floor((tone*.81+Math.max(0,depths[a]+depths[b]-1.7)*.22)*4));
    }
    ctx.lineCap='round';
    for(let level=0;level<4;level++){
      ctx.beginPath();
      for(let i=0;i<links.length;i+=hop){
        if(edgeLevel[i]!==level)continue;
        const [a,b]=links[i];
        ctx.moveTo(xs[a],ys[a]);ctx.lineTo(xs[b],ys[b]);
      }
      ctx.strokeStyle=color(s,.16+level*.165,51+level*8,level*13-12);
      ctx.lineWidth=.72+level*.28;ctx.stroke();
    }

    // A moving head and tail follow the connection. With silence there is no traffic.
    if(s.energy>.016||s.bass>.028||impact>.06){
      ctx.beginPath();
      for(let i=1;i<links.length;i+=s.lite?9:6){
        const [a,b]=links[i],strength=s.bins[(a*3+b)%32];
        const travel=(s.time*(.91+(i%5)*.08)+i*.381966)%1;
        const tail=Math.max(0,travel-.18-strength*.12);
        const dx=xs[b]-xs[a],dy=ys[b]-ys[a];
        ctx.moveTo(xs[a]+dx*tail,ys[a]+dy*tail);ctx.lineTo(xs[a]+dx*travel,ys[a]+dy*travel);
      }
      ctx.strokeStyle=color(s,Math.min(.95,.26+s.energy*.46+impact*.6),82,21);
      ctx.lineWidth=1.15+impact*1.65;ctx.stroke();
    }
    for(let level=0;level<3;level++){
      ctx.beginPath();
      for(let i=0;i<stars.length;i++){
        if(Math.min(2,Math.max(0,Math.floor((depths[i]-.72)*5)))!==level)continue;
        const value=s.bins[(i*7)%32],size=(1.15+level*.44+value*2.25)*depths[i];
        ctx.moveTo(xs[i]+size,ys[i]);ctx.arc(xs[i],ys[i],size,0,tau);
      }
      ctx.fillStyle=color(s,.48+level*.23,59+level*13,level*13);
      ctx.fill();
    }
  }
  function terrain(ctx,w,h,s){
    const weight=response(s,'bass');
    s.history.forEach((bins,j)=>{
      const depth=(j+1)/s.history.length,width=w*(.48+depth*.47),x0=(w-width)/2,y0=h*(.43+.43*depth**1.7);
      ctx.beginPath();
      for(let i=0;i<=48;i++){
        const x=i/48,band=x*(bins.length-1),left=Math.floor(band);
        const value=bins[left]+(bins[Math.min(left+1,bins.length-1)]-bins[left])*(band-left);
        const y=y0-value*Math.sin(Math.PI*x)**.65*h*(.15+depth*.17+weight*.10);
        if(i)ctx.lineTo(x0+x*width,y);else ctx.moveTo(x0,y);
      }
      ctx.strokeStyle=color(s,.16+depth*.75,46+depth*28,depth*37-17);ctx.lineWidth=.65+depth;ctx.stroke();
    });
  }
  function meters(ctx,w,h,s){
    const width=w*.33,height=width*.62,top=(h-height)/2;
    for(let side=0;side<2;side++){
      const x=w*(side===0?.07:.60),y=top,cx=x+width/2,cy=y+height*.96,r=height*.72;
      const grad=ctx.createLinearGradient(x,y,x,y+height);
      grad.addColorStop(0,color(s,.42,45,side*12));grad.addColorStop(.48,color(s,.79,65,side*12));grad.addColorStop(1,color(s,.38,35,side*12));
      ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,width,height,6);else ctx.rect(x,y,width,height);ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle=color(s,.63,72);ctx.stroke();
      for(let i=0;i<=24;i++){
        const angle=-2.3+1.46*i/24,edge=r*(i%6?.87:.8);
        ctx.beginPath();ctx.moveTo(cx+Math.cos(angle)*r,cy+Math.sin(angle)*r);
        ctx.lineTo(cx+Math.cos(angle)*edge,cy+Math.sin(angle)*edge);ctx.strokeStyle='#10151d';ctx.lineWidth=1;ctx.stroke();
      }
      const level=side===0?response(s,'bass'):s.energy,angle=-2.3+1.46*level;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(angle)*r*1.06,cy+Math.sin(angle)*r*1.06);
      ctx.strokeStyle='#f5fbff';ctx.lineWidth=1.75;ctx.stroke();
      ctx.fillStyle='#e6eff8';ctx.font='600 '+Math.max(8,width*.075)+'px system-ui';ctx.textAlign='center';
      ctx.fillText(side===0?(s.focus==='drums'?orbitText('PERCUSSÃO'):s.focus==='melody'?orbitText('MELODIA'):orbitText('GRAVES')):orbitText('NÍVEL'),cx,y+height*.78);
    }
  }
  function draw(ctx,w,h,mode,s){
    ctx.clearRect(0,0,w,h);
    const radius=Math.min(w,h);
    switch(mode){
      case 'waves':waves(ctx,w,h,s);break;
      case 'neurons':neurons(ctx,w,h,s,radius);break;
      case 'terrain':terrain(ctx,w,h,s);break;
      case 'hifi':meters(ctx,w,h,s);break;
      case 'art':glow(ctx,w/2,h/2,radius*(.47+response(s,'bass')*.11),s,.08+response(s,'bass')*.36);break;
      case 'halo':halo(ctx,w,h,s,radius);break;
      case 'dots':matrix(ctx,w,h,s,radius);break;
      case 'orbit':orbits(ctx,w,h,s,radius);break;
    }
  }
  return {draw,usesSignal:mode=>mode!=='cd'&&mode!=='vinyl'};
})();
