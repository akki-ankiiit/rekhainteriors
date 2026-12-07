# Final QA report — Rekha Interiors clone

Date: 2026-11-11. Build: `npm run build` passes with no warnings (the old 500 kB chunk warning is gone).

## 1. Filesystem audit

All reports named in the brief exist now. Earlier hand-offs said some were missing; they have since been written.

| File | Location |
|---|---|
| site-inventory.md, design-system.md, route-map.json | `research/` |
| animation-report.md, asset-report.md | `research/` |
| frontend-handoff.md, motion-handoff.md | `docs/` |

Discrepancies resolved:
- **Route count.** The old handoff said 7 routes. `sitemap.xml` lists 8; `/projects/project-g` returns HTTP 200 on the live site. It is now implemented.
- **Privacy policy.** `/privacy-policy` and `/terms-of-use` return 404 on the original. The policy and terms are PDFs linked from the footer and the contact form. They now point to the local copies in `public/assets/`. There is no `/privacy` route.
- **Project footer.** `site-inventory.md` §3.8 lists a footer on Project G. The captured original HTML of Project G and Project J has no `<footer>`, so project pages have none. I followed the HTML.
- **Unknown routes.** The original returns 404. The clone redirects to `/` (the existing frontend behaviour). Not changed.

## 2. Completed

- **Project G** at `/projects/project-g`.
  - Hero, Location section (the original shadow video file `shadow_leaves.webm` with its poster) and "Next → Project S".
  - It uses the existing global CSS and tokens; no global CSS was changed.
  - Direct refresh works.
  - Page title and description come from the original page.
  - The hero `<video>` whose `src` is the page URL in the original capture is not reproduced, because it is not a media file. No video behaviour was invented.
  - The `/projects` card for Project G stays "Coming soon" with no link, as on the original.
- **Refactor.**
  - `src/pages/shared/` now holds `ProjectHero`, `NextProject`, `LightboxModal`, `VideoModal`, `ConstSection`, `ProjectCtaSection` and `EmptyTips`.
  - `src/data/projects.js` holds the per-project data.
  - About 19 duplicated files were deleted.
  - Project J, Project S and The Den now use the shared components.
- **Code splitting.**
  - Routes load lazily, except Home.
  - `gsap`/`lenis` and `react` are separate vendor chunks.
  - Lottie loads on demand (169 kB, fetched only when the footer logo is in view).
  - The main entry dropped from 619 kB to 177 kB.
- **Contact form** (the modal, also used on `/contact`):
  - The country dropdown is populated: 94 countries as "AE +971", UAE first and selected by default.
  - Validation covers name, email format, phone format, the required consent checkbox and the country code. Invalid fields get `aria-invalid` and a red border, and the first one is focused.
  - Submission goes only to `VITE_FORM_ENDPOINT`. Without it, **nothing is sent, success is never shown**, and the original "Oops!" error state appears with "Please email info@panachegroup.com directly." That sentence is my addition, not original copy.
  - Tested: an empty submit flags name, email and checkbox; a bad email is flagged; a valid submit with no endpoint shows the error and not success.
  - The 94-country list is mine; the original's list was not captured.
- **Lottie credits logo.** The footer logo plays the original `tftl-logo_white.json` (one SVG rendered). Reduced motion shows the final frame.
- **Text splitting fixes** found by the comparison:
  - `<br>` inside split paragraphs is now preserved. It was dropping a blank line on the Home "About" paragraph, 18 px.
  - A fused "AbuDhabi" in the Project J and S map title was corrected to "Abu Dhabi", 28 px on mobile.
- **Deployment files.** `public/_redirects` (Netlify), `vercel.json` and `.env.example`.
- **Existing motion** from the motion hand-off was not touched, except the SplitText `br` fix. It covers the lightbox with PREV/NEXT and wraparound, ActiveFrame decoding, route transitions, header hide, Lenis and reduced motion. The motion detail test (`tools/test_motion_details.py`) still passes.

## 3. Visual comparison results

Method:
- Script: `tools/compare.py`. Chromium, 1440×900 and 390×844, the live site against the local preview.
- Output: full-page screenshots and side-by-side sheets in `screenshots/comparison/{original,local,side-by-side}/`, with data in `results.json`.
- Typography and geometry: `tools/compare_styles.py` → `style-diff.json`.

**Page heights.** All 16 route/viewport pairs match the original exactly, in pixels. Before this pass Home was 18 px short on desktop and 17 px on mobile, and Project J and S were 28 px short on mobile. Section-by-section positions match too.

**Typography.** In `style-diff.json`, font family, size, line height, letter spacing and colour match on every element compared (about 800 matched text elements across 16 pages). The exceptions are listed below.

Remaining differences, none fixed:
1. **Project J and S "Construction" carousel.** The original is a Swiper whose first slide is offset by 72 px, so "Q3 2026" sits at x=206 where local has x=134 (mobile 59 vs 14). Swiper is not installed, so the offset is not reproduced.
2. **Footer legal links.** "Privacy policy" and "Terms of use" are 3–4 px narrower or offset locally, from word spacing in the rolling-hover duplicate.
3. **Project J and S "Interested to Learn more" CTA.** The original's scale or parallax state differs from the local state at load, so it measures differently. Not confirmed as a real mismatch.
4. **Other measured differences** are reveal-animation states: a mask padding height of 43 vs 50 px, and a hero measured before it was split.
5. **Pixel differences.** Per-900 px-band values in `results.json` are not a reliable measure. The full-page captures catch scroll reveals, parallax, video frames, the cookie banner and the fixed header at different states on the two sites. A direct viewport check of the local About page on mobile showed all text rendering normally. The side-by-sides help with layout and crops, but **I do not claim pixel-perfect accuracy.**

I looked at the side-by-sides for Project G, `/projects` and About mobile. Layout order, image crops and section proportions line up. I did not review every sheet visually.

## 4. Incomplete / not reproduced

Nothing below is a claim of parity.

- **Three.js fluid cursor and sketch scene.**
  - The canvases exist, but the shader and scene code were not captured, and writing a substitute would be invention.
  - The footer logo mask effect (`data-fluid-mask`) is likewise absent.
- **Preloader Flip choreography.** The preloader is a simple counter and fade. The original's multi-stage logo/title Flip was not captured.
- **About page on mobile.** The original pins the values section with JavaScript. The local page uses an accordion with no pin. Page height matches (3764 px both), but the scroll choreography is not the same.
- **Swiper carousels** (construction cards, Project J/S). The layout is kept but replaced with GSAP slide switching. Inertia, the 72 px offset and exact swipe physics differ.
- **Menu link-fill stagger** was not isolated in the original.
- **Page transitions.** Close to the original, but the URL commit timing differs (~130 ms earlier in the original).
- **Project G** has no gallery, because the original has none.
- **Not tested.** Real Safari and iOS devices, GPU and FPS, and a screen reader.

## 5. Missing assets

- `cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg` returns 403. It is a Webflow platform placeholder and the lightbox `<img>` has no src until JS sets it. Not part of the design.
- The `ActiveFrame.js` runtime was never downloaded. The `.af` files are decoded with WebCodecs, with the source MP4 as fallback where WebCodecs is unavailable.
- The Project G hero `<video>` `src` points at the page URL. There is no media file for it.
- `public/assets/` totals about 370 MB, and `dist` is 371 MB. See the deployment notes.

## 6. Validation

- `npm run build`: passes. The largest chunk is `react` at 257 kB.
- `tools/final_qa.py` ran Playwright on all 8 routes at 1440×900 and 390×844 (16 combinations), each followed by a direct reload:
  - **0 console errors**
  - **0 failed requests** (4xx/5xx, or any non-video request failure)
  - **0 pages with horizontal overflow**
- All 8 routes load on direct refresh under `vite preview`.
- Results are in `screenshots/comparison/qa-results.json`.
- `/privacy-policy` redirects to `/`.

## 7. Production deployment requirements

1. **SPA fallback.** Every route must serve `index.html`. `public/_redirects` (Netlify/Cloudflare Pages) and `vercel.json` are included. Other hosts need an equivalent rewrite.
2. **Contact form.** Set `VITE_FORM_ENDPOINT` at build time to a real POST endpoint. Until then the form refuses to claim success. No endpoint was invented.
3. **Weight.** `dist` is 371 MB. Serve media from a CDN with long cache headers, and consider re-encoding the videos and the `.png` and `.jpg` duplicates. Use `cache-control: immutable` on hashed `/assets/*`.
4. **Content and licensing.** Copy, imagery, fonts (Helvetica Now Display, Financier Display) and videos belong to the original owner. Confirm usage rights before launch.
5. **Status codes.** The original returns 404 for unknown paths; the clone redirects to `/`. A host-level 404 would match more closely.
6. **Re-run** `tools/compare.py` and `tools/final_qa.py` against the deployed URL before launch.
