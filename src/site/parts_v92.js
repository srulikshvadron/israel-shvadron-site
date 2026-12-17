<script>
/* v10.0/v10.12: floats hide on scroll down, show on scroll up (hero track lives in parts_v112.js) */
(()=>{
/* v114 android: the old floating-button controller (fab-off / a11y-float-off / kb-floats, footer "in focus" rule,
   resize sync) is removed. One controller only: parts_v114.js (floats-hide). js-floats stays: CSS hides the
   floats before JS decides only while this class is absent. */
document.documentElement.classList.add('js-floats');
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
