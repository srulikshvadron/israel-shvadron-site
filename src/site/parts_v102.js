<script>
/* v10.2: toggle the inner-nav fade when the mobile demo side list reaches its end */
(()=>{
  const sides=[...document.querySelectorAll('.dash .dside')];
  if(!sides.length) return;
  const upd=el=>{
    const can=el.scrollWidth>el.clientWidth+1;
    el.classList.toggle('can-scroll',can);
    el.classList.toggle('at-end',!can || (el.scrollLeft+el.clientWidth>=el.scrollWidth-2));
    el.classList.toggle('at-start',el.scrollLeft<=1);
  };
  sides.forEach(el=>{
    upd(el);
    el.addEventListener('scroll',()=>upd(el),{passive:true});
  });
  addEventListener('resize',()=>sides.forEach(upd));
})();
</script>
