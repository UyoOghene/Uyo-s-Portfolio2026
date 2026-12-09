(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* typing headline */
  var a="Full-Stack Developer · Technical Writer & Tutor ·  ",b="AI Creator",t1=document.getElementById('t1'),t2=document.getElementById('t2'),i=0,n=a.length+b.length;
  function type(){i++;t1.textContent=a.slice(0,i);t2.textContent=b.slice(0,Math.max(0,i-a.length));if(i<n)setTimeout(type,55)}
  if(reduce){t1.textContent=a;t2.textContent=b}else setTimeout(type,400);

  /* pendulum badge */
  var rig=document.getElementById('rig'),pin=document.getElementById('pin'),stage=document.getElementById('stage'),fl=document.getElementById('flipper');
  var th=0,w=reduce?0:1.6,K=14,C=0.9,drag=false,off=0,sx=0,sy=0,moved=0,pt=0,pth=0,last=performance.now();
  function ang(e){var r=pin.getBoundingClientRect();return -Math.atan2(e.clientX-r.left,e.clientY-r.top)}
  function clamp(v,m){return Math.max(-m,Math.min(m,v))}
  function tick(t){
    var dt=Math.min(.033,(t-last)/1000);last=t;
    if(!drag){w+=(-K*Math.sin(th)-C*w)*dt;th+=w*dt}
    rig.style.transform='rotate('+th+'rad)';
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick);
  stage.addEventListener('pointermove',function(e){
    if(drag){
      var now=performance.now(),na=clamp(ang(e)+off,1.2);
      if(now>pt){w=clamp(.6*w+.4*((na-th)/((now-pt)/1000)),8)}
      th=na;pt=now;moved=Math.max(moved,Math.hypot(e.clientX-sx,e.clientY-sy));
    }
  });
  stage.addEventListener('pointerdown',function(e){
    if(e.target.closest('a'))return;
    drag=true;moved=0;sx=e.clientX;sy=e.clientY;off=th-ang(e);pt=performance.now();w=0;
    stage.setPointerCapture(e.pointerId)
  });
  function flip(){fl.classList.toggle('back')}
  function up(){if(!drag)return;drag=false;if(moved<6)flip()}
  stage.addEventListener('pointerup',up);
  stage.addEventListener('pointercancel',function(){drag=false});
  stage.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});

  /* active nav link */
  var links=[].slice.call(document.querySelectorAll('.links a'));
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+en.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  ['home','work','about','contact'].forEach(function(id){io.observe(document.getElementById(id))});
  /* mobile menu */
  var bg=document.getElementById('burger'),mn=document.getElementById('menu');
  bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
  mn.addEventListener('click',function(e){if(e.target.closest('a')){mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}});

  /* footer: live Abuja time */
  var clock=document.getElementById('clock');
  function setClock(){
    try{clock.textContent='Abuja · '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Lagos'}).format(new Date())+' WAT'}catch(e){}
  }
  if(clock){setClock();setInterval(setClock,30000)}
})();
