<script>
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
 orders:{sys:'מערכת הזמנות', html:()=>`<div class="v-orders">
   <div class="vh" ${bi(0)}><b>הזמנות פתוחות</b><span class="vtag">היום: <span class="count" data-c>13</span></span></div>
   <div class="row h" ${bi(1)}><div>לקוח</div><div>פריט</div><div>כמות</div><div>תאריך</div><div>סטטוס</div></div>
   <div class="row nw"><div><b>יוסי כהן</b></div><div>מגש בורקס</div><div class="num">3</div><div>יום שלישי</div><div><span class="pill okc">התקבלה</span></div></div>
   ${[['רבקה לוי','עוגת גבינה','2','יום שני','בהכנה'],['מוישי פרידמן','קיש ירקות','5','יום שני','נשלחה'],['לאה שטרן','חלות','8','שבת','בהכנה'],['אלי ברק','פשטידה','4','שבת','בהכנה']].map((r,i)=>`<div class="row" ${bi(i+2)}><div>${r[0]}</div><div>${r[1]}</div><div class="num">${r[2]}</div><div>${r[3]}</div><div><span class="pill">${r[4]}</span></div></div>`).join('')}
  </div>`,
  up:(v,T)=>{ T(()=>{q(v,'.row.nw').classList.add('in'); const rs=qa(v,'.row:not(.h):not(.nw)'); rs[rs.length-1].classList.add('gone'); countTo(q(v,'[data-c]'),13,14,700)},0); }},
 shifts:{sys:'סידור משמרות', html:()=>{ const W=[['משה',['m','e','m','e','']],['דני',['','m','m','','e']],['שירה',['e','','e','m','m']]];
   return `<div class="v-shifts"><div class="vh" ${bi(0)}><b>סידור השבוע</b><span class="vtag">3 עובדים</span></div>
   <div class="sg"><div class="dh"></div>${['א׳','ב׳','ג׳','ד׳','ה׳'].map((d,i)=>`<div class="dh" ${bi(1)}>${d}</div>`).join('')}
   ${W.map((w,wi)=>`<div class="wn" ${bi(wi+2)}>${w[0]}</div>`+w[1].map((s,di)=>`<div class="${s?s:'c'}" data-w="${wi}" data-d="${di}" ${bi(wi+2+di*.3)}>${s==='m'?'בוקר':s==='e'?'ערב':''}</div>`).join('')).join('')}</div>
   <div class="banner"><i>⇄</i> החלפה אושרה: משמרת ערב ביום ד׳ עברה לדני</div></div>`},
  up:(v,T)=>{ const a=q(v,'[data-w="0"][data-d="3"]'), b=q(v,'[data-w="1"][data-d="3"]');
   T(()=>a.classList.add('leave'),0);
   T(()=>{a.className='c';a.textContent='';a.style.opacity=1;b.className='e arrive flash';b.textContent='ערב'},650);
   T(()=>q(v,'.banner').classList.add('on'),1100); }},
 inventory:{sys:'ניהול מלאי', html:()=>`<div class="v-inv"><div class="vh" ${bi(0)}><b>מלאי במחסן</b><span class="vtag" data-st>תקין</span></div>
   ${[['קמח','9 שקים',45],['סוכר','14 ק״ג',70],['שמרים','30 חב׳',85],['שמן','6 בק׳',40],['ביצים','12 תב׳',60]].map((r,i)=>`<div class="it" ${bi(i+1)} data-it="${i}"><div>${r[0]}</div><div class="ibar"><i style="width:${r[2]}%"></i></div><div class="q">${r[1]}</div></div>`).join('')}
   <div class="banner"><i>✓</i> הזמנה לספק נוצרה אוטומטית: 20 שקי קמח</div></div>`,
  up:(v,T)=>{ const r=q(v,'[data-it="0"]'); T(()=>{const i=q(r,'.ibar i');i.style.width='10%';i.classList.add('low');q(r,'.q').textContent='2 שקים';r.classList.add('flash');const s=q(v,'[data-st]');s.textContent='מלאי נמוך';s.classList.add('warn')},0);
   T(()=>q(v,'.banner').classList.add('on'),1200); }},
 debts:{sys:'חובות ותשלומים', html:()=>`<div class="v-debt"><div class="top" ${bi(0)}><div class="big"><small>יתרת חובות פתוחה</small>₪<span class="count" data-c>18,450</span></div>
   <div class="chart">${[30,44,38,52,47,22].map((h,i)=>`<i class="${i==5?'cur':''}" style="height:${h}px"></i>`).join('')}</div></div>
   ${[['גולדברג · חשבון מרץ','₪1,200','warn','חייב'],['ש. אברהם · חשבון פברואר','₪850','','בתזכורת'],['מאפיית הדר · חשבון מרץ','₪2,300','okc','שולם']].map((r,i)=>`<div class="cl" ${bi(i+1)} data-cl="${i}"><span>${r[0]}</span><span>${r[1]} <span class="pill ${r[2]}">${r[3]}</span></span></div>`).join('')}</div>`,
  up:(v,T)=>{ T(()=>{countTo(q(v,'[data-c]'),18450,17250,1100); q(v,'.chart .cur').style.height='58px'; const r=q(v,'[data-cl="0"]'); r.classList.add('flash'); const p=q(r,'.pill'); p.className='pill okc'; p.textContent='שולם'},0); }},
 gemach:{sys:'גמ"ח הלוואות', html:()=>`<div class="v-gm"><div class="vh" ${bi(0)}><b>הלוואות פעילות</b><span class="vtag">קרן: ₪120,000</span></div>
   <div class="loan nw"><div class="t"><b>יעקב רוזן</b><span>₪4,000 · 10 תשלומים</span></div><div class="dots">${'<i></i>'.repeat(10)}</div><div class="g"><span>ערבים: <b data-g>0</b>/2</span><span class="pill" data-s>ממתין לערבים</span></div></div>
   ${[['חיים פרץ','₪6,000 · 12 תשלומים',12,7],['רחל אוחיון','₪2,500 · 5 תשלומים',5,4],['מנחם קליין','₪3,000 · 6 תשלומים',6,1]].map((r,i)=>`<div class="loan" ${bi(i+1)}><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><div class="dots">${Array.from({length:r[2]},(_,j)=>`<i class="${j<r[3]?'p':''}"></i>`).join('')}</div></div>`).join('')}</div>`,
  up:(v,T)=>{ T(()=>q(v,'.loan.nw').classList.add('in'),0); T(()=>{q(v,'[data-g]').textContent='1'},900); }},
 donations:{sys:'קמפיין תרומות', html:()=>`<div class="v-don"><div ${bi(0)}><div class="camp">חלוקת סלים לפסח · יעד ₪50,000</div><div class="amt">₪<span class="count" data-c>31,200</span> <small>(<span data-p>62</span>%)</small></div></div>
   <div class="pb" ${bi(1)}><i style="width:62.4%"></i></div>
   <div class="feed"><div class="d nw"><span><b>משה לוי</b> · לחלוקת הסלים</span><span class="plus">+₪500</span></div>
   ${[['שרה גולד','₪180'],['משפחת וקנין','₪1,000'],['אנונימי','₪360'],['דוד פישר','₪250']].map((r,i)=>`<div class="d" ${bi(i+2)}><span>${r[0]}</span><span class="plus" style="color:var(--ink2)">+${r[1]}</span></div>`).join('')}</div></div>`,
  up:(v,T)=>{ T(()=>{countTo(q(v,'[data-c]'),31200,31700,1200); q(v,'.pb i').style.width='63.4%'; q(v,'.d.nw').classList.add('in'); countTo(q(v,'[data-p]'),62,63,1200)},0); }},
 volunteers:{sys:'שיבוץ מתנדבים', html:()=>`<div class="v-vol"><div class="vh" ${bi(0)}><b>חלוקה השבוע</b><span class="vtag">4 לכל יום</span></div>
   <div class="days">${[['ב׳',['ר','ש','מ','י'],262],['ג׳',['א','ד',''],200],['ד׳',['ח','נ','ל',''],150],['ה׳',['ב','צ','ט'],320]].map((d,i)=>{const s=[...d[1]];while(s.length<4)s.push('');return `<div class="day ${s.every(x=>x)?'full':''}" ${bi(i+1)} data-day="${i}"><b>${d[0]}</b><div class="slots">${s.map(x=>`<i class="${x?'f':''}" style="--h:${d[2]}">${x}</i>`).join('')}</div><span class="cap">${s.filter(x=>x).length}/4</span></div>`}).join('')}</div>
   <div class="banner"><i>✓</i> אסתר שובצה ליום ה׳ כנהגת · היום מלא</div></div>`,
  up:(v,T)=>{ const d=q(v,'[data-day="3"]'); T(()=>{const s=qa(d,'.slots i')[3]; s.className='f drop'; s.style.setProperty('--h','45'); s.textContent='א'; q(d,'.cap').textContent='4/4'; d.classList.add('full','flash')},0); T(()=>q(v,'.banner').classList.add('on'),900); }},
 dist:{sys:'חלוקת סלים', html:()=>{ const C=2*Math.PI*45; return `<div class="v-dist"><div class="vh" ${bi(0)}><b>מסלול חלוקה · רמות</b><span class="vtag">נהג: ברוך</span></div>
   <div class="wrapd"><div class="ring" ${bi(1)}><svg viewBox="0 0 110 110"><circle class="bgc" cx="55" cy="55" r="45"/><circle class="fg" cx="55" cy="55" r="45" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-37/50)}"/></svg><span><b data-c>37</b><small>מתוך 50</small></span></div>
   <div>${[['משפחת כהן','נחל שורק',1],['משפחת לוינסון','רמות ב׳',1],['משפחת אדלר','חזון איש',0],['משפחת פרלמן','הרב מבקשי',0],['משפחת עזרא','נחל לכיש',0]].map((r,i)=>`<div class="ck ${r[2]?'done':''}" ${bi(i+1)} data-ck="${i}"><i>✓</i>${r[0]}<span class="ad">&nbsp;· ${r[1]}</span><small>נמסר 18:42</small></div>`).join('')}</div></div></div>`},
  up:(v,T)=>{ const C=2*Math.PI*45; T(()=>{const c=q(v,'[data-ck="2"]'); c.classList.add('done','just'); q(v,'.ring .fg').style.strokeDashoffset=C*(1-38/50); countTo(q(v,'[data-c]'),37,38,800)},0); }},
 spec:{sys:'אפיון מוצר', html:()=>`<div class="v-spec"><div class="vh" ${bi(0)}><b>מסמך אפיון</b><span class="vtag">טיוטה 1</span></div>
   <div class="doc" ${bi(1)}><h4>אפליקציית הסעות לתלמוד תורה</h4>
   ${[['מטרה',['תיאום הסעות יומי בין הורים, נהגים והמוסד']],['משתמשים',['הורים · נהגים · מנהל המוסד']],['מסכים לגרסה 1',['מסלול ותחנות · נוכחות ילדים','התראה להורים כשההסעה יוצאת']]].map(s=>`<div class="sec2"><small>${s[0]}</small>${s[1].map(l=>`<div class="ln"><span>${l}</span></div>`).join('')}</div>`).join('')}</div></div>`,
  up:(v,T)=>{ qa(v,'.ln').forEach((l,i)=>T(()=>l.classList.add('on'),i*420)); }},
 wire:{sys:'סקיצה לפני קוד', html:()=>`<div class="v-wire"><div class="vh" ${bi(0)}><b>סקיצה · שיבוץ שיעורים</b><span class="vtag">גרסה א׳</span></div>
   <div class="stagew"><div class="ph" ${bi(1)}>${[[26],[18],[34],[34],[34],[30]].map((h,i)=>`<div class="bx" style="height:${h[0]}px"></div>`).join('')}</div>
   <div class="notes">${['כותרת וחיפוש','סינון לפי יום','רשימת שיעורים','כפתור שיבוץ'].map((n,i)=>`<div class="n"><i>${i+1}</i>${n}</div>`).join('')}</div></div></div>`,
  up:(v,T)=>{ qa(v,'.bx').forEach((b,i)=>T(()=>b.classList.add('on'),i*230)); qa(v,'.n').forEach((n,i)=>T(()=>n.classList.add('on'),300+i*320)); }},
 app:{sys:'אפליקציה עובדת', html:()=>`<div class="v-app"><div class="vh" ${bi(0)}><b>גרסת ניסיון · הרשמה לחוגים</b><span class="vtag okc">באוויר</span></div>
   <div class="stagew"><div class="meta2" ${bi(2)}><div class="m">נרשמים היום <b class="count" data-c>12</b></div><div class="m">תשלומים <b>אשראי · ביט</b></div><div class="m">אישור <b>אוטומטי</b></div></div>
   <div class="ph" ${bi(1)}><div class="scr"><div class="ah">חוגים לילדים · חורף</div>
   ${[['ציור ויצירה','יום ב׳ · 16:00','13/15'],['שחמט','יום ג׳ · 17:00','8/12'],['כדורגל','יום ד׳ · 16:30','15/15']].map((c,i)=>`<div class="cls"><div><b>${c[0]}</b><small>${c[1]} · ${c[2]}</small></div><em ${i==0?'data-b':''}>${i==2?'מלא':'הרשמה'}</em></div>`).join('')}
   <div class="pay">✓ שולם ₪180 · אישור נשלח</div></div></div></div></div>`,
  up:(v,T)=>{ T(()=>{const b=q(v,'[data-b]');b.textContent='נרשמת ✓';b.classList.add('done');b.closest('.cls').classList.add('flash');countTo(q(v,'[data-c]'),12,13,600)},0); T(()=>q(v,'.pay').classList.add('on'),700); }},
 road:{sys:'תוכנית עבודה', html:()=>`<div class="v-road"><div class="vh" ${bi(0)}><b>מרעיון לגרסה ראשונה</b><span class="vtag">תוכנית מאושרת</span></div>
   ${[['אפיון',0,12],['סקיצה',12,16],['פיתוח',25,45],['בדיקות',62,14],['השקה',72,8]].map((r,i)=>`<div class="lane" ${bi(i+2)}><span>${r[0]}</span><div class="tr2"><i data-s="${r[1]}" data-w="${r[2]}" style="right:${r[1]}%"></i></div></div>`).join('')}</div>`,
  up:(v,T)=>{ qa(v,'.tr2 i').forEach((b,i)=>T(()=>{b.style.width=b.dataset.w+'%'},i*380)); }}
};

/* ---------- doors: 4 examples each, each a different screen ---------- */
const D={
 biz:{hue:188, desc:'הזמנות, משמרות, מלאי ותשלומים: כל הודעה בוואטסאפ מעדכנת את המערכת הנכונה.', ex:[
  {v:'orders',n:'יוסי כהן',t:'09:41',m:'שלום, אפשר <mark>3</mark> <mark>מגשי בורקס</mark> ל<mark>יום שלישי</mark>? <mark>יוסי כהן</mark>',chips:['לקוח','פריט','כמות','תאריך'],ai:'מזהה הזמנה בהודעה…',done:'הזמנה נרשמה במערכת',toast:'אישור נשלח ליוסי בוואטסאפ'},
  {v:'shifts',n:'משה (עובד)',t:'07:12',m:'היי, ביום <mark>רביעי</mark> ב<mark>ערב</mark> אני לא יכול. <mark>דני</mark> מוכן להחליף אותי. <mark>משה</mark>',chips:['עובד','יום','משמרת','מחליף'],ai:'מזהה בקשת החלפה…',done:'הסידור עודכן',toast:'דני ומשה קיבלו את הסידור המעודכן'},
  {v:'inventory',n:'רפי (מחסן)',t:'11:30',m:'עדכון מהמחסן: נשארו רק <mark>2</mark> שקי <mark>קמח</mark>. <mark>רפי</mark>',chips:['פריט','כמות','מדווח'],ai:'מעדכן מלאי…',done:'מלאי עודכן, נוצרה הזמנה',toast:'הזמנה נשלחה לספק הקמח'},
  {v:'debts',n:'גולדברג',t:'14:05',m:'העברתי עכשיו <mark>1,200 ₪</mark> על <mark>חשבון מרץ</mark>. <mark>גולדברג</mark>',chips:['לקוח','סכום','חשבון'],ai:'מתאים תשלום לחשבון…',done:'התשלום נרשם',toast:'קבלה נשלחה לגולדברג'}]},
 org:{hue:262, desc:'גמ"ח, תרומות, מתנדבים וחלוקות: כל פנייה נכנסת למקום שלה, בלי אקסלים.', ex:[
  {v:'donations',n:'משה לוי',t:'10:15',m:'שלום, רציתי לתרום <mark>500 ₪</mark> ל<mark>חלוקת הסלים</mark> לפסח. <mark>משה לוי</mark>',chips:['תורם','סכום','ייעוד'],ai:'מזהה תרומה…',done:'התרומה נרשמה, קבלה הופקה',toast:'קבלה נשלחה למשה בוואטסאפ'},
  {v:'gemach',n:'יעקב רוזן',t:'13:20',m:'שלום, אפשר לבקש <mark>הלוואה</mark> מהגמ"ח? <mark>4,000 ₪</mark> להחזר ב<mark>10 תשלומים</mark>. <mark>יעקב רוזן</mark>',chips:['לווה','סכום','תשלומים'],ai:'פותח בקשת הלוואה…',done:'הבקשה נפתחה',toast:'טופס ערבים נשלח ליעקב'},
  {v:'volunteers',n:'אסתר גרין',t:'16:48',m:'היי, אני רוצה <mark>להתנדב</mark> בחלוקה ביום <mark>חמישי</mark>, יש לי <mark>רכב</mark>. <mark>אסתר גרין</mark>',chips:['מתנדבת','יום','תפקיד'],ai:'מחפש משבצת פנויה…',done:'אסתר שובצה',toast:'פרטי השיבוץ נשלחו לאסתר'},
  {v:'dist',n:'משפחת אדלר',t:'18:42',m:'קיבלנו את <mark>הסל</mark> עכשיו, תודה רבה לכולם! <mark>משפחת אדלר</mark>, <mark>חזון איש</mark>',chips:['משפחה','כתובת','סטטוס'],ai:'מעדכן מסלול חלוקה…',done:'המסירה אושרה',toast:'הנהג קיבל אישור מסירה'}]},
 idea:{hue:38, desc:'מאפיון, דרך סקיצה ותוכנית עבודה, ועד אפליקציה שעובדת באמת.', ex:[
  {v:'spec',n:'אבי ש.',t:'21:07',m:'יש לי רעיון ל<mark>אפליקציה</mark> ל<mark>תיאום הסעות</mark> לתלמוד תורה. אפשר לדבר? <mark>אבי</mark>',chips:['סוג','תחום','שלב'],ai:'מנסח טיוטת אפיון…',done:'טיוטת אפיון מוכנה',toast:'טיוטת האפיון נשלחה לאבי'},
  {v:'wire',n:'נתן ה.',t:'08:55',m:'קראתי את האפיון של <mark>שיבוץ השיעורים</mark>. אפשר לראות <mark>סקיצה</mark>? <mark>נתן</mark>',chips:['פרויקט','שלב'],ai:'בונה סקיצה…',done:'הסקיצה מוכנה',toast:'קישור לסקיצה נשלח לנתן'},
  {v:'road',n:'שלמה ד.',t:'17:25',m:'יש לי רעיון ל<mark>אפליקציה</mark> ל<mark>תורים</mark> במספרה. <mark>כמה זמן</mark> זה לוקח? <mark>שלמה</mark>',chips:['סוג','תחום','שאלה'],ai:'בונה תוכנית עבודה…',done:'התוכנית מוכנה',toast:'תוכנית העבודה נשלחה לשלמה'},
  {v:'app',n:'מירי ל.',t:'14:40',m:'ראיתי את <mark>אתר החוגים</mark>, מעולה! אפשר כבר <mark>לנסות</mark>? <mark>מירי</mark>',chips:['פרויקט','בקשה'],ai:'מכין גרסת ניסיון…',done:'גרסת הניסיון באוויר',toast:'קישור לגרסת הניסיון נשלח למירי'}]}
};
const KEYS=['biz','org','idea'], HUE={biz:188,org:262,idea:398};
const SHUE={biz:188,org:262,idea:38};
const SEQ=[]; for(let i=0;i<4;i++) KEYS.forEach(k=>SEQ.push([k,i]));
const st={hero:{i:0,timers:[]}};
const stage=document.querySelector('.stage');

function panelHTML(k){ return `
<div class="panel" data-k="${k}">
 <div class="demo"><div class="demo-in"><div class="spot"></div>
  <div class="bar"><div class="ttl"><span data-r="sys"></span> · הדגמה</div><span class="live"><i></i>LIVE</span><div class="dots"><i></i><i></i><i></i></div></div>
  <div class="chat">
   <div class="chat-head"><div class="ava" data-r="ava"></div><div><b data-r="cname"></b><small data-r="cstat">מחובר</small></div><div class="wa-badge">${WA_SM}</div></div>
   <div class="msgs"><div class="typing" data-r="typing"><i></i><i></i><i></i></div>
    <div class="bubble" data-r="bubble"><span data-r="btext"></span><div class="meta"><span data-r="btime"></span><span class="tick">✓✓</span></div></div></div>
  </div>
  <div class="ai" data-r="ai"><div class="scan"></div><div class="orb"></div><span data-r="aitext">ממתין להודעה</span><div class="chips" data-r="chips"></div></div>
  <div class="out"><div class="view" data-r="view"></div></div>
 </div></div>
 <div class="toast" data-r="toast"><span class="ck">✓</span><div><b data-r="toastt"></b><small>אוטומטית, מיד עם קבלת ההודעה</small></div></div>
</div>`; }
const track=$('track'); track.innerHTML=panelHTML('hero');
const P={}; { const el=track.querySelector('.panel'); el.classList.add('active'); const r={el}; el.querySelectorAll('[data-r]').forEach(n=>r[n.dataset.r]=n); P.hero=r; }
const seq=k=>SEQ[st[k].i % SEQ.length];
const ex=k=>{ const [kk,i]=seq(k); return D[kk].ex[i]; };

function render(k){ const e=ex(k), p=P[k], V=VIEWS[e.v];
  const kk=seq(k)[0]; stage.style.setProperty('--acc-h',SHUE[kk]); stage.dataset.k=kk; p.sys.textContent=V.sys; p.ava.textContent=e.n[0]; p.cname.textContent=e.n; p.btext.innerHTML=e.m; p.btime.textContent=e.t; p.toastt.textContent=e.toast;
  p.chips.innerHTML=e.chips.map(c=>`<span>${c}</span>`).join('');
  p.view.className='view'; p.view.innerHTML=V.html(); }
function clear(k){ st[k].timers.forEach(clearTimeout); st[k].timers=[]; }
function resetVis(k){ const p=P[k]; p.typing.classList.remove('on'); p.bubble.className='bubble'; p.ai.className='ai'; p.aitext.textContent='ממתין להודעה'; p.cstat.textContent='מחובר'; p.toast.classList.remove('in'); }
function showStatic(k){ clear(k); render(k); resetVis(k); const p=P[k], e=ex(k);
  p.bubble.classList.add('in','read','parsed'); p.ai.className='ai done'; p.aitext.textContent=e.done; [...p.chips.children].forEach(c=>c.classList.add('in'));
  p.view.classList.add('static'); VIEWS[e.v].up(p.view,(f)=>f()); }
function play(k){
  clear(k); render(k); resetVis(k); const p=P[k], e=ex(k), s=st[k]; const T=(f,ms)=>s.timers.push(setTimeout(f,ms));
  if(reduce){ showStatic(k); T(()=>{s.i++;play(k)},7000); return; }
  requestAnimationFrame(()=>p.view.classList.add('enter'));
  T(()=>{p.typing.classList.add('on');p.cstat.textContent='מקליד…'},500);
  T(()=>{p.typing.classList.remove('on');p.bubble.classList.add('in');p.cstat.textContent='מחובר'},1600);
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
  const dots=document.createElement('div'); dots.className='sdots'; dots.innerHTML=[...sw.children].map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''); sw.after(dots);
  let r2=0; sw.addEventListener('scroll',()=>{ if(r2) return; r2=requestAnimationFrame(()=>{ r2=0; const r=sw.getBoundingClientRect(),c=r.left+r.width/2;let bi=0,bd=1e9;
    [...sw.children].forEach((el,i)=>{const q=el.getBoundingClientRect();const d=Math.abs(q.left+q.width/2-c);if(d<bd){bd=d;bi=i}});
    [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===bi)); }); },{passive:true});
});
// reveal by vertical position only (works for cards inside horizontal swipers)
// replays: enter when inside 90% band, reset only when fully out of view (hysteresis = no flicker)
const revEls=[...document.querySelectorAll('.rv,#fit,#steps,.tl')];
function reveal(){ const H=innerHeight; for(const el of revEls){ const r=el.getBoundingClientRect(), on=el.classList.contains('in');
  if(reduce){ if(!on) el.classList.add('in'); continue; }
  if(!on && r.top<H*0.9 && r.bottom>H*0.06) el.classList.add('in');
  else if(on && (r.bottom<-40 || r.top>H+40)) el.classList.remove('in'); } }
let rr=0; addEventListener('scroll',()=>{ if(!rr) rr=requestAnimationFrame(()=>{rr=0;reveal();stepsProg();}) },{passive:true}); addEventListener('resize',reveal);
// steps: light up sequentially as you scroll (mobile line fills)
const steps=$('steps'), stepEls=[...steps.querySelectorAll('.step')];
function stepsProg(){ const r=steps.getBoundingClientRect(), H=innerHeight; const p=Math.min(1,Math.max(0,(H*0.75-r.top)/r.height)); steps.style.setProperty('--sp',p.toFixed(3));
  stepEls.forEach((s,i)=>s.classList.toggle('lit', mq.matches ? p>(i/stepEls.length) : steps.classList.contains('in') && p>i*0.12)); }
// AI flow pulse
const fl=[...document.querySelectorAll('.flowline span')]; let fi=0; const vis=new Set(); if(!reduce) setInterval(()=>{ if(!vis.has('fl')) return; fl.forEach((s,i)=>s.classList.toggle('pulse',i===fi)); fi=(fi+1)%fl.length},700);
// uptime blips
const up=[...document.querySelectorAll('.uptime i')]; if(!reduce) setInterval(()=>{ if(!vis.has('up')) return; const b=up[Math.floor(Math.random()*up.length)]; b.classList.add('blip'); setTimeout(()=>b.classList.remove('blip'),500)},350);
// archgrid stagger
document.querySelectorAll('.archgrid i').forEach((b,i)=>b.style.transitionDelay=(0.3+i*0.04)+'s');
// floating WhatsApp: always visible (v8: no hiding near the contact section)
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

/* ---------- pointer effects (fine pointers only) ---------- */
if(matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce){
  const g=$('glow');
  let pe=null, pr=0; addEventListener('pointermove',e=>{ pe=e; if(pr) return; pr=requestAnimationFrame(()=>{ pr=0; g.style.setProperty('--mx',pe.clientX+'px'); g.style.setProperty('--my',pe.clientY+'px');
    const dm=P[cur].el.querySelector('.demo'), r=dm.getBoundingClientRect(); dm.style.setProperty('--sx',(pe.clientX-r.left)+'px'); dm.style.setProperty('--sy',(pe.clientY-r.top)+'px'); }); },{passive:true});
  document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--cx',(e.clientX-r.left)+'px');c.style.setProperty('--cy',(e.clientY-r.top)+'px')}));
  document.querySelectorAll('.magnetic').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(); el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
    el.addEventListener('pointerleave',()=>el.style.transform=''); });
}

/* ---------- boot ---------- */
if($('flogo')) $('flogo').src=$('hlogo').src;
const qs=new URLSearchParams(location.search); const q0=KEYS.indexOf(qs.get('door')); if(q0>0) st.hero.i=q0;
showStatic('hero'); clear('hero'); reveal();
const go=()=>{ if(started) return; started=true; play(cur); };
const io0=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io0.disconnect(); go(); } },{threshold:.15}); io0.observe(track);
setTimeout(go,2500);

/* ---------- v8: situations (tabs on desktop, swipe on mobile; fixed height, no vertical jump) ---------- */
(()=>{ const box=$('sit'); if(!box) return; const tabs=[...box.querySelectorAll('[role=tab]')], cards=[...box.querySelectorAll('.sit-card')], track=$('sitTrack');
  const tm=new Map(); let cur=0, inView=false, user=false, hover=false;
  const stop=c=>{ (tm.get(c)||[]).forEach(clearTimeout); tm.set(c,[]); };
  const run=(c,anim)=>{ stop(c); const V=VIEWS[c.dataset.v], v=c.querySelector('.view'); c.querySelector('.mt').textContent=V.sys; v.className='view'; v.innerHTML=V.html();
    const T=(f,ms)=>tm.get(c).push(setTimeout(f,ms));
    if(!anim||reduce){ v.classList.add('static'); V.up(v,f=>f()); return; }
    requestAnimationFrame(()=>v.classList.add('enter')); T(()=>V.up(v,(f,ms)=>T(f,ms)),900); T(()=>run(c,true),6800); };
  cards.forEach(c=>run(c,false));
  const desk=()=>!mq.matches;
  const activate=i=>{ cur=i; tabs.forEach((t,j)=>{ t.setAttribute('aria-selected',j===i); t.tabIndex=j===i?0:-1; }); cards.forEach((c,j)=>{ c.classList.toggle('on',j===i); if(j!==i) stop(c); }); if(inView) run(cards[i],true); };
  tabs.forEach((t,i)=>{ t.addEventListener('click',()=>{ user=true; activate(i); });
    t.addEventListener('keydown',e=>{ const rtl=document.dir==='rtl'; let n=null;
      if(e.key==='ArrowDown'||e.key===(rtl?'ArrowLeft':'ArrowRight')) n=(cur+1)%tabs.length;
      if(e.key==='ArrowUp'||e.key===(rtl?'ArrowRight':'ArrowLeft')) n=(cur-1+tabs.length)%tabs.length;
      if(n!==null){ e.preventDefault(); user=true; activate(n); tabs[n].focus(); } }); });
  let rq=0; track.addEventListener('scroll',()=>{ if(rq||desk()) return; rq=requestAnimationFrame(()=>{ rq=0; const r=track.getBoundingClientRect(), c=r.left+r.width/2; let bi=0,bd=1e9;
    cards.forEach((el,i)=>{ const q=el.getBoundingClientRect(), d=Math.abs(q.left+q.width/2-c); if(d<bd){bd=d;bi=i} }); if(bi!==cur) activate(bi); }); },{passive:true});
  box.addEventListener('pointerenter',()=>hover=true); box.addEventListener('pointerleave',()=>hover=false);
  if(!reduce) setInterval(()=>{ if(desk()&&inView&&!user&&!hover&&!document.hidden) activate((cur+1)%cards.length); },7200);
  new IntersectionObserver(es=>{ inView=es[0].isIntersecting; if(inView) run(cards[cur],true); else cards.forEach(stop); },{threshold:.25}).observe(box);
})();

/* ---------- v4: header shrink (same easing as the original site) ---------- */
(()=>{ const h=$('top'); let a=0, n=0, last=0, loop=0;
  const target=()=>Math.min(1,Math.max(0,scrollY/100));
  const tick=t=>{ const dt=Math.min(64,t-(last||t)); last=t; let c=(n-a)*(1-Math.exp(-dt/50)); const m=dt/220; c=Math.max(-m,Math.min(m,c)); a+=c;
    if(Math.abs(n-a)<.002){ a=n; loop=0; last=0; } else loop=requestAnimationFrame(tick); h.style.setProperty('--hp',a.toFixed(4)); };
  const on=()=>{ n=target(); if(reduce){ a=n; h.style.setProperty('--hp',a); return; } if(!loop){ last=0; loop=requestAnimationFrame(tick); } };
  addEventListener('scroll',on,{passive:true}); a=n=target(); h.style.setProperty('--hp',a);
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
</script>
</body>
</html>
