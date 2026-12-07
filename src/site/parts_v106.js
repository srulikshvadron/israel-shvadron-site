<script>
/* v10.6: land #contact so the two options are in view. Off-screen sections use
   content-visibility, so their estimated height is wrong until they paint;
   a native hash jump then overshoots. Reveal them, then jump instantly. */
(()=>{
  const pin=()=>{
    const el=document.getElementById('contact');
    if(!el) return;
    document.querySelectorAll('#services,#how,#tech,#about,.photo').forEach(n=>{n.style.contentVisibility='visible'});
    el.classList.add('landed');
    el.querySelectorAll('.rv').forEach(n=>n.classList.add('in'));
    const root=document.documentElement;
    const prev=root.style.scrollBehavior;
    root.style.scrollBehavior='auto';
    const hdr=parseFloat(getComputedStyle(root).getPropertyValue('--hdr'))||0;
    const y=Math.max(0,el.getBoundingClientRect().top+scrollY-hdr);
    scrollTo(0,y);
    root.style.scrollBehavior=prev;
  };
  const go=()=>{ requestAnimationFrame(()=>requestAnimationFrame(pin)); };
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href="#contact"]');
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    e.preventDefault();
    if(location.hash!=='#contact') history.pushState(null,'','#contact');
    go();
  });
  addEventListener('hashchange',()=>{ if(location.hash==='#contact') go(); });
  addEventListener('popstate',()=>{ if(location.hash==='#contact') go(); });
  if(location.hash==='#contact') go();
})();
</script>
