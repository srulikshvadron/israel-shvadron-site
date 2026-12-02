<script>
/* v9: headings rise once on scroll (IntersectionObserver + CSS). Skipped entirely under reduced motion or "stop animations". */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-st');
  if(!reduce && 'IntersectionObserver' in window){
    const hs=[...document.querySelectorAll('.sec-head h2,.about h2,.csec h2,.why .big')];
    document.documentElement.classList.add('rise-on');
    hs.forEach(h=>{ const w=document.createElement('span'); w.className='rise-in'; while(h.firstChild) w.appendChild(h.firstChild); h.appendChild(w); h.classList.add('rise'); });
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } }),{rootMargin:'0px 0px -10% 0px'});
    hs.forEach(h=>io.observe(h));
  }
  /* soft spotlight on FAQ items, fine pointers only */
  if(!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('.qa').forEach(c=>c.addEventListener('pointermove',e=>{ const r=c.getBoundingClientRect(); c.style.setProperty('--cx',(e.clientX-r.left)+'px'); c.style.setProperty('--cy',(e.clientY-r.top)+'px'); },{passive:true}));
  }
})();
</script>
