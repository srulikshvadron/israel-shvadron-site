<script>
/* v10.0: hero demo horizontal slide track (finger follows 1:1, snap ~300ms) + floats hide on scroll down, show on scroll up */
(()=>{
const root=document.documentElement;
const set=document.getElementById('dashset');
if(set){
  const dash=set.querySelector('.dash');
  const track=dash.querySelector('.dash-track')||dash;
  const tabs=[...set.querySelectorAll('.dtab')];
  const wins=()=>[...track.querySelectorAll('.dwin')];
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('a11y-st');
  const rtl=()=> (root.getAttribute('dir')||getComputedStyle(root).direction)==='rtl';
  let cur=0,timer=null,paused=false,manual=false,seen=true,ready=false,w=0,tx=0,snapTimer=0;
  const n=()=>Math.max(wins().length, tabs.length, 1);
  const measure=()=>{ w=dash.getBoundingClientRect().width||0; return w; };
  const baseTx=i=>{
    const N=n(), ww=w||measure();
    return rtl()? -(N-1-i)*ww : -i*ww;
  };
  const resist=v=>{
    const min=-(n()-1)*(w||measure());
    if(v>0) return v*0.32;
    if(v<min) return min+(v-min)*0.32;
    return v;
  };
  const shade=()=>{
    const ww=w||measure();
    if(!ww) return;
    wins().forEach((el,i)=>{
      const dist=Math.min(1, Math.abs((baseTx(i)-tx)/ww));
      el.style.transform=dist?('scale('+(1-0.04*dist).toFixed(3)+')'):'';
    });
  };
  const setTx=(v,anim)=>{
    tx=v;
    if(snapTimer){ clearTimeout(snapTimer); snapTimer=0; }
    if(anim && !reduce()){
      track.classList.add('is-snapping');
      track.style.transition='transform .3s cubic-bezier(0.22, 1, 0.36, 1)';
    }else{
      track.classList.remove('is-snapping');
      track.style.transition='none';
    }
    track.style.transform='translate3d('+v+'px,0,0)';
    shade();
    if(anim && !reduce()){
      const done=()=>{ track.classList.remove('is-snapping'); track.style.transition='none'; track.removeEventListener('transitionend',done); };
      track.addEventListener('transitionend',done);
      snapTimer=setTimeout(done, 360);
    }
  };
  const lockHeight=()=>{
    const list=wins();
    list.forEach(el=>{ el.style.minHeight=''; });
    dash.style.minHeight='';
    const h=Math.max(0,...list.map(el=>el.offsetHeight));
    if(h){
      dash.style.minHeight=h+'px';
      list.forEach(el=>{ el.style.minHeight=h+'px'; });
    }
  };
  const settle=()=>{ dash.classList.add('settled'); lockHeight(); };
  const syncUi=()=>{
    wins().forEach(el=>{
      const on=+el.dataset.i===cur;
      el.classList.toggle('on',on);
      el.setAttribute('aria-hidden',on?'false':'true');
    });
    tabs.forEach((t,k)=>{ t.classList.toggle('on',k===cur); t.setAttribute('aria-pressed',k===cur?'true':'false'); });
  };
  const show=(i,user,anim)=>{
    settle();
    const N=n();
    cur=((i%N)+N)%N;
    syncUi();
    measure();
    setTx(baseTx(cur), anim!==false);
    if(user){ manual=true; clearInterval(timer); timer=null; }
    lockHeight();
  };
  const start=()=>{ if(timer||manual||reduce()||!ready)return; timer=setInterval(()=>{ if(!paused&&seen&&!document.hidden&&!manual&&!reduce())show(cur+1,false,true); },7000); };

  tabs.forEach((t,k)=>t.addEventListener('click',()=>show(k,true,true)));
  set.addEventListener('pointerenter',()=>{paused=true});
  set.addEventListener('pointerleave',()=>{paused=false});
  set.addEventListener('focusin',()=>{paused=true});
  set.addEventListener('focusout',()=>{paused=false});
  if('IntersectionObserver' in window){ new IntersectionObserver(es=>{seen=es[0].isIntersecting},{threshold:.25}).observe(set); }

  /* Drag: follow the finger 1:1 after horizontal intent; vertical page scroll stays free. */
  let pid=null,x0=0,y0=0,t0=0,tx0=0,axis=null;
  const onMove=e=>{
    if(pid==null||e.pointerId!==pid) return;
    const dx=e.clientX-x0, dy=e.clientY-y0;
    if(!axis){
      if(Math.abs(dx)<8 && Math.abs(dy)<8) return;
      axis=(Math.abs(dx)>Math.abs(dy)*1.15)?'h':'v';
      if(axis==='h'){
        settle();
        try{ dash.setPointerCapture(pid); }catch(_){}
      }
    }
    if(axis!=='h') return;
    e.preventDefault();
    setTx(resist(tx0+dx), false);
  };
  const onEnd=e=>{
    if(pid==null||(e.pointerId!=null&&e.pointerId!==pid)) return;
    const dx=(e.clientX||x0)-x0, dt=Math.max(16, performance.now()-t0), vel=dx/dt;
    const was=axis; pid=null; axis=null;
    if(was!=='h') return;
    measure();
    const thresh=0.2*w, flick=0.4;
    let next=cur;
    if(rtl()){
      if(dx>thresh||vel>flick) next=Math.min(n()-1,cur+1);
      else if(dx<-thresh||vel<-flick) next=Math.max(0,cur-1);
    }else{
      if(dx<-thresh||vel<-flick) next=Math.min(n()-1,cur+1);
      else if(dx>thresh||vel>flick) next=Math.max(0,cur-1);
    }
    show(next,true,true);
  };
  dash.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0) return;
    pid=e.pointerId; x0=e.clientX; y0=e.clientY; t0=performance.now();
    measure(); tx0=baseTx(cur); axis=null;
    track.classList.remove('is-snapping');
    track.style.transition='none';
  },{passive:true});
  dash.addEventListener('pointermove',onMove,{passive:false});
  dash.addEventListener('pointerup',onEnd,{passive:true});
  dash.addEventListener('pointercancel',onEnd,{passive:true});

  measure();
  lockHeight();
  setTx(baseTx(0), false);
  syncUi();
  addEventListener('resize',()=>{ measure(); lockHeight(); setTx(baseTx(cur), false); });
  setTimeout(settle,2000);
  ready=true;
  start();
}
const fab=document.querySelector('.fab');
const contact=document.getElementById('contact');
const siteFooter=document.querySelector('footer');
if(fab&&contact){
  /* Both floats hide while scrolling down and return on scroll up,
     including over #contact. No special contact hide. Still show at the footer. */
  const footerInFocus=()=>{
    if(!siteFooter) return false;
    const fr=siteFooter.getBoundingClientRect();
    if(fr.bottom<=0 || fr.top>=innerHeight) return false;
    const atEnd=(innerHeight+scrollY)>=(document.documentElement.scrollHeight-64);
    return atEnd || fr.top<innerHeight*0.62;
  };
  const a11yOpen=()=>{
    const b=document.getElementById('a11yBtn');
    return !!(b && b.getAttribute('aria-expanded')==='true');
  };
  let lastY=scrollY, goingDown=false, raf=0;
  const sync=()=>{
    const y=scrollY;
    const dy=y-lastY;
    if(Math.abs(dy)>8){ goingDown=dy>0; lastY=y; }
    const atTop=y<24;
    const foot=footerInFocus();
    const hideByScroll=goingDown && !atTop && !foot;
    root.classList.toggle('fab-off', hideByScroll);
    root.classList.toggle('a11y-float-off', hideByScroll && !a11yOpen());
  };
  addEventListener('scroll',()=>{ if(!raf) raf=requestAnimationFrame(()=>{raf=0;sync()}); },{passive:true});
  addEventListener('resize',sync);
  document.getElementById('a11yBtn')?.addEventListener('click',()=>setTimeout(sync,0));
  sync();
}
})();

/* load the sit-demo / reveal work script when the situations section is near, or as a late fallback */
(()=>{
  const src=document.documentElement.lang==='en'?'/js/work-en.js?v=101':'/js/work-he.js?v=101';
  let done=false;
  const load=()=>{ if(done) return; done=true; const s=document.createElement('script');s.src=src;s.defer=true;document.head.appendChild(s)};
  const near=document.getElementById('services')||document.getElementById('sit');
  if(near && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); load(); } },{rootMargin:'240px 0px'});
    io.observe(near);
  }
  addEventListener('load',()=>setTimeout(load,4500));
})();

</script>
