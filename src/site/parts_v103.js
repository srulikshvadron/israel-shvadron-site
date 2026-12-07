<script>
/* v10.4: make overflow regions keyboard-reachable (tabindex + arrow scroll)
   only while they actually overflow and are visible. */
(()=>{
  const overflowing=el=>el.scrollWidth>el.clientWidth+1 || el.scrollHeight>el.clientHeight+1;
  const shown=el=>{
    if(el.closest('[aria-hidden="true"]')) return false;
    const s=getComputedStyle(el);
    if(s.display==='none'||s.visibility==='hidden') return false;
    return el.getClientRects().length>0;
  };
  const sync=(el,label)=>{
    if(shown(el)&&overflowing(el)){
      el.setAttribute('role','region');
      el.setAttribute('aria-label',label);
      el.tabIndex=0;
    }else{
      el.removeAttribute('role');
      el.removeAttribute('aria-label');
      el.tabIndex=-1;
    }
  };
  const sides=[...document.querySelectorAll('.dash .dside')];
  const track=document.getElementById('sitTrack');
  const all=()=>{
    sides.forEach(el=>sync(el,I18N.dside));
    if(track) sync(track,I18N.sit);
  };
  const keys=el=>{
    if(el.dataset.kbScroll) return;
    el.dataset.kbScroll='1';
    el.addEventListener('keydown',e=>{
      if(el.tabIndex!==0) return;
      const max=el.scrollWidth-el.clientWidth;
      if(max<=1) return;
      const rtl=getComputedStyle(el).direction==='rtl';
      const step=Math.max(80,Math.round(el.clientWidth*0.85));
      let left=null;
      if(e.key==='ArrowRight') left=rtl?-step:step;
      else if(e.key==='ArrowLeft') left=rtl?step:-step;
      else if(e.key==='Home') left=-el.scrollLeft;
      else if(e.key==='End') left=max-el.scrollLeft;
      else return;
      e.preventDefault();
      el.scrollBy({left,behavior:'smooth'});
    });
  };
  sides.forEach(el=>{
    keys(el);
    el.addEventListener('scroll',()=>sync(el,I18N.dside),{passive:true});
    const w=el.closest('.dwin');
    if(w) new MutationObserver(all).observe(w,{attributes:true,attributeFilter:['class','aria-hidden']});
  });
  if(track){
    keys(track);
    track.addEventListener('scroll',()=>sync(track,I18N.sit),{passive:true});
  }
  addEventListener('resize',all);
  all();
  requestAnimationFrame(()=>{ all(); setTimeout(all,500); });
})();
</script>
