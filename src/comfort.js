/* Ease notched wheel input where ORBIT owns the scroll surface.
   - One writer per frame: scrollTop is written once per animation frame, from the frame's own timestamp.
   - Critically damped follower: velocity is continuous, also when a new notch arrives mid-glide.
   - Positions snap to whole device pixels, so text does not shimmer at 125% / 150% scaling.
   - While anything scrolls, app[data-scrolling=true] lets the stylesheet drop costly effects. */
const OrbitComfort=(()=>{
  'use strict';

  const FOLLOW=.095;      // seconds the follower takes to close most of the gap (95% in ~2.4x this)
  const MAX_STEP=.1;      // longest frame (s) trusted as one step; a stall must not teleport the scroll
  const REST_DISTANCE=.4; // px
  const REST_SPEED=12;    // px/s
  const REACH=3;          // furthest the goal may run ahead, in viewport heights
  const IDLE=140;         // ms without scroll events before the page counts as still

  function blurRadius(settings){
    return settings.motionBlur*(settings.lite?2:5);
  }

  function trailFilter(x,y){
    const distance=Math.hypot(x,y);
    if(!distance)return 'none';
    // Two translucent exposures behind the leading edge give the blur its direction.
    const shade='color-mix(in srgb,currentColor 24%,transparent)';
    return 'drop-shadow('+x+'px '+y+'px '+distance*.22+'px '+shade+') '+
      'drop-shadow('+x*.5+'px '+y*.5+'px '+distance*.15+'px '+shade+')';
  }

  function mount(app,{signal,enabled,blur}){
    let element=null,frame=null,position=0,goal=0,velocity=0,last=0,written=0,transition=null;
    let scrolling=false,idle=0,trail=null;

    function stopTrail(){
      trail?.cancel();
      trail=null;
    }
    function slide(target,preview=false){
      stopTrail();
      if(!target?.animate||!enabled()||document.hidden)return;
      const amount=blur();
      if(!preview&&!amount)return;
      const offset=preview?32:9;
      const frames=[
        {transform:'translateX(-'+offset+'px)',filter:trailFilter(-amount,0)},
        {transform:'translateX(-1px)',filter:trailFilter(-amount*.3,0),offset:.7},
        {transform:'none',filter:'none'}
      ];
      trail=target.animate(frames,{duration:preview?320:185,easing:'cubic-bezier(.16,.72,.32,1)'});
    }

    const snap=value=>{const ratio=window.devicePixelRatio||1;return Math.round(value*ratio)/ratio;};

    function stopScroll(){
      if(frame!==null)cancelAnimationFrame(frame);
      frame=null;element=null;last=0;velocity=0;
    }

    function paint(time){
      frame=null;
      if(!element?.isConnected||!enabled()||document.hidden){stopScroll();return;}
      // Another writer moved the surface (scrollbar, scrollTo, page change): let go instead of fighting it.
      if(Math.abs(element.scrollTop-written)>2){stopScroll();return;}
      const seconds=last?Math.min(MAX_STEP,Math.max(.001,(time-last)/1000)):1/60;
      last=time;
      const limit=Math.max(0,element.scrollHeight-element.clientHeight);
      if(goal>limit)goal=limit;
      // Critically damped spring (smooth-damp), exact enough for any refresh rate.
      const omega=2/FOLLOW,x=omega*seconds,decay=1/(1+x+.48*x*x+.235*x*x*x);
      const change=position-goal,carry=(velocity+omega*change)*seconds;
      velocity=(velocity-omega*carry)*decay;
      position=Math.max(0,Math.min(limit,goal+(change+carry)*decay));
      if(Math.abs(goal-position)<REST_DISTANCE&&Math.abs(velocity)<REST_SPEED){
        element.scrollTop=snap(goal);
        stopScroll();
        return;
      }
      written=snap(position);
      element.scrollTop=written;
      frame=requestAnimationFrame(paint);
    }

    app.addEventListener('wheel',event=>{
      if(event.defaultPrevented||!event.cancelable)return;
      const target=event.target;
      if(!target?.closest||!enabled()||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey||
        Math.abs(event.deltaX)>Math.abs(event.deltaY)*.2||
        target.closest('input,select,textarea,[contenteditable=true],.neuro-canvas')){
        stopScroll();return;
      }
      const unit=event.deltaMode,delta=event.deltaY;
      const wheelTick=Math.abs(event.wheelDeltaY||0);
      const coarse=wheelTick>=120&&wheelTick%120===0;
      const notched=unit===1||unit===2||Number.isInteger(delta)&&Math.abs(delta)>=48&&
        (coarse||[53,100,120].includes(Math.abs(delta)));
      if(!notched||!delta){stopScroll();return;}
      const scroll=target.closest('.lyrics-scroll,.pages,.rail');
      if(!scroll||scroll.clientHeight===0)return;
      const limit=scroll.scrollHeight-scroll.clientHeight;
      const current=scroll.scrollTop;
      const gliding=element===scroll&&Math.abs(current-written)<=2;
      const base=gliding?goal:current;
      const pixels=delta*(unit===1?19:unit===2?scroll.clientHeight:1);
      const reach=scroll.clientHeight*REACH;
      const destination=Math.max(0,Math.min(limit,Math.max(current-reach,Math.min(current+reach,base+pixels))));
      if(Math.abs(destination-current)<1&&!gliding)return;
      event.preventDefault();
      if(!gliding){stopScroll();element=scroll;position=current;written=current;}
      goal=destination;
      if(frame===null)frame=requestAnimationFrame(paint);
    },{signal,passive:false});

    for(const event of ['pointerdown','touchstart','keydown'])app.addEventListener(event,stopScroll,{signal,passive:true});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopScroll();},{signal});

    // Scroll events do not bubble, but a capturing listener still sees every scroller inside the app.
    // Wheel glides, trackpads, the scrollbar and keyboard all count, so the stylesheet can lighten
    // the frame while anything moves and restore the full look once it rests.
    function rest(){
      idle=0;
      if(scrolling){scrolling=false;app.removeAttribute('data-scrolling');}
    }
    app.addEventListener('scroll',()=>{
      if(!scrolling){scrolling=true;app.setAttribute('data-scrolling','true');}
      clearTimeout(idle);
      idle=setTimeout(rest,IDLE);
    },{signal,passive:true,capture:true});

    function stop(){
      stopScroll();
      stopTrail();
      transition?.cancel();
      transition=null;
    }

    signal.addEventListener('abort',()=>{stop();clearTimeout(idle);},{once:true});
    return {
      stop,stopTrail,preview:target=>slide(target,true),
      enter(page,animate){
        stop();
        if(animate&&enabled()&&typeof page.animate==='function'){
          slide(page.querySelector('.page-title h1,.settings-header h1'));
          transition=page.animate([{opacity:.89},{opacity:1}],{
            duration:145,easing:'cubic-bezier(.2,.65,.35,1)'
          });
        }
      }
    };
  }

  return {mount,blurRadius,trailFilter};
})();
