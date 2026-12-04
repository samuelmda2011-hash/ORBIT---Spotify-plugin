/* Neuro·Som effects on top of the live recommendation graph. */
const OrbitNeuroGraph=(()=>{
  const PALETTE=['#83b6ff','#a499ff','#72e0cf','#f9ae89','#d88aea','#8cbdee','#68c8ed','#f299ba'];
  const ANGLES=[-2.7,-.45,-1.97,-1.16,2.93,.22,-3.11,-.02,-2.38,-.77,2.45,.69];
  const TAU=2*Math.PI;
  const ROOT={x:0,y:0};
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const step=(p,angle,length)=>({x:p.x+Math.cos(angle)*length,y:p.y+Math.sin(angle)*length});
  const blend=(a,b,p)=>({x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p});
  const colorFor=key=>PALETTE[Math.floor(seeded(key||'map')()*PALETTE.length)];
  const quiet=track=>track.feedback==='skip'||track.feedback==='known'||track.feedback==='later';

  function seeded(key){
    let state=2166136261;
    for(const ch of key)state=Math.imul(state^ch.charCodeAt(0),16777619);
    return ()=>{
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      return state/4294967296;
    };
  }
  function filament(origin,angle,length,steps,random){
    const points=[origin];
    let heading=angle;
    for(let index=1;index<=steps;index++){
      heading+=(angle-heading)*.45+(random()-.5)*.3;
      points.push(step(points.at(-1),heading,length/steps*(.78+random()*.44)));
    }
    return points;
  }
  function twigs(path,angle,random,density){
    const offshoots=[];
    for(let i=2;i<path.length-1;i+=density){
      const side=Math.floor((i-2)/density)%2===0?1:-1;
      const fork=angle+side*(.44+random()*.42);
      const length=(path.length-i)*4+8+random()*19;
      const twig=filament(path[i],fork,length,4,random);
      offshoots.push(twig);
      if(length>33)offshoots.push(filament(twig[2],fork+.6,12+random()*12,3,random));
    }
    return offshoots;
  }
  const axon=[ROOT,...Array.from({length:39},(_,i)=>({x:Math.sin(i*.12)*22+Math.sin(i*.047+1)*30,y:14+i*8.1}))];
  const axonTip=axon.at(-1);
  const rootlets=twigs(axon.slice(-14),Math.PI/2,seeded('axon'),3);
  const OPENING=2600,GROWTH=890;

  function topology(tastes,tracks){
    const active=tastes.filter(taste=>!taste.avoid);
    return active.map((taste,index)=>{
      const random=seeded(taste.id);
      const angle=active.length<=ANGLES.length?ANGLES[index]:-Math.PI/2+index*TAU/active.length;
      const radius=118+(index%4)*13+(index<2?20:0)+(active.length>12&&index%2?22:0);
      const path=filament(ROOT,angle,radius,12,random);
      const anchor=path.at(-1);
      const tracksForTaste=tracks.filter(track=>track.taste===taste.id).reverse();
      const songs=tracksForTaste.map((track,slot)=>{
        const rng=seeded(track.uri);
        const angleOffset=(slot%7-3)*.265+(Math.floor(slot/7)%2)*.12;
        const heading=angle+angleOffset;
        const length=Math.min(165,51+Math.floor(slot/7)*13+slot%3*15+rng()*13);
        const branch=filament(anchor,heading,length,6,rng);
        const tip=branch.at(-1);
        const buds=track.feedback==='like'?[-.75,0,.75].map((offset,i)=>filament(tip,heading+offset,13+i*4,3,rng)):[];
        return {track,path:branch,twigs:twigs(branch,heading,rng,4),buds,tip};
      });
      const tendrils=twigs(path,angle,random,3);
      return {taste,anchor,path,twigs:tendrils,songs,color:colorFor(taste.id),depth:.35+random()*.56,
        spines:tendrils.map(twig=>twig.at(-1))};
    });
  }

  function mount({canvas,tooltip,signal,motion,lite,mapTone,onSelect}){
    const sprouts=new Map();
    let hotLink=null,links=[],branches=[],selected='',focused='',hits=[],active=false,frame=0,lastFrame=0,size=null,context;
    let zoom=1,cameraZoom=1,pan=ROOT,pointer=null,drag=null;
    let cursor=null,cameraPan=ROOT,openingStart=null,seenOpening=false;
    const pointers=new Map();
    let pinch=null,likedCount=0;
    const listen=(target,event,handler,options)=>target.addEventListener(event,handler,{signal,...options});

    function schedule(){
      if(active&&!frame&&!signal.aborted&&!document.hidden)frame=requestAnimationFrame(draw);
    }
    function burst(keys){
      if(!motion())return;
      const start=performance.now();
      keys.slice(0,32).forEach((key,index)=>sprouts.set(key,start+Math.min(index,7)*90));
      schedule();
    }
    function progress(key,now){
      if(!motion()||!sprouts.has(key))return 1;
      const time=clamp((now-sprouts.get(key))/GROWTH,0,1);
      return time*time*(3-2*time);
    }
    function impulse(path,key,now,tone,opacity,small=false){
      const started=sprouts.get(key);
      if(started===undefined||now<started)return;
      const phase=clamp((now-started)/GROWTH,0,1);
      const fraction=Math.min(1,phase*1.45)*(path.length-1);
      const index=Math.floor(fraction);
      const point=blend(path[index],path[Math.min(index+1,path.length-1)],fraction-index);
      const fade=opacity*(1-phase);
      if(!small)halo(point,13,tone,fade*.75);
      dot(point,small?2.7:3.9,'#f4fbff',fade);
      if(phase>.69)ring(path.at(-1),6+(phase-.69)*61,tone,fade);
    }
    function stroke(points,tone,alpha,width,end=1){
      if(end<=0)return;
      const count=(points.length-1)*end,complete=Math.floor(count);
      context.beginPath();
      context.moveTo(points[0].x,points[0].y);
      for(let i=1;i<=complete;i++)context.lineTo(points[i].x,points[i].y);
      if(complete<points.length-1){
        const p=blend(points[complete],points[complete+1],count-complete);
        context.lineTo(p.x,p.y);
      }
      context.globalAlpha=alpha;
      context.strokeStyle=tone;
      context.lineWidth=width;
      context.stroke();
    }
    function filamentGlow(path,tone,alpha,width,amount,glow=true){
      if(glow){
        stroke(path,tone,alpha*.08,width*5,amount);
        stroke(path,tone,alpha*.18,width*2.5,amount);
      }
      stroke(path,tone,alpha,width,amount);
    }
    function dot(p,r,tone,alpha){
      context.globalAlpha=alpha;
      context.fillStyle=tone;
      context.beginPath();
      context.arc(p.x,p.y,r,0,TAU);
      context.fill();
    }
    function halo(p,r,tone,alpha){
      const light=context.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
      light.addColorStop(0,tone);
      light.addColorStop(1,'transparent');
      dot(p,r,light,alpha);
    }
    function ring(p,r,tone,alpha){
      context.globalAlpha=alpha;
      context.strokeStyle=tone;
      context.lineWidth=1.1;
      context.beginPath();
      context.arc(p.x,p.y,r,0,TAU);
      context.stroke();
    }
    function pulse(p,tone,alpha,phase){
      const radius=7+Math.sin(phase)*2;
      halo(p,radius*2.8,tone,.39*alpha);
      ring(p,radius,tone,.95*alpha);
      dot(p,radius*.49,'#f2f8ff',alpha);
    }
    function smooth(pts){
      const out=[pts[0]];
      for(let i=1;i<pts.length-1;i++){
        const a=pts[i],b=pts[i+1],m=blend(a,b,.5),p=i===1?pts[0]:blend(pts[i-1],a,.5);
        for(let k=1;k<=6;k++){const t=k/6,u=1-t;out.push({x:u*u*p.x+2*u*t*a.x+t*t*m.x,y:u*u*p.y+2*u*t*a.y+t*t*m.y});}
      }
      out.push(pts.at(-1));
      return out;
    }
    function flare(p,angle,len,tone,alpha){
      context.save();context.translate(p.x,p.y);context.rotate(angle);context.scale(1,.2);
      halo(ROOT,len,tone,alpha);halo(ROOT,len*.5,'#ffffff',alpha*.9);
      context.restore();
    }
    function conduit(path,tone,now){
      const pts=smooth(path),n=pts.length,t=now/900;
      for(const side of [1,-1]){
        const strand=pts.map((p,i)=>{
          const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],d=Math.hypot(b.x-a.x,b.y-a.y)||1;
          const w=Math.sin(Math.PI*i/(n-1))*5.5*Math.sin(i*.34+t*side*1.5+(side>0?0:Math.PI));
          return {x:p.x-(b.y-a.y)/d*w,y:p.y+(b.x-a.x)/d*w};
        });
        stroke(strand,tone,.55,.85);
      }
      stroke(pts,tone,.11,9);stroke(pts,tone,.22,3.4);stroke(pts,'#ffffff',.96,1.1);
      for(const [p,q] of [[pts[0],pts[3]],[pts.at(-1),pts.at(-4)]]){
        flare(p,Math.atan2(q.y-p.y,q.x-p.x),24,tone,.9);dot(p,2.1,'#ffffff',1);
      }
      const spark=pts[Math.floor((now/1500)%1*(n-1))];
      halo(spark,10,'#ffffff',.85);dot(spark,1.8,'#ffffff',1);
    }
    function linkAt(p){
      let best=null,min=9;
      for(const link of links){
        const s=link.screen;
        for(let i=1;i<s.length;i++){
          const a=s[i-1],dx=s[i].x-a.x,dy=s[i].y-a.y;
          const t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
          const d=Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);
          if(d<min){min=d;best=link;}
        }
      }
      return best;
    }
    function draw(now){
      frame=0;
      if(!active||document.hidden)return;
      const animated=motion(), economy=lite();
      const opening=animated&&openingStart!==null?clamp((now-openingStart)/OPENING,0,1):1;
      const cursorMoving=pointer&&(!cursor||Math.hypot(pointer.x-cursor.x,pointer.y-cursor.y)>.5);
      const continuous=animated&&(opening<1||sprouts.size>0||!economy||Boolean(cursorMoving));
      const gap=document.hasFocus?.()===false?66:economy?30:14;
      if(continuous&&now-lastFrame<gap){schedule();return;}
      lastFrame=now;
      const rect=canvas.getBoundingClientRect();
      const width=Math.floor(rect.width),height=Math.floor(rect.height);
      if(width<2||height<2)return;
      context??=canvas.getContext('2d');
      if(!context)return;
      const dpr=Math.min(economy?1:1.5,window.devicePixelRatio||1,(economy?720:1100)/Math.max(width,height));
      const pixelWidth=Math.round(width*dpr),pixelHeight=Math.round(height*dpr);
      if(canvas.width!==pixelWidth||canvas.height!==pixelHeight){canvas.width=pixelWidth;canvas.height=pixelHeight;}
      const ease=animated&&!drag?.moved&&!pinch ? .24 : 1;
      cameraZoom+=(zoom-cameraZoom)*ease;
      cameraPan=blend(cameraPan,pan,ease);
      if(Math.abs(zoom-cameraZoom)<.003)cameraZoom=zoom;
      if(Math.hypot(pan.x-cameraPan.x,pan.y-cameraPan.y)<.5)cameraPan=pan;
      if(pointer)cursor=blend(cursor||pointer,pointer,animated?.24:1);
      else if(!animated||economy)cursor=null;
      const scale=Math.min(width/690,height/535)*cameraZoom;
      const phase=animated&&!economy?now:0;
      const depth=animated&&cursor&&!drag?{x:(cursor.x/width-.5)*32,y:(cursor.y/height-.5)*23}:ROOT;
      size={width,height,x:width*.5+cameraPan.x,y:height*.365+cameraPan.y};
      const layer=(z=.5)=>{
        const x=size.x+depth.x*z+(phase?Math.sin(phase/1700+z*6)*3:0);
        const y=size.y+depth.y*z+(phase?Math.cos(phase/1900+z*5)*3:0);
        context.setTransform(dpr*scale,0,0,dpr*scale,dpr*x,dpr*y);
        return p=>({x:p.x*scale+x,y:p.y*scale+y});
      };
      context.setTransform(dpr,0,0,dpr,0,0);
      context.globalCompositeOperation='source-over';
      context.clearRect(0,0,width,height);
      context.globalCompositeOperation=animated?'lighter':'source-over';
      context.lineCap='round';
      context.lineJoin='round';
      hits=[];links=[];
      const axonProjection=layer();
      filamentGlow(axon,'#677edc',.68,1.85,opening,animated);
      if(opening===1){
        for(const twig of rootlets)stroke(twig,'#5aaef9',.3,1.15);
        for(let i=0;i<Math.min(8,likedCount);i++){
          const segment=axon.slice(3+i*4,7+i*4);
          filamentGlow(segment,'#ff9a39',.82,3.4,1,animated);
        }
        pulse(axonTip,'#71c1ff',.95,phase/320);
        hits.push({screen:axonProjection(axonTip),discovery:true,label:orbitText('Descobrir músicas')});
      }
      for(const branch of branches){
        const project=layer(branch.depth),tone=branch.color;
        const selectedBranch=selected===branch.taste.id;
        const hotBranch=hotLink?.taste===branch.taste.id;
        const alpha=selected&&!selectedBranch?.24:hotLink&&!hotBranch?.2:1;
        const growth=progress(branch.taste.id,now);
        links.push({taste:branch.taste.id,label:branch.taste.label,screen:branch.path.map(project)});
        const visible=opening<1?Math.min(growth,Math.max(.04,opening*1.45-.35)):growth;
        const glowing=animated&&alpha===1;
        filamentGlow(branch.path,tone,.84*alpha,selectedBranch?3:2.05,visible,glowing&&(selectedBranch||hotBranch));
        if(animated)impulse(branch.path,branch.taste.id,now,tone,alpha,economy);
        for(const twig of branch.twigs)stroke(twig,tone,(selectedBranch||hotBranch?.5:.13)*alpha,1.03,Math.max(0,(visible-.22)/.78));
        if(visible<1)continue;
        if(selectedBranch||hotBranch)for(const tip of branch.spines)dot(tip,1.15,tone,.78*alpha);
        for(const song of branch.songs){
          const track=song.track,liked=track.feedback==='like',fade=quiet(track)?.31:1;
          const c=liked?'#ffb075':track.source==='heard'?'#8bdac9':tone,p=progress(track.uri,now),screen=project(song.tip);
          const near=cursor&&Math.hypot(screen.x-cursor.x,screen.y-cursor.y)<88;
          links.push({taste:branch.taste.id,uri:track.uri,label:track.title+' · '+track.artist,screen:song.path.map(project)});
          filamentGlow(song.path,c,.54*alpha*fade,liked?1.55:1.04,p,glowing&&(liked||near));
          if(near||selectedBranch||hotBranch)for(const twig of song.twigs)stroke(twig,c,.4*alpha*fade,.85,Math.max(0,(p-.32)/.68));
          if(animated)impulse(song.path,track.uri,now,c,alpha,economy);
          if(p<1)continue;
          for(const bud of song.buds){
            stroke(bud,c,.78*alpha,1.12);
            dot(bud.at(-1),1.4,c,.8*alpha);
          }
          const highlighted=track.uri===focused;
          dot(song.tip,highlighted?4.8:liked?4.1:2.75,c,alpha*fade);
          if(highlighted)ring(song.tip,9,c,alpha);
          if((!economy&&liked)||near)halo(song.tip,liked?18:14,c,.47*alpha);
          hits.push({screen,taste:branch.taste.id,uri:track.uri,label:track.title+' · '+track.artist});
        }
        const tail=branch.path.at(-2);
        flare(branch.anchor,Math.atan2(branch.anchor.y-tail.y,branch.anchor.x-tail.x),26,tone,.55*alpha);
        if(hotBranch)conduit(hotLink.uri?branch.songs.find(s=>s.track.uri===hotLink.uri)?.path||branch.path:branch.path,tone,animated?now:0);
        pulse(branch.anchor,tone,alpha,phase/320+branch.depth*3);
        if(alpha===1&&scale>=.54&&(!economy||selectedBranch||branches.length<=6)){
          context.globalAlpha=.68;
          context.font='12px system-ui,sans-serif';
          context.fillStyle=tone;
          const side=branch.anchor.x<0?-1:1;
          context.textAlign=side<0?'right':'left';
          context.textBaseline='middle';
          const mode=context.globalCompositeOperation,lx=branch.anchor.x+side*13;
          context.globalCompositeOperation='source-over';
          context.lineJoin='round';context.lineWidth=4;context.strokeStyle='#090b17';
          context.globalAlpha=.8*alpha;context.strokeText(branch.taste.label,lx,branch.anchor.y,108);
          context.globalAlpha=.92*alpha;context.fillText(branch.taste.label,lx,branch.anchor.y,108);
          context.globalCompositeOperation=mode;
        }
        hits.push({screen:project(branch.anchor),taste:branch.taste.id,label:branch.taste.label});
      }
      layer();
      const soma=11+Math.min(6,likedCount),swell=1+Math.sin(phase/670)*.08;
      const customTone=mapTone?.();
      ring(ROOT,soma*3.15,customTone||'#91a3ff',.23);
      ring(ROOT,soma*2.23,'#b4c0ff',.37);
      halo(ROOT,soma*3.8*swell,customTone||'#5858db',.65);
      for(const [x,y] of [[0,0],[3.8,-2.2],[-3,2.7]])halo({x,y},soma*1.9*swell,'#8bbdff',.48);
      flare(ROOT,0,soma*5,'#8bbdff',.42);flare(ROOT,Math.PI/2.6,soma*3.6,'#a499ff',.3);
      dot(ROOT,soma*.47,customTone||'#e3f4ff',.98);
      for(const p of [{x:-4,y:3},{x:5,y:1},{x:-1,y:-6},{x:3,y:5}])dot(p,1.38,'#ffac62',.95);
      if(animated&&pointer&&cursor){
        context.setTransform(dpr,0,0,dpr,0,0);
        halo(cursor,90,'#71aaff',.22);
      }
      const nodeHit=hitAt(pointer),prev=hotLink;
      hotLink=pointer&&!drag?.moved&&!pinch&&!nodeHit?linkAt(pointer):null;
      updateHint(nodeHit||hotLink);
      if((prev?.uri||prev?.taste||'')!==(hotLink?.uri||hotLink?.taste||''))schedule();
      for(const [key,start] of sprouts){if(now-start>=GROWTH||!animated)sprouts.delete(key);}
      if(opening===1)openingStart=null;
      if(continuous||cameraZoom!==zoom||cameraPan!==pan)schedule();
    }
    function hitAt(p){
      if(!p||!size)return null;
      let nearest=null,distance=15;
      for(const hit of hits){
        const d=Math.hypot(hit.screen.x-p.x,hit.screen.y-p.y);
        if(d<distance){nearest=hit;distance=d;}
      }
      return nearest;
    }
    function updateHint(hit){
      const shown=hit&&!drag?.moved&&!pinch;
      tooltip.hidden=!shown;
      canvas.dataset.pointer=drag?.moved?'drag':shown?'node':'';
      if(!shown)return;
      tooltip.textContent=hit.label;
      const edge=4;
      tooltip.style.left=clamp(pointer.x+12,edge,Math.max(edge,size.width-tooltip.offsetWidth-edge))+'px';
      const top=pointer.y>56?pointer.y-36:pointer.y+18;
      tooltip.style.top=clamp(top,edge,Math.max(edge,size.height-tooltip.offsetHeight-edge))+'px';
    }
    function position(event){
      const r=canvas.getBoundingClientRect();
      return {x:event.clientX-r.left,y:event.clientY-r.top};
    }
    function movePan(x,y){
      const {width,height}=size||{width:0,height:0};
      pan={x:clamp(x,-width*.8*zoom,width*.8*zoom),y:clamp(y,-height*.8*zoom,height*.8*zoom)};
    }
    function changeZoom(direction,at){
      if(!direction){zoom=1;pan=ROOT;}
      else{
        const next=clamp(zoom*1.25**direction,.7,3);
        if(next===zoom)return;
        const factor=next/zoom;
        zoom=next;
        if(at&&size)movePan(pan.x+(at.x-size.x)*(1-factor),pan.y+(at.y-size.y)*(1-factor));
        else movePan(pan.x,pan.y);
      }
      schedule();
    }
    function touchSpan(){
      const [first,second]=pointers.values();
      return {distance:Math.hypot(second.x-first.x,second.y-first.y),
        center:{x:(first.x+second.x)/2,y:(first.y+second.y)/2}};
    }
    listen(canvas,'pointerdown',event=>{
      if(event.button!==0)return;
      if(event.pointerType==='touch'){
        pointers.set(event.pointerId,position(event));
        canvas.setPointerCapture?.(event.pointerId);
        if(pointers.size===2){pinch=touchSpan();drag=null;pointer=null;return;}
      }
      if(drag||pinch)return;
      pointer=position(event);
      drag={id:event.pointerId,start:pointer,origin:pan,moved:false};
      canvas.setPointerCapture?.(drag.id);
    });
    listen(canvas,'pointermove',event=>{
      if(pointers.has(event.pointerId))pointers.set(event.pointerId,position(event));
      if(pinch&&pointers.size>=2){
        const span=touchSpan();
        if(pinch.distance>4&&span.distance>4)changeZoom(Math.log(span.distance/pinch.distance)/Math.log(1.25),span.center);
        pinch=span;
        return;
      }
      if(drag&&drag.id!==event.pointerId)return;
      pointer=position(event);
      if(drag){
        const x=pointer.x-drag.start.x,y=pointer.y-drag.start.y;
        drag.moved ||= Math.hypot(x,y)>5;
        if(drag.moved)movePan(drag.origin.x+x,drag.origin.y+y);
      }
      schedule();
    });
    listen(canvas,'pointerup',event=>{
      pointers.delete(event.pointerId);
      if(pinch){if(!pointers.size)pinch=null;schedule();return;}
      if(drag?.id!==event.pointerId)return;
      pointer=position(event);
      const target=drag.moved?null:hitAt(pointer)||linkAt(pointer);
      drag=null;
      if(target)onSelect(target);
      if(event.pointerType==='touch')pointer=null;
      schedule();
    });
    function clearPointer(){pointer=null;cursor=null;drag=null;pinch=null;pointers.clear();updateHint(null);schedule();}
    listen(canvas,'pointercancel',clearPointer);
    listen(canvas,'lostpointercapture',()=>{if(drag)clearPointer();});
    listen(canvas,'pointerleave',()=>{if(!drag)clearPointer();});
    listen(canvas,'wheel',event=>{
      if((!event.ctrlKey&&!canvas.closest('.neuro-page[data-expanded=true]'))||!event.deltaY)return;
      event.preventDefault();
      changeZoom(event.deltaY>0?-1:1,position(event));
    },{passive:false});
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
    observer?.observe(canvas);
    if(!observer)listen(window,'resize',schedule);
    listen(document,'visibilitychange',schedule);
    signal.addEventListener('abort',()=>{observer?.disconnect();if(frame)cancelAnimationFrame(frame);},{once:true});
    return {
      update(tastes,tracks,focus,track){
        branches=topology(tastes,tracks);
        likedCount=tracks.filter(track=>track.feedback==='like').length;
        selected=focus;
        focused=track;
        schedule();
      },
      refresh:schedule,
      show(value){
        active=value;
        if(active){
          if(!seenOpening&&motion()){openingStart=performance.now();seenOpening=true;}
          schedule();
        }else{
          clearPointer();openingStart=null;sprouts.clear();
          if(frame)cancelAnimationFrame(frame);
          frame=0;hits=[];context=null;
          if(canvas.width!==1||canvas.height!==1){canvas.width=1;canvas.height=1;}
        }
      },
      burst,zoom:changeZoom
    };
  }
  return {mount,colorFor};
})();
