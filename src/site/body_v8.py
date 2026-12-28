import os, sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','badge'))
from badge_src import markup as badge_markup, CSS as BADGE_CSS
from copy_v8 import T, SIT, wa, PHONE, TEL, CONTACT_EMAIL
FABLM={'he':'יצירת קשר','en':'Contact'}
NW={'he':'(נפתח בחלון חדש)','en':'(opens in a new window)'}
def nw(l): return f'<span class="nw">{NW[l]}</span>'
TEL_ICON='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.8h2.7l1.1 2.8-1.8 1.1a12.4 12.4 0 0 0 5.7 5.7l1.1-1.8 2.8 1.1v2.7c0 .8-.6 1.5-1.4 1.6A16.2 16.2 0 0 1 5 5.2C5.1 4.4 5.8 3.8 6.6 3.8z"/></svg>'
def tel_btn(t, extra=''):
    cls='btn btn-ghost btn-tel' + ((' '+extra) if extra else '')
    return f'<a class="{cls}" href="tel:{TEL}" aria-label="{t["tel_aria"]}">{TEL_ICON}{t["tel_cta"]}</a>'
def contact_channels(t):
    return f'''<div class="contact-channels">
  <a class="contact-line" href="tel:{TEL}" dir="ltr">{PHONE}</a>
  <button type="button" class="btn-copy" data-copy="{PHONE}" data-copy-ok="{t['copy_phone_ok']}">{t['copy_phone_btn']}</button>
  <a class="contact-line" href="mailto:{CONTACT_EMAIL}" dir="ltr">{CONTACT_EMAIL}</a>
  <button type="button" class="btn-copy" data-copy="{CONTACT_EMAIL}" data-copy-ok="{t['copy_email_ok']}">{t['copy_email_btn']}</button>
</div>'''
import copy_v9  # merges the v9 copy into T
A11Y_ICON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5l-3 6M12 14.5l3 6"/></svg>'
def a11y_html(t):
    a=t['a11y']
    return f'''<div class="a11y" id="a11y">
  <div class="a11y-panel" id="a11yPanel" role="dialog" aria-modal="true" aria-label="{a[0]}" hidden>
    <b>{a[1]}</b>
    <button type="button" data-a="lg" aria-pressed="false">{a[2]}</button>
    <button type="button" data-a="hc" aria-pressed="false">{a[3]}</button>
    <button type="button" data-a="st" aria-pressed="false">{a[4]}</button>
    <button type="button" data-a="ul" aria-pressed="false">{a[5]}</button>
    <button type="button" data-a="reset">{a[6]}</button>
    <a href="{a[8]}">{a[7]}</a>
  </div>
  <button class="a11y-btn" id="a11yBtn" type="button" aria-expanded="false" aria-controls="a11yPanel" aria-haspopup="dialog" aria-label="{a[0]}">{A11Y_ICON}</button>
</div>'''
def header(t,l,home='#about',navbase=''):
    links=''.join(f'<a href="{navbase}{h}">{x}</a>' for h,x in t['nav'])
    W=wa(l)
    LOGO_LINE=f'''    <div class="logo-slot"><a class="brand logo-scale" href="#top" aria-label="{t['brand_aria']}"><span class="logo-tile"><img id="hlogo" src="data:image/png;base64,{{{{LOGO_B64}}}}" alt="Srulik" width="769" height="443" decoding="sync"></span></a></div>'''
    HEBTN=('<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="' + t['menu_open'] + '" data-open="' + t['menu_open'] + '" data-close="' + t['menu_close'] + '"><span></span><span></span><span></span></button>') if l=='he' else ''
    ENBTN='' if l=='he' else ('      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="' + t['menu_open'] + '" data-open="' + t['menu_open'] + '" data-close="' + t['menu_close'] + '"><span></span><span></span><span></span></button>\n')
    HACT_HTML='\n'.join([f'''    <div class="hact">{HEBTN}''', f'''      <a class="lang" href="{t['lang_href']}" hreflang="{t['lang_code']}" lang="{t['lang_code']}" aria-label="{t['lang_aria']}">{t['lang_short']}</a>''', f'''      <a class="nav-cta" href="{W}" target="_blank" rel="noopener"><span class="d" aria-hidden="true"></span>{t['nav_cta']}{nw(l)}</a>''', f'''{ENBTN}    </div>'''])
    return f'''<a class="skip" href="#main">{t['skip']}</a>
{a11y_html(t)}
<aside class="fab-lm" aria-label="{FABLM[l]}"><a class="fab" id="fab" href="{W}" target="_blank" rel="noopener" aria-label="{t['fab']} {NW[l]}">{{{{WA}}}}</a></aside>
<header class="site-header" id="top"><div class="hb"></div>
  <div class="wrap hin">
{HACT_HTML if l=='he' else LOGO_LINE}
    <nav class="links" aria-label="{t['nav_label']}">{links}</nav>
{LOGO_LINE if l=='he' else HACT_HTML}
  </div>
</header>
<div class="mmenu" id="mmenu" hidden>
  <nav aria-label="{t['menu_title']}">{''.join(f'<a href="{navbase}{h}">{x}</a>' for h,x in t['nav'])}<a href="#contact" class="js-open-contact">{FABLM[l]}</a></nav>
  <div class="mm-act">
    <a class="btn btn-wa" href="{W}" target="_blank" rel="noopener">{{{{WA}}}}{t['nav_cta']}{nw(l)}</a>
    {tel_btn(t)}
  </div>
  <a class="mm-lang" href="{t['lang_href']}" hreflang="{t['lang_code']}" lang="{t['lang_code']}"><span>{t['lang_long']}</span><b>{t['lang_short']}</b></a>
</div>'''
def footer(t):
    return f'''<footer><div class="wrap">
  <span class="ftag">{t['foot_tag']}</span>
  <span>{t['foot_copy']}{(' · ' + t['foot_preview']) if os.environ.get('PREVIEW') else ''}</span>
  <nav class="legal" aria-label="{t['foot_nav']}">{''.join(f'<a href="{h}">{x}</a>' for h,x in t['legal'])}</nav>
  <div class="fbadge"><img class="flogo-plain" id="flogo" src="data:image/png;base64,{{{{LOGO_B64}}}}" width="769" height="443" alt="Srulik" decoding="async"></div>
</div></footer>'''.replace('<footer>','<footer class="stack-sheet">',1)

DI={ # tiny line icons for the demo sidebar
 'ov':'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 'or':'<path d="M6 3h12l2 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7z"/><path d="M4 7h16M9 11h6"/>',
 'cu':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 5.5"/>',
 'st':'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 'bi':'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>',
 're':'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'}
def dash_win(d,i):
    ic=lambda k:f'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{DI[k]}</svg>'
    nav=''.join(f'<span class="dn{" on" if j==1 else ""}">{ic(k)}<em>{n}</em></span>' for j,(k,n) in enumerate(zip(['ov','or','cu','st','bi','re'],d['nav'])))
    kpi=''.join(f'<div class="dk"><b>{v}</b><span>{n}</span></div>' for n,v in d['kpi'])
    c=d['cols']
    rows=''.join(f'<div class="dr" style="--i:{j}"><span class="id">{a}</span><span class="cu">{b}</span><span class="pill {s[1]}">{s[0]}</span><span class="pill {p[1]}">{p[0]}</span></div>' for j,(a,b,s,p) in enumerate(d['rows']))
    items=''.join(f'<div class="di{" low" if tag else ""}"><span>{n}</span><i><u style="--w:{w}%"></u></i>{f"<small>{tag}</small>" if tag else ""}</div>' for n,w,tag in d['items'])
    import re as _re
    feed=''.join('<li>'+_re.sub(r'#\d+',lambda m:f'<bdi dir="ltr">{m.group(0)}</bdi>',x)+'</li>' for x in d['feed_items'])
    return f'''<div class="dwin{" on" if i==0 else ""}" data-i="{i}" aria-hidden="{"false" if i==0 else "true"}">
  <div class="dbar"><b>{d['title']}</b><span class="dtag">{d['demo']}</span><span class="dots"><i></i><i></i><i></i></span></div>
  <div class="dbody">
    <aside class="dside">{nav}</aside>
    <div class="dmain">
      <div class="dhead"><div class="dh4">{d['h']}</div><span class="dbtn">+ {d['new']}</span></div>
      <div class="dkpis">{kpi}</div>
      <div class="dtable"><div class="dr dth"><span>{c[0]}</span><span>{c[1]}</span><span>{c[2]}</span><span>{c[3]}</span></div>{rows}</div>
      <div class="dpanels">
        <div class="dp"><div class="dh5">{d['stock']}</div>{items}</div>
        <div class="dp dfeed"><div class="dh5">{d['feed']}</div><ul>{feed}</ul></div>
      </div>
    </div>
  </div>
</div>'''
def dash(t):
    first={'title':t['dash_title'],'demo':t['dash_demo'],'h':t['dash_h'],'new':t['dash_new'],'nav':t['dash_nav'],'kpi':t['dash_kpi'],'cols':t['dash_cols'],'rows':t['dash_rows'],'stock':t['dash_stock'],'items':t['dash_items'],'feed':t['dash_feed'],'feed_items':t['dash_feed_items']}
    ds=[first]+[dict(x,demo=t['dash_demo']) for x in t['dashes']]
    tabs=''.join(f'<button type="button" class="dtab{" on" if i==0 else ""}" data-i="{i}" aria-pressed="{"true" if i==0 else "false"}">{n}</button>' for i,n in enumerate(t['dtabs']))
    wins=''.join(dash_win(d,i) for i,d in enumerate(ds))
    return f'''<div class="dashset" id="dashset" data-n="{len(ds)}">
  <div class="dtabs" role="group" aria-label="{t['dtabs_label']}">{tabs}</div>
  <div class="dash" id="dash" role="img" aria-label="{t['dash_aria']}"><div class="dash-track" id="dashTrack">{wins}</div></div>
</div>'''
def faq_html(t):
    out=''
    for i,(q,ans) in enumerate(t['faq']):
        out+=f'<details class="qa rv{" d"+str(min(i,3)) if i else ""}" name="faq"{" open" if i==0 else ""}><summary><span>{q}</span><i aria-hidden="true"></i></summary><div class="qa-a">{"".join(f"<p>{a}</p>" for a in ans)}</div></details>'
    return out
def how3_html(t):
    return ''.join(f'    <div class="step rv{" d"+str(i) if i else ""}"><div class="n">0{i+1}</div><span class="who">{w}</span><h3>{a}</h3><p>{b}</p></div>\n' for i,(w,a,b) in enumerate(t['how3']))
def body(l):
    t=T[l]; S=SIT[l]; W=wa(l); arr='←' if l=='he' else '→'
    tabs=''.join(f'<button type="button" role="tab" id="t-{k}" aria-controls="p-{k}" aria-selected="{"true" if i==0 else "false"}" tabindex="{0 if i==0 else -1}" style="--h:{h}"><span class="tg">{tg}</span><span class="tt">{tt}</span></button>' for i,(k,v,h,tg,tt,ch) in enumerate(S))
    cards=''.join(f'''<div class="sit-card rv{" d"+str(min(i,3)) if i else ""}{" on" if i==0 else ""}" role="tabpanel" id="p-{k}" aria-labelledby="t-{k}" data-v="{v}" style="--h:{h}">
      <div class="tag">{tg}</div><h3>{tt}</h3>
      <div class="mini"><div class="mbar"><span class="mt"></span></div><div class="view"></div></div>
      <p class="chg">{ch}</p>
    </div>''' for i,(k,v,h,tg,tt,ch) in enumerate(S))
    pr=t['pr']; st=t['steps']; ct=t['ctrust']
    leave_cta='השארת פרטים' if l=='he' else 'Leave your details'
    close_aria='סגירה' if l=='he' else 'Close'
    return f'''</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="rough" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5"/></filter></svg>
{header(t,l)}
<div class="bg"><div class="grid"></div><div class="aurora"></div><div class="aurora2"></div><div class="aurora3"></div><div class="noise"></div></div>
<div class="cursor-glow" id="glow"></div>

<main id="main" tabindex="-1">
  <section class="hero stack-sheet stack-hero" id="hero"><div class="wrap">
    <div class="copy">
      <span class="eyebrow">{t['h1k']}</span>
      <h1><span class="l1"><span class="g">{t['h1m']}</span> {t['h1r']}</span></h1>
      <p class="sub">{t['sub']}</p>
      <div class="cta-row">
        <a class="btn btn-wa magnetic" href="#contact">{t['cta1']}</a>
      </div>
      <div class="trust">{''.join(f'<span>{x}</span>' for x in t['trust'])}</div>
    </div>
    <div class="stage">
      <div class="track" id="track" hidden></div>
      {dash(t)}
      <div class="sample">{t['sample']}</div>
    </div>
  </div></section>

<!-- 2 -->
<section class="sec sitsec stack-sheet" id="services"><div class="wrap">
  <div class="sit-intro">
  <div class="sec-head rv"><div class="kicker">{t['s2k']}</div><h2>{t['s2h']}</h2>{'<p class="lead">'+t['s2l']+'</p>' if t.get('s2l') else ''}</div>
  <div class="chaos-ill rv" aria-hidden="true">
    <div class="ci-stage">
      <div class="ci-row ci-top">
        <div class="cc c-xl"><div class="fn"><span class="ficon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" focusable="false"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12l6 6M15 12l-6 6"/></svg>{'<span class="fext" lang="en">'+t['ci']['ext']+'</span>' if t['ci'].get('ext') else ''}</span><span class="fname">{t['ci']['file']}</span></div><div class="xg"><i></i><i></i><i class="bad"></i><i></i><i></i><i class="bad"></i><i></i><i></i><i></i><i class="bad"></i><i></i><i></i></div><small>{t['ci']['upd']}</small></div>
        <div class="cc c-ask">{t['ci']['ask']}</div>
      </div>
      <div class="ci-row ci-mid">
        <div class="cc c-n2">{t['ci']['n2']}</div>
        <div class="cc c-n1">{t['ci']['n1']}</div>
      </div>
      <div class="ci-row ci-bot">
        <div class="cc c-wa"><div class="wh"><b>{t['ci']['grp']}</b><span>{t['ci']['unread']}</span></div><div class="bb">{t['ci']['m1']}</div><div class="bb">{t['ci']['m2']}</div></div>
      </div>
    </div>
  </div>
  </div>
  <div class="sitbox rv" id="sit">
    <div class="sit-tabs" role="tablist" aria-label="{t['tabs_label']}">{tabs}</div>
    <div class="sit-panel">
      <div class="sit-track swipe" id="sitTrack">{cards}</div>
    </div>
  </div>
  <p class="sample-note">{t['sample_note']}</p>
  <div class="notfound rv">
    <div><b>{t['nf_t']}</b><p>{t['nf_p']}</p></div>
    <a class="btn btn-ghost btn-sm" href="#contact">{t['nf_b']} <span class="arr">{arr}</span></a>
  </div>
</div></section>

<!-- 5 -->
<section class="sec stack-sheet" id="how"><div class="wrap">
  <div class="how-scroll-prog" aria-hidden="true"><span></span></div>
  <div class="sec-head rv"><div class="kicker">{t['howk']}</div><h2>{t['howh']}</h2><p class="lead">{t['howl']}</p></div>
  <div class="steps steps3 rvs" id="steps"><div class="prog" aria-hidden="true"></div>
{how3_html(t)}  </div>
</div></section>

<!-- 6 -->
<section class="sec stack-sheet" id="tech"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['techk']}</div><h2>{t['techh']}</h2><p class="lead">{t['techl']}</p></div>
  <div class="bento">
    <div class="card wide aicard rv" style="--h:188"><div class="ic">{{{{I_AI}}}}</div><h3>{t['ai_t']}</h3><p>{t['ai_p']}</p>
      <ul class="aicaps">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in t['ai_caps'])}</ul></div>
    <div class="card rv d1 lockscan" style="--h:150"><div class="ic">{{{{I_LOCK}}}}</div><h3>{t['sec_t']}</h3><p>{t['sec_p']}</p></div>
    <div class="card rv" style="--h:262"><div class="ic">{{{{I_PLUG}}}}</div><h3>{t['int_t']}</h3><p>{t['int_p']}</p><div class="plugdots"><span>{t['plug'][0]}</span><i></i><span>{t['plug'][1]}</span><i></i><span>{t['plug'][2]}</span></div></div>
    <div class="card rv d1" style="--h:200"><div class="ic">{{{{I_CLOUD}}}}</div><h3>{t['cl_t']}</h3><p>{t['cl_p']}</p></div>
  </div>
</div></section>

<!-- 7 -->
<section class="sec stack-sheet" id="about"><div class="wrap about about-short">
  <div class="rv">
    <div class="kicker">{t['abk']}</div>
    <h2>{t['abh']}</h2>
    <p>{t['ab1']}</p>
    <p>{t['ab2']}</p>
  </div>
</div></section>

<!-- faq -->
<section class="sec faqsec stack-sheet" id="faq"><div class="wrap faqwrap">
  <div class="sec-head rv"><div class="kicker">{t['faqk']}</div><h2>{t['faqh']}</h2></div>
  <div class="faq">{faq_html(t)}</div>
</div></section>

<!-- 8 -->
<section class="sec csec stack-sheet" id="contact"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['ck']}</div><h2>{t['ch']}</h2><p class="lead">{t['csub']}</p></div>
  <ul class="ctrust">
    <li class="rv"><span class="ic" style="--h:150">{{{{I_USER}}}}</span><div><h3>{ct[0][0]}</h3><p>{ct[0][1]}</p></div></li>
    <li class="rv d1"><span class="ic" style="--h:188">{{{{I_KEY}}}}</span><div><h3>{ct[1][0]}</h3><p>{ct[1][1]}</p></div></li>
    <li class="rv d2"><span class="ic" style="--h:262">{{{{I_EYE}}}}</span><div><h3>{ct[2][0]}</h3><p>{ct[2][1]}</p></div></li>
  </ul>
  <div class="cgrid">
    <div class="card ccard ccard-wa rv">
      <h3>{t['wa_t']}</h3><p>{t['wa_p']}</p>
      <div class="cbtns"><a class="btn btn-wa" href="{W}" target="_blank" rel="noopener">{{{{WA}}}}{t['wa_cta']}{nw(l)}</a>{tel_btn(t)}</div>
      <p class="pline">{t['response_time']}</p>
      {contact_channels(t)}
      <a class="btn btn-ghost btn-details js-open-contact" href="#cform">{leave_cta}</a>
    </div>
    <div class="card ccard quiet rv">
      <h3>{t['brief_t']}</h3>
      <ul class="brief">{''.join(f'<li>{x}</li>' for x in t['brief'])}</ul>
      <h3 class="after">{t['after_t']}</h3><p>{t['after']}</p>
    </div>
  </div>
  <div id="cform-wrap">
    <form class="card form rv d1" id="cform" novalidate>
      <div class="fbody" id="fbody">
        <div class="hp" aria-hidden="true"><label for="c-company">{t['f_hp']}</label><input id="c-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
        <label class="field" for="c-name"><span>{t['f_name']}</span><input id="c-name" name="name" type="text" autocomplete="name" placeholder="{t['f_name_ph']}" required></label>
        <p class="hint" id="c-hint">{t['f_hint']}</p>
        <div class="f-row">
          <label class="field" for="c-phone"><span>{t['f_phone']}</span><input id="c-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="{t['f_phone_ph']}" aria-describedby="c-hint" dir="ltr"></label>
          <label class="field" for="c-email"><span>{t['f_email']}</span><input id="c-email" name="email" type="email" autocomplete="email" placeholder="{t['f_email_ph']}" aria-describedby="c-hint" dir="ltr"></label>
        </div>
        <label class="field" for="c-msg"><span>{t['f_msg']}</span><textarea id="c-msg" name="message" rows="3" placeholder="{t['f_msg_ph']}" required></textarea></label>
        <p class="ferr" id="ferr" role="alert" hidden></p>
        <div class="consent">
          <input id="c-tips" name="marketingConsent" type="checkbox" value="true" aria-describedby="c-tips-hint">
          <div class="consent-copy">
            <label for="c-tips">{t['f_tips']}</label>
            <p class="hint" id="c-tips-hint">{t['f_tips_hint']}</p>
          </div>
        </div>
        <button class="btn btn-wa send" id="fsend" type="submit">{t['f_submit']}</button>
        {f'<p class="fnote">{t["f_note"]}</p>' if t['f_note'] else ''}
      </div>
      <div class="fok" id="fok" role="status" hidden><span class="ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>{t['ok_t']}</b><p id="fokp"></p></div>
    </form>
  </div>
</div></section>
</main>
<div class="copy-toast" id="copyToast" role="status" aria-live="polite" hidden></div>
<dialog id="cmodal" class="cmodal" aria-labelledby="cmodal-title" aria-modal="true">
  <button type="button" class="cmodal-close" id="cmodal-close" aria-label="{close_aria}"><span aria-hidden="true">✕</span></button>
  <h2 id="cmodal-title">{t['ch']}</h2>
  <div class="cbtns cmodal-btns"><a class="btn btn-wa" href="{W}" target="_blank" rel="noopener">{{{{WA}}}}{t['wa_cta']}{nw(l)}</a>{tel_btn(t)}</div>
  <div id="cmodal-form-slot"></div>
</dialog>


{footer(t)}
<script>const I18N={{lang:'{l}',sending:{t['f_sending']!r},submit:{t['f_submit']!r},ok:{t['ok']!r},okc:{t['ok_conf']!r},err:{t['err']!r},econtact:{t['err_contact']!r},ename:{t['err_name']!r},emsg:{t['err_msg']!r},copyOk:{t['copy_ok']!r},dside:{('תפריט ההדגמה' if l=='he' else 'Demo menu')!r},sit:{t['tabs_label']!r}}};</script>
'''
