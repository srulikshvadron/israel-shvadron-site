<script>
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-st');
const mq = matchMedia('(max-width: 900px)');
const $=id=>document.getElementById(id);
/* ---------- v8: contact form, same flow as the live site (POST /api/contact) ---------- */
(()=>{ const f=$('cform'); if(!f) return; const err=$('ferr'), btn=$('fsend');
  const show=m=>{ err.textContent=m; err.hidden=!m; };
  f.addEventListener('submit',async e=>{ e.preventDefault(); show('');
    const d=Object.fromEntries(new FormData(f)); d.locale=I18N.lang;
    if(!String(d.name||'').trim()) return show(I18N.ename);
    if(!String(d.phone||'').trim()&&!String(d.email||'').trim()) return show(I18N.econtact);
    if(String(d.message||'').trim().length<5) return show(I18N.emsg);
    btn.disabled=true; btn.textContent=I18N.sending; f.setAttribute('aria-busy','true');
    try{ const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
      const j=await r.json().catch(()=>null);
      if(!r.ok){ show((j&&j.error)||I18N.err); }
      else { $('fokp').textContent=j&&j.confirmationSent?I18N.okc:I18N.ok; $('fbody').hidden=true; $('fok').hidden=false; f.reset(); }
    }catch(_){ show(I18N.err); }
    btn.disabled=false; btn.textContent=I18N.submit; f.removeAttribute('aria-busy'); });
})();
/* ---------- v8: mobile menu ---------- */
(()=>{ const b=$('burger'), m=$('mmenu'); if(!b) return;
  const set=o=>{ m.hidden=!o; b.setAttribute('aria-expanded',o); b.setAttribute('aria-label',o?b.dataset.close:b.dataset.open); document.documentElement.classList.toggle('menu-open',o); if(o) m.querySelector('a').focus(); };
  b.addEventListener('click',()=>set(m.hidden));
  m.addEventListener('click',e=>{ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!m.hidden){ set(false); b.focus(); } });
  mq.addEventListener('change',()=>{ if(!mq.matches) set(false); });
})();

/* ---------- v4: header shrink (same easing as the original site) ---------- */
(()=>{ const h=$('top'); let a=0, n=0, last=0, loop=0;
  const target=()=>Math.min(1,Math.max(0,scrollY/100));
  const tick=t=>{ const dt=Math.min(64,t-(last||t)); last=t; let c=(n-a)*(1-Math.exp(-dt/50)); const m=dt/220; c=Math.max(-m,Math.min(m,c)); a+=c;
    if(Math.abs(n-a)<.002){ a=n; loop=0; last=0; } else loop=requestAnimationFrame(tick); h.style.setProperty('--hp',a.toFixed(4)); };
  const on=()=>{ n=target(); if(reduce){ a=n; h.style.setProperty('--hp',a); return; } if(!loop){ last=0; loop=requestAnimationFrame(tick); } };
  addEventListener('scroll',on,{passive:true}); a=n=target(); h.style.setProperty('--hp',a);
})();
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

if($('flogo')) $('flogo').src=$('hlogo').src;
</script>
