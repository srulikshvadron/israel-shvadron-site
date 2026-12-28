<script>
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-st');
const mq = matchMedia('(max-width: 900px)');
const $=id=>document.getElementById(id);
/* ---------- v8: contact form, same flow as the live site (POST /api/contact) ---------- */
(()=>{ const f=$('cform'); if(!f) return; const err=$('ferr'), btn=$('fsend');
  const fld={name:$('c-name'),phone:$('c-phone'),email:$('c-email'),message:$('c-msg')};
  const DRAFT_KEY='srulik-contact-draft-'+(I18N.lang||document.documentElement.lang||'he');
  const draftSave=()=>{ try{ sessionStorage.setItem(DRAFT_KEY,JSON.stringify({name:fld.name.value,phone:fld.phone.value,email:fld.email.value,message:fld.message.value,marketing:!!f.querySelector('#c-tips')?.checked})); }catch(_){} };
  const draftLoad=()=>{ try{ const raw=sessionStorage.getItem(DRAFT_KEY); if(!raw) return; const d=JSON.parse(raw);
    if(d.name!=null) fld.name.value=d.name; if(d.phone!=null) fld.phone.value=d.phone; if(d.email!=null) fld.email.value=d.email; if(d.message!=null) fld.message.value=d.message;
    const tips=f.querySelector('#c-tips'); if(tips&&d.marketing) tips.checked=true; }catch(_){} };
  let draftT=0; const draftSchedule=()=>{ clearTimeout(draftT); draftT=setTimeout(draftSave,320); };
  draftLoad();
  Object.values(fld).forEach(x=>x.addEventListener('input',draftSchedule));
  f.querySelector('#c-tips')?.addEventListener('change',draftSave);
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
      else { $('fokp').textContent=j&&j.confirmationSent?I18N.okc:I18N.ok; $('fbody').hidden=true; $('fok').hidden=false; f.reset(); try{ sessionStorage.removeItem(DRAFT_KEY); }catch(_){} }
    }catch(_){ show(I18N.err); }
    btn.disabled=false; btn.textContent=I18N.submit; f.removeAttribute('aria-busy'); });
})();
/* ---------- v8: mobile menu ---------- */
(()=>{ const b=$('burger'), m=$('mmenu'); if(!b) return;
  /* v114: animated open/close (slide + fade). hidden is kept for a11y but applied after the close transition. */
  const root=document.documentElement;
  const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('a11y-st');
  let closeT=0, lockY=null;
  /* v114 full menu: while open, everything outside the header and the panel is inert, and inside the header
     only the burger stays tabbable (in Hebrew the logo follows the burger in DOM order and used to catch Tab). */
  let bgSaved=[];
  const bgInert=on=>{
    if(on){
      if(bgSaved.length) return;
      const hdr=b.closest('header');
      const mark=el=>{ if(el===hdr || el===m || el===bd || el.hasAttribute('inert') || el.tagName==='SCRIPT' || el.tagName==='STYLE') return; el.setAttribute('inert',''); bgSaved.push(el); };
      [...document.body.children].forEach(mark);
      if(hdr) [...hdr.querySelectorAll('a[href],button,input,[tabindex]')].forEach(el=>{ if(el!==b && !el.contains(b)) mark(el); });
    }else{
      bgSaved.forEach(el=>el.removeAttribute('inert')); bgSaved=[];
    }
  };
  /* v114 android: non-layout-changing scroll lock. No body position:fixed (that collapsed the document and
     reset scrollY to 0, which made the header-shrink var --hp recompute), no scrollTo on close.
     html.menu-locked gets overflow:hidden (CSS); touch gestures outside the panel are cancelled; keyboard
     scroll keys are blocked outside the panel. scrollY never changes. */
  let locked=false;
  const inPanel=t=>!!(t && t.closest && (t.closest('#mmenu')===m));
  const blockTouch=e=>{ if(locked && !inPanel(e.target) && e.cancelable) e.preventDefault(); };
  const blockKeys=e=>{
    if(!locked) return;
    if([' ','PageDown','PageUp','Home','End','ArrowDown','ArrowUp'].includes(e.key) && !inPanel(e.target) && !(e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) e.preventDefault();
  };
  const lock=()=>{
    if(locked) return;
    locked=true; lockY=scrollY;
    root.classList.add('menu-locked');
    document.addEventListener('touchmove',blockTouch,{passive:false});
    document.addEventListener('wheel',blockTouch,{passive:false});
    document.addEventListener('keydown',blockKeys);
  };
  const unlock=()=>{
    if(!locked) return;
    locked=false; lockY=null;
    root.classList.remove('menu-locked');
    document.removeEventListener('touchmove',blockTouch,{passive:false});
    document.removeEventListener('wheel',blockTouch,{passive:false});
    document.removeEventListener('keydown',blockKeys);
  };
  const set=o=>{
    clearTimeout(closeT);
    b.setAttribute('aria-expanded',o); b.setAttribute('aria-label',o?b.dataset.close:b.dataset.open);
    if(o){
      lock();
      m.hidden=false;
      m.removeAttribute('inert');
      root.classList.add('menu-open');
      bgInert(true); /* v114 full menu: keep the header logo / skip link out of the Tab order (Hebrew Tab bug) */
      /* fade: make sure the closed state (opacity 0) is rendered before the open class starts the transition */
      m.classList.remove('is-open'); bd.classList.remove('is-open');
      void m.offsetWidth;
      requestAnimationFrame(()=>{ void m.offsetWidth; requestAnimationFrame(()=>{
        if(b.getAttribute('aria-expanded')!=='true') return;
        bd.classList.add('is-open'); m.classList.add('is-open');
      }); });
      m.querySelector('a').focus({preventScroll:true});
    }else{
      bgInert(false);
      m.classList.remove('is-open');
      root.classList.remove('menu-open'); bd.classList.remove('is-open');
      m.setAttribute('inert','');
      unlock(); /* release the scroll lock now, at the saved position, so a menu-link navigation that follows is not undone later */
      const fin=()=>{ if(!m.classList.contains('is-open')){ m.hidden=true; } };
      if(rm()) fin(); else closeT=setTimeout(fin,220); /* v114 full menu: fade out ~180ms */
    }
  };
  m.setAttribute('inert','');
  /* v114g: dim backdrop behind the drawer; tap closes */
  const bd=document.createElement('div'); bd.className='mmenu-backdrop'; bd.setAttribute('aria-hidden','true');
  m.parentNode.insertBefore(bd, m);
  bd.addEventListener('click',()=>{ if(m.classList.contains('is-open')){ set(false); b.focus({preventScroll:true}); } });
  b.addEventListener('click',()=>set(!m.classList.contains('is-open')));
  /* focus trap while open: Tab cycles burger + drawer items */
  document.addEventListener('keydown',e=>{
    if(e.key!=='Tab'||!m.classList.contains('is-open')) return;
    const items=[b,...m.querySelectorAll('a[href],button:not([disabled])')].filter(n=>n.getClientRects().length);
    if(!items.length) return;
    const first=items[0], last=items[items.length-1], ae=document.activeElement;
    if(e.shiftKey && (ae===first || !items.includes(ae))){ e.preventDefault(); last.focus({preventScroll:true}); }
    else if(!e.shiftKey && (ae===last || !items.includes(ae))){ e.preventDefault(); first.focus({preventScroll:true}); }
  });
  window.srulikMenu={close:()=>{ if(m.classList.contains('is-open')) set(false); }, closeNow:()=>{ if(!locked && m.hidden) return; clearTimeout(closeT); m.classList.remove('is-open'); root.classList.remove('menu-open'); m.setAttribute('inert',''); bgInert(false); m.hidden=true; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-label',b.dataset.open); unlock(); bd.classList.remove('is-open'); }};
  m.addEventListener('click',e=>{ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!m.hidden){ set(false); b.focus({preventScroll:true}); } });
  mq.addEventListener('change',()=>{ if(!mq.matches) set(false); });
})();

/* ---------- v4: header shrink (same easing as the original site) ---------- */
(()=>{ const h=$('top'); let a=0, n=0, last=0, loop=0;
  const target=()=>document.documentElement.classList.contains('menu-locked')||document.body.style.position==='fixed'?n:Math.min(1,Math.max(0,scrollY/100)); /* frozen while the mobile menu is open */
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
