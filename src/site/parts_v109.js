<script>
/* v10.9: close the mobile drawer before the contact modal opens; return focus to the burger. */
(()=>{
  const m=document.getElementById('mmenu');
  const b=document.getElementById('burger');
  const dlg=document.getElementById('cmodal');
  if(!m||!b) return;
  const closeMenu=()=>{
    if(window.srulikMenu){ window.srulikMenu.closeNow(); return; }
    if(m.hidden) return;
    m.hidden=true;
    b.setAttribute('aria-expanded','false');
    b.setAttribute('aria-label',b.dataset.open);
    document.documentElement.classList.remove('menu-open');
  };
  document.addEventListener('click',e=>{
    const a=e.target.closest('#mmenu a[href="#contact"], #mmenu a.js-open-contact');
    if(!a) return;
    closeMenu();
  }, true);
  if(dlg){
    dlg.addEventListener('close',()=>{
      requestAnimationFrame(()=>{
        const ae=document.activeElement;
        if(ae && (m.contains(ae) || ae===m)) b.focus({preventScroll:true});
      });
    });
  }
})();
</script>
