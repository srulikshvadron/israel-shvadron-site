<script>
/* preview-only diagnostic badge: only when the URL has ?diag=1 */
(()=>{
  try{ if(new URLSearchParams(location.search).get('diag')!=='1') return; }catch(e){ return; }
  const root=document.documentElement;
  const box=document.createElement('div');
  box.id='diagBadge';
  box.setAttribute('dir','ltr');
  box.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;background:rgba(0,0,0,.82);color:#fff;font:12px/1.45 monospace;padding:8px 10px;border-radius:8px;pointer-events:none;white-space:pre-wrap;text-align:left';
  document.body.appendChild(box);
  const ua=navigator.userAgent;
  const cm=(ua.match(/Chrome\/[\d.]+/)||[''])[0];
  const dev=(ua.match(/Android[^;)]*/) || ua.match(/iPhone OS [\d_]+/) || [''])[0];
  let stored='?'; try{ const p=JSON.parse(localStorage.getItem('a11y-prefs')||'{}'); stored=String(!!p.st); }catch(e){ stored='err'; }
  let fade='(open the menu)';
  const render=()=>{
    const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.textContent='diag | prefers-reduced-motion: '+rm+'\na11y stop-animations (a11y-st): class='+root.classList.contains('a11y-st')+' stored='+stored+'\nmenu open fade: '+fade+'\nUA: '+(dev?dev+' ':'')+cm+' '+( /Mobile/.test(ua)?'Mobile':'');
  };
  render();
  const m=document.getElementById('mmenu');
  if(m){
    let sampling=false;
    const burger=document.getElementById('burger');
    const start=()=>{
      if(sampling) return; sampling=true;
      const t0=performance.now(); let tFirst=null, tDone=null, samples=[];
      const tick=()=>{
        const o=parseFloat(getComputedStyle(m).opacity); const t=performance.now()-t0;
        samples.push(o);
        if(tFirst===null && o>0.01) tFirst=t;
        if(o>=0.99){ tDone=t; }
        if(tDone===null && t<2500){ requestAnimationFrame(tick); return; }
        sampling=false;
        const mid=samples.filter(x=>x>0.02&&x<0.98).length;
        const cs=getComputedStyle(m);
        fade=(tDone!==null&&tFirst!==null?Math.round(tDone-tFirst):'?')+'ms (tap->visible '+Math.round(tDone??-1)+'ms), in-between frames: '+mid+', css: '+cs.transitionDuration+' '+cs.transitionTimingFunction;
        render();
      };
      requestAnimationFrame(tick);
    };
    if(burger) burger.addEventListener('click',()=>{ setTimeout(()=>{ if(burger.getAttribute('aria-expanded')==='true') start(); },0); },true);
  }
  setInterval(render,1000);
})();
</script>
