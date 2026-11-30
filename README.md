# srulikshvadron.com

The business site of Srulik Shvadron (Hebrew at `/`, English at `/en`). It's a static site with one serverless function for the contact form, hosted on Vercel.

## Layout

| Path | What it is |
|---|---|
| `public/` | **What gets served.** Prebuilt pages (`index.html`, `en.html`, `legal.html`), favicons, font, `brand/` logo, `robots.txt`, `sitemap.xml`, and the badge kit under `public/badge/` (served at `/badge/`). |
| `api/contact.js` | The contact form endpoint (`POST /api/contact`): validation, honeypot, rate limit, owner email plus a visitor confirmation through Resend. |
| `src/site/` | Editable source and `build.py`. Not served. |
| `src/badge/` | Source of the "built by" badge kit (`badge_src.py`, `make_badge.py`). Writes into `public/badge/`. |
| `src/tools/devserver.js` | Local server with the same rewrites plus the API. `MOCK=1` fakes Resend so nothing is sent. |
| `vercel.json` | Static deploy, no framework, serves `public/`, with the `/en` and legal-page rewrites. |

## Editing

- Copy (Hebrew and English): `src/site/copy_v8.py`
- Legal pages: `src/site/legal_content.py`
- Layout: `src/site/body_v8.py`
- Styles and scripts: `src/site/parts_*.css`, `parts_js.js`

Then rebuild and commit the result in `public/`:

```bash
python3 src/badge/make_badge.py   # only if the badge changed
python3 src/site/build.py         # writes public/index.html, en.html, legal.html
MOCK=1 PORT=8812 node src/tools/devserver.js   # preview at http://127.0.0.1:8812
```

Vercel doesn't run a build step: `public/` is committed prebuilt, and a push to `main` deploys it.

### Rules

- **Logo:** `src/site/assets/srulik-en-transparent.png` and every copy of it must stay byte-for-byte identical. Never redraw, recolor, stretch or crop it, and keep it at least ~120px wide.
- **Sample data:** use clearly fake sample data only.
- **No prices, timeframes or response-time promises** in the copy.

## Contact form environment variables (Vercel, production)

- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`: both required. Without them the form returns an error that points visitors to WhatsApp.
- `CONTACT_FROM_EMAIL`: a sender on a domain verified in Resend. It also turns on the visitor confirmation email.
- `SITE_URL` / `NEXT_PUBLIC_SITE_URL`: optional. Defaults to https://srulikshvadron.com.
