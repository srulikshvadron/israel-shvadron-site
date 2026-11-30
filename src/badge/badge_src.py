"""Single source for the Srulik "built by" badge. make_badge.py and the preview site build both import this."""
URL = 'https://srulikshvadron.com'
TX = {
  'he': dict(by='נבנה על ידי', name='שרוליק', alt='שרוליק שוודרון', nw='(נפתח בחלון חדש)', ar='↖', dir='rtl'),
  'en': dict(by='Built by', name='Srulik', alt='Srulik Shvadron', nw='(opens in a new tab)', ar='↗', dir='ltr'),
}
CSS = """.srk-badge{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;padding:4px 0;min-height:24px;border-radius:6px;background:none;border:0;color:#8b95a8;font:400 11px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,Heebo,Rubik,Arial,sans-serif;letter-spacing:.01em;text-decoration:none;cursor:pointer;vertical-align:middle;white-space:nowrap;transition:color .2s,opacity .2s;-webkit-tap-highlight-color:transparent}
.srk-badge *{box-sizing:border-box}
.srk-badge b{font-weight:600;color:#aeb7c7;transition:color .2s}
.srk-badge:hover,.srk-badge:hover b{color:#e2e8f0}
.srk-badge:focus-visible{outline:2px solid #4cc9f0;outline-offset:3px}
.srk-badge__label{display:inline-flex;align-items:center;gap:4px}
.srk-badge__arrow{font-size:10px;opacity:.7}
.srk-badge--logo{padding:0;gap:6px}
.srk-badge__tile{display:block;line-height:0}
.srk-badge__logo{display:block;width:120px;min-width:120px;max-width:none;height:auto;border:0;margin:0;padding:0;opacity:.9;transition:opacity .2s}
.srk-badge:hover .srk-badge__logo{opacity:1}
.srk-badge--light{color:#64748b}
.srk-badge--light b{color:#475569}
.srk-badge--light:hover,.srk-badge--light:hover b{color:#0f172a}
.srk-badge--light .srk-badge__tile{background:#0b1424;border-radius:6px;padding:3px 6px}
.srk-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;margin:-1px!important;padding:0!important;border:0!important}"""

def markup(lang='he', theme='dark', size='full', logo=None, img_id=None):
    t = TX['en' if lang == 'en' else 'he']
    cls = 'srk-badge srk-badge--' + ('light' if theme == 'light' else 'dark') + (' srk-badge--text' if size == 'text' else ' srk-badge--logo')
    head = f'<a class="{cls}" href="{URL}" target="_blank" rel="noopener" lang="{lang}" dir="{t["dir"]}">'
    arrow = f'<span class="srk-badge__arrow" aria-hidden="true">{t["ar"]}</span>'
    sr = f'<span class="srk-sr">{t["nw"]}</span>'
    if size == 'text':
        return f'{head}{t["by"]} <b>{t["name"]}</b>{arrow}{sr}</a>'
    src = f' src="{logo}"' if logo else ''
    iid = f' id="{img_id}"' if img_id else ''
    return (f'{head}<span class="srk-badge__label">{t["by"]}{arrow}</span>'
            f'<span class="srk-badge__tile"><img class="srk-badge__logo"{iid}{src} width="769" height="443" alt="{t["alt"]}" decoding="async"></span>{sr}</a>')
