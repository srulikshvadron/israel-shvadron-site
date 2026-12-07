<script>
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-st');
const mq = matchMedia('(max-width: 900px)');
const $=id=>document.getElementById(id);
/* ---------- v8: contact form, same flow as the live site (POST /api/contact) ---------- */
(()=>{ const f=$('cform'); if(!f) return; const err=$('ferr'), btn=$('fsend');
  const fld={name:$('c-name'),phone:$('c-phone'),email:$('c-email'),message:$('c-msg')};
  const clear=()=>{ Object.values(fld).forEach(x=>{ x.removeAttribute('aria-invalid'); const d=(x.getAttribute('aria-describedby')||'').split(' ').filter(i=>i&&i!=='ferr').join(' '); if(d) x.setAttribute('aria-describedby',d); else x.removeAttribute('aria-describedby'); }); };
  const show=(m,bad)=>{ clear(); err.textContent=m; err.hidden=!m;
    if(m&&bad&&bad.length){ bad.forEach(x=>{ x.setAttribute('aria-invalid','true'); x.setAttribute('aria-describedby',((x.getAttribute('aria-describedby')||'')+' ferr').trim()); }); bad[0].focus(); } };
  const fix=x=>{ if(x.getAttribute('aria-invalid')!=='true') return; const ph=fld.phone,em=fld.email; const both=(x===ph||x===em)&&ph.getAttribute('aria-invalid')==='true'&&em.getAttribute('aria-invalid')==='true';
    const un=[x]; if(both) un.push(x===ph?em:ph);
    un.forEach(y=>{ y.removeAttribute('aria-invalid'); const d=(y.getAttribute('aria-describedby')||'').split(' ').filter(i=>i&&i!=='ferr').join(' '); if(d) y.setAttribute('aria-describedby',d); else y.removeAttribute('aria-describedby'); });
    if(!Object.values(fld).some(y=>y.getAttribute('aria-invalid')==='true')){ err.textContent=''; err.hidden=true; } };
  Object.values(fld).forEach(x=>x.addEventListener('input',()=>{ if(x===fld.phone||x===fld.email){ if(String(x.value).trim()) fix(x); } else if(String(x.value).trim().length>=(x===fld.message?5:1)) fix(x); }));
  f.addEventListener('submit',async e=>{ e.preventDefault(); show('');
    const d=Object.fromEntries(new FormData(f)); d.locale=I18N.lang; d.marketingConsent=d.marketingConsent==='true'||d.marketingConsent==='on';
    if(!String(d.name||'').trim()) return show(I18N.ename,[fld.name]);
    if(!String(d.phone||'').trim()&&!String(d.email||'').trim()) return show(I18N.econtact,[fld.phone,fld.email]);
    if(String(d.message||'').trim().length<5) return show(I18N.emsg,[fld.message]);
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
  const foc=()=>[...pnl.querySelectorAll('button,a[href]')].filter(x=>!x.disabled&&x.offsetParent!==null);
  document.addEventListener('keydown',e=>{ if(pnl.hidden) return;
    if(e.key==='Escape'){ open(false); btn.focus(); return; }
    if(e.key==='Tab'){ const f=foc(); if(!f.length) return; const first=f[0], last=f[f.length-1], a=document.activeElement;
      if(!pnl.contains(a)){ e.preventDefault(); (e.shiftKey?last:first).focus(); }
      else if(e.shiftKey&&a===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey&&a===last){ e.preventDefault(); first.focus(); } } });
  document.addEventListener('focusin',e=>{ if(!pnl.hidden&&!pnl.contains(e.target)&&!btn.contains(e.target)){ const f=foc(); if(f.length) f[0].focus(); } });
  document.addEventListener('pointerdown',e=>{ if(!pnl.hidden && !pnl.contains(e.target) && !btn.contains(e.target)) open(false); });
  pnl.addEventListener('click',e=>{ const b=e.target.closest('[data-a]'); if(!b) return; const a=b.dataset.a, wasStill=!!pr.st;
    if(a==='reset'){ pr={}; ['lg','hc','st','ul'].forEach(k=>root.classList.remove('a11y-'+k)); }
    else { pr[a]=!pr[a]; root.classList.toggle('a11y-'+a,pr[a]); }
    save(); sync(); if(wasStill!==!!pr.st) location.reload(); });
  sync();
})();

if($('flogo')) $('flogo').src=$('hlogo').src;
</script>
