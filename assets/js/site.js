(function(){
  var root=document.documentElement, mq=function(q){return window.matchMedia&&matchMedia(q).matches};
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  // Preferences: respect the visitor's system settings, let them override.
  var motion=get('motion')||(mq('(prefers-reduced-motion: reduce)')?'off':'on');
  var contrast=get('contrast')||(mq('(prefers-contrast: more)')?'high':'normal');
  function apply(){
    root.dataset.motion=motion; root.dataset.contrast=contrast;
    var m=document.getElementById('pref-motion'), c=document.getElementById('pref-contrast');
    if(m){m.setAttribute('aria-pressed',motion==='off');m.textContent=motion==='off'?'Resume motion':'Pause motion'}
    if(c){c.setAttribute('aria-pressed',contrast==='high');c.textContent=contrast==='high'?'Normal contrast':'High contrast'}
    draw();
  }
  document.addEventListener('click',function(e){
    if(e.target.id==='pref-motion'){motion=motion==='off'?'on':'off';put('motion',motion);apply()}
    if(e.target.id==='pref-contrast'){contrast=contrast==='high'?'normal':'high';put('contrast',contrast);apply()}
  });
  // Twinkling starfield
  var cv=document.getElementById('stars'), ctx=cv&&cv.getContext('2d'), stars=[], raf=0;
  function size(){
    if(!cv)return; var r=window.devicePixelRatio||1; cv.width=innerWidth*r; cv.height=innerHeight*r; ctx.setTransform(r,0,0,r,0,0);
    var n=Math.min(160,Math.round(innerWidth*innerHeight/9000)); stars=[];
    for(var i=0;i<n;i++)stars.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.3,p:Math.random()*6.28,s:Math.random()*.02+.005});
  }
  function frame(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(var i=0;i<stars.length;i++){var s=stars[i];s.p+=s.s;ctx.globalAlpha=.35+.55*Math.abs(Math.sin(s.p));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.28);ctx.fill()}
    raf=requestAnimationFrame(frame);
  }
  function draw(){
    if(!cv)return; cancelAnimationFrame(raf);
    ctx.clearRect(0,0,innerWidth,innerHeight);
    if(motion==='off'||document.hidden){for(var i=0;i<stars.length;i++){var s=stars[i];ctx.globalAlpha=.6;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.28);ctx.fill()}return}
    frame();
  }
  size(); apply();
  addEventListener('resize',function(){size();draw()});
  document.addEventListener('visibilitychange',draw);
})();
