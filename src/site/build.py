"""Builds the static site into ../../public. Run from anywhere:  python3 src/site/build.py
Edit copy in copy_v8.py (Hebrew + English), legal texts in legal_content.py, layout in body_v8.py and parts_*."""
import os, sys
HERE=os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
ROOT=os.path.abspath(os.path.join(HERE,'..','..')); PUB=os.path.join(ROOT,'public')
SITE='https://srulikshvadron.com'
sys.path.insert(0,os.path.join(ROOT,'src','badge'))
import re
I=lambda d:f'<svg viewBox="0 0 24 24">{d}</svg>'
icons={
'I_BIZ':I('<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>'),
'I_ORG':I('<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/>'),
'I_IDEA':I('<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>'),
'I_RADAR':I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>'),
'I_SPARK':I('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>'),
'I_SHARE':I('<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/>'),
'I_AI':I('<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M2 13h3M19 13h3"/>'),
'I_LOCK':I('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
'I_PLUG':I('<path d="M9 7V3M15 7V3"/><path d="M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>'),
'I_CLOUD':I('<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4.3 4.3 0 0 1-.5 8.5z"/>'),
'I_ARCH':I('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>'),
'I_USER':I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
'I_KEY':I('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'),
'I_EYE':I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
}
src=open('index.v1.html').read()
WA=re.search(r'(<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8\.6 15\.1L2 22l5-1\.3A10 10 0 1 0 12 2Zm0.*?</svg>)',src).group(1)
head=open('parts_head.html').read().replace('fonts/heebo-latin.woff2','/fonts/heebo-latin.woff2'); css=open('parts_css.css').read()+'\n'+open('parts_views.css').read()+'\n'+open('parts_perf.css').read()+'\n'+open('parts_cols.css').read()+'\n'+open('parts_a11y.css').read()
js=open('parts_core.js').read()
workjs=open('parts_work.js').read()
import base64
rep={'LOGO_B64':base64.b64encode(open('assets/srulik-en-transparent.png','rb').read()).decode(),'WA':WA,'FITBAR':'<i></i>'*10,
 'SCAN':''.join(f'<i class="{"hit" if i in (1,4) else ""}" style="top:{12+i*12}px;width:{[62,40,70,48,55,35][i]}%"></i>' for i in range(6)),
 'UPTIME':'<i></i>'*30, **icons}

# ================= v8 build =================
import tr_en, body_v8, legal_content
from copy_v8 import T
import badge_src, json as _json
css+='\n'+badge_src.CSS+'\n'+open('parts_v8.css').read()+'\n'+open('parts_v9.css').read()+'\n'+open('parts_v92.css').read()+'\n'+open('parts_v93.css').read()+'\n'+open('parts_v95.css').read()+'\n'+open('parts_v96.css').read()+'\n'+open('parts_v97.css').read()+'\n'+open('parts_v98.css').read()+'\n'+open('parts_v99.css').read()+'\n'+open('parts_v100.css').read()+'\n'+open('parts_v102.css').read()+'\n'+open('parts_v103.css').read()+'\n'+open('parts_v105.css').read()+'\n'+open('parts_v106.css').read()+'\n'+open('parts_v107.css').read()+'\n'+open('parts_v108.css').read()+'\n'+open('parts_v109.css').read()+'\n'+open('parts_v110.css').read()+'\n'+open('parts_v111.css').read()+'\n'+open('parts_v112.css').read()+'\n'+open('parts_v114.css').read()+'\n'+open('parts_v115.css').read()+'\n'+open('parts_v116.css').read()
# v9.2 light theme: translucent whites become theme tint (dark zones reset --tint to white)
css=css.replace('rgba(255,255,255,','rgba(var(--tint),'); head=head.replace('rgba(255,255,255,','rgba(var(--tint),')
FAV=('<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="16x16" href="/icon-16.png">\n'
 '<link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png">\n<link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png">\n'
 '<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">\n<link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png">\n'
 '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">\n')
ALT='<link rel="alternate" hreflang="he" href="'+SITE+'/">\n<link rel="alternate" hreflang="en" href="'+SITE+'/en">\n'
def mkhead(l):
    h=head.replace('<html lang="he" dir="rtl">','<html lang="he" dir="rtl" data-build="v116">',1).replace('<head>',('<head>\n<!-- preview-build v10.14 -->\n<meta name="preview-build" content="v116">' if os.environ.get('PREVIEW') else '<head>'),1).replace('<link rel="icon" href="data:,">',ALT+FAV)
    h=re.sub(r'<title>.*?</title>',f'<title>{T[l]["title"]}</title>',h,count=1)
    h=re.sub(r'(<meta name="description" content=")[^"]*"',lambda m:m.group(1)+T[l]['desc'].replace('"','&quot;')+'"',h,count=1)
    h=re.sub(r'(<meta property="og:title" content=")[^"]*"',lambda m:m.group(1)+T[l]['title']+'"',h,count=1)
    h=re.sub(r'(<meta property="og:description" content=")[^"]*"',lambda m:m.group(1)+T[l]['desc'].replace('"','&quot;')+'"',h,count=1)
    if l=='en': h=h.replace('<html lang="he" dir="rtl" data-build="v116">','<html lang="en" dir="ltr" data-build="v116">').replace('he_IL','en_US').replace('"הנתונים המובנים יופיעו כאן"','"Structured data will appear here"')
    if not os.environ.get('PREVIEW'):
        h+='<script defer src="/_vercel/insights/script.js"></script>\n'
    assert 'data:,' not in h
    return h
def fill(b):
    for k,v in rep.items(): b=b.replace('{{'+k+'}}',v)
    assert '{{' not in b, re.findall(r'\{\{\w+\}\}',b)
    return b
JS_EXTRA=[('<div class="m">נרשמים היום <b class="count" data-c>12</b></div><div class="m">תשלומים <b>אשראי · ביט</b></div>','<div class="m">Sign-ups today <b class="count" data-c>12</b></div><div class="m">Payments <b>Card · Bit</b></div>'),('<b>מרעיון לגרסה ראשונה</b>','<b>From idea to first version</b>'),("'תוכנית מאושרת'","'Approved plan'"),("תוכנית מאושרת","Approved plan"),('אישור <b>אוטומטי</b>','Confirmation <b>automatic</b>'),('אוטומטית, מיד עם קבלת ההודעה','Automatically, as soon as the message arrives')]

# v9.1: sample-data names in the card mini-screens are anonymised (no personal/real-looking client names).
ANON_HE=[("<b>יוסי כהן</b>","<b>מרכז קהילתי</b>"),("'רבקה לוי'","'גן הילדים'"),("'מוישי פרידמן'","'מסעדת השכונה'"),("'לאה שטרן'","'חנות הפינה'"),("'אלי ברק'","'מועדון נוער'"),
 ("גולדברג · חשבון מרץ","מסעדת השכונה · חשבון מרץ"),("ש. אברהם · חשבון פברואר","חנות הפינה · חשבון פברואר"),("מאפיית הדר · חשבון מרץ","מאפייה · חשבון מרץ"),
 ("<b>יעקב רוזן</b>","<b>יעקב ר.</b>"),("'חיים פרץ'","'חיים פ.'"),("'רחל אוחיון'","'רחל א.'"),("'מנחם קליין'","'מנחם ק.'"),
 ("<b>משה לוי</b> · לחלוקת הסלים","<b>משה ל.</b> · לחלוקת הסלים"),("'שרה גולד'","'שרה ג.'"),("'משפחת וקנין'","'משפחת ו.'"),("'דוד פישר'","'דוד פ.'"),
 ("'משפחת כהן'","'משפחת כ.'"),("'משפחת לוינסון'","'משפחת ל.'"),("'משפחת אדלר'","'משפחת א.'"),("'משפחת פרלמן'","'משפחת פ.'"),("'משפחת עזרא'","'משפחת ע.'")]
ANON_EN=[("<b>Yossi Cohen</b>","<b>Community center</b>"),("'Rivka Levi'","'Kindergarten'"),("'Moishe Friedman'","'Neighborhood restaurant'"),("'Leah Stern'","'Corner shop'"),("'Eli Barak'","'Youth club'"),
 ("Goldberg · March invoice","Neighborhood restaurant · March invoice"),("S. Avraham · February invoice","Corner shop · February invoice"),("Hadar Bakery · March invoice","Bakery · March invoice"),
 ("<b>Yaakov Rosen</b>","<b>Yaakov R.</b>"),("'Chaim Peretz'","'Chaim P.'"),("'Rachel Ohayon'","'Rachel O.'"),("'Menachem Klein'","'Menachem K.'"),
 ("<b>Moshe Levi</b>","<b>Moshe L.</b>"),("'Sarah Gold'","'Sarah G.'"),("'Vaknin family'","'V. family'"),("'David Fisher'","'David F.'"),
 ("'Cohen family'","'C. family'"),("'Levinson family'","'L. family'"),("'Adler family'","'A. family'"),("'Perlman family'","'P. family'"),("'Ezra family'","'E. family'")]
def anon(j,pairs):
    for a,b in pairs:
        assert a in j, a
        j=j.replace(a,b)
    return j
def tr_js(j):
    for a,b in JS_EXTRA+tr_en.JS:
        j=j.replace(a,b)
    return j
js_he_raw=js
# anonymise the deferred work script (sample names in sit-demo views)
work_he=anon(workjs,ANON_HE)
work_en=anon(tr_js(workjs),ANON_EN)
os.makedirs(os.path.join(PUB,'js'),exist_ok=True)
open(os.path.join(PUB,'js','work-he.js'),'w').write(work_he); print('work-he',len(work_he))
open(os.path.join(PUB,'js','work-en.js'),'w').write(work_en); print('work-en',len(work_en))
_v116js=open('parts_v116.js').read()
out=mkhead('he')+css+'\n</style>\n'+fill(body_v8.body('he'))+js+open('parts_v9.js').read()+open('parts_v92.js').read()+open('parts_v102.js').read()+open('parts_v103.js').read()+open('parts_v107.js').read()+open('parts_v109.js').read()+open('parts_v112.js').read()+open('parts_v114.js').read()+_v116js
assert 'אופס' not in out and 'logo-gears' not in out
out=out.replace('<meta name="description"','<meta name="robots" content="noindex"><meta name="description"',1) if os.environ.get('PREVIEW') else out
open(os.path.join(PUB,'index.html'),'w').write(out); print('he',len(out))
jE=tr_js(js_he_raw)
outE=mkhead('en')+css+'\n'+open('parts_ltr.css').read()+'\n</style>\n'+fill(body_v8.body('en'))+jE+open('parts_v9.js').read()+open('parts_v92.js').read()+open('parts_v102.js').read()+open('parts_v103.js').read()+open('parts_v107.js').read()+open('parts_v109.js').read()+open('parts_v112.js').read()+open('parts_v114.js').read()+_v116js
chk=outE.replace('content:"היום"','').replace(T['en']['lang_aria'],'').replace(f'>{T["en"]["lang_short"]}<','').replace(f'<span>{T["en"]["lang_long"]}</span>','').replace('<b>עב</b>','')
left=sorted(set(re.findall(r'[^<>"\'`]{0,40}[\u0590-\u05FF]+[^<>"\'`]{0,40}',chk)))
assert not left, left[:20]
outE=outE.replace('<meta name="description"','<meta name="robots" content="noindex"><meta name="description"',1) if os.environ.get('PREVIEW') else outE
open(os.path.join(PUB,'en.html'),'w').write(outE); print('en',len(outE))
# ---- legal pages: one static, fully server-rendered document per URL (v10.3) ----
LOGO=rep['LOGO_B64']
LT={'he':dict(skip='דילוג לתוכן',back='חזרה לדף הבית',tag='השותף הטכנולוגי שלכם. אפיון, פיתוח, הטמעה וליווי.',copy='© שרוליק שוודרון · גרסת תצוגה מקדימה',accessibility='הצהרת נגישות',privacy='מדיניות פרטיות',terms='תנאי שימוש',info='מידע',site='שרוליק שוודרון',kicker='שרוליק שוודרון'),
    'en':dict(skip='Skip to content',back='Back to home',tag='Your technology partner. Planning, development, rollout and support.',copy='© Srulik Shvadron · Preview version',accessibility='Accessibility statement',privacy='Privacy policy',terms='Terms of use',info='Information',site='Srulik Shvadron',kicker='Srulik Shvadron')}
def doc(lang,key,d):
    secs=''.join(f'<section><h2>{t}</h2>'+''.join(f'<p>{p}</p>' for p in ps)+(('<ul>'+''.join(f'<li>{x}</li>' for x in bl)+'</ul>') if bl else '')+'</section>' for t,ps,bl in d['blocks'])
    return f'<article class="doc" data-l="{lang}" data-k="{key}"><div class="kicker">{LT[lang]["kicker"]}</div><h1>{d["title"]}</h1><p class="intro">{d["intro"]}</p>{secs}<p class="upd">{d["updated"]}</p></article>'
os.makedirs(os.path.join(PUB,'legal'),exist_ok=True)
for old in ('legal.html',):
    if os.path.exists(os.path.join(PUB,old)): os.remove(os.path.join(PUB,old))
for lang in ('he','en'):
    en=lang=='en'; L=LT[lang]; base='/en' if en else ''
    for k,d in legal_content.DOCS[lang].items():
        if en: lg=f'<a class="lang" id="lang" href="/{k}" hreflang="he" lang="he" aria-label="עב, גרסה בעברית">עב</a>'
        else: lg=f'<a class="lang" id="lang" href="/en/{k}" hreflang="en" lang="en" aria-label="EN, English version">EN</a>'
        nav=''.join(f'<a data-k="{x}" href="{base}/{x}"'+(' aria-current="page"' if x==k else '')+f'>{L[x]}</a>' for x in ('accessibility','privacy','terms'))
        lt=open('parts_legal.html').read()
        for ph,val in {'A11Y':body_v8.a11y_html(T[lang]),'A11YJS':open('parts_a11y.js').read(),'DOC':doc(lang,k,d),'LOGO_B64':LOGO,'BADGE':'<img class="flogo-plain" id="flogo" src="data:image/png;base64,'+LOGO+'" width="769" height="443" alt="Srulik" decoding="async">',
                       'SKIP':L['skip'],'BACK':L['back'],'HOME':base or '/','BRANDARIA':('Srulik Shvadron – home page' if en else 'שרוליק שוודרון – לדף הבית'),'LANGLINK':lg,'TAG':L['tag'],'COPY':L['copy'],'INFO':L['info'],'NAV':nav}.items():
            lt=lt.replace('{{'+ph+'}}',val)
        hl=mkhead(lang)
        hl=re.sub(r'<title>.*?</title>',lambda m:f'<title>{d["title"]} | {L["site"]}</title>',hl,count=1)
        hl=hl.replace('<meta name="description"','<meta name="robots" content="noindex"><meta name="description"',1)
        lt=lt[:lt.index('/* v114n legal')]+'/* v114n legal: same float scroll hide as the home pages */\n'+open('parts_v114.js').read().split('<script>')[-1]  # V114N-SYNC
        lt=hl+css+'\n'+open('parts_legal.css').read()+'\n</style>\n'+lt
        assert '{{' not in lt and 'אופס' not in lt
        assert f'<html lang="{lang}" dir="{"ltr" if en else "rtl"}" data-build="v116">' in lt and 'hidden>' not in lt.split('<main')[1].split('</main>')[0]
        open(os.path.join(PUB,'legal',f'{lang}-{k}.html'),'w').write(lt); print('legal',lang,k,len(lt))

# v10.5: conventional /apple-touch-icon.png from the approved 180px icon, as-is (no redraw)
import shutil
_icon_src=os.path.join(PUB,'apple-touch-icon-180.png')
_icon_dst=os.path.join(PUB,'apple-touch-icon.png')
shutil.copyfile(_icon_src,_icon_dst)
print('apple-touch-icon.png',os.path.getsize(_icon_dst))
# robots.txt from source
open(os.path.join(PUB,'robots.txt'),'w').write(open('robots.txt').read())
print('robots.txt')

# sitemap.xml: only indexable pages (legal pages are noindex above; preview home pages are noindex too)
from datetime import datetime, timezone
_lastmod=datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')
_sitemap_entries=[] if os.environ.get('PREVIEW') else [
    (SITE,'monthly','1'),(SITE+'/en','monthly','0.9')]
_sitemap_body=''.join(
    f'<url>\n<loc>{loc}</loc>\n<lastmod>{_lastmod}</lastmod>\n<changefreq>{freq}</changefreq>\n<priority>{pri}</priority>\n</url>\n'
    for loc,freq,pri in _sitemap_entries)
_sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+_sitemap_body+'</urlset>\n'
open(os.path.join(PUB,'sitemap.xml'),'w').write(_sitemap)
print('sitemap.xml',len(_sitemap_entries))

# sync CSP script-src hashes for every inline <script> in built HTML
def sync_csp_hashes():
    import hashlib, base64, json as _j
    legal_dir=os.path.join(PUB,'legal')
    pages=[os.path.join(PUB,x) for x in ('index.html','en.html') if os.path.exists(os.path.join(PUB,x))]
    if os.path.isdir(legal_dir):
        pages+=[os.path.join(legal_dir,x) for x in os.listdir(legal_dir) if x.endswith('.html')]
    hashes=set()
    pat=re.compile(r'<script(?![^>]*\bsrc=)(?:[^>]*)>(.*?)</script>', re.DOTALL|re.I)
    for p in pages:
        for body in pat.findall(open(p,encoding='utf-8').read()):
            if not body or not body.strip(): continue
            dig=base64.b64encode(hashlib.sha256(body.encode('utf-8')).digest()).decode('ascii')
            hashes.add(f"'sha256-{dig}'")
    vpath=os.path.join(ROOT,'vercel.json')
    with open(vpath,encoding='utf-8') as f: v=_j.load(f)
    for block in v.get('headers',[]):
        if block.get('source')!='/(.*)': continue
        for hdr in block.get('headers',[]):
            if hdr.get('key')!='Content-Security-Policy': continue
            bits=[b.strip() for b in hdr['value'].split(';') if b.strip()]
            out=[]
            for bit in bits:
                if bit.startswith('script-src'):
                    keep=[t for t in bit.split() if t!='script-src' and not (t.startswith("'sha256-") and t.endswith("'"))]
                    out.append('script-src '+' '.join(keep+sorted(hashes)))
                else: out.append(bit)
            hdr['value']='; '.join(out)
    with open(vpath,'w',encoding='utf-8') as f:
        _j.dump(v,f,indent=2); f.write('\n')
    print('vercel.json CSP hashes',len(hashes))

# preview-only diagnostic badge (shows only with ?diag=1)
if os.environ.get('PREVIEW'):
    _diag=open('parts_diag.js').read()
    for _f in ['index.html','en.html']+['legal/'+a+'-'+b+'.html' for a in ('he','en') for b in ('accessibility','privacy','terms')]:
        _p=os.path.join(PUB,_f); _s=open(_p).read()
        _s=_s.rstrip('\n')+'\n'+_diag
        open(_p,'w').write(_s)
    print('diag script added (preview)')

sync_csp_hashes()
