# Panache — Site Inventory

Target: https://panacheproperties.com/ (Webflow site with Barba.js routing, Lenis smooth scroll, GSAP/ScrollTrigger, Swiper). Crawl date: 2026-11-10 (original crawl). Re-check 2026-11-11 (Project G and sitemap). Companion files: `route-map.json`, `design-system.md`, `asset-report.md`, `interaction-report.md`, `interaction-verification.md`, `animation-report.md`.

## 0. Source-file mapping

The brief named `research/crawl.json`, `research/pages/` and `research/screenshots/`. These do not exist in this repo. Equivalents:

| Brief path | Actual location |
|---|---|
| `research/crawl.json` | `research/pages.json` (per-route title, headings, links, images, videos, fonts) and `research/raw/capture/*.json` (per-route, per-viewport scroll samples and computed styles) |
| `research/pages/` | `research/raw/html/*.html` (19 files: 14 original crawl pages, plus 4 rendered Project G/projects snapshots and 1 static Project G snapshot) |
| `research/screenshots/` | `screenshots/original/desktop/`, `screenshots/original/mobile/`, `screenshots/original/interactions/` |
| `assets/` | `public/assets/` (477 files, ~302 MB; manifest `research/assets.json`) |

## 1. Routes

Full detail in `route-map.json`. Seven routes were crawled originally. The eighth, `/projects/project-g`, was found through `sitemap.xml` and captured on 2026-11-11.

| # | Path | Title | Namespace | Sitemap | Notes |
|---|---|---|---|---|---|
| 1 | `/` | Panache Properties — Creators of Refined Living & Iconic Spaces | `home` | yes | Landing page |
| 2 | `/about` | About — Panache Properties | `about` | **no** | Nav item |
| 3 | `/projects` | Projects — Panache Properties | `projects` | **no** | Nav item; index of projects |
| 4 | `/contact` | Contact — Panache Properties | `contact` | **no** | Nav item |
| 5 | `/projects/project-j` | Project J — Panache Properties | `project-j` | yes | Project detail |
| 6 | `/projects/project-s` | Project S — Panache Properties | `project-s` | yes | Project detail |
| 7 | `/projects/the-den` | The Den — Panache Properties | `the-den` | yes | Project detail |
| 8 | `/projects/project-g` | Project G — Panache Properties | `project-g` | yes | **Not in the original crawl.** Sparse page. See §7. |

Non-existent / redirected: `/privacy-policy` (404), `/terms-of-use` (404), `/404test` (404). Trailing slashes 301 to slash-less URLs. The policies are PDFs on the CDN (see §6).

## 2. Global shell (every route)

Order in the DOM (`main` = Barba container, `data-barba="container"`, `transition-container`):

1. **Preloader** (`.new-preloader`, `.new-preloader_t`, `.new-preloader_c`, `.new-preloader_loader_percent`). Shown on first load only. Counts 00%→100%, then hides (~3–10 s wall time in headless). Not shown on Barba navigation.
2. **Transition wrapper** (`[data-barba="wrapper"]`, `.transition-wrapper`). Static dark background `#211a19`.
3. **Header** (`header.header`, `position: fixed`, 43 px desktop / 42 px mobile). Contains:
   - Desktop: left nav `ABOUT US`, `PROJECTS`, `CONTACT`; centred `PANACHE` wordmark; right: local time `HH:MM UAE` (live clock), `LET'S TALK` button with a dot.
   - Mobile: `MENU` trigger (`header [data-modal-menu-btn="mob"]`), wordmark, time/UAE label.
   - Theme class changes by scroll position (`theme_on-color`, `theme_on-light`, `theme_on-dark`).
   - Hides on scroll-down and reveals on scroll-up (see interaction-verification.md).
4. **Route content** (`main[data-barba="container"]`, namespace per route).
5. **Footer** (`footer.section.clip.theme_on-dark`). Columns: `EXPLORE` (Home, About us, Projects, Contact); `PANACHE PROPERTIES` (address/contact block, `info@panachegroup.com`, `PRIVACY POLICY`, `TERMS OF USE`). Footer height 617 px desktop, 435 px mobile on the projects index (VERIFIED).
6. **Floating tips** (`div.floating-tips`, `w-dyn-list`). Content cards: amenity tips (`World Class Amenities`, `Wellness`, `Outdoor Living`, `Privacy` on J; `Seamless Beachfront Living`, `Elevated Entertaining`, `Outdoor Living`, `Fitness & Zen Garden` on S; location tips such as `Abu Dhabi Royal Equestrian Arts (ADREA)`, `An Exclusive Marfaa Enclave`, `Marfaa Al Jubail Marina` / `Bada Al Jubail`, `Gordonstoun School`). Opened by the `View project` / `View gallery` / `Zoom in` floating controls on mobile.
7. **Modals** (`div.modal`):
   - `modal` with `Get in Touch` / `Speak Directly`: contact form (name, email, phone with country-code select, enquiry textarea, `Submit Enquiry` button). Form submits nowhere (see handoff).
   - `modal menu` (mobile menu): Home, About us, Projects, Contact; footer `©2026. Panache group. All rights reserved`.
   - `modal` (gallery lightbox): counter `NN / NN`, `PREV`, `NEXT`, `Project <name>` title, zoom, close.
   - `modal video`: one video element with autoplay and modal play/close.
   - Cookie banner: `COOKIES` / "Panache uses cookies to deliver a considered browsing experience. No data is shared with third parties." Buttons `ACCEPT` / `DECLINE`. Visible on first load (seen in project-g capture).

## 3. Per-route section order

Section lists from the outline script (`research/section-outline.py`, bs4 on `research/raw/html/`) plus rendered Playwright outlines for Project G and the projects index. Heights are rendered heights, desktop 1440 unless noted.

### 3.1 `/` (home), desktop 14,220 px document height

| # | Section | Theme | Content (verbatim headings) | Media |
|---|---|---|---|---|
| 1 | Hero (`div.s-w`, id hero) | on-color | `Creators of Refined Living & Iconic Spaces`; subtitle "Exceptional Spaces for Refined Living" | 1 image, 1 video (shadow) |
| 2 | About (`#about`) | on-dark | "Panache develops timeless landmarks shaped by architecture, design and creative landscapes…" | 1 image, 1 video |
| 3 | Mission | on-dark | `Exceptional Spaces for Refined Living`, `Mission` | 1 image |
| 4 | Projects strip | on-color | Project S / Project J / The Den (cards) | 3 images |
| 5 | Architecture | (none) | `Architecture for a Bespoke Life` | 1 video (mobile shows 2 videos) |
| 6 | Creating Generational Spaces | on-color | `Creating Generational Spaces` | 1 image |
| 7 | Services | (none) | `Services`, `The Opportunity`, `Investment Analysis`, `The Partners` | 5 images, 1 video |
| 8 | Quote | on-color | `“Every Panache development begins and ends with the highest standards of integrity”` | 1 image |
| 9 | Footer | on-dark | see §2 | — |

Mobile (390): same order, one extra video in section 5, the same content otherwise. Mobile document height is shorter (variable; see `research/raw/capture/home-mobile.json`).

### 3.2 `/about`

| # | Section | Theme | Content | Media |
|---|---|---|---|---|
| 1 | Hero (`div.s-w`) | — | `A Developer Building For Generations` | 1 video |
| 2 | Our values (`section.section.clip`) | on-dark | `Our values`; "At Panache, integrity, quality, and client focus are the foundation of everything we do…" | — |
| 3 | `#our-values` | on-dark | `What we do`, `Our core` (`End to End Luxury Developments`), `Helping our partners` (`Advisory`, `Bespoke Solutions`, `Strategic Partnerships`) | 6 images, 1 video |
| 4 | Partnership | on-color | `Partnership` | 1 image |
| 5 | Quote | on-color | `“Every Panache development begins and ends with the highest standards of integrity”` | 1 image |
| 6 | Footer | on-dark | see §2 | — |

Note: on mobile, `#our-values` is JS-pinned (handoff says live mobile height 393 px vs static 2,593 px). Pinning behaviour is listed in `docs/frontend-handoff.md`.

### 3.3 `/projects` (index)

| # | Section | Theme | Content | Media |
|---|---|---|---|---|
| 1 | Intro | — | `Spaces Defined by Uncompromising Detail`, `A Waterfront Residence Defined by Privacy.`, `BOUTIQUE DEVELOPMENT` | 1 video |
| 2 | Project cards | on-color | `Project S` (Jubail Island, Abu Dhabi), `Project J` (Jubail Island, Abu Dhabi), `The Den` (Palm Jumeirah, Dubai), `Project G` (**Coming soon**, not a link) | 4 images |
| 3 | Quote | on-color | `“Every Panache development begins and ends with the highest standards of integrity”` | 1 image |
| 4 | Footer | on-dark | see §2 | — |

Rendered height: desktop 6,285 px, mobile 3,700 px (Playwright, 2026-11-11). Shadow videos: `shadow_leaves.webm` (autoplay) and `shadow_projects_export.webm` (manual), both muted and looping.

### 3.4 `/contact`

| # | Section | Theme | Content |
|---|---|---|---|
| 1 | Get-in-touch hero (`div.s-w`) | on-light | `Get in Touch`, `We Look Forward to Partnering with You`. 2 videos. |
| 2 | Footer | on-dark | see §2 |

Contact form lives in the `Get in Touch` / `Speak Directly` modal (see §2). The page itself is short. Modal copy: "For partnership discussions, media…". Form fields are UNVERIFIED in detail; only the field structure in the captured HTML is confirmed (name, email, phone with country-code select, enquiry textarea, `Submit Enquiry`).

### 3.5 `/projects/project-j` (desktop; the 12,699 px figure in interaction-report.md is a scroll sample, not the page height)

| # | Section | Theme | Content | Media |
|---|---|---|---|---|
| 1 | Hero | on-color | `Project J`; caption `JUBAIL ISLAND, ABU DHABI` | 1 image (full-bleed) |
| 2 | Intro (`section.clip`) | — | "Panache Properties is developing an exceptional beachfront mansion within an exclusive cluster of six large plots in Jubail Island's Marfaa District. Set on an expansive 5,000-square-metre plot…" ; facts: `Jubail Island, Abu Dhabi`, `3000 sqm`, `Q4 2028`, developer `YODEZEEN` | 2 videos |
| 3 | Gallery strip | — | — | 4 images (`project-j-*`) |
| 4 | Trigger refresh (ScrollTrigger spacer) | — | — | — |
| 5 | Gallery strip 2 | on-color | — | 1 image |
| 6 | `WHAT'S INSIDE` | on-color | `Landscaping`, `Lobby & Arrival`, `Facade`, `The Interior` | 21 images (gallery) |
| 7 | `A Residence Coming to Life` | — | Swiper slider | 1 image + Swiper nav |
| 8 | Location | — | `Jubail Island, Abu Dhabi` (×2) | 1 image |
| 9 | CTA | — | `Interested to Learn more? Let's Talk` | 1 video |
| 10 | Image | — | — | 1 image |
| 11 | Footer | on-dark | see §2 | — |
| — | Modals & floating | — | Get in Touch, menu, gallery lightbox (`modal_gallery`), video modal, floating tips | — |

### 3.6 `/projects/project-s`

Same structure as Project J with these differences (desktop):
- Hero: `Project S`.
- Intro: same descriptive copy as Project J (the original page repeats the text; see §8). Developer name is written `Yodezeen` / `q4 2028` in the captured text (case differs from J).
- `WHAT'S INSIDE`: `Landscaping`, `Lobby & Arrival`, `Facade`, `The Interior`. 11 images.
- Floating tips: `Seamless Beachfront Living`, `Elevated Entertaining`, `Outdoor Living`, `Fitness & Zen Garden`; location tips `Abu Dhabi Royal Equestrian Arts (ADREA)`, `An Exclusive Marfaa Enclave`, `Bada Al Jubail`, `Gordonstoun School`.
- Swiper slider present (1 instance).

### 3.7 `/projects/the-den`

| # | Section | Theme | Content | Media |
|---|---|---|---|---|
| 1 | Hero | on-color | `The Den` | 1 image |
| 2 | Intro | — | "Panache's first commercial project is an exclusive private office on Palm Jumeirah, within one of Dubai's most sought-after buildings…" ; facts: `Palm Jumeirah, Dubai`, `5000 sqft`, `q1 2027` | 1 video |
| 3 | Gallery strip | — | — | 7 images |
| 4 | `WHAT'S INSIDE` | on-color | `Board Room`, `The Office`, `Executive Lounge` | 15 images |
| 5 | Closing image | — | — | 1 image |
| 6 | Footer | on-dark | see §2 | — |

No Swiper, no CTA heading on this page (UNVERIFIED that the absence is the design, and not a capture issue; the page is shorter in the crawl).

### 3.8 `/projects/project-g` (captured 2026-11-11)

| # | Section | Theme | Content | Media |
|---|---|---|---|---|
| 1 | Hero (`section.theme_on-color`, 900 px desktop / 844 px mobile) | on-color | `JUBAIL ISLAND, ABU DHABI`; title `Project G` | full-bleed image (`project-s-7-p-1600.webp` and `img22 1-p-1600.webp`) |
| 2 | Location (`section.clip`, 266 px desktop / 202 px mobile) | — | `LOCATION` / `Jubail Island, Abu Dhabi` | 1 SVG (`landscape-cover` set) |
| 3 | Next (`section`, 901 px desktop / 845 px mobile) | — | `ALL PROJECTS` back link; `Next` heading; `JUBAIL ISLAND, ABU DHABI`; `Project S` (link to `/projects/project-s`) | image of Project S |
| 4 | Footer | on-dark | see §2 | — |

Rendered height: desktop 2,067 px, mobile 1,891 px. The page has **no description, no facts table beyond location, no gallery and no lightbox** in the rendered DOM. The earlier crawl did not visit it, so these notes are the only record (see route-map open items).

## 4. Interactive elements (summary)

Full detail: `research/interaction-report.md` and `research/interaction-verification.md`.

| Element | Where | Behaviour |
|---|---|---|
| Header nav links | every route | Barba navigation (`about`, `projects`, `contact`) |
| `LET'S TALK` | header and CTA | Opens the Get in Touch modal |
| `MENU` / `CLOSE` | mobile header | Opens full-screen menu modal (4 items). Escape closes. |
| Live clock | header | `HH:MM UAE` live, updated every minute |
| Cookie banner `ACCEPT` / `DECLINE` | first load | Stores choice (UNVERIFIED storage key) |
| Project card links | `/projects`, home strip | Link to project routes. Project G card: no link, "Coming soon". |
| Gallery image click | J, S, the Den | Opens `modal_gallery` lightbox (1× ↔ ~2.3× zoom on click; arrows navigate; Escape closes; backdrop click does not close) |
| Lightbox `PREV` / `NEXT` | gallery modal | Click not verified (see interaction-verification.md open items) |
| Swiper carousel | J and S, "A Residence Coming to Life" | Swiper 11 |
| Video modal | J, S, the Den | `modal video` with play/close |
| Floating tips | J, S, the Den | Mobile `View project` / `View gallery` / `Zoom in` controls open tip cards |
| Contact form | modal | Fields present; submit goes nowhere (UNVERIFIED) |
| Hover | links/buttons | Computed-style hover changes not measured per element (see interaction-report.md "Hover states") |

## 5. Media inventory summary

- 477 files in `public/assets/`, 301.84 MB. Images 422, SVG 35, video 11, font 5, document 2, data 2. Full manifest: `research/assets.json` and `research/asset-report.md`.
- Videos are `.webm` shadows (R2 host `pub-4c2c1f81870544708aa5a84832afaf3d.r2.dev/shadows/`) and `.mp4`/`.webm` or `.af` (ActiveFrame) depending on the page. Project video elements in the project pages (`video.video.contain`) have **no src** in the rendered DOM. Nothing to download (see asset-report, Excluded).
- Failed downloads: `cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg` (HTTP 403 in the crawl; ORB-blocked in the Project G capture). It is a Webflow platform placeholder. Not part of the design.
- Project G capture: `pub-…/shadow_leaves.webm` aborted (`ERR_ABORTED`) during capture. Retry before porting.

## 6. External links

- `https://thefirstthelast.agency/?utm_source=panache&utm_medium=article&utm_campaign=promo` (agency credit, footer)
- `mailto:info@panachegroup.com` (footer, contact)
- `https://cdn.prod.website-files.com/69e15aa1d45aa73e62a536a8/6a88381a0b931013d91f079c_PRIVACY_POLICY_PANACHE.pdf` (privacy policy)
- `https://cdn.prod.website-files.com/69e15aa1d45aa73e62a536a8/6a8838267a119bbcfc8d9afa_TERMS_OF_USE_PANACHE.pdf` (terms of use)

## 7. Project G: discovery note

- Not in `research/pages.json` (the original crawl).
- Present in `sitemap.xml` (lastmod 2026-09-02).
- Linked from `/projects` only as a non-clickable card with "Coming soon".
- Direct URL returns 200 and renders a full-bleed hero plus location, next-project block.
- Anomalies: hero `<video>` `src` is the page URL, not a media file (UNVERIFIED how the original behaves); placeholder SVG blocked; shadow video aborted.
- Decision needed from lead: implement the route (it exists in the live site) and mark the card as "Coming soon", or hide it. Per AGENTS.md rule 7, the route must be implemented or documented.

## 8. Copy quirks (preserve)

- Project S and Project J share the same intro paragraph. The live site repeats it on both pages (VERIFIED from captures).
- Developer name casing differs: `YODEZEEN` (J) vs `Yodezeen` (S, the-den). Preserve the original text per page.
- Date casing differs: `Q4 2028` (J) vs `q4 2028` (S); `q1 2027` (the Den). Preserve.
- SplitText fused words (`tocreate`, `privacy,and`, `resultisarchitecture`) render as in the original (see frontend handoff).
- `Exceptional Exceptional Spaces for Refined Living` appears in the home mission heading (duplicate in the captured text; likely an overlay/clone for animation). UNVERIFIED whether the visible heading duplicates.

## 9. Responsive summary

- Breakpoints: 991 px (main), 767 px, 479 px, 768 px min. Full table in `design-system.md` §9.
- Desktop 1440×900 and mobile 390×844 were the captured viewports. Asset capture also used 1440×1000 and 375 px.
- Mobile differences: menu trigger replaces desktop nav; floating tips use mobile controls; some sections switch to vertical stacks; `our-values` is pinned on mobile; project pages have fewer gallery images in some sections.

## 10. Open items

1. Project G: confirm intended content, whether it should be linked from the projects index, and the hero video behaviour.
2. Lightbox `NEXT`/`PREV` click on project-s and the-den (only project-j was tested).
3. Confirm the sitemap omission for `/about`, `/projects`, `/contact` (they are live, so keep them).
4. Re-measure the Barba enter animation at higher frame rate (interaction-verification.md).
5. Re-measure the preloader duration on a real network connection.
