<script>
/* v10.7: contact modal; #about pin (content-visibility + sticky header) */
(()=>{
  const dlg=document.getElementById('cmodal');
  const slot=document.getElementById('cmodal-form-slot');
  const wrap=document.getElementById('cform-wrap');
  const form=document.getElementById('cform');
  const closeBtn=document.getElementById('cmodal-close');
  const root=document.documentElement;

  const reveal=()=>{
    document.querySelectorAll('#services,#how,#tech,#about,.photo').forEach(n=>{n.style.contentVisibility='visible'});
  };
  const pinTo=(id)=>{
    const el=document.getElementById(id);
    if(!el) return;
    reveal();
    const prev=root.style.scrollBehavior;
    root.style.scrollBehavior='auto';
    const hdr=parseFloat(getComputedStyle(root).getPropertyValue('--hdr'))||0;
    const y=Math.max(0,el.getBoundingClientRect().top+scrollY-hdr);
    scrollTo(0,y);
    root.style.scrollBehavior=prev;
  };

  if(dlg&&form){
    if(slot&&form.parentNode!==slot) slot.appendChild(form);
    if(wrap) wrap.hidden=true;
    root.classList.add('has-cmodal');
    let trigger=null, locked=false, lockY=0;
    const hideFabs=on=>{
      document.querySelectorAll('.fab-lm,.a11y').forEach(n=>{
        if(on) n.setAttribute('aria-hidden','true');
        else n.removeAttribute('aria-hidden');
      });
    };
    const applyPin=()=>{
      const b=document.body;
      root.classList.add('cmodal-open');
      b.style.position='fixed';
      b.style.top='-'+lockY+'px';
      b.style.left='0';
      b.style.right='0';
      b.style.width='100%';
      b.style.overflow='hidden';
    };
    const lock=on=>{
      if(on){
        if(!locked) lockY=window.scrollY||0;
        locked=true;
        applyPin();
        hideFabs(true);
      }else{
        if(!locked){ hideFabs(false); return; }
        locked=false;
        const b=document.body;
        root.classList.remove('cmodal-open');
        b.style.position='';
        b.style.top='';
        b.style.left='';
        b.style.right='';
        b.style.width='';
        b.style.overflow='';
        const prev=root.style.scrollBehavior;
        root.style.scrollBehavior='auto';
        window.scrollTo(0, lockY);
        root.style.scrollBehavior=prev;
        hideFabs(false);
      }
    };
    const focusTrigger=()=>{
      const t=trigger; trigger=null;
      if(t&&typeof t.focus==='function'){
        try{ t.focus({preventScroll:true}); }
        catch(_){ try{ t.focus(); }catch(__){} }
      }
    };
    const open=from=>{
      trigger=from||document.activeElement;
      /* Pin before showModal: on mobile Chrome, showModal() applies a UA
         scroll block and resets scrollY to 0. Saving Y first and fixing
         the body keeps the page where it was, behind the dialog and after close. */
      lock(true);
      if(typeof dlg.showModal==='function'){
        if(!dlg.open) dlg.showModal();
      }else{
        dlg.setAttribute('open','');
        dlg.setAttribute('aria-modal','true');
      }
      applyPin();
    };
    const close=()=>{
      if(typeof dlg.close==='function'){
        if(dlg.open) dlg.close();
      }else{
        dlg.removeAttribute('open');
        lock(false);
        focusTrigger();
      }
    };
    dlg.addEventListener('close',()=>{
      lock(false);
      focusTrigger();
    });
    if(closeBtn) closeBtn.addEventListener('click',()=>close());
    dlg.addEventListener('click',e=>{ if(e.target===dlg) close(); });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape') return;
      if(dlg.open||dlg.hasAttribute('open')) close();
    });

    const isOpenLink=a=>{
      if(!a||a.closest('#cmodal')) return false;
      if(a.classList.contains('js-open-contact')) return true;
      const href=a.getAttribute('href')||'';
      return href==='#contact'||href==='#cform'||href==='#cmodal';
    };
    document.addEventListener('click',e=>{
      const a=e.target.closest('a');
      if(!isOpenLink(a)||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
      e.preventDefault();
      open(a);
    });
    if(location.hash==='#contact'||location.hash==='#cform'||location.hash==='#cmodal'){
      requestAnimationFrame(()=>open(null));
    }
  }

  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href="#about"]');
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    if(a.closest('#cmodal')) return;
    e.preventDefault();
    if(location.hash!=='#about') history.pushState(null,'','#about');
    requestAnimationFrame(()=>requestAnimationFrame(()=>pinTo('about')));
  });
  addEventListener('hashchange',()=>{ if(location.hash==='#about') requestAnimationFrame(()=>requestAnimationFrame(()=>pinTo('about'))); });
  addEventListener('popstate',()=>{ if(location.hash==='#about') requestAnimationFrame(()=>requestAnimationFrame(()=>pinTo('about'))); });
  if(location.hash==='#about') requestAnimationFrame(()=>requestAnimationFrame(()=>pinTo('about')));
})();
</script>
