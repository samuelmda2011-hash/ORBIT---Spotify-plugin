/* Start the opening clock only once the animation is on a visible surface. */
const OrbitIntro=(()=>{
  'use strict';

  function mount(app,{signal,settings,reduced,onBefore,onDone}){
    const layer=app.querySelector('.intro-layer');
    const comet=layer.querySelector('.comet-frame');
    const skipButton=layer.querySelector('[data-cmd=skip-intro]');
    const shell=app.querySelector('.shell');
    let pending=false,frame=null,timer=null;

    function clearSchedule(){
      if(frame!==null)cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame=timer=null;
    }

    function skip(restoreFocus=true){
      const showing=pending||!layer.hidden;
      pending=false;
      clearSchedule();
      layer.hidden=true;
      layer.classList.remove('animate','static-intro','is-still');
      if(!showing)return;
      shell.inert=false;
      if(restoreFocus&&!signal.aborted)onDone();
    }

    function queuePaint(){
      if(!pending||document.hidden||!app.isConnected||frame!==null)return;
      layer.hidden=false;
      const still=!settings().motion||reduced.matches;
      layer.classList.toggle('is-still',still);
      layer.classList.toggle('static-intro',!still);
      shell.inert=true;
      skipButton.focus({preventScroll:true});
      frame=requestAnimationFrame(()=>{
        frame=requestAnimationFrame(()=>{
          frame=null;
          if(!pending||document.hidden||!app.isConnected)return;
          const current=settings();
          const animate=current.motion&&!reduced.matches;
          layer.style.setProperty('--intro-duration',current.introDuration+'ms');
          layer.classList.remove('static-intro');
          layer.classList.toggle('is-still',!animate);
          layer.classList.toggle('animate',animate);
          timer=setTimeout(()=>skip(),animate?current.introDuration+160:650);
        });
      });
    }

    function show(){
      skip(false);
      onBefore();
      pending=true;
      // Paint the overlay before applying the animation, including at Spotify startup.
      queuePaint();
    }

    function syncVisibility(){
      if(!pending)return;
      if(document.hidden){
        clearSchedule();
        layer.classList.remove('animate');
        layer.classList.add('static-intro');
      }else queuePaint();
    }

    comet.addEventListener('animationend',event=>{
      if(event.target===comet&&event.animationName==='orbit-comet'&&pending&&!document.hidden)skip();
    },{signal});
    document.addEventListener('visibilitychange',syncVisibility,{signal});
    signal.addEventListener('abort',()=>skip(false),{once:true});

    return {
      show,skip,
      refresh(){
        if(!pending||!layer.classList.contains('animate')||(settings().motion&&!reduced.matches))return;
        clearSchedule();
        layer.classList.remove('animate');
        queuePaint();
      }
    };
  }

  return {mount};
})();
