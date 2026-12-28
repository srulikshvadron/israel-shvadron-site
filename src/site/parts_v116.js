<script>
/* v116: copy toast, chaos in-view, outer stack sheets, single-writer how progress */
(()=>{
  const root=document.documentElement;
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('a11y-st');
  const mqMobile=matchMedia('(max-width: 900px)');
  const I18N=window.I18N||{};
  const hdrPx=()=>parseFloat(getComputedStyle(root).getPropertyValue('--hdr'))||64;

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
    }catch(_){}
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

  /* --- outer section stack sheets --- */
  const sheetEls=[...document.querySelectorAll('.stack-sheet')];
  const syncSheetTops=()=>{
    if(reduce()||!sheetEls.length){
      root.classList.remove('stack-sheets');
      sheetEls.forEach(el=>{ el.style.top=''; });
      return;
    }
    root.classList.add('stack-sheets');
    const H=innerHeight;
    sheetEls.forEach((el,i)=>{
      el.style.setProperty('--sheet-z',String(i+1));
      const h=el.offsetHeight;
      let top=Math.min(0,H-h);
      if(top===0&&h<H) top=hdrPx();
      el.style.top=top+'px';
    });
  };
  if(sheetEls.length){
    sheetEls.forEach((el,i)=>el.style.setProperty('--sheet-z',String(i+1)));
    if('ResizeObserver' in window){
      const ro=new ResizeObserver(()=>syncSheetTops());
      sheetEls.forEach(el=>ro.observe(el));
    }
    document.querySelectorAll('#faq .qa').forEach(el=>el.addEventListener('toggle',syncSheetTops));
    addEventListener('resize',syncSheetTops,{passive:true});
    addEventListener('load',syncSheetTops);
    syncSheetTops();
    window.srulikSyncSheets=syncSheetTops;
  }

  /* --- how progress: one writer, rect → rAF lerp → --how-fill + transform only --- */
  const steps=document.getElementById('steps');
  if(steps){
    const stepEls=[...steps.querySelectorAll('.step')];
    const progEl=steps.querySelector('.prog');
    const howBar=document.querySelector('#how .how-scroll-prog span');
    const progOrigin=()=>(root.dir==='rtl'?'right center':'left center');
    const progScaleX=s=>`scaleX(${s})`;
    const howTarget=()=>{
      const r=steps.getBoundingClientRect(),H=innerHeight;
      return Math.min(1,Math.max(0,(H*0.82-r.top)/(r.height+H*0.18)));
    };
    let shown=0,raf=0,scrollBusy=0,scrollT=0;
    const paint=s=>{
      const v=Math.min(1,Math.max(0,s));
      const t=v.toFixed(4);
      steps.style.setProperty('--how-fill',t);
      if(progEl&&!mqMobile.matches){
        progEl.style.transform=progScaleX(v);
        progEl.style.transformOrigin=progOrigin();
      }
      if(howBar&&!mqMobile.matches){
        howBar.style.transform=progScaleX(v);
        howBar.style.transformOrigin=progOrigin();
      }
      stepEls.forEach((el,i)=>el.classList.toggle('lit', mqMobile.matches ? v>(i+0.35)/stepEls.length : v>i*0.22));
    };
    const tick=()=>{
      raf=0;
      const target=howTarget();
      if(reduce()){ shown=target; paint(shown); return; }
      const damp=scrollBusy?0.32:0.22;
      shown+=(target-shown)*damp;
      if(Math.abs(target-shown)>0.0004||scrollBusy) raf=requestAnimationFrame(tick);
      else shown=target;
      paint(shown);
    };
    const kick=()=>{ if(!raf) raf=requestAnimationFrame(tick); };
    addEventListener('scroll',()=>{ scrollBusy=1; clearTimeout(scrollT); scrollT=setTimeout(()=>{ scrollBusy=0; kick(); },80); kick(); },{passive:true});
    addEventListener('resize',kick,{passive:true});
    kick();
  }
})();
</script>