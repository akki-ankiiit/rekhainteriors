# Panache — Design System (reverse-engineered)

Sources: `research/raw/css/panacheproperties.webflow.shared.25fe0f737.min.css` (Webflow shared stylesheet, 130,315 bytes), `research/raw/css/lenis.css`, and a live Playwright probe (1440×900 and 390×844, `/`, Barba container loaded, preloader finished) run on 2026-11-11. Values marked **VERIFIED** were read from computed styles in the live page. Values marked **CSS** come from the stylesheet only. Anything else is **UNVERIFIED**.

---

## 1. Root unit model (VERIFIED)

- `html` font-size = `1vw`. At 1440 px it is 14.4 px; at 390 px it is 3.9 px. Every design value is written as `calc(Nrem / scale-ratio)`.
- Desktop `--_special-units---scale-ratio: 16`. Tablet/mobile (≤991 px): `4.48`.
- So at 1440 px: 1 design "px" token = `(N/16)` rem = `(N/16)` vw.
- Body font-size = `1vw` (CSS), computed 14.4 px desktop, 3.9 px mobile.
- Token names such as `--64px` and `--128px` are design-unit names, not real pixels. Example: `--64px = calc(64rem/16) = 4rem = 4vw` = 57.6 px at 1440.

---

## 2. Colours (CSS, global palette)

| Token | Value | Use |
|---|---|---|
| `brand-500--100` | `#26100d` | Brand dark (primary button/accent) |
| `brand-500--80` | `#26100dcc` | Overlay (`--_colors---brand-500--overlay`, backdrop-filter blur 24 units) |
| `brand-500--50` / `--10` | `#26100d80` / `#26100d1a` | Grey text / bg on brand |
| `base-1000--100` | `#211a19` | Dark page background (`.theme_on-light` text colour, `.theme_on-dark` section bg). **VERIFIED** `#about` section bg on home is `rgb(33,26,25)` |
| `base-1000--50 / 30 / 20 / 10 / 5` | `#211a19` at 50%, 30%, 20%, 10%, 5% alpha | Grey text, disabled, gray-large, lines, bg tints |
| `base-0--100` | `#f9f4ee` | Cream (light background, text on dark). **VERIFIED** h2 colour on dark is `rgb(249,244,238)` |
| `base-0--50 / 30 / 20 / 10 / 5` | `#f9f4ee` at 50%, 30%, 20%, 10%, 5% | Tints of cream |
| `base-500--100` | `#b9b5af` | Warm grey (`theme_on-gray` background) |
| `base-500--50 / 30 / 20 / 10 / 5` | `#b9b5af` at alpha steps | Tints |
| `white--100` | `#ffffff` | Pure white (`theme_on-color` text) |
| `white--50 / 30 / 20 / 10` | `#ffffff80 / #ffffff4d / #fff3 / #ffffff1a` | Tints |
| `additional--success` | `#1ba64b` | Form success |
| `additional--alert` | `#ffa800` | Alert |
| `additional--error` | `#e23d3d` | Form error |
| `transparent` | `transparent` | `--_global-colors---white--0` |

### Theme classes (CSS, VERIFIED through the mobile-menu inversion)

Themes remap the semantic tokens (`--_colors---base-1000--primary`, `--_colors---base-0--primary`, `--_colors---base-1000--line`, and so on) for every element under the class.

| Class | Text (`base-1000--primary`) | Section/page colour (`base-0--primary`) | Line colour | Use |
|---|---|---|---|---|
| `theme_on-light` | `#211a19` | `#f9f4ee` | `#211a191a` | Cream sections, dark text |
| `theme_on-dark` | `#f9f4ee` | `#211a19` | `#f9f4ee0d` | Dark sections, cream text |
| `theme_on-color` | `#ffffff` | `#211a19` | `#ffffff33` | Photo/hero sections, white text |
| `theme_on-gray` | `#211a19` | `#b9b5af` | `#211a191a` | Grey sections |
| `btn-circle` | `#ffffff` | `#211a19` | `#ffffff33` | Circle button |

Header states seen during scrolling: `theme_on-color` (over hero), `theme_on-light` (over cream), `theme_on-dark` (over dark). Changes happen at scroll thresholds (see `research/interaction-verification.md`).

---

## 3. Typography

### Font families (CSS, VERIFIED)

| Role | Stack | Files (original CDN basename) | Weights |
|---|---|---|---|
| Display / headings | `"Financier Display","Times New Roman",sans-serif` | `6a7f9e7bd2c28135257c13c5_FinancierDisplay-Regular.woff2` | 400 |
| Body / UI | `"Helvetica Now Display",Arial,sans-serif` | `69e0be89fd2262c379ba6d42_HelveticaNowDisplay-Regular.woff2` (400), `69e0bea299746cced0ec10ef_HelveticaNowDisplay-Medium.woff2` (500), `69e0bead56dcfe2401074c0c_HelveticaNowDisplay-Bold.woff2` (700) | 400, 500, 700 |
| Icons | `webflow-icons` (base64 TTF inside the CSS) | `public/assets/webflow-icons.ttf` (extracted) | — |

All faces use `font-display: swap`. Full URLs are in `research/asset-report.md`.

### Scale (CSS token values; desktop = ≥992 px, mobile = ≤991 px)

Computed sizes at 1440 px (VERIFIED where marked) and at 390 px (VERIFIED for h1; others CSS × 3.9 px).

| Token | Desktop CSS | Desktop px @1440 | Mobile CSS | Mobile px @390 | Line-height (desktop / mobile) | Letter-spacing | Font |
|---|---|---|---|---|---|---|---|
| `a1` | 192/16 rem | 115.2 (CSS) | 128/4.48 | 111.4 (CSS) | 66.667% | −0.032em | Display |
| `a2` | 128/16 rem | 76.8 (CSS) | 96/4.48 | 83.6 (CSS) | 75% / 66.667% | −0.032em | Display |
| `h1` | 64/16 rem | **57.6 (VERIFIED)** | 40/4.48 rem | **34.8 (VERIFIED)** | 75% / 80% | −0.032em | Display |
| `h2` | 40/16 rem | **36 (VERIFIED)** | 28/4.48 rem | 24.4 (CSS) | 100% | −0.024em | Display |
| `h3` | 16/16 rem | 14.4 (CSS) | 16/4.48 rem | 14.0 (CSS) | 100% | 0 | Display (h3 class computed as Display 57.6 on one heading — UNVERIFIED which class) |
| `h4`/`h5`/`h6` | 0 rem (unused) | — | 0 | — | 100% | −0.048em | — |
| `p1` (body paragraph) | 15/16 rem | **9.9 (VERIFIED on a `<p>`, 13.5 CSS root)** | 15/4.48 rem | 13.1 (CSS) | 133.333% | −0.016em | Body |
| `l1` (label) | 11/16 rem | 9.9 (CSS) | 11/4.48 rem | 9.6 (CSS) | 145.455% | −0.008em | Body |
| nav links | — | **14.4 (VERIFIED)** uppercase | — | 3.9 root (see Note) | — | — | Body 500 |

Note: `p` computed 9.9 px at desktop uses the `l1`/`p1` values; this matches the CSS. Confirm the exact paragraph class before porting. Mobile nav sizing was not measured separately (UNVERIFIED).

Other computed facts (VERIFIED, 1440): body text colour `#211a19` on light; h1 colour white on hero; h2 colour cream on dark; paragraph colour cream at 50% alpha (`rgba(249,244,238,.5)`) on dark sections.

Text patterns:
- Uppercase small labels (nav, `BOUTIQUE DEVELOPMENT`, `JUBAIL ISLAND, ABU DHABI`, `LOCATION`, `WHAT'S INSIDE`).
- Headings use the display face with negative tracking and tight line-height.
- Sentence-case in the display face for hero titles (`Project G`, `Next`, `Exceptional Spaces`).
- SplitText line and word splits: the original fuses some words (`tocreate`, `privacy,and`, `resultisarchitecture`). Preserve as observed (see `docs/frontend-handoff.md`).

---

## 4. Layout grid and containers (CSS, VERIFIED grid)

- Grid: **12 columns** at desktop (`grid-template-columns: 1fr × 12`), `column-gap` **14.4 px** (= `--16px` = 1rem).
- Grid cell tokens: `1-c-cell = 120/16 rem` (desktop), `104/4.48 rem` (mobile); `1-cell = 104/16 rem` (desktop), `88/4.48 rem` (mobile).
- Edge offsets: `offset-l` and `offset-r` = `u-8` = 8/16 rem (desktop), 8/4.48 rem (mobile).
- Grid gap token `--_special-units---grid-gap = 16/16 rem` (desktop), `16/4.48 rem` (mobile).
- Container: no fixed max-width container is set in the site CSS for the page sections. Sections span the full viewport with offsets (VERIFIED: `#about` section width 1440 at 1440 px viewport). The Webflow `.w-container` defaults (940 / 728 / none) exist in the shared CSS but were not measured as used by the site (UNVERIFIED).
- Section widths: full-bleed (`.section`, `.section clip`).

Measured grid containers (VERIFIED on `/`): 3 grid elements with 12 `1fr` columns; sub-elements measured at width 0 at the first sample (collapsed or hidden at load), so the actual inner widths were not captured (UNVERIFIED).

---

## 5. Spacing scale (CSS tokens)

Token → desktop rem (÷16) → desktop px at 1440 (rem = 14.4px) → mobile rem (÷4.48, in mobile tokens the units are remapped) → mobile px at 390.

| Token | Design value | Desktop px @1440 | Mobile px @390 |
|---|---|---|---|
| `u-0` | 0 | 0 | 0 |
| `u-2` | 2 | 0.9 | 0.45 |
| `u-4` | 4 | 3.6 | 0.9 |
| `u-8` | 8 | 7.2 | 1.8 |
| `u-12` | 12 | 10.8 | 2.7 |
| `u-16` | 16 | 14.4 | 3.6 (mobile remaps u-24 to 16 units) |
| `u-24` | 24 | 21.6 | 3.6 (mobile maps to 16) |
| `u-32` | 32 | 28.8 | 5.4 (mobile maps to 24) |
| `u-48` | 48 | 43.2 | 7.1 (mobile maps to 32) |
| `u-64` | 64 | 57.6 | 10.7 (mobile maps to 48) |
| `u-96` | 96 | 86.4 | 14.3 (mobile maps to 64) |
| `u-128` | 128 | 115.2 | 21.4 (mobile maps to 96) |
| `u-192` | 192 | 172.8 | 28.6 (mobile maps to 128) |
| `u-240` | 240 | 216 | 42.9 (mobile maps to 192) |

Named px tokens (desktop design px): `--28px`, `--32px`, `--36px`, `--40px`, `--44px`, `--48px`, `--52px`, `--56px`, `--60px`, `--64px`, `--68px`, `--72px`, `--80px`, `--88px`, `--96px`, `--104px`, `--112px`, `--120px`, `--128px`, `--144px`, `--168px`, `--192px`, `--240px`. Each equals `calc(Npx/16 rem)`. Use `N/16 × 1vw` on desktop and `N/4.48 × 1vw` on mobile.

Section padding and gaps beyond these tokens were not measured per element (UNVERIFIED).

---

## 6. Border radius (CSS)

- Dominant values: `50%` (9 uses, circles: cursor, buttons, dots), `100%` (1), `0` (1), `2px` (1), `3px` (1), `3px !important` (1, lightbox/forms), `unset` (1).
- Square corners are the default for cards, images and sections. Only circles and dots are rounded.

---

## 7. Image ratios and cropping (from captures, VERIFIED natural sizes via `research/raw/capture/*.json`)

- Images are `object-fit: cover` (CSS `img{object-fit:cover;max-width:none}`).
- Gallery crop ratios and per-image positioning are not extracted in aggregate here. Use each element's `data-*` and inline style from `research/raw/html/`. (UNVERIFIED for ratio table; not computed.)
- Hero: full-bleed image covering the first viewport (~100vh, `--_special-units---100vh`). Mobile uses `_100svh`.
- Shadow overlay videos (`shadow_*.webm`, poster `*_01.webp`) are autoplay, muted, loop. They appear as leaf/projection shadows over cream areas in the Project G and projects-index captures. Exact z-order and blend mode are UNVERIFIED. Source: `https://pub-4c2c1f81870544708aa5a84832afaf3d.r2.dev/shadows/…`.

---

## 8. Header and footer dimensions (VERIFIED)

| Element | Desktop 1440 | Mobile 390 | Notes |
|---|---|---|---|
| Header height | **43 px** | **42 px** | `position: fixed`, `inset: 0% 0% auto`, `z-index 1200`, `height: var(--_special-units---header-h) = 48/16 rem` (computed 43 px). Mobile header 42 px. |
| Header translate when hidden | `translate(0,-200%)` (≈ −86.4 px desktop, −83.6 px mobile) | — | Hides on scroll-down, see interaction-verification |
| Header nav items | uppercase 14.4 px | — | `ABOUT US`, `PROJECTS`, `CONTACT`, `MENU/CLOSE` on mobile |
| Header logo | `PANACHE` wordmark centred | — | Logo SVG not separately catalogued (see asset report) |
| Footer (projects index, rendered) | **617 px** | **435 px** | `footer` class `section clip theme_on-dark` |
| Footer (projects-index, 1440) | — | — | Columns: EXPLORE nav (Home, About us, Projects, Contact) and PANACHE PROPERTIES block with `info@panachegroup.com` and legal PDFs |

Mobile header note: on the captured mobile pages, the header shows `MENU` and `14:19 UAE` labels.

---

## 9. Responsive breakpoints (CSS, VERIFIED through media queries)

| Query | Rules (count) | Meaning in this site |
|---|---|---|
| `(min-width:768px)` | 1 | Tablet/desktop enhancements |
| `(max-width:991px)` | 3 (+ site tokens override at this point) | **Main switch**: tablet and mobile type scale, spacing and `scale-ratio = 4.48`. The site’s `tokens.css` contains a `body{…}` block under `@media (max-width:991px)` that overrides every type and unit token. |
| `(max-width:767px)` | 2 | Mobile nav collapse (`.w-nav[data-collapse=small]`) |
| `(max-width:479px)` | 3 | Small mobile: `.w-container{max-width:none}` |

Captured viewports: desktop 1440×900 (and 1440×1000 for the asset capture); mobile 390×844 (asset capture 375 px as well). Mobile layout keys off 991 px, not 767 px.

Media-query breakpoints in the Webflow default CSS (`.w-container` 940 px, 728 px at ≤991 px) exist but the site overrides spacing through its own token block.

---

## 10. Motion tokens (CSS, from animation-report)

- Common transition durations: `0.4s`, `0.8s`, `1.2s`; easing `cubic-bezier(.25,…)` and `cubic-bezier(.5,…)` (exact values in `research/animation-report.md`).
- Element counts with transitions: 390 (desktop) and 390 (mobile).
- Barba transition: outgoing container scales to 0.75 and fades over ~1.15 s (VERIFIED in `research/interaction-verification.md`).
- Lenis smooth scroll (`lenis@1.3.21`).

---

## 11. Known gaps (UNVERIFIED)

- Exact padding and margin per section (only tokens were extracted).
- Exact cropping ratio for each gallery image.
- Mobile nav link font-size.
- Whether the Webflow `.w-container` class is applied to any section.
- Whether `html` font-size stays `1vw` on all devices. Verified at 1440 and 390 only.
