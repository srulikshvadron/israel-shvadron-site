<script>
/* v10.12: shared looping carousel + hero-demo init.
   Used by the hero dash (transform track) and the services sit-track (overflow scroll). */
(()=>{
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-st');

  const cloneOf=(el,kind)=>{
    const c=el.cloneNode(true);
    c.setAttribute('data-clone',kind);
    c.setAttribute('aria-hidden','true');
    c.setAttribute('inert','');
    c.classList.remove('on');
    if(c.id) c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
    c.removeAttribute('role');
    c.removeAttribute('aria-labelledby');
    c.removeAttribute('aria-controls');
    c.tabIndex=-1;
    return c;
  };

  const closest= (items, viewport)=>{
    const r=viewport.getBoundingClientRect(), mid=r.left+r.width/2;
    let bi=0, bd=1e9;
    items.forEach((el,i)=>{
      const q=el.getBoundingClientRect(), d=Math.abs(q.left+q.width/2-mid);
      if(d<bd){ bd=d; bi=i; }
    });
    return bi;
  };

  const scrollToEl=(scroller, el, instant)=>{
    const tr=scroller.getBoundingClientRect();
    const cr=el.getBoundingClientRect();
    const target=scroller.scrollLeft+(cr.left-tr.left);
    const snap=scroller.style.scrollSnapType;
    scroller.style.scrollSnapType='none';
    if(instant||reduce()){
      scroller.scrollLeft=target;
    }else{
      scroller.scrollTo({left:target, behavior:'smooth'});
    }
    setTimeout(()=>{ scroller.style.scrollSnapType=snap; }, instant||reduce()?50:320);
  };

  /* Public helper. mode: 'transform' | 'scroll'.
     slides = real slides only (no clones). Track is LTR for transform (hero);
     scroll mode keeps the scroller's own direction and uses physical deltas. */
  window.srulikLoopCarousel=function(opts){
    const viewport=opts.viewport, track=opts.track||opts.viewport;
    const slides=[...opts.slides].filter(el=>!el.hasAttribute('data-clone'));
    const tabs=opts.tabs? [...opts.tabs]:[];
    const N=slides.length;
    if(!viewport||!track||N<1) return {go(){}, index:()=>0, destroy(){}};
    const mode=opts.mode||'transform';
    const onChange=opts.onChange||null;
    const autoplayMs=opts.autoplayMs||0;
    const enabled=opts.enabled||(()=>true);
    const tabAttr=opts.tabAttr||'aria-pressed'; /* hero uses aria-pressed; sit uses aria-selected */
    let cur=0, pos=0, w=0, tx=0, timer=null, paused=false, manual=false, seen=true, ready=false;
    let clonesOn=false, finger=false, snapTimer=0, jump=false;

    const all=()=>[...track.children].filter(el=>el.nodeType===1 && (mode==='transform'? el.classList.contains('dwin') || el.classList.contains('sit-card') || slides.includes(el) || el.hasAttribute('data-clone'): true));

    const measure=()=>{ w=viewport.getBoundingClientRect().width||0; return w; };

    const applyTrackSize=()=>{
      if(mode!=='transform') return;
      const count=clonesOn? N+2: N;
      track.style.setProperty('--loop-w', (count*100)+'%');
      track.style.setProperty('--loop-slide', (100/count)+'%');
      track.classList.add('is-loop');
    };

    const setClones=(on)=>{
      if(N<2){ clonesOn=false; return; }
      track.querySelectorAll('[data-clone]').forEach(n=>n.remove());
      clonesOn=!!on;
      if(clonesOn){
        track.insertBefore(cloneOf(slides[N-1],'prev'), track.firstChild);
        track.appendChild(cloneOf(slides[0],'next'));
      }
      applyTrackSize();
    };

    const realToPos=i=>clonesOn? i+1: i;
    const posToReal=p=>{
      if(!clonesOn) return ((p%N)+N)%N;
      if(p<=0) return N-1;
      if(p>=N+1) return 0;
      return p-1;
    };

    const baseTx=p=>{
      const ww=w||measure();
      return -p*ww;
    };

    const setTx=(v,anim)=>{
      tx=v;
      if(snapTimer){ clearTimeout(snapTimer); snapTimer=0; }
      if(anim && !reduce()){
        track.classList.add('is-snapping');
        track.style.transition='transform .3s cubic-bezier(0.22, 1, 0.36, 1)';
      }else{
        track.classList.remove('is-snapping');
        track.style.transition='none';
      }
      track.style.transform='translate3d('+v+'px,0,0)';
      shade();
      if(anim && !reduce()){
        const done=()=>{ track.classList.remove('is-snapping'); track.style.transition='none'; track.removeEventListener('transitionend',done); afterAnim(); };
        track.addEventListener('transitionend',done);
        snapTimer=setTimeout(done, 360);
      }else if(!anim){
        afterAnim();
      }
    };

    const afterAnim=()=>{
      if(mode!=='transform'||!clonesOn) return;
      if(pos===0){ pos=N; setTx(baseTx(pos), false); }
      else if(pos===N+1){ pos=1; setTx(baseTx(pos), false); }
    };

    const shade=()=>{
      if(mode!=='transform') return;
      const ww=w||measure();
      if(!ww) return;
      slides.forEach((el,i)=>{
        const dist=Math.min(1, Math.abs((baseTx(realToPos(i))-tx)/ww));
        el.style.transform=dist?('scale('+(1-0.04*dist).toFixed(3)+')'):'';
      });
    };

    const lockHeight=()=>{
      if(mode!=='transform') return;
      const list=[...track.querySelectorAll('.dwin')];
      list.forEach(el=>{ el.style.minHeight=''; });
      viewport.style.minHeight='';
      const h=Math.max(0,...list.map(el=>el.offsetHeight));
      if(h){
        viewport.style.minHeight=h+'px';
        list.forEach(el=>{ el.style.minHeight=h+'px'; });
      }
    };

    const syncUi=()=>{
      slides.forEach((el,i)=>{
        const on=i===cur;
        el.classList.toggle('on',on);
        el.setAttribute('aria-hidden',on?'false':'true');
        if(on) el.removeAttribute('inert');
        else el.setAttribute('inert','');
      });
      tabs.forEach((t,k)=>{
        const on=k===cur;
        t.classList.toggle('on',on);
        if(tabAttr==='aria-selected'){
          t.setAttribute('aria-selected',on?'true':'false');
          t.tabIndex=on?0:-1;
        }else{
          t.setAttribute('aria-pressed',on?'true':'false');
        }
      });
      if(opts.dots){
        [...opts.dots].forEach((d,i)=>d.classList.toggle('on',i===cur));
      }
    };

    const go=(i,user,anim,via)=>{
      if(N<1) return;
      const next=((i%N)+N)%N;
      const wrapFwd=via==='fwd' && clonesOn && cur===N-1 && next===0;
      const wrapBack=via==='back' && clonesOn && cur===0 && next===N-1;
      cur=next;
      if(user){ manual=true; clearInterval(timer); timer=null; }
      syncUi();
      if(onChange) onChange(cur, !!user);
      if(mode==='transform'){
        measure();
        if(wrapFwd) pos=N+1;
        else if(wrapBack) pos=0;
        else pos=realToPos(cur);
        setTx(baseTx(pos), anim!==false && !reduce());
        shade();
        lockHeight();
      }else if(enabled()){
        const el=slides[cur];
        if(el) scrollToEl(track, el, anim===false || reduce());
      }
    };

    const startAuto=()=>{
      if(timer||manual||reduce()||!ready||!autoplayMs) return;
      timer=setInterval(()=>{
        if(!paused&&seen&&!document.hidden&&!manual&&!reduce()) go(cur+1,false,true,'fwd');
      }, autoplayMs);
    };

    /* ---- transform drag (hero) ---- */
    let pid=null,x0=0,y0=0,t0=0,tx0=0,axis=null;
    const onMove=e=>{
      if(pid==null||e.pointerId!==pid) return;
      const dx=e.clientX-x0, dy=e.clientY-y0;
      if(!axis){
        if(Math.abs(dx)<8 && Math.abs(dy)<8) return;
        axis=(Math.abs(dx)>Math.abs(dy)*1.15)?'h':'v';
        if(axis==='h'){
          try{ viewport.setPointerCapture(pid); }catch(_){}
        }
      }
      if(axis!=='h') return;
      e.preventDefault();
      setTx(tx0+dx, false);
      shade();
    };
    const onEnd=e=>{
      if(pid==null||(e.pointerId!=null&&e.pointerId!==pid)) return;
      const dx=(e.clientX||x0)-x0, dt=Math.max(16, performance.now()-t0), vel=dx/dt;
      const was=axis; pid=null; axis=null;
      if(was!=='h') return;
      measure();
      const thresh=0.2*w, flick=0.4;
      if(dx<-thresh||vel<-flick) go(cur+1,true,true,'fwd');
      else if(dx>thresh||vel>flick) go(cur-1,true,true,'back');
      else go(cur,true,true);
    };

    /* ---- scroll mode loop (services) ---- */
    let scrollTick=0, settleTimer=0;
    const onScroll=()=>{
      if(!enabled()||jump||finger||N<2) return;
      if(scrollTick) return;
      scrollTick=requestAnimationFrame(()=>{
        scrollTick=0;
        const nodes=[...track.children].filter(el=>el.nodeType===1 && (el.classList.contains('sit-card')||el.hasAttribute('data-clone')||slides.includes(el)));
        if(!nodes.length) return;
        const i=closest(nodes, track);
        const el=nodes[i];
        if(el && el.getAttribute('data-clone')==='prev'){
          jump=true;
          scrollToEl(track, slides[N-1], true);
          if(cur!==N-1){ cur=N-1; syncUi(); if(onChange) onChange(cur,true); }
          setTimeout(()=>{ jump=false; }, 80);
        }else if(el && el.getAttribute('data-clone')==='next'){
          jump=true;
          scrollToEl(track, slides[0], true);
          if(cur!==0){ cur=0; syncUi(); if(onChange) onChange(cur,true); }
          setTimeout(()=>{ jump=false; }, 80);
        }else{
          const ri=slides.indexOf(el);
          if(ri>=0 && ri!==cur){ cur=ri; syncUi(); if(onChange) onChange(cur,true); }
        }
      });
    };
    const onScrollSettle=()=>{
      clearTimeout(settleTimer);
      settleTimer=setTimeout(onScroll, 80);
    };

    const bindTransform=()=>{
      viewport.addEventListener('pointerdown',e=>{
        if(e.pointerType==='mouse'&&e.button!==0) return;
        pid=e.pointerId; x0=e.clientX; y0=e.clientY; t0=performance.now();
        measure(); tx0=baseTx(pos); axis=null;
        track.classList.remove('is-snapping');
        track.style.transition='none';
      },{passive:true});
      viewport.addEventListener('pointermove',onMove,{passive:false});
      viewport.addEventListener('pointerup',onEnd,{passive:true});
      viewport.addEventListener('pointercancel',onEnd,{passive:true});
    };

    const bindScroll=()=>{
      track.addEventListener('pointerdown',()=>{ finger=true; },{passive:true});
      track.addEventListener('pointerup',()=>{ finger=false; onScrollSettle(); },{passive:true});
      track.addEventListener('pointercancel',()=>{ finger=false; onScrollSettle(); },{passive:true});
      track.addEventListener('scroll',onScrollSettle,{passive:true});
    };

    const syncMode=()=>{
      if(mode==='transform'){
        setClones(N>=2);
        measure();
        pos=realToPos(cur);
        applyTrackSize();
        setTx(baseTx(pos), false);
        lockHeight();
      }else{
        const on=enabled() && N>=2;
        setClones(on);
        if(on){
          jump=true;
          scrollToEl(track, slides[cur], true);
          setTimeout(()=>{ jump=false; }, 80);
        }else{
          track.scrollLeft=0;
        }
      }
      syncUi();
    };

    tabs.forEach((t,k)=>t.addEventListener('click',()=>go(k,true,true)));
    const host=opts.hoverRoot||viewport;
    host.addEventListener('pointerenter',()=>{paused=true});
    host.addEventListener('pointerleave',()=>{paused=false});
    host.addEventListener('focusin',()=>{paused=true});
    host.addEventListener('focusout',()=>{paused=false});
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>{seen=es[0].isIntersecting},{threshold:.25}).observe(opts.hoverRoot||viewport);
    }
    if(mode==='transform') bindTransform();
    else bindScroll();
    addEventListener('resize',()=>{ syncMode(); });
    if(opts.mq) opts.mq.addEventListener('change',()=>syncMode());

    applyTrackSize();
    syncMode();
    if(mode==='transform'){
      viewport.classList.add('settled');
      setTimeout(()=>{ viewport.classList.add('settled'); lockHeight(); }, 2000);
    }
    ready=true;
    startAuto();
    return {go, index:()=>cur, destroy(){ clearInterval(timer); }, stop(){ manual=true; clearInterval(timer); timer=null; }};
  };

  /* ---- hero demo ---- */
  const set=document.getElementById('dashset');
  if(set){
    const dash=set.querySelector('.dash');
    const track=dash.querySelector('.dash-track')||dash;
    const tabs=[...set.querySelectorAll('.dtab')];
    const slides=[...track.querySelectorAll('.dwin')].filter(el=>!el.hasAttribute('data-clone'));
    window.srulikHeroCarousel = window.srulikLoopCarousel({
      viewport:dash,
      track,
      slides,
      tabs,
      mode:'transform',
      tabAttr:'aria-pressed',
      hoverRoot:set,
      autoplayMs:7000
    });
  }
})();
</script>
