import base64, json, os, hashlib
from badge_src import CSS, TX, URL, markup
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(H,'..','..','public','badge')); os.makedirs(OUT, exist_ok=True)
LOGO_FILE = os.path.join(H,'..','site','assets','srulik-en-transparent.png')
assert hashlib.sha1(open(LOGO_FILE,'rb').read()).hexdigest() == 'd6237a1ba730582aece082d4ce691785ef34df92', 'logo must stay byte-identical'
import shutil; shutil.copyfile(LOGO_FILE, os.path.join(OUT,'srulik-en-transparent.png')); shutil.copyfile(os.path.join(H,'README.md'), os.path.join(OUT,'README.md'))
HOSTED = 'https://srulikshvadron.com/badge/srulik-en-transparent.png'
B64 = 'data:image/png;base64,' + base64.b64encode(open(LOGO_FILE,'rb').read()).decode()
open(os.path.join(OUT,'badge.css'),'w').write(CSS+'\n')
os.makedirs(os.path.join(OUT,'snippets'), exist_ok=True); os.makedirs(os.path.join(OUT,'snippets-inline'), exist_ok=True)
for l in ('he','en'):
    for th in ('dark','light'):
        for sz in ('full','text'):
            name = f'badge-{l}-{th}' + ('-text' if sz=='text' else '')
            body = markup(l, th, sz, logo=HOSTED if sz=='full' else None)
            open(os.path.join(OUT,'snippets',name+'.html'),'w').write(f'<!-- Srulik badge: {l} / {th} background / {sz}. Paste anywhere in the page. -->\n<style>{CSS}</style>\n{body}\n')
            if sz=='full':
                open(os.path.join(OUT,'snippets-inline',name+'.html'),'w').write(f'<!-- Srulik badge, fully self-contained (logo embedded as data URI): {l} / {th}. -->\n<style>{CSS}</style>\n{markup(l, th, sz, logo=B64)}\n')
# tiny JS embed
js = r"""/*! Srulik badge embed. Usage: <div data-srulik-badge data-lang="he|en" data-theme="dark|light" data-size="full|text"></div>  (logo is the default; text is the narrow-space fallback)<script src=".../badge.js" defer></script> */
(function(){var d=document,s=d.currentScript,U='__URL__',C='__CSS__',T=__TX__;
var L=s&&s.src?new URL('srulik-en-transparent.png',s.src).href:'srulik-en-transparent.png';
function css(){if(d.getElementById('srk-badge-css'))return;var e=d.createElement('style');e.id='srk-badge-css';e.textContent=C;(d.head||d.documentElement).appendChild(e)}
function el(o){var t=T[o.lang],a=d.createElement('a'),ar='<span class="srk-badge__arrow" aria-hidden="true">'+t.ar+'</span>',sr='<span class="srk-sr">'+t.nw+'</span>';
a.href=U;a.target='_blank';a.rel='noopener';a.lang=o.lang;a.dir=t.dir;a.className='srk-badge srk-badge--'+o.theme+(o.size==='text'?' srk-badge--text':' srk-badge--logo');
a.innerHTML=o.size==='text'?t.by+' <b>'+t.name+'</b>'+ar+sr:'<span class="srk-badge__label">'+t.by+ar+'</span><span class="srk-badge__tile"><img class="srk-badge__logo" src="'+o.logo+'" width="769" height="443" alt="'+t.alt+'" decoding="async"></span>'+sr;return a}
function opt(n){var g=function(k,v){return n.getAttribute('data-'+k)||v},h=(d.documentElement.lang||'').slice(0,2)==='en'?'en':'he';
return{lang:g('lang',h)==='en'?'en':'he',theme:g('theme','dark')==='light'?'light':'dark',size:g('size','full')==='text'?'text':'full',logo:g('logo',L)}}
function put(n,o,ins){var a=el(o);ins(a);var p=a.parentNode;if(o.size==='full'&&p&&p.clientWidth&&p.clientWidth<a.offsetWidth){o.size='text';var b=el(o);p.replaceChild(b,a)}}
function run(){css();var q=d.querySelectorAll('[data-srulik-badge]:not([data-srk])');
if(!q.length&&s&&s.parentNode&&!s.hasAttribute('data-srk')){s.setAttribute('data-srk','');put(s,opt(s),function(a){s.parentNode.insertBefore(a,s.nextSibling)});return}
for(var i=0;i<q.length;i++){(function(n){n.setAttribute('data-srk','');put(n,opt(n),function(a){n.appendChild(a)})})(q[i])}}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
"""
tx = {k:{kk:v[kk] for kk in ('by','name','alt','nw','ar','dir')} for k,v in TX.items()}
js = js.replace('__URL__',URL).replace("'__CSS__'",json.dumps(CSS)).replace('__TX__',json.dumps(tx,ensure_ascii=False))
open(os.path.join(OUT,'badge.js'),'w').write(js)
# demo page with all variants
cells=''
for th,bg in (('dark','#06101f'),('light','#f1f5f9')):
    for l in ('he','en'):
        cells+=f'<section style="background:{bg};color:{"#cbd5e1" if th=="dark" else "#334155"}"><h2>{l.upper()} · {th} background</h2><div class="row"><span class="k">logo (default)</span>{markup(l,th,"full",logo="srulik-en-transparent.png")}<span class="k">text (fallback)</span>{markup(l,th,"text")}</div></section>'
js_demo='<section style="background:#06101f;color:#cbd5e1"><h2>JS embed (badge.js) · default (logo) he / en · text he · logo in a 140px box falls back to text</h2><div class="row"><div data-srulik-badge data-lang="he"></div><div data-srulik-badge data-lang="en"></div><div data-srulik-badge data-lang="he" data-size="text"></div><div style="width:140px" data-srulik-badge data-lang="he"></div></div></section>'
open(os.path.join(OUT,'demo.html'),'w').write(f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Srulik badge variants</title><style>body{{margin:0;font:14px system-ui,sans-serif}}section{{padding:26px 30px}}h2{{margin:0 0 16px;font-size:13px;font-weight:600;letter-spacing:.04em;opacity:.8}}.row{{display:flex;gap:18px;align-items:center;flex-wrap:wrap}}.k{{font-size:11px;opacity:.55;margin-inline-start:14px}}.k:first-child{{margin:0}}{CSS}</style><body>{cells}{js_demo}<script src="badge.js" defer></script></body></html>')
print('ok', len(js), 'bytes badge.js')
