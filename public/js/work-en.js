(function(){
const WA_SM='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-st');
const mq = matchMedia('(max-width: 900px)');
const $=id=>document.getElementById(id);
const bi=(i)=>`class="bi" style="--i:${i}"`;
function countTo(el,from,to,dur,fmt){ if(!el) return; const t0=performance.now(); const f=fmt||(n=>Math.round(n).toLocaleString('en-US'));
  const step=t=>{const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3); el.textContent=f(from+(to-from)*e); if(k<1) requestAnimationFrame(step)}; requestAnimationFrame(step); }
const q=(v,s)=>v.querySelector(s), qa=(v,s)=>[...v.querySelectorAll(s)];

/* ---------- 12 different system screens ---------- */
const VIEWS={
 orders:{sys:'Order system', html:()=>`<div class="v-orders">
   <div class="vh" ${bi(0)}><b>Open orders</b><span class="vtag">Today: <span class="count" data-c>13</span></span></div>
   <div class="row h" ${bi(1)}><div>Customer</div><div>Item</div><div>Qty</div><div>Date</div><div>Status</div></div>
   <div class="row nw"><div><b>Community center</b></div><div>Bourekas tray</div><div class="num">3</div><div>Tuesday</div><div><span class="pill okc">Received</span></div></div>
   ${[['Kindergarten','Cheesecake','2','Monday','Preparing'],['Neighborhood restaurant','Vegetable quiche','5','Monday','Shipped'],['Corner shop','Challahs','8','Saturday','Preparing'],['Youth club','Casserole','4','Saturday','Preparing']].map((r,i)=>`<div class="row" ${bi(i+2)}><div>${r[0]}</div><div>${r[1]}</div><div class="num">${r[2]}</div><div>${r[3]}</div><div><span class="pill">${r[4]}</span></div></div>`).join('')}
  </div>`,
  up:(v,T)=>{ T(()=>{q(v,'.row.nw').classList.add('in'); const rs=qa(v,'.row:not(.h):not(.nw)'); rs[rs.length-1].classList.add('gone'); countTo(q(v,'[data-c]'),13,14,700)},0); }},
 shifts:{sys:'Shift schedule', html:()=>{ const W=[['Moshe',['m','e','m','e','']],['Danny',['','m','m','','e']],['Shira',['e','','e','m','m']]];
   return `<div class="v-shifts"><div class="vh" ${bi(0)}><b>This week</b><span class="vtag">3 employees</span></div>
   <div class="sg"><div class="dh"></div>${['Sun','Mon','Tue','Wed','Thu'].map((d,i)=>`<div class="dh" ${bi(1)}>${d}</div>`).join('')}
   ${W.map((w,wi)=>`<div class="wn" ${bi(wi+2)}>${w[0]}</div>`+w[1].map((s,di)=>`<div class="${s?s:'c'}" data-w="${wi}" data-d="${di}" ${bi(wi+2+di*.3)}>${s==='m'?'AM':s==='e'?'PM':''}</div>`).join('')).join('')}</div>
   <div class="banner"><i>⇄</i> Swap approved: Wednesday PM shift moved to Danny</div></div>`},
  up:(v,T)=>{ const a=q(v,'[data-w="0"][data-d="3"]'), b=q(v,'[data-w="1"][data-d="3"]');
   T(()=>a.classList.add('leave'),0);
   T(()=>{a.className='c';a.textContent='';a.style.opacity=1;b.className='e arrive flash';b.textContent='PM'},650);
   T(()=>q(v,'.banner').classList.add('on'),1100); }},
 inventory:{sys:'Inventory', html:()=>`<div class="v-inv"><div class="vh" ${bi(0)}><b>Warehouse stock</b><span class="vtag" data-st>OK</span></div>
   ${[['Flour','9 sacks',45],['Sugar','14 kg',70],['Yeast','30 pk',85],['Oil','6 btl',40],['Eggs','12 trays',60]].map((r,i)=>`<div class="it" ${bi(i+1)} data-it="${i}"><div>${r[0]}</div><div class="ibar"><i style="width:${r[2]}%"></i></div><div class="q">${r[1]}</div></div>`).join('')}
   <div class="banner"><i>✓</i> Supplier order created automatically: 20 sacks of flour</div></div>`,
  up:(v,T)=>{ const r=q(v,'[data-it="0"]'); T(()=>{const i=q(r,'.ibar i');i.style.width='10%';i.classList.add('low');q(r,'.q').textContent='2 sacks';r.classList.add('flash');const s=q(v,'[data-st]');s.textContent='Low stock';s.classList.add('warn')},0);
   T(()=>q(v,'.banner').classList.add('on'),1200); }},
 debts:{sys:'Debts and payments', html:()=>`<div class="v-debt"><div class="top" ${bi(0)}><div class="big"><small>Open balance</small>₪<span class="count" data-c>18,450</span></div>
   <div class="chart">${[30,44,38,52,47,22].map((h,i)=>`<i class="${i==5?'cur':''}" style="height:${h}px"></i>`).join('')}</div></div>
   ${[['Neighborhood restaurant · March invoice','₪1,200','warn','Owed'],['Corner shop · February invoice','₪850','','Reminded'],['Bakery · March invoice','₪2,300','okc','Paid']].map((r,i)=>`<div class="cl" ${bi(i+1)} data-cl="${i}"><span>${r[0]}</span><span>${r[1]} <span class="pill ${r[2]}">${r[3]}</span></span></div>`).join('')}</div>`,
  up:(v,T)=>{ T(()=>{countTo(q(v,'[data-c]'),18450,17250,1100); q(v,'.chart .cur').style.height='58px'; const r=q(v,'[data-cl="0"]'); r.classList.add('flash'); const p=q(r,'.pill'); p.className='pill okc'; p.textContent='Paid'},0); }},
 gemach:{sys:'Free-loan fund', html:()=>`<div class="v-gm"><div class="vh" ${bi(0)}><b>Active loans</b><span class="vtag">Fund: ₪120,000</span></div>
   <div class="loan nw"><div class="t"><b>Yaakov R.</b><span>₪4,000 · 10 payments</span></div><div class="dots">${'<i></i>'.repeat(10)}</div><div class="g"><span>Guarantors: <b data-g>0</b>/2</span><span class="pill" data-s>Awaiting guarantors</span></div></div>
   ${[['Chaim P.','₪6,000 · 12 payments',12,7],['Rachel O.','₪2,500 · 5 payments',5,4],['Menachem K.','₪3,000 · 6 payments',6,1]].map((r,i)=>`<div class="loan" ${bi(i+1)}><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><div class="dots">${Array.from({length:r[2]},(_,j)=>`<i class="${j<r[3]?'p':''}"></i>`).join('')}</div></div>`).join('')}</div>`,
  up:(v,T)=>{ T(()=>q(v,'.loan.nw').classList.add('in'),0); T(()=>{q(v,'[data-g]').textContent='1'},900); }},
 donations:{sys:'Donation campaign', html:()=>`<div class="v-don"><div ${bi(0)}><div class="camp">Passover food baskets · Goal ₪50,000</div><div class="amt">₪<span class="count" data-c>31,200</span> <small>(<span data-p>62</span>%)</small></div></div>
   <div class="pb" ${bi(1)}><i style="width:62.4%"></i></div>
   <div class="feed"><div class="d nw"><span><b>Moshe L.</b> · for the baskets</span><span class="plus">+₪500</span></div>
   ${[['Sarah G.','₪180'],['V. family','₪1,000'],['Anonymous','₪360'],['David F.','₪250']].map((r,i)=>`<div class="d" ${bi(i+2)}><span>${r[0]}</span><span class="plus" style="color:var(--ink2)">+${r[1]}</span></div>`).join('')}</div></div>`,
  up:(v,T)=>{ T(()=>{countTo(q(v,'[data-c]'),31200,31700,1200); q(v,'.pb i').style.width='63.4%'; q(v,'.d.nw').classList.add('in'); countTo(q(v,'[data-p]'),62,63,1200)},0); }},
 volunteers:{sys:'Volunteer scheduling', html:()=>`<div class="v-vol"><div class="vh" ${bi(0)}><b>This week’s distribution</b><span class="vtag">4 per day</span></div>
   <div class="days">${[['Mon',['R','S','M','Y'],262],['Tue',['A','D',''],200],['Wed',['C','N','L',''],150],['Thu',['B','T','G'],320]].map((d,i)=>{const s=[...d[1]];while(s.length<4)s.push('');return `<div class="day ${s.every(x=>x)?'full':''}" ${bi(i+1)} data-day="${i}"><b>${d[0]}</b><div class="slots">${s.map(x=>`<i class="${x?'f':''}" style="--h:${d[2]}">${x}</i>`).join('')}</div><span class="cap">${s.filter(x=>x).length}/4</span></div>`}).join('')}</div>
   <div class="banner"><i>✓</i> Esther assigned to Thursday as a driver · day full</div></div>`,
  up:(v,T)=>{ const d=q(v,'[data-day="3"]'); T(()=>{const s=qa(d,'.slots i')[3]; s.className='f drop'; s.style.setProperty('--h','45'); s.textContent='E'; q(d,'.cap').textContent='4/4'; d.classList.add('full','flash')},0); T(()=>q(v,'.banner').classList.add('on'),900); }},
 dist:{sys:'Basket distribution', html:()=>{ const C=2*Math.PI*45; return `<div class="v-dist"><div class="vh" ${bi(0)}><b>Delivery route · North</b><span class="vtag">Driver: Baruch</span></div>
   <div class="wrapd"><div class="ring" ${bi(1)}><svg viewBox="0 0 110 110"><circle class="bgc" cx="55" cy="55" r="45"/><circle class="fg" cx="55" cy="55" r="45" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-37/50)}"/></svg><span><b data-c>37</b><small>of 50</small></span></div>
   <div>${[['C. family','Oak St.',1],['L. family','Elm St.',1],['A. family','Pine St.',0],['P. family','Cedar St.',0],['E. family','Maple St.',0]].map((r,i)=>`<div class="ck ${r[2]?'done':''}" ${bi(i+1)} data-ck="${i}"><i>✓</i>${r[0]}<span class="ad">&nbsp;· ${r[1]}</span><small>Delivered 18:42</small></div>`).join('')}</div></div></div>`},
  up:(v,T)=>{ const C=2*Math.PI*45; T(()=>{const c=q(v,'[data-ck="2"]'); c.classList.add('done','just'); q(v,'.ring .fg').style.strokeDashoffset=C*(1-38/50); countTo(q(v,'[data-c]'),37,38,800)},0); }},
 spec:{sys:'Product specification', html:()=>`<div class="v-spec"><div class="vh" ${bi(0)}><b>Specification</b><span class="vtag">Draft 1</span></div>
   <div class="doc" ${bi(1)}><div class="dh4">אפליקציית הסעות לתלמוד תורה</div>
   ${[['Goal',['Daily transport coordination between parents, drivers and the school']],['Users',['Parents · drivers · school administrator']],['Screens for v1',['Route and stops · student attendance','Alert to parents when the bus leaves']]].map(s=>`<div class="sec2"><small>${s[0]}</small>${s[1].map(l=>`<div class="ln"><span>${l}</span></div>`).join('')}</div>`).join('')}</div></div>`,
  up:(v,T)=>{ qa(v,'.ln').forEach((l,i)=>T(()=>l.classList.add('on'),i*420)); }},
 wire:{sys:'Sketch before code', html:()=>`<div class="v-wire"><div class="vh" ${bi(0)}><b>Sketch · class scheduling</b><span class="vtag">Version A</span></div>
   <div class="stagew"><div class="ph" ${bi(1)}>${[[26],[18],[34],[34],[34],[30]].map((h,i)=>`<div class="bx" style="height:${h[0]}px"></div>`).join('')}</div>
   <div class="notes">${['Header and search','Filter by day','Class list','Assign button'].map((n,i)=>`<div class="n"><i>${i+1}</i>${n}</div>`).join('')}</div></div></div>`,
  up:(v,T)=>{ qa(v,'.bx').forEach((b,i)=>T(()=>b.classList.add('on'),i*230)); qa(v,'.n').forEach((n,i)=>T(()=>n.classList.add('on'),300+i*320)); }},
 app:{sys:'Working app', html:()=>`<div class="v-app"><div class="vh" ${bi(0)}><b>Beta · class registration</b><span class="vtag okc">Live</span></div>
   <div class="stagew"><div class="meta2" ${bi(2)}><div class="m">Sign-ups today <b class="count" data-c>12</b></div><div class="m">Payments <b>Card · Bit</b></div><div class="m">Confirmation <b>automatic</b></div></div>
   <div class="ph" ${bi(1)}><div class="scr"><div class="ah">Kids’ classes · Winter</div>
   ${[['Art and crafts','Mon · 16:00','13/15'],['Chess','Tue · 17:00','8/12'],['Soccer','Wed · 16:30','15/15']].map((c,i)=>`<div class="cls"><div><b>${c[0]}</b><small>${c[1]} · ${c[2]}</small></div><em ${i==0?'data-b':''}>${i==2?'Full':'Register'}</em></div>`).join('')}
   <div class="pay">✓ Paid ₪180 · confirmation sent</div></div></div></div></div>`,
  up:(v,T)=>{ T(()=>{const b=q(v,'[data-b]');b.textContent='Registered ✓';b.classList.add('done');b.closest('.cls').classList.add('flash');countTo(q(v,'[data-c]'),12,13,600)},0); T(()=>q(v,'.pay').classList.add('on'),700); }},
 road:{sys:'Work plan', html:()=>`<div class="v-road"><div class="vh" ${bi(0)}><b>From idea to first version</b><span class="vtag">Approved plan</span></div>
   ${[['Spec',0,12],['Sketch',12,16],['Build',25,45],['Testing',62,14],['Launch',72,8]].map((r,i)=>`<div class="lane" ${bi(i+2)}><span>${r[0]}</span><div class="tr2"><i data-s="${r[1]}" data-w="${r[2]}" style="left:${r[1]}%"></i></div></div>`).join('')}</div>`,
  up:(v,T)=>{ qa(v,'.tr2 i').forEach((b,i)=>T(()=>{b.style.width=b.dataset.w+'%'},i*380)); }}
};

/* v9.1: the old hero chat examples were removed with the hero chat demo */
const D={};
const KEYS=['biz','org','idea'], HUE={biz:188,org:262,idea:398};
const SHUE={biz:188,org:262,idea:38};
const SEQ=[]; for(let i=0;i<4;i++) KEYS.forEach(k=>SEQ.push([k,i]));
const st={hero:{i:0,timers:[]}};
const stage=document.querySelector('.stage');

function panelHTML(k){ return `
<div class="panel" data-k="${k}">
 <div class="demo"><div class="demo-in"><div class="spot"></div>
  <div class="bar"><div class="ttl"><span data-r="sys"></span> · Demo</div><div class="dots"><i></i><i></i><i></i></div></div>
  <div class="chat">
   <div class="chat-head"><div class="ava" data-r="ava"></div><div><b data-r="cname"></b><small data-r="cstat">Online</small></div><div class="wa-badge">${WA_SM}</div></div>
   <div class="msgs"><div class="typing" data-r="typing"><i></i><i></i><i></i></div>
    <div class="bubble" data-r="bubble"><span data-r="btext"></span><div class="meta"><span data-r="btime"></span><span class="tick">✓✓</span></div></div></div>
  </div>
  <div class="ai" data-r="ai"><div class="scan"></div><div class="orb"></div><span data-r="aitext">Waiting for a message</span><div class="chips" data-r="chips"></div></div>
  <div class="out"><div class="view" data-r="view"></div></div>
 </div></div>
 <div class="toast" data-r="toast"><span class="ck">✓</span><div><b data-r="toastt"></b><small>Automatically, as soon as the message arrives</small></div></div>
</div>`; }
const track=$('track'); const P={};
if(track && !document.getElementById('dashset')){
  track.innerHTML=panelHTML('hero');
  const el=track.querySelector('.panel'); el.classList.add('active'); const r={el}; el.querySelectorAll('[data-r]').forEach(n=>r[n.dataset.r]=n); P.hero=r;
}
const seq=k=>SEQ[st[k].i % SEQ.length];
const ex=k=>{ const [kk,i]=seq(k); return D[kk].ex[i]; };

function render(k){ const e=ex(k), p=P[k], V=VIEWS[e.v];
  const kk=seq(k)[0]; stage.style.setProperty('--acc-h',SHUE[kk]); stage.dataset.k=kk; p.sys.textContent=V.sys; p.ava.textContent=e.n[0]; p.cname.textContent=e.n; p.btext.innerHTML=e.m; p.btime.textContent=e.t; p.toastt.textContent=e.toast;
  p.chips.innerHTML=e.chips.map(c=>`<span>${c}</span>`).join('');
  p.view.className='view'; p.view.innerHTML=V.html(); }
function clear(k){ st[k].timers.forEach(clearTimeout); st[k].timers=[]; }
function resetVis(k){ const p=P[k]; p.typing.classList.remove('on'); p.bubble.className='bubble'; p.ai.className='ai'; p.aitext.textContent='Waiting for a message'; p.cstat.textContent='Online'; p.toast.classList.remove('in'); }
function showStatic(k){ clear(k); render(k); resetVis(k); const p=P[k], e=ex(k);
  p.bubble.classList.add('in','read','parsed'); p.ai.className='ai done'; p.aitext.textContent=e.done; [...p.chips.children].forEach(c=>c.classList.add('in'));
  p.view.classList.add('static'); VIEWS[e.v].up(p.view,(f)=>f()); }
function play(k){
  clear(k); render(k); resetVis(k); const p=P[k], e=ex(k), s=st[k]; const T=(f,ms)=>s.timers.push(setTimeout(f,ms));
  if(reduce){ showStatic(k); T(()=>{s.i++;play(k)},7000); return; }
  requestAnimationFrame(()=>p.view.classList.add('enter'));
  T(()=>{p.typing.classList.add('on');p.cstat.textContent='Typing…'},500);
  T(()=>{p.typing.classList.remove('on');p.bubble.classList.add('in');p.cstat.textContent='Online'},1600);
  T(()=>p.bubble.classList.add('read'),2100);
  T(()=>{p.ai.classList.add('on');p.aitext.textContent=e.ai},2300);
  T(()=>p.bubble.classList.add('parsed'),2700);
  [...p.chips.children].forEach((c,i)=>T(()=>c.classList.add('in'),2800+i*200));
  T(()=>{p.ai.classList.remove('on');p.ai.classList.add('done');p.aitext.textContent=e.done},3700);
  T(()=>VIEWS[e.v].up(p.view,(f,ms)=>T(f,ms)),3900);
  T(()=>p.toast.classList.add('in'),5200);
  T(()=>p.toast.classList.remove('in'),9000);
  T(()=>{s.i++;play(k)},10200);
}

let cur='hero', started=false;
const root=document.documentElement;

/* ---------- sections ---------- */
document.querySelectorAll('.swipe').forEach(sw=>{
  const reals=()=>[...sw.children].filter(el=>!el.hasAttribute('data-clone'));
  const dots=document.createElement('div'); dots.className='sdots'; dots.innerHTML=reals().map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''); sw.after(dots);
  let r2=0; sw.addEventListener('scroll',()=>{ if(r2) return; r2=requestAnimationFrame(()=>{ r2=0; const r=sw.getBoundingClientRect(),c=r.left+r.width/2;let bi=0,bd=1e9;
    reals().forEach((el,i)=>{const q=el.getBoundingClientRect();const d=Math.abs(q.left+q.width/2-c);if(d<bd){bd=d;bi=i}});
    [...sw.children].forEach(el=>{ if(!el.hasAttribute('data-clone')) return; const q=el.getBoundingClientRect(); const d=Math.abs(q.left+q.width/2-c); if(d<bd){ bd=d; bi=el.getAttribute('data-clone')==='prev'?reals().length-1:0; } });
    [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===bi)); }); },{passive:true});
});
// reveal by vertical position only (works for cards inside horizontal swipers)
// replays: enter when inside 90% band, reset only when fully out of view (hysteresis = no flicker)
const REV_KEY='srulik-revealed-v116';
let revDone=new Set(); try{ revDone=new Set(JSON.parse(sessionStorage.getItem(REV_KEY)||'[]')); }catch(_){}
const revEls=[...document.querySelectorAll('.rv,#fit,#steps,.tl')];
revEls.forEach((el,i)=>{ if(!el.dataset.revealId) el.dataset.revealId='rv'+i; if(revDone.has(el.dataset.revealId)) el.classList.add('in'); });
const markRev=el=>{ if(!el.dataset.revealId) return; revDone.add(el.dataset.revealId); try{ sessionStorage.setItem(REV_KEY,JSON.stringify([...revDone])); }catch(_){} };
function reveal(){ const H=innerHeight; for(const el of revEls){ const r=el.getBoundingClientRect(), on=el.classList.contains('in');
  if(reduce){ if(!on) el.classList.add('in'); continue; }
  if(revDone.has(el.dataset.revealId)){ if(!on) el.classList.add('in'); continue; }
  if(!on && r.top<H*0.9 && r.bottom>H*0.06){ el.classList.add('in'); markRev(el); } } }
addEventListener('focusin',e=>{ const rv=e.target.closest&&e.target.closest('.rv'); if(rv){ rv.classList.add('in'); markRev(rv); } });
addEventListener('pageshow',e=>{ if(e.persisted) revEls.forEach(el=>{ if(revDone.has(el.dataset.revealId)) el.classList.add('in'); }); });
let rr=0; addEventListener('scroll',()=>{ if(!rr) rr=requestAnimationFrame(()=>{rr=0;reveal();stepsProg();}) },{passive:true}); addEventListener('resize',()=>{ reveal(); stepsProg(); }); reveal();
// steps: light up sequentially as you scroll (mobile line fills + quiet --how-p)
const steps=$('steps'), stepEls=steps?[...steps.querySelectorAll('.step')]:[];
function stepsProg(){
  if(!steps) return;
  const r=steps.getBoundingClientRect(), H=innerHeight;
  const p=Math.min(1,Math.max(0,(H*0.82-r.top)/(r.height+H*0.18)));
  const ps=p.toFixed(4);
  steps.style.setProperty('--sp',ps);
  steps.style.setProperty('--how-p-target',ps);
  if(reduce) steps.style.setProperty('--how-p',ps);
  stepEls.forEach((s,i)=>s.classList.toggle('lit', mq.matches ? p>(i+0.35)/stepEls.length : p>i*0.22));
}
// AI flow pulse
const fl=[...document.querySelectorAll('.flowline span')]; let fi=0; const vis=new Set(); if(!reduce) setInterval(()=>{ if(!vis.has('fl')) return; fl.forEach((s,i)=>s.classList.toggle('pulse',i===fi)); fi=(fi+1)%fl.length},700);
// uptime blips
const up=[...document.querySelectorAll('.uptime i')]; if(!reduce) setInterval(()=>{ if(!vis.has('up')) return; const b=up[Math.floor(Math.random()*up.length)]; b.classList.add('blip'); setTimeout(()=>b.classList.remove('blip'),500)},350);
// archgrid stagger
document.querySelectorAll('.archgrid i').forEach((b,i)=>b.style.transitionDelay=(0.3+i*0.04)+'s');
// floating WhatsApp: always visible (v8: no hiding near the contact section)
/* ---------- pointer effects (fine pointers only) ---------- */
if(matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce){
  const g=$('glow');
  let pe=null, pr=0; addEventListener('pointermove',e=>{ pe=e; if(pr) return; pr=requestAnimationFrame(()=>{ pr=0; g.style.setProperty('--mx',pe.clientX+'px'); g.style.setProperty('--my',pe.clientY+'px');
    const host=P[cur]&&P[cur].el, dm=host&&host.querySelector('.demo'); if(!dm) return; const r=dm.getBoundingClientRect(); dm.style.setProperty('--sx',(pe.clientX-r.left)+'px'); dm.style.setProperty('--sy',(pe.clientY-r.top)+'px'); }); },{passive:true});
  document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--cx',(e.clientX-r.left)+'px');c.style.setProperty('--cy',(e.clientY-r.top)+'px')}));
  document.querySelectorAll('.magnetic').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(); el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
    el.addEventListener('pointerleave',()=>el.style.transform=''); });
}

/* ---------- boot ---------- */
if($('flogo')) $('flogo').src=$('hlogo').src;
const qs=new URLSearchParams(location.search); const q0=KEYS.indexOf(qs.get('door')); if(q0>0) st.hero.i=q0;
reveal();
/* v9: hero is a static dashboard demo, the old chat loop is not started */

/* ---------- v8: situations (tabs on desktop, swipe on mobile; fixed height, no vertical jump) ---------- */
(()=>{ const box=$('sit'); if(!box) return; const tabs=[...box.querySelectorAll('[role=tab]')], cards=[...box.querySelectorAll('.sit-card:not([data-clone])')], track=$('sitTrack');
  const tm=new Map(); let cur=0, inView=false, user=false, hover=false;
  const stop=c=>{ (tm.get(c)||[]).forEach(clearTimeout); tm.set(c,[]); };
  const run=(c,anim)=>{ stop(c); const V=VIEWS[c.dataset.v], v=c.querySelector('.view'); c.querySelector('.mt').textContent=V.sys; v.className='view'; v.innerHTML=V.html();
    const T=(f,ms)=>tm.get(c).push(setTimeout(f,ms));
    if(!anim||reduce){ v.classList.add('static'); V.up(v,f=>f()); return; }
    requestAnimationFrame(()=>v.classList.add('enter')); T(()=>V.up(v,(f,ms)=>T(f,ms)),900); T(()=>run(c,true),6800); };
  const bootCard=c=>run(c,false);
  if(cards[0]) bootCard(cards[0]);
  const rest=()=>cards.forEach((c,i)=>{ if(i) bootCard(c); });
  const idle=f=>'requestIdleCallback' in window?requestIdleCallback(f,{timeout:2500}):setTimeout(f,900);
  idle(rest);
  const desk=()=>!mq.matches;
  const activate=i=>{ cur=i; tabs.forEach((t,j)=>{ t.setAttribute('aria-selected',j===i); t.tabIndex=j===i?0:-1; }); cards.forEach((c,j)=>{ c.classList.toggle('on',j===i); if(j!==i) stop(c); }); if(inView) run(cards[i],true); };
  let loop=null;
  const activateAndScroll=i=>{ activate(i); if(loop) loop.go(i,true,true); };
  tabs.forEach((t,i)=>{ t.addEventListener('click',()=>{ user=true; activateAndScroll(i); });
    t.addEventListener('keydown',e=>{ const rtl=document.dir==='rtl'; let n=null;
      if(e.key==='ArrowDown'||e.key===(rtl?'ArrowLeft':'ArrowRight')) n=(cur+1)%tabs.length;
      if(e.key==='ArrowUp'||e.key===(rtl?'ArrowRight':'ArrowLeft')) n=(cur-1+tabs.length)%tabs.length;
      if(n!==null){ e.preventDefault(); user=true; activateAndScroll(n); tabs[n].focus(); } }); });
  if(typeof window.srulikLoopCarousel==='function' && track){
    loop=window.srulikLoopCarousel({
      viewport:track, track, slides:cards, mode:'scroll',
      enabled:()=>mq.matches, mq, hoverRoot:box,
      onChange:(i,u)=>{ if(i!==cur){ if(u) user=true; activate(i); } }
    });
  }else{
    let rq=0; track.addEventListener('scroll',()=>{ if(rq||desk()) return; rq=requestAnimationFrame(()=>{ rq=0; const r=track.getBoundingClientRect(), c=r.left+r.width/2; let bi=0,bd=1e9;
      cards.forEach((el,i)=>{ const q=el.getBoundingClientRect(), d=Math.abs(q.left+q.width/2-c); if(d<bd){bd=d;bi=i} }); if(bi!==cur) activate(bi); }); },{passive:true});
  }
  box.addEventListener('pointerenter',()=>hover=true); box.addEventListener('pointerleave',()=>hover=false);
  if(!reduce) setInterval(()=>{ if(desk()&&inView&&!user&&!hover&&!document.hidden) activateAndScroll((cur+1)%cards.length); },7200);
  new IntersectionObserver(es=>{ inView=es[0].isIntersecting; if(inView) run(cards[cur],true); else cards.forEach(stop); },{threshold:.25}).observe(box);
})();

/* ---------- v4: pause work that is offscreen ---------- */
(()=>{ const io=new IntersectionObserver(es=>es.forEach(e=>{ e.target.classList.toggle('paused',!e.isIntersecting);
    if(e.target.dataset.vk) e.isIntersecting?vis.add(e.target.dataset.vk):vis.delete(e.target.dataset.vk); }),{rootMargin:'120px 0px'});
  document.querySelectorAll('main section, footer, .stage').forEach(s=>io.observe(s));
  const f=document.querySelector('.flowline'); if(f){ const s=f.closest('.card')||f; s.dataset.vk='fl'; io.observe(s); }
  const u=document.querySelector('.uptime'); if(u){ const s=u.closest('.card')||u; s.dataset.vk='up'; io.observe(s); }
  // hero demo loop: stop timers while the stage is offscreen, resume when it returns
  let away=false; new IntersectionObserver(es=>{ const v=es[0].isIntersecting; if(!started) return;
    if(!v && !away){ away=true; clear(cur); } else if(v && away){ away=false; play(cur); } }).observe(document.querySelector('.stage'));
  document.addEventListener('visibilitychange',()=>{ if(!started) return; if(document.hidden){ away=true; clear(cur); } else if(away){ away=false; play(cur); } });
})();


})();
