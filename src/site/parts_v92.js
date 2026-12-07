<script>
/* v10.0/v10.12: floats hide on scroll down, show on scroll up (hero track lives in parts_v112.js) */
(()=>{
const root=document.documentElement;
/* Hero demo track: see parts_v112.js (looping carousel helper). */
const fab=document.querySelector('.fab');
const contact=document.getElementById('contact');
const siteFooter=document.querySelector('footer');
if(fab&&contact){
  /* Hidden on first load. Hide while scrolling down, show while scrolling up,
     including inside the hero — no hero-zone suppression and no forced show
     at the very top. Stay visible after a scroll-up to the top until the next
     scroll down. 8px delta avoids flicker. Still show when the footer is in view. */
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
  let lastY=scrollY, goingDown=true, raf=0, kb=false;
  const setKb=on=>{
    if(kb===on) return;
    kb=on;
    root.classList.toggle('kb-floats', on);
    sync();
  };
  const sync=()=>{
    const y=scrollY;
    const dy=y-lastY;
    if(Math.abs(dy)>8){ goingDown=dy>0; lastY=y; }
    const foot=footerInFocus();
    const hide=goingDown && !foot && !kb;
    root.classList.toggle('fab-off', hide);
    root.classList.toggle('a11y-float-off', hide && !a11yOpen());
  };
  root.classList.add('js-floats');
  addEventListener('keydown',e=>{ if(e.key==='Tab') setKb(true); }, true);
  addEventListener('focusin',e=>{ if(e.target.closest && e.target.closest('.a11y, .fab')) setKb(true); });
  addEventListener('pointerdown',e=>{
    if(e.target.closest && e.target.closest('.a11y, .fab')) return;
    setKb(false);
  }, true);
  addEventListener('scroll',()=>{ if(!raf) raf=requestAnimationFrame(()=>{raf=0;sync()}); },{passive:true});
  addEventListener('resize',sync);
  document.getElementById('a11yBtn')?.addEventListener('click',()=>setTimeout(sync,0));
  sync();
}
})();

/* load the sit-demo / reveal work script when the situations section is near, or as a late fallback */
(()=>{
  const src=document.documentElement.lang==='en'?'/js/work-en.js?v=112':'/js/work-he.js?v=112';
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
