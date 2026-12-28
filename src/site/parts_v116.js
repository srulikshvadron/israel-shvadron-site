<script>
/* v116: copy toast, chaos in-view motion, float/focus overlap, modal float sync */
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

  /* --- floats: hide when modal/menu; clash with focused non-float controls --- */
  const floats=[document.getElementById('a11y'),document.querySelector('aside.fab-lm')].filter(Boolean);
  const inFloat=el=>!!(el&&el.closest&&el.closest('.a11y,.fab-lm,.fab'));
  const modalOpen=()=>root.classList.contains('cmodal-open')||!!document.getElementById('cmodal')?.open;

  const rectsOverlap=(a,b,m=8)=>{
    return !(a.right+m<b.left||a.left-m>b.right||a.bottom+m<b.top||a.top-m>b.bottom);
  };
  const clashFocus=()=>{
    const ae=document.activeElement;
    if(!ae||ae===document.body||inFloat(ae)){ root.classList.remove('floats-focus-clash'); return; }
    if(!ae.matches(':focus-visible')&&!root.classList.contains('a11y-st')){ root.classList.remove('floats-focus-clash'); return; }
    const fr=ae.getBoundingClientRect();
    if(!fr.width&&!fr.height){ root.classList.remove('floats-focus-clash'); return; }
    const clash=floats.some(el=>{
      const n=el.querySelector('.fab')||el;
      return rectsOverlap(fr, n.getBoundingClientRect(), 4);
    });
    root.classList.toggle('floats-focus-clash',clash);
    if(clash){ if(!root.classList.contains('floats-hide')) root.classList.add('floats-hide'); }
    else if(root.classList.contains('floats-hide')&&!root.classList.contains('floats-hide-from-scroll')&&!modalOpen()&&!root.classList.contains('menu-open')){
      root.classList.remove('floats-hide');
    }
  };
  addEventListener('focusin',clashFocus,true);
  addEventListener('focusout',()=>setTimeout(clashFocus,0));

  /* remember scroll-driven hide from v114 (class set in parts_v114.js) */
})();
</script>