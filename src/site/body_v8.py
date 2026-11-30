import os, sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','badge'))
from badge_src import markup as badge_markup, CSS as BADGE_CSS
from copy_v8 import T, SIT, wa, PHONE, TEL
A11Y_ICON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5l-3 6M12 14.5l3 6"/></svg>'
def a11y_html(t):
    a=t['a11y']
    return f'''<div class="a11y" id="a11y">
  <div class="a11y-panel" id="a11yPanel" role="dialog" aria-label="{a[0]}" hidden>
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
def header(t,l,home='#top',navbase=''):
    links=''.join(f'<a href="{navbase}{h}">{x}</a>' for h,x in t['nav'])
    W=wa(l)
    return f'''<a class="skip" href="#main">{t['skip']}</a>
<header class="site-header" id="top"><div class="hb"></div>
  <div class="wrap hin">
    <div class="logo-slot"><a class="brand logo-scale" href="{home}" aria-label="{t['brand_aria']}"><span class="logo-tile"><img id="hlogo" src="data:image/png;base64,{{{{LOGO_B64}}}}" alt="Srulik" width="769" height="443" decoding="sync"></span></a></div>
    <nav class="links" aria-label="{t['nav_label']}">{links}</nav>
    <div class="hact">
      <a class="lang" href="{t['lang_href']}" hreflang="{t['lang_code']}" lang="{t['lang_code']}" aria-label="{t['lang_aria']}">{t['lang_short']}</a>
      <a class="nav-cta" href="{W}" target="_blank" rel="noopener"><span class="d" aria-hidden="true"></span>{t['nav_cta']}</a>
      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="{t['menu_open']}" data-open="{t['menu_open']}" data-close="{t['menu_close']}"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mmenu" id="mmenu" hidden>
  <nav aria-label="{t['menu_title']}">{''.join(f'<a href="{navbase}{h}">{x}</a>' for h,x in t['nav'])}</nav>
  <div class="mm-act">
    <a class="btn btn-wa" href="{W}" target="_blank" rel="noopener">{{{{WA}}}}{t['nav_cta']}</a>
    <a class="btn btn-ghost" href="tel:{TEL}">{t['menu_call']} · <span dir="ltr">{PHONE}</span></a>
  </div>
  <a class="mm-lang" href="{t['lang_href']}" hreflang="{t['lang_code']}" lang="{t['lang_code']}"><span>{t['lang_long']}</span><b>{t['lang_short']}</b></a>
</div>'''
def footer(t):
    return f'''<footer><div class="wrap">
  <span class="ftag">{t['foot_tag']}</span>
  <span>{t['foot_copy']}</span>
  <nav class="legal" aria-label="{t['foot_nav']}">{''.join(f'<a href="{h}">{x}</a>' for h,x in t['legal'])}</nav>
  <div class="fbadge">{badge_markup(t['lang_code'] and ('en' if t['lang_code']=='he' else 'he'), 'dark', 'full', img_id='flogo')}</div>
</div></footer>'''
def body(l):
    t=T[l]; S=SIT[l]; W=wa(l); arr='←' if l=='he' else '→'
    tabs=''.join(f'<button type="button" role="tab" id="t-{k}" aria-controls="p-{k}" aria-selected="{"true" if i==0 else "false"}" tabindex="{0 if i==0 else -1}" style="--h:{h}"><span class="tg">{tg}</span><span class="tt">{tt}</span></button>' for i,(k,v,h,tg,tt,ch) in enumerate(S))
    cards=''.join(f'''<div class="sit-card{" on" if i==0 else ""}" role="tabpanel" id="p-{k}" aria-labelledby="t-{k}" data-v="{v}" style="--h:{h}">
      <div class="tag">{tg}</div><h3>{tt}</h3>
      <div class="mini"><div class="mbar"><span class="mt"></span><span class="live"><i></i>LIVE</span></div><div class="view"></div></div>
      <p class="chg"><b>{t['golive']}</b> {ch}</p>
    </div>''' for i,(k,v,h,tg,tt,ch) in enumerate(S))
    pr=t['pr']; st=t['steps']; ct=t['ctrust']
    return f'''</head>
<body>
{header(t,l)}
<div class="bg"><div class="grid"></div><div class="aurora"></div><div class="aurora2"></div><div class="aurora3"></div><div class="noise"></div></div>
<div class="cursor-glow" id="glow"></div>

<main id="main" tabindex="-1">
<div class="wrap">
  <section class="hero">
    <div class="copy">
      <span class="eyebrow"><span class="dot"><i></i></span>{t['eyebrow']}</span>
      <h1><span class="l1">{t['h1a']}</span><span class="l2">{t['h1b']}</span></h1>
      <p class="sub">{t['sub']}</p>
      <div class="cta-row">
        <a class="btn btn-wa magnetic" href="{W}" target="_blank" rel="noopener">{{{{WA}}}}{t['cta1']}</a>
        <a class="btn btn-ghost magnetic" href="#services">{t['cta2']} <span class="arr">{arr}</span></a>
      </div>
      <div class="trust">{''.join(f'<span>{x}</span>' for x in t['trust'])}</div>
    </div>
    <div class="stage">
      <div class="track" id="track"></div>
      <div class="sample">{t['sample']}</div>
    </div>
  </section>
</div>

<!-- 2 -->
<section class="sec sitsec" id="services"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['s2k']}</div><h2>{t['s2h']}</h2><p class="lead">{t['s2l']}</p></div>
  <div class="sitbox rv" id="sit">
    <div class="sit-tabs" role="tablist" aria-label="{t['tabs_label']}">{tabs}</div>
    <div class="sit-panel">
      <div class="sit-track swipe" id="sitTrack">{cards}</div>
      <a class="sit-go" href="#contact">{t['s2cta']} <span>{arr}</span></a>
    </div>
  </div>
  <p class="sample-note">{t['sample_note']}</p>
  <div class="notfound rv">
    <div><b>{t['nf_t']}</b><p>{t['nf_p']}</p></div>
    <a class="btn btn-ghost btn-sm" href="#contact">{t['nf_b']} <span class="arr">{arr}</span></a>
  </div>
</div></section>

<!-- 3 -->
<section class="sec why" id="why"><div class="wrap">
  <div class="kicker rv">{t['whyk']}</div>
  <p class="big rv">{t['whyh']}</p>
  <p class="lead rv d1">{t['whyl']}</p>
  <div class="card fit rv d2" id="fit">
    <div class="fitbar">{{{{FITBAR}}}}</div>
    <div class="grow">{''.join(f'<span>{x}</span>' for x in t['grow'])}</div>
  </div>
</div></section>

<!-- 4 -->
<section class="sec" id="products"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['prk']}</div><h2>{t['prh']}</h2><p class="lead">{t['prl']}</p></div>
  <div class="grid3 swipe">
    <article class="card prod rv" style="--h:188">
      <div class="top"><div class="ic">{{{{I_RADAR}}}}</div></div>
      <h3>{pr[0][0]}</h3><p>{pr[0][1]}</p>
      <div class="viz scan">{{{{SCAN}}}}</div>
    </article>
    <article class="card prod rv d1" style="--h:262">
      <div class="top"><div class="ic">{{{{I_SPARK}}}}</div></div>
      <h3>{pr[1][0]}</h3><p>{pr[1][1]}</p>
      <div class="viz forge"><div class="raw"></div><div class="arrow"></div><div class="post"></div></div>
    </article>
    <article class="card prod rv d2" style="--h:38">
      <div class="top"><div class="ic">{{{{I_SHARE}}}}</div></div>
      <h3>{pr[2][0]}</h3><p>{pr[2][1]}</p>
      <div class="viz fan"><div class="src"></div><div class="outs"><i></i><i></i><i></i><i></i></div></div>
    </article>
  </div>
  <p class="closing rv">{t['prc']}</p>
</div></section>

<!-- 5 -->
<section class="sec" id="how"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['howk']}</div><h2>{t['howh']}</h2><p class="lead">{t['howl']}</p></div>
  <div class="steps rvs" id="steps"><div class="prog"></div>
{''.join(f'    <div class="step rv{" d"+str(i) if i else ""}"><div class="n">0{i+1}</div><h3>{a}</h3><p>{b}</p></div>'+chr(10) for i,(a,b) in enumerate(st))}  </div>
</div></section>

<!-- 6 -->
<section class="sec" id="tech"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['techk']}</div><h2>{t['techh']}</h2><p class="lead">{t['techl']}</p></div>
  <div class="bento">
    <div class="card wide aicard rv" style="--h:188"><div class="ic">{{{{I_AI}}}}</div><h3>{t['ai_t']}</h3><p>{t['ai_p']}</p>
      <ul class="aicaps">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in t['ai_caps'])}</ul>
      <div class="flowline">{('<em>'+arr+'</em>').join(f'<span{" class=\"hot\"" if i else ""}>{x}</span>' for i,x in enumerate(t['flow']))}</div></div>
    <div class="card rv d1 lockscan" style="--h:150"><div class="ic">{{{{I_LOCK}}}}</div><h3>{t['sec_t']}</h3><p>{t['sec_p']}</p></div>
    <div class="card rv" style="--h:262"><div class="ic">{{{{I_PLUG}}}}</div><h3>{t['int_t']}</h3><p>{t['int_p']}</p><div class="plugdots"><span>{t['plug'][0]}</span><i></i><span>{t['plug'][1]}</span><i></i><span>{t['plug'][2]}</span></div></div>
    <div class="card rv d1" style="--h:200"><div class="ic">{{{{I_CLOUD}}}}</div><h3>{t['cl_t']}</h3><p>{t['cl_p']}</p><div class="uptime">{{{{UPTIME}}}}</div></div>
    <div class="card arch rv d2" style="--h:38"><div class="ic">{{{{I_ARCH}}}}</div><h3>{t['ar_t']}</h3><p>{t['ar_p']}</p><div class="archgrid">{'<i></i>'*18}</div></div>
  </div>
</div></section>

<!-- 7 -->
<section class="sec" id="about"><div class="wrap about about-short">
  <div class="rv">
    <div class="kicker">{t['abk']}</div>
    <h2>{t['abh']}</h2>
    <p>{t['ab1']}</p>
    <p>{t['ab2']}</p>
  </div>
</div></section>

<!-- 8 -->
<section class="sec csec" id="contact"><div class="wrap">
  <div class="sec-head rv"><div class="kicker">{t['ck']}</div><h2>{t['ch']}</h2><p class="lead">{t['csub']}</p></div>
  <ul class="ctrust">
    <li class="rv"><span class="ic" style="--h:150">{{{{I_USER}}}}</span><div><h3>{ct[0][0]}</h3><p>{ct[0][1]}</p></div></li>
    <li class="rv d1"><span class="ic" style="--h:188">{{{{I_KEY}}}}</span><div><h3>{ct[1][0]}</h3><p>{ct[1][1]}</p></div></li>
    <li class="rv d2"><span class="ic" style="--h:262">{{{{I_EYE}}}}</span><div><h3>{ct[2][0]}</h3><p>{ct[2][1]}</p></div></li>
  </ul>
  <div class="cgrid">
    <div class="ccol rv">
      <div class="card ccard">
        <h3>{t['wa_t']}</h3><p>{t['wa_p']}</p>
        <div class="cbtns"><a class="btn btn-wa" href="{W}" target="_blank" rel="noopener">{{{{WA}}}}{t['wa_cta']}</a><a class="btn btn-ghost" href="tel:{TEL}">{t['call_cta']}</a></div>
        <p class="pline">{t['phone_line']} <a href="tel:{TEL}" dir="ltr">{PHONE}</a></p>
      </div>
      <div class="card ccard quiet">
        <h3>{t['brief_t']}</h3>
        <ul class="brief">{''.join(f'<li>{x}</li>' for x in t['brief'])}</ul>
        <h3 class="after">{t['after_t']}</h3><p>{t['after']}</p>
      </div>
    </div>
    <form class="card form rv d1" id="cform" novalidate>
      <div class="fbody" id="fbody">
        <div class="hp" aria-hidden="true"><label for="c-company">{t['f_hp']}</label><input id="c-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
        <label class="field" for="c-name"><span>{t['f_name']}</span><input id="c-name" name="name" type="text" autocomplete="name" placeholder="{t['f_name_ph']}" required></label>
        <p class="hint" id="c-hint">{t['f_hint']}</p>
        <label class="field" for="c-phone"><span>{t['f_phone']}</span><input id="c-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="{t['f_phone_ph']}" aria-describedby="c-hint" dir="ltr"></label>
        <label class="field" for="c-email"><span>{t['f_email']}</span><input id="c-email" name="email" type="email" autocomplete="email" placeholder="{t['f_email_ph']}" aria-describedby="c-hint" dir="ltr"></label>
        <label class="field" for="c-msg"><span>{t['f_msg']}</span><textarea id="c-msg" name="message" rows="6" placeholder="{t['f_msg_ph']}" required></textarea></label>
        <p class="ferr" id="ferr" role="alert" hidden></p>
        <button class="btn btn-wa send" id="fsend" type="submit">{t['f_submit']}</button>
        <p class="fnote">{t['f_note']}</p>
      </div>
      <div class="fok" id="fok" role="status" hidden><span class="ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>{t['ok_t']}</b><p id="fokp"></p></div>
    </form>
  </div>
</div></section>
</main>

{footer(t)}

<a class="fab" id="fab" href="{W}" target="_blank" rel="noopener" aria-label="{t['fab']}">{{{{WA}}}}</a>
{a11y_html(t)}
<script>const I18N={{lang:'{l}',sending:{t['f_sending']!r},submit:{t['f_submit']!r},ok:{t['ok']!r},okc:{t['ok_conf']!r},err:{t['err']!r},econtact:{t['err_contact']!r},ename:{t['err_name']!r},emsg:{t['err_msg']!r}}};</script>
'''
