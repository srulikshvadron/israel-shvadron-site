// local dev server: static files + Vercel-like rewrites + /api/contact. MOCK=1 stubs Resend (no network, nothing sent).
const http=require('http'),fs=require('fs'),path=require('path');
const sent=[];
if(process.env.MOCK==='1'){ const of=global.fetch; global.fetch=async(u,o)=>{ if(String(u).startsWith('https://api.resend.com')){ sent.push(JSON.parse(o.body)); return {ok:true,json:async()=>({id:'mock'})}; } return of(u,o); };
  process.env.RESEND_API_KEY='mock'; process.env.CONTACT_TO_EMAIL='owner@example.test'; process.env.CONTACT_FROM_EMAIL='site@example.test'; }
const api=require('../../api/contact.js');
const T={'.html':'text/html; charset=utf-8','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2','.js':'text/javascript'};
http.createServer((req,res)=>{ const u=new URL(req.url,'http://x'); let p=u.pathname;
  if(p==='/__sent'){ res.setHeader('Content-Type','application/json'); return res.end(JSON.stringify(sent)); }
  if(p==='/api/contact') return api(req,res);
  if(p==='/') p='/index.html'; else if(p==='/en') p='/en.html'; else if(/^\/(en\/)?(accessibility|privacy|terms)$/.test(p)){ const m=p.match(/^\/(en\/)?(.*)$/); p='/legal/'+(m[1]?'en':'he')+'-'+m[2]+'.html'; }
  const ROOTP=path.join(__dirname,'..','..','public'); const f=path.join(ROOTP,p); if(!f.startsWith(ROOTP)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ res.statusCode=404; return res.end('404'); }
  res.setHeader('Content-Type',T[path.extname(f)]||'application/octet-stream'); fs.createReadStream(f).pipe(res);
}).listen(+process.env.PORT||8790,'127.0.0.1');
