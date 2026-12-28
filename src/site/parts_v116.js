<script>
/* v116: copy toast, chaos in-view motion, smooth how progress */
(()=>{
  const root=document.documentElement;
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('a11y-st');
  const I18N=window.I18N||{};

  /* --- copy phone / email --- */
  const toast=document.getElementById('copyToast');
  let toastT=0;
  const say=msg=>{
    if(!toast||!msg) return;
    toast.textContent=msg;
    toast.hidden=false;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT=setTimeout(()=>{ toast.classList.remove('is-on'); toast.hidden=true; },2400);
  };
  const copyText=async(text, ok)=>{
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else{
        const ta=document.createElement('textarea');
        ta.value=text; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.left='-9999px';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      say(ok);
    }catch(_){ /* tel/mailto links still work */ }
  };
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.btn-copy');
    if(!btn) return;
    e.preventDefault();
    const text=btn.getAttribute('data-copy')||'';
    const ok=btn.getAttribute('data-copy-ok')||I18N.copyOk||'';
    if(text) copyText(text, ok);
  });

  /* --- chaos illustration: play motion in view --- */
  const chaos=document.querySelector('.chaos-ill');
  if(chaos&&!reduce()){
    const setLive=v=>chaos.classList.toggle('is-live',v);
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>setLive(es[0].isIntersecting),{threshold:.2,rootMargin:'40px 0px'}).observe(chaos);
    }else setLive(true);
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      chaos.addEventListener('pointerenter',()=>setLive(true));
      chaos.addEventListener('pointerleave',()=>{
        const r=chaos.getBoundingClientRect();
        const inView=r.top<innerHeight*.9&&r.bottom>innerHeight*.1;
        if(!inView) setLive(false);
      });
    }
  }else if(chaos) chaos.classList.remove('is-live');

  /* --- smooth how-we-work progress (GPU scale, rAF lerp — syncs with work-he/en.js target) --- */
  const howEl=document.getElementById('steps');
  if(howEl){
    let target=0,shown=0,tick=0,scrollBusy=0,scrollT=0;
    const readTarget=()=>{
      const v=parseFloat(getComputedStyle(howEl).getPropertyValue('--how-p-target'));
      return Number.isFinite(v)?v:parseFloat(getComputedStyle(howEl).getPropertyValue('--how-p'))||0;
    };
    const paint=v=>{
      const s=Math.min(1,Math.max(0,v)).toFixed(4);
      howEl.style.setProperty('--how-scale',s);
      howEl.style.setProperty('--how-p',s);
      howEl.style.setProperty('--sp',s);
      root.style.setProperty('--how-scale',s);
    };
    const loop=()=>{
      tick=0;
      target=readTarget();
      const rm=reduce();
      if(rm){ shown=target; paint(shown); return; }
      const damp=scrollBusy?0.26:0.18;
      shown+=(target-shown)*damp;
      const done=Math.abs(target-shown)<=0.0006;
      if(!done||scrollBusy) tick=requestAnimationFrame(loop);
      else shown=target;
      paint(shown);
    };
    const kick=()=>{ if(!tick) tick=requestAnimationFrame(loop); };
    new MutationObserver(kick).observe(howEl,{attributes:true,attributeFilter:['style']});
    addEventListener('scroll',()=>{ scrollBusy=1; clearTimeout(scrollT); scrollT=setTimeout(()=>{ scrollBusy=0; kick(); },100); kick(); },{passive:true});
    addEventListener('resize',kick,{passive:true});
    kick();
  }
})();
</script>