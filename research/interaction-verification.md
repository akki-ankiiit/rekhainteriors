# Panache — Interaction Verification

Scope: the four interactions left unresolved by `research/interaction-report.md` and `research/animation-report.md`: mobile menu, project lightbox, Barba transitions, header hide-on-scroll. No asset extraction was repeated and no React code was touched (the repo has no `src/` yet).

## Method

- Playwright for Python (Chromium 158, headless) from `.venv`. Probe scripts live outside the repo in the session temp folder; the screenshots they produced are in `screenshots/original/interactions/`.
- Timings for the menu and Barba transitions come from a per-frame `requestAnimationFrame` recorder inside the page, not from `evaluate` polling (polling in this environment takes 100–300 ms per call).
- Barba timings use `barba.hooks.*` callbacks, which are exposed as the `barba` global.
- Desktop tested at 1440×900; mobile at 390×844 with `is_mobile` and `has_touch`.
- Every test waits for the first-load preloader to finish (`.new-preloader` `display: none`). Earlier attempts that did not wait produced false results, see Corrections.

## Corrections to the existing reports

| Prior claim | Verified result |
|---|---|
| Lightbox: "not confirmed; no overlay detected; URL did not change" | The lightbox **does open**. It is an in-page modal (`.modal_gallery`), not a route. The URL stays on `/projects/project-j`. The earlier probe clicked during the preloader and read an overlay count that included hidden elements. |
| Barba: "`transition-wrapper` and `new-preloader_*` at opacity 1 before and after; motion not captured" | Those overlays do **not** animate on in-site navigation. The motion is on `[data-barba="container"]` (scale and fade). The preloader is not shown during Barba navigation. |
| Menu: "menu item list not captured" | Four items captured (below). Open and close timings measured. |
| Header: "hide-on-scroll behaviour to verify" | Verified, with measured distance and reveal behaviour (below). |

---

## 1. Mobile menu (390×844, `/about`)

### Trigger and markup

- Trigger: `header [data-modal-menu-btn="mob"]` (`.header_menu`). Its inner `.nav-item` label swaps between `MENU` and `CLOSE`. The trigger is visible on mobile and hidden on desktop.
- Panel: `.modal.menu[data-modal-menu="mob"]` → `.modal_c` → `[data-modal="container"].modal_menu.theme_on-dark`.
- Overlays: `.modal_bg` and `.modal_over` (`data-modal-over`).

### Menu items (all four)

| Order | Label | href | Notes |
|---|---|---|---|
| 1 | Home | `/` | `aria-label="Home"` |
| 2 | About us | `/about` | `aria-current="page"` on this route |
| 3 | Projects | `/projects` | |
| 4 | Contact | `/contact` | |

Footer block (`.modal_menu_b`): `©2026.` / `Panache group.` / `All rights reserved`. The year is in a `span.year`.

Each item is `a.link[data-modal-close="mob"]` containing `.link_label > .h2` plus `.link_line > .link_line_fill`. Dividers `.modal_menu_divider` sit between items.

### Open transition (measured, per frame)

| Time from tap | Panel `display` | Overlay opacity (`.modal_bg` / `.modal_over`) | Header classes | Lenis |
|---|---|---|---|---|
| 0–60 ms | none | 1 / 1 | `header theme_on-light` | free |
| ~100 ms | **block** | 1 / 0.16 | `+ theme_on-dark` | **stopped** |
| ~300 ms | block | 1 / 0.65 | | stopped |
| ~500 ms | block | 1 / 0.95 | | stopped |
| ~900 ms | block | 1 / 1 | | stopped |

- The menu appears about 100 ms after the tap and fades in over roughly 800 ms.
- Link fill elements (`.link_line_fill`) start at `translate(-101%, -100%) translate(0, 1000px)` and move to near `matrix(1,0,0,1,0,1)` once open. The per-link stagger was not isolated.
- The header gains `theme_on-dark` as the menu opens (colour inversion).

### Close transition (measured)

| Time from close tap | Panel `display` | Overlay opacity | Header classes | Lenis |
|---|---|---|---|---|
| 0–60 ms | block | 1 | `theme_on-dark` | stopped |
| ~110 ms | block | 1 → 0.9998 | `theme_on-light` (dark class removed) | **free** |
| ~300 ms | block | 0.99 | | |
| ~600 ms | block | 0.84 | | |
| ~800 ms | block | 0.23 | | |
| ~900 ms | **none** | 0 | | |

- Close fades the overlay over about 800 ms. Scrolling unlocks at the start of the fade (~110 ms), so scrolling is possible during the fade.

### Close paths tested

| Method | Result |
|---|---|
| Tap the header `CLOSE` button again | Closes (verified). |
| `Escape` key | Closes (verified). |
| Tap bottom-right area (370, 820) | **Did not close.** The tap landed inside the panel, so this is not a dismiss-on-backdrop test. Not verified for an outside-panel click, since the panel covers the viewport. |
| Tap a menu link | Navigates via Barba. Not separately timed here; see section 3. |

Screenshots: `screenshots/original/interactions/mobile-menu-closed.png`, `mobile-menu-open.png`.

---

## 2. Project lightbox (`/projects/project-j`)

### Structure

- Gallery images are `img[data-lightbox]` inside `.img-w` containers (27 on this page). They are **not** wrapped in an `<a>`, so Webflow's stock lightbox is not what runs; this is a site-specific modal (`.modal_gallery`).
- Opening creates a fixed full-viewport overlay with class `modal_gallery`, `modal_gallery_content`, and the large `img.modal_gallery_img`.
- It is an **overlay, not a separate route.** The URL and `scrollY` do not change. Lenis stops while open and restores on close.

### Open

- Click any gallery image. Desktop: the first gallery image opens at `02/27`, which means the click landed on image index 1 (`[data-lightbox]` index 1, 1440 px desktop layout). Mobile: first visible image opens at `01/27`.
- The counter is `NN / 27` (text `02 / 27`), in the bottom bar with `PROJECT J` and `PREV / NEXT`.
- The image grows from its thumbnail rect to fit the viewport (`matrix(0.84 → 1)`). Desktop open completes by ~600 ms.

### Navigation

| Input | Result (desktop) |
|---|---|
| `ArrowRight` | 02 → 03 → 04 |
| `ArrowLeft` | 04 → 03 |
| `Escape` | Closes; counter disappears; Lenis restored. |
| `NEXT` / `PREV` text click | **Not verified.** The label matched `Next`/`Prev` in the DOM as `.pag_next` / `.pag_prev` (Swiper-style classes), but the Playwright click by text timed out. Test by hitting the `.pag_next` / `.pag_prev` elements directly before porting. |
| Swipe on mobile | Not tested. |

### Zoom and pan

| Action (desktop) | Image transform | Cursor |
|---|---|---|
| Click image | `scale(1)` → `scale(2.32)` | `zoom-in` → `zoom-out` |
| Click again | back to `scale(1)` | `zoom-in` |
| Drag while zoomed (–120, –70 px) | translate about +7 px only | |
| Wheel while zoomed (200 px) | translate about 0 | |

- Click toggles between 1× and about 2.3×.
- Pan while zoomed is **clamped** (drag moved the image about 7 px vertically). The clamp bounds were not characterised; treat as limited pan.
- Mobile: tap on image toggles to `scale(1.04)` (image rendered at 390 px width); the toggle is visually subtle on mobile.

### Close

| Method | Result (desktop) |
|---|---|
| `Escape` | Closes. |
| Close button `.modal_close` (top right, ~1404, 36) | Closes. |
| Click outside the image (20, 450) | **Did not close.** Backdrop click is not a dismiss action on desktop. |

Screenshots: `projects-project-j-lightbox-desktop-open.png`, `-open-1500ms.png`, `-zoomed.png`, `-after-Escape.png`, `projects-project-j-lightbox-mobile-open.png`, `-next.png`, `-zoomed.png`.

---

## 3. Barba transitions (desktop 1440×900, `/about` → `/projects`)

### Setup

- `window.barba` 2.10.x is present. Containers: `[data-barba="wrapper"]` (`.transition-wrapper`) and `[data-barba="container"]` with `data-barba-namespace`.
- Navigation trigger for this test: visible header `a[href="/projects"]` (`nav-item`), i.e. the desktop nav, not the mobile menu.

### Timeline (desktop, click at t=0)

Frame timestamps are relative to the recorder start; hook timestamps are absolute performance time, so only their deltas are compared.

| Event | Timing | Notes |
|---|---|---|
| Click | t = 0 | |
| URL changes to `/projects` | ~130 ms | `location.pathname` updates before the visual transition starts. |
| `before` / `beforeLeave` | Hook | |
| `leave` and `beforeEnter` | Hook, ~+15 ms | |
| Outgoing container animation | ~200 ms → ~1310 ms | `[data-barba="container"]` **scale 1 → 0.75** and **opacity 1 → 0** (`matrix3d(0.9997…) → matrix3d(0.75…)`, opacity `0.9987 → 0.0006`). Lenis reports `lenis-stopped` during this period. |
| `afterLeave` | +1154 ms after `leave` | Outgoing animation ends here. |
| `enter`, `afterEnter`, `after` | +7 to +15 ms after `afterLeave` | |
| New container at full opacity, transform `none` | ~1371 ms | Incoming appears with **no visible enter animation** in this capture. |
| Lenis unlocked | ~1371 ms | |

Total duration: ~1.37 s (click to new container visible).

### Overlays

| Element | Behaviour during Barba nav |
|---|---|
| `.transition-wrapper` (`[data-barba="wrapper"]`) | Static. `opacity: 1`, `background-color: rgb(33, 26, 25)` (`#211a19`) throughout. It is the dark page background, not a fade. |
| `.new-preloader` | Stays `display: none` during Barba navigation. Not shown. |
| `.new-preloader_t`, `.new-preloader_c` | Static, opacity 1, no transform change. |
| `.new-preloader_loader_percent` | Stays `100%`; the loader does not run during Barba navigation. |

So the outgoing motion is a scale-and-fade of the page container. The overlays are not involved in in-site navigation.

### Loading states

- **First page load:** the preloader runs. `.new-preloader_loader_percent` counts 00% → 100% over roughly 3–7 s of wall time (headless timings vary), then the preloader hides (`display: none`) at about 10 s. Lenis is stopped for the whole load. The percent text is the only loading indicator.
- **Barba navigation:** no loader. The incoming page is shown as soon as the outgoing animation finishes, which implies the content was prefetched or cached.
- Preloader timing on a real network connection was not measured; repeat before porting.

Screenshot: `screenshots/original/interactions/barba-after-navigation.png`.

---

## 4. Header hide-on-scroll

### Measurements (desktop 1440×900 and mobile 390×844, `/about`)

| Property | Desktop | Mobile |
|---|---|---|
| Header `offsetHeight` | 43 px | 42 px |
| Hidden translate (`translate(0%, -200%)`) | `matrix ty = -86.4 px` | `ty = -83.6 px` |
| Hidden state | Fully off-screen (`top = -86.4`) | Fully off-screen (`top = -83.6`) |
| Translate distance | ~2× header height (≈ 86 px) | ~2× header height (≈ 84 px) |

The hide translate is percent-based (`-200%` of the header's own height), so it moves with the header height.

### Scroll direction behaviour

| Scroll | Desktop result | Mobile result |
|---|---|---|
| Down, 10 px | still visible (`ty 0`) | — |
| Down, 20–40 px | still visible | — |
| Down, 60 px | `ty -84.7` (≈ hidden) | — |
| Down, 100 px and beyond | `ty -86.4` (hidden) | `ty -83.6` at 150 px |
| Up, 40 px (from scrolled-down) | **partial reveal:** `-17` / `-71` px (depends on starting point) | — |
| Up, 80 px | **full reveal** (`ty -0.2`) | — |
| Up, 150 px and beyond | full reveal (`ty -0.2`) | `ty -1.1` after the first 150 px up, `0` after 300 px |

- **Hide threshold:** the header hides after about 50–100 px of downward scroll (scroll position 70 px still visible; 130 px hidden).
- **Reveal:** upward scrolling reveals the header in proportion to the upward distance. A 40 px upward scroll reveals it partially, and about 80 px is enough for a full reveal. The reveal is animated and tracks the scroll, but the reveal lag was not measured in frames.
- **Header theme class:** separate from the hide. On desktop the header switches `theme_on-light` ↔ `theme_on-dark` at scroll positions ~900 px (down) and back at ~750 px (up). This matches the colour inversion seen on the mobile menu.

### Notes

- Measured with Lenis smooth scroll active (the headless smooth-scroll behaviour that the animation report recorded). Confirm on a real device before setting the exact thresholds.
- The header uses a transform, not `display`, so it stays in layout and is not removed on hide.

---

## Items for the port

1. **Mobile menu:** four items above; open ~100 ms delay then ~800 ms fade; close ~800 ms fade, Lenis unlocks at the start of the fade; header gains `theme_on-dark` while open; close via trigger button or Escape only.
2. **Lightbox:** site-specific `.modal_gallery` overlay, not a route. Arrow keys navigate; click toggles 1× ↔ ~2.3× with clamped pan; closes with Escape or the close button, not backdrop click. `NEXT`/`PREV` clicks still need checking through `.pag_next` / `.pag_prev`.
3. **Barba:** the outgoing container scales to 0.75 and fades over ~1.15 s. The incoming page has no visible enter animation. Overlays are static and the preloader does not appear during in-site navigation.
4. **Header:** hides by translating `-200%` of its height after ~50–100 px of downward scroll; reveals with about 80 px of upward scroll.

## Open items

- Lightbox `NEXT`/`PREV` click (not verified; use the `.pag_*` elements).
- Lightbox behaviour on the other two project pages (`project-s`, `the-den`); only `project-j` was tested.
- Mobile menu: the stagger between the four link fills was not isolated.
- Barba: the incoming enter motion may be too short to catch at this sample rate; re-check at higher frame rate.
- Preloader duration on a real network.
- Header reveal lag in frames.
