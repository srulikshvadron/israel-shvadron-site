# Srulik "built by" badge

A small credit badge for the bottom of every system Srulik builds. It links to **https://srulikshvadron.com** (`target="_blank" rel="noopener"`).

- Uses the approved logo `srulik-en-transparent.png` **byte-for-byte unchanged** (never recolor, crop or stretch it).
- **Default: logo variant**, compact: a muted 11px "נבנה על ידי" / "Built by" label plus the logo at exactly **120px wide**, its approved minimum (120×69px). There's no padding, border or background, and the gap is 6px. On dark backgrounds that is about 190×69px (HE) / 178×69px (EN). The logo is never scaled below 120px.
- **Light backgrounds**: the white logo sits on a small dark tile (3×6px padding), about 202×75px (HE) / 190×75px (EN).
- **Fallback: text-only credit** for narrow spaces: "נבנה על ידי **שרוליק**" / "Built by **Srulik**", 11px, muted, about 107×24px (HE) / 91×24px (EN). The 24px height is tap-target padding; there's no box.
- Hebrew (`dir="rtl"`, "נבנה על ידי") and English (`dir="ltr"`, "Built by") versions. Both include a screen-reader note that the link opens in a new tab.

## Files

| File | What it is |
|---|---|
| `badge.css` | The badge styles (all classes start with `srk-`) |
| `badge.js` | Tiny JS embed (~4 KB) that injects the CSS and the badge |
| `srulik-en-transparent.png` | The approved logo, byte-identical copy. Host it next to `badge.js` |
| `snippets/badge-{he,en}-{dark,light}.html` | **Default** logo variant, copy-paste HTML+CSS, logo loaded from a hosted URL |
| `snippets/badge-{he,en}-{dark,light}-text.html` | Text-only fallback, no image |
| `snippets-inline/badge-{he,en}-{dark,light}.html` | Logo variant, fully self-contained (logo embedded, ~120 KB each) |
| `demo.html` | All variants on dark and light backgrounds |
| `preview-variants.png` | Screenshot of `demo.html` |
| `badge_src.py`, `make_badge.py` | Single source of truth. Run `python3 make_badge.py` to regenerate everything |

## Option 1: JS embed (recommended)

```html
<div data-srulik-badge data-lang="he"></div>                 <!-- logo variant (default) -->
<div data-srulik-badge data-lang="he" data-size="text"></div> <!-- text-only, for narrow spaces -->
<script src="https://YOUR-HOST/badge/badge.js" defer></script>
```

| Attribute | Values | Default |
|---|---|---|
| `data-lang` | `he`, `en` | the page's `<html lang>` (Hebrew if not English) |
| `data-theme` | `dark` (for dark backgrounds), `light` (for light backgrounds) | `dark` |
| `data-size` | `full` (label + 120px logo), `text` (compact text credit) | `full` |
| `data-logo` | logo URL override | `srulik-en-transparent.png` next to `badge.js` |

- You can place several badges on one page; the CSS is injected only once.
- With no `data-srulik-badge` element, the badge is inserted right after the `<script>` tag (put the `data-*` attributes on the script tag itself).
- If a logo badge's container is narrower than the badge, it switches to the text version automatically, so the logo is never shrunk below 120px.

## Option 2: Static snippet

Paste one file from `snippets/`. For a page that must not load anything external, use `snippets-inline/` (logo embedded) or a `-text` snippet (no image).

## Hosting

The logo and `badge.js` are hosted on the production site:
- `https://srulikshvadron.com/badge/badge.js`
- `https://srulikshvadron.com/badge/srulik-en-transparent.png`

The snippets in `snippets/` point to that logo URL. For permanent use, upload `badge.js` and the logo to `https://srulikshvadron.com/badge/`. Then change `HOSTED` in `make_badge.py` and run `python3 make_badge.py` again. The production site was not touched.
