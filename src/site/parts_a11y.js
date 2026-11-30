/* ---------- v7: accessibility menu (prefs saved in this browser only) ---------- */
(()=>{ const btn=$('a11yBtn'), pnl=$('a11yPanel'), root=document.documentElement, KEY='a11y-prefs';
  let pr={}; try{ pr=JSON.parse(localStorage.getItem(KEY)||'{}') }catch(e){}
  const sync=()=>pnl.querySelectorAll('[data-a]').forEach(b=>{ if(b.dataset.a!=='reset') b.setAttribute('aria-pressed',!!pr[b.dataset.a]) });
  const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(pr)) }catch(e){} };
  const open=v=>{ pnl.hidden=!v; btn.setAttribute('aria-expanded',v); if(v) pnl.querySelector('button').focus(); };
  btn.addEventListener('click',()=>open(pnl.hidden));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!pnl.hidden){ open(false); btn.focus(); } });
  document.addEventListener('pointerdown',e=>{ if(!pnl.hidden && !pnl.contains(e.target) && !btn.contains(e.target)) open(false); });
  pnl.addEventListener('click',e=>{ const b=e.target.closest('[data-a]'); if(!b) return; const a=b.dataset.a, wasStill=!!pr.st;
    if(a==='reset'){ pr={}; ['lg','hc','st','ul'].forEach(k=>root.classList.remove('a11y-'+k)); }
    else { pr[a]=!pr[a]; root.classList.toggle('a11y-'+a,pr[a]); }
    save(); sync(); if(wasStill!==!!pr.st) location.reload(); });
  sync();
})();
