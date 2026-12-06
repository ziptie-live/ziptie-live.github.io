# ziptie site

Static website of ziptie (landing, guide, changelog, EULA / privacy / terms, support, thanks). Plain HTML + CSS
(+ one small `assets/site.js` on the landing: parts stepper, video full screen; the page reads fine without it), no build server: GitHub Pages serves this folder as it is. **No product code lives here.**
Design: the approved mock `docs/mocks/site.html` of the product repo (DESIGN §4 G5a).

## Change something
| I want to | Do |
|---|---|
| set the Buy / Free trial / customer-portal link, the support email, the video, the screenshot | edit **`site.json`** (the only config; empty link = button says "Coming soon"), then `python3 build.py`, commit, push |
| refresh guide, changelog, legal pages after the product docs changed | `python3 build.py` (reads `../ziptie_dev`; or `--source <path>`), commit, push |
| change landing / support / thanks wording | edit `templates/*.html`, `python3 build.py` |
| change look | `assets/site.css` |
| change a landing video | landing = v4 reel look (2026-12-06): Mattone lowercase headlines (`.x-h`), media inside the page width, framed (`<div class="x-bleed"><video autoplay muted loop playsinline>`; hero = video left 7/11, lead + buttons on its side, `.x-stage`), the parts (`.x-map`: one whole screen per part, `assets/media/part_{core,av,midi}.jpg` = `../media/stills/screen_{perform,setup_visuals,midi}.png` (recorder **Capture stills**) at 1600 px, `sips -Z 1600`; `assets/media/parts.layouts.json` = those 3 pages of `../media/stills/screens.layouts.json`; spotlight panels `.x-pos data-panel="<page> <panel id>"`, build.py turns them into % rects; `site.js` glides one `.x-spot` over them. New capture = copy the 3 PNGs as JPG + the 3 pages of the JSON, rebuild). Clips: hero `assets/media/hero.mp4` = whole-screen reel 2 take (`../media/takes/reel2v6b.mp4`, ffmpeg 1600 px, 30 fps, crf 25, no audio), bands = phone square + whole UI 1918 x 738; muted, < 20 MB |
| check | `python3 check.py` (every local link, asset and #anchor resolves; lists external links) |

`build.py` is Python 3 stdlib only. It rewrites the generated folders (`guide/ changelog/ eula/ privacy/ terms/ support/
thanks/`, `index.html`, `404.html`): never edit those by hand. Every page links `assets/site.css?v=<hash of the CSS>`, so a CSS change never meets a stale cached copy. Sources, read only: `docs/GUIDE.md`, `CHANGELOG.md`,
`docs/legal/{EULA,PRIVACY,TERMS_OF_SALE}.md` of the product repo. Author notes (DRAFT banner, `[CHECK ...]`,
`[DECIDE ...]`, drafting notes) are stripped from the legal pages; the remaining `[PLACEHOLDERS]` show with a dashed
underline until filled in the source. `legal_draft: true` shows the "not in force yet" note: set it to `false`
when sales start (no lawyer review: Matteo 2026-12-04). `guide_skip` leaves guide sections out (7 = internal open points).

## Polar
- Checkout success URL of the paid and the trial product: `<site URL>/thanks/`.
- `buy_url` = checkout link of the paid product, `trial_url` = checkout link of the free (EUR 0) trial product,
  `portal_url` = customer portal (same as `portal_url` in the product's `core/license.json`).

## Credits
Font Archivo (SIL Open Font License 1.1), self-hosted in `assets/fonts/` with its licence `assets/fonts/OFL.txt` (required when the font files are served). Headlines: Mattone Black (Collletttivo, SIL OFL 1.1), subset to `assets/fonts/mattone-black.woff2`, licence `assets/fonts/OFL-Mattone.txt`. Wordmark: Pilowlava Atome (Velvetyne, SIL OFL 1.1), outlined in `assets/wordmark.svg`. Colours = the product's own tokens.
