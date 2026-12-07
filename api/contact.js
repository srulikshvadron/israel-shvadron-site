// Contact endpoint for the preview site. Same flow as the live site (src/app/api/contact/route.ts):
// validate -> honeypot -> rate limit -> Resend email to the owner -> optional confirmation to the visitor.
// Needs env vars: RESEND_API_KEY, CONTACT_TO_EMAIL. Optional: CONTACT_FROM_EMAIL (verified sender; also enables
// the visitor confirmation), SITE_URL. Without RESEND_API_KEY/CONTACT_TO_EMAIL it sends nothing and returns 500.
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE = /^[\d+\-\s()]{7,40}$/;
const MAX_BODY = 20000;
const WA_NUMBER = '972535271942';
const PREFILL = { he: 'היי שרוליק, הגעתי מהאתר. יש משהו בארגון שיושב לי על הראש. אפשר לדבר?', en: 'Hi Srulik, I found you through the website. There is something in our organization on my mind. Can we talk?' };
const API = {
  he: { tooLong: 'ההודעה ארוכה מדי. אפשר לקצר, או להמשיך בוואטסאפ.', invalid: 'משהו בפנייה לא תקין. נסו שוב.', name: 'חסר שם.', phone: 'המספר לא נראה תקין. כדאי לבדוק שוב.', email: 'כתובת המייל לא נראית תקינה.', contact: 'השאירו טלפון או אימייל, כדי שאוכל לחזור אליכם.', message: 'כתבו בכמה מילים במה מדובר.', rate: 'נשלחו הרבה פניות ברצף. נסו שוב מאוחר יותר.', send: 'השליחה לא הושלמה. נסו שוב, או כתבו לי בוואטסאפ.' },
  en: { tooLong: 'That is a bit long. Please shorten it, or continue on WhatsApp.', invalid: 'Something in the form is not right. Please try again.', name: 'Please add your name.', phone: 'That number does not look right.', email: 'That email does not look right.', contact: 'Leave a phone number or an email so I can get back to you.', message: 'Describe the need in a few words.', rate: 'Too many messages in a row. Please try again later.', send: 'The message was not sent. Please try again, or write to me on WhatsApp.' },
};
const MAIL = {
  brand: { he: 'שרוליק שוודרון', en: 'Srulik Shvadron' },
  tagline: { he: 'השותף הטכנולוגי של ארגונים שאין להם מחלקת פיתוח.', en: 'The technology partner for organizations without a development team.' },
  owner: { subject: 'פנייה חדשה מהאתר', title: 'פנייה חדשה', intro: 'התקבלה פנייה באתר.', reply: 'מענה לפנייה', site: 'האתר' },
  visitor: {
    he: { subject: 'הפנייה שלכם אצלי', title: 'הפנייה שלכם אצלי', hello: 'שלום', body: 'קיבלתי את הפנייה, אין צורך לשלוח אותה שוב.', next: 'אחזור אליכם.', sign: 'שרוליק', whatsapp: 'להמשך בוואטסאפ', reply: 'אפשר גם פשוט להשיב למייל הזה.' },
    en: { subject: 'Your message is with me', title: 'Your message is with me', hello: 'Hello', body: 'I received your message, there is no need to send it again.', next: 'I will get back to you.', sign: 'Srulik', whatsapp: 'Continue on WhatsApp', reply: 'You can also simply reply to this email.' },
  },
};
// best-effort limiter for one instance (same limits as the live site)
const WINDOW = 10 * 60 * 1000, buckets = new Map();
function allow(key, max, now) { const b = buckets.get(key) || { hits: [] }; b.hits = b.hits.filter(t => now - t < WINDOW); if (b.hits.length >= max) { buckets.set(key, b); return false; } b.hits.push(now); buckets.set(key, b); return true; }
function allowSubmission(ip, id) { const now = Date.now(); if (buckets.size > 5000) buckets.clear(); return allow('global', 40, now) && allow('ip:' + (ip || 'unknown'), 5, now) && allow('id:' + id.toLowerCase(), 3, now); }
const str = v => (typeof v === 'string' ? v.trim() : '');
const noCtl = v => v.replace(/[\u0000-\u001F\u007F]/g, '');
const cleanMsg = v => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const oneLine = v => v.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
const siteUrl = () => { const raw = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').trim(); try { if (raw) return new URL(raw).origin; } catch (e) {} return 'https://srulikshvadron.com'; };
const waHref = l => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(PREFILL[l])}`;
function shell(title, inner, l) {
  const dir = l === 'en' ? 'ltr' : 'rtl', align = l === 'en' ? 'left' : 'right', logo = `${siteUrl()}/brand/srulik-en-transparent.png`;
  return `<!DOCTYPE html><html lang="${l}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#eef3f8;color:#0b1220;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="background:#eef3f8;padding:28px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="max-width:560px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #d7e2ee;">
<tr><td style="background:#020b1c;padding:22px 24px;text-align:${align};"><img src="${esc(logo)}" width="160" alt="${esc(MAIL.brand[l])}" style="display:inline-block;width:160px;height:auto;border:0;">
<div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#d5e1ee;margin-top:8px;">${esc(MAIL.tagline[l])}</div>
<div style="font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.35;font-weight:700;color:#f4f8fc;margin-top:12px;">${esc(title)}</div></td></tr>
<tr><td style="padding:24px;text-align:${align};font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;color:#1c2836;">${inner}</td></tr>
<tr><td style="padding:0 24px 22px;text-align:${align};font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#5d7084;">${esc(MAIL.brand[l])} · ${esc(MAIL.tagline[l])}<br><span style="color:#0ED1CD;">אפיון · פיתוח · הטמעה · ליווי</span></td></tr>
</table></td></tr></table></body></html>`;
}
const row = (k, v) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e6eef5;font-weight:700;color:#0b1220;width:38%;vertical-align:top;">${esc(k)}</td><td style="padding:10px 0 10px 12px;border-bottom:1px solid #e6eef5;color:#1c2836;vertical-align:top;">${esc(v)}</td></tr>`;
const button = (h, t) => `<a href="${esc(h)}" style="display:inline-block;margin-top:8px;background:#0ED1CD;color:#04261f;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:10px;">${esc(t)}</a>`;
const CONSENT_VERSION = 'tips-v2';
const CONSENT_LABEL_HE = 'אשמח לקבל משרוליק עדכונים וטיפים';
const isYes = v => v === true || v === 1 || v === '1' || v === 'true' || v === 'on' || v === 'yes';
function jerusalemISO(d = new Date()) {
  const parts = {};
  for (const p of new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
    fractionalSecondDigits: 3, timeZoneName: 'longOffset',
  }).formatToParts(d)) parts[p.type] = p.value;
  let off = String(parts.timeZoneName || 'GMT+02:00').replace(/^GMT/i, '').replace('UTC', '');
  if (/^[+-]\d$/.test(off)) off = off[0] + '0' + off.slice(1) + ':00';
  else if (/^[+-]\d{2}$/.test(off)) off += ':00';
  else if (/^[+-]\d{2}:\d{2}$/.test(off)) {}
  else if (/^[+-]\d{4}$/.test(off)) off = off.slice(0, 3) + ':' + off.slice(3);
  else off = '+02:00';
  const ms = (parts.fractionalSecond || '000').padEnd(3, '0').slice(0, 3);
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}.${ms}${off}`;
}
function contactRedirect(res) {
  const raw = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  let location = '/#contact';
  try { if (raw) location = new URL('/#contact', new URL(raw).origin).href; } catch (e) {}
  res.statusCode = 308;
  res.setHeader('Location', location);
  res.setHeader('Cache-Control', 'no-store');
  res.end();
}
function ownerMail({ name, email, phone, message, marketingConsent, consentAt }) {
  const m = MAIL.owner, n = oneLine(name), e = oneLine(email), p = oneLine(phone) || '—', d = phone.replace(/\D/g, '');
  const call = d ? `tel:${d.startsWith('972') ? '+' + d : d.startsWith('0') ? '+972' + d.slice(1) : '+' + d}` : '';
  const reply = e ? `mailto:${e}?subject=${encodeURIComponent(`${m.reply} — ${n}`)}` : call;
  const tipsYes = !!marketingConsent;
  const tipsLine = tipsYes
    ? `כן. מועד ההסכמה: ${consentAt}. גרסת הנוסח: ${CONSENT_VERSION} — ${CONSENT_LABEL_HE}`
    : 'לא';
  const html = shell(m.title, `<p style="margin:0 0 16px;">${esc(m.intro)}</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="border-collapse:collapse;">${row('שם', n)}${row('טלפון או וואטסאפ', p)}${row('אימייל', e || '—')}${row('ביקש עדכונים וטיפים', tipsLine)}</table>
<p style="margin:18px 0 8px;font-weight:700;">הודעה</p><div style="white-space:pre-wrap;background:#f4f8fb;border:1px solid #e1ebf3;border-radius:12px;padding:14px;">${esc(message)}</div>
${reply ? `<p style="margin:20px 0 0;">${button(reply, m.reply)}</p>` : ''}<p style="margin:16px 0 0;font-size:13px;color:#5d7084;">${esc(m.site)}: ${esc(siteUrl())}</p>`, 'he');
  const text = [`שרוליק — ${m.title}`, '', `שם: ${n}`, `טלפון או וואטסאפ: ${p}`, `אימייל: ${e || '—'}`, `ביקש עדכונים וטיפים: ${tipsLine}`, '', 'הודעה:', message, '', reply ? `מענה: ${reply}` : '', `האתר: ${siteUrl()}`].join('\n');
  return { subject: `${m.subject} — ${n}`, html, text };
}
function visitorMail({ name, l }) {
  const m = MAIL.visitor[l], n = oneLine(name), wa = waHref(l);
  const html = shell(m.title, `<p style="margin:0 0 12px;">${esc(m.hello)} ${esc(n)},</p><p style="margin:0 0 12px;">${esc(m.body)}</p><p style="margin:0 0 12px;">${esc(m.next)}</p><p style="margin:0;">${esc(m.sign)}</p>
<p style="margin:18px 0 0;">${button(wa, m.whatsapp)}</p><p style="margin:18px 0 0;font-size:13px;color:#5d7084;">${esc(m.reply)}</p><p style="margin:18px 0 0;font-size:13px;color:#5d7084;"><a href="${esc(siteUrl())}" style="color:#0f766e;">${esc(siteUrl())}</a></p>`, l);
  const text = [`${m.hello} ${n},`, '', m.body, m.next, m.sign, '', `${m.whatsapp}: ${wa}`, m.reply, '', siteUrl(), '', MAIL.brand[l]].join('\n');
  return { subject: `${m.subject} — ${MAIL.brand[l]}`, html, text };
}
async function resendSend(apiKey, payload) {
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return r.ok;
}
function json(res, status, body, headers = {}) { res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); for (const [k, v] of Object.entries(headers)) res.setHeader(k, v); res.end(JSON.stringify(body)); }
async function readBody(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const chunks = []; let size = 0; for await (const c of req) { size += c.length; if (size > MAX_BODY) throw Object.assign(new Error('big'), { big: true }); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || 'null');
}
module.exports = async (req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') return contactRedirect(res);
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' }, { Allow: 'POST' });
  try {
    if (Number(req.headers['content-length'] || 0) > MAX_BODY) return json(res, 413, { error: API.he.tooLong });
    let body; try { body = await readBody(req); } catch (e) { return json(res, e.big ? 413 : 400, { error: e.big ? API.he.tooLong : API.he.invalid }); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return json(res, 400, { error: API.he.invalid });
    const l = body.locale === 'en' ? 'en' : 'he', t = API[l];
    const name = noCtl(str(body.name)), email = noCtl(str(body.email)), phone = noCtl(str(body.phone)), message = cleanMsg(str(body.message));
    if (str(body.company)) return json(res, 200, { ok: true, confirmationSent: false });
    if (!name || name.length > 120) return json(res, 400, { error: t.name });
    if (phone && !PHONE.test(phone)) return json(res, 400, { error: t.phone });
    if (!phone && !email) return json(res, 400, { error: t.contact });
    if (email && (!EMAIL.test(email) || email.length > 200)) return json(res, 400, { error: t.email });
    if (!message || message.length < 5 || message.length > 5000) return json(res, 400, { error: t.message });
    const apiKey = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL, fromCfg = (process.env.CONTACT_FROM_EMAIL || '').trim(), from = fromCfg || 'onboarding@resend.dev';
    const ip = String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '').split(',')[0].trim().slice(0, 80);
    if (!allowSubmission(ip, email || phone)) return json(res, 429, { error: t.rate }, { 'Retry-After': '600' });
    if (!apiKey || !to) return json(res, 500, { error: t.send });
    const marketingConsent = isYes(body.marketingConsent);
    const consentAt = marketingConsent ? jerusalemISO() : '';
    const om = ownerMail({ name, email, phone, message, marketingConsent, consentAt });
    const ok = await resendSend(apiKey, { from, to: [to], ...(email ? { reply_to: email } : {}), subject: om.subject, html: om.html, text: om.text });
    if (!ok) return json(res, 502, { error: t.send });
    let confirmationSent = false;
    if (fromCfg && email) { const vm = visitorMail({ name, l }); try { confirmationSent = await resendSend(apiKey, { from: fromCfg, to: [email], reply_to: to, subject: vm.subject, html: vm.html, text: vm.text }); } catch (e) { console.error('Visitor confirmation email failed'); } }
    return json(res, 200, { ok: true, confirmationSent });
  } catch (e) { return json(res, 500, { error: API.he.send }); }
};
