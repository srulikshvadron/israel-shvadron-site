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

## v9.1 notes
- Preview-only: `PREVIEW=1 python3 src/site/build.py` adds the noindex meta and the footer "preview version" text. A build without `PREVIEW` has neither (verified).
- Case study placeholder: see the comment in `src/site/body_v8.py` where the old section 04 was. Add a real, approved case study there later. Do not publish invented proof.
- Card mini-screens use anonymised sample data (build.py ANON_HE / ANON_EN).
- Do not claim encryption or backups on the site until they are implemented.

## v9.2 preview notes
- Warm light redesign (cream + navy, one terracotta accent, teal details). Dark is used only for the header plate, product-screen windows, the mobile menu and the footer. The logo file is never recolored.
- Hero shows three sample product screens (orders and stock, donors and receipts, staff shifts) with tabs, auto-rotation (paused on hover/focus/off-screen, off for reduced motion) and swipe on mobile.
- Photo `public/photo/shelves-wide.jpg`: Unsplash photo by Arno Senoner (https://unsplash.com/photos/yqu6tJkSQ_k), Unsplash License (free use, no attribution required; credited here). No people. Cropped to 2.6:1.
- Case studies: there is no real case study yet, so none is shown. Add a real one in `body_v8.py` where the placeholder comment sits, only with the client's permission.
- No claims about encryption or backups are made anywhere on the site.
- Build: `cd src/site && PREVIEW=1 python3 build.py` (preview adds noindex and the preview footer text; without `PREVIEW` neither is output). Copy the photo into `public/photo/` (build does not copy assets).

## v9.3 preview notes
- The floating WhatsApp button stays visible almost everywhere. It hides only while the contact section is in view, and it comes back at the footer.
- Bottom padding and a right-side gutter on the mobile hero demo keep the button off the stock row, footer links, and other content. The accessibility button sits in the header, opposite the WhatsApp float, so it no longer covers the hero demo on narrow screens.
- Mobile performance: the situations-demo script (`public/js/work-he.js` / `work-en.js`) is loaded when that section is near (or after 4.5s). Off-screen sections use `content-visibility: auto`. The two inactive hero dashboards are stored in `<template>` and hydrated on idle or first tab use.

## v9.4 (local only — not deployed)
- WhatsApp float hides only when a meaningful part of `#contact` is in the main viewport band (not a peek at the bottom, not because of the footer). `content-visibility` was removed from FAQ, contact and footer so those sections no longer get packed too high.
- Copy is business-first. The kicker "לעסקים, לעמותות וליזמים" is unchanged. About uses Srulik's delivery-report sentence. Community mention is one short line.
- Build: `cd src/site && PREVIEW=1 python3 build.py`. Do not deploy until Srulik batches this with Claude's comments.
