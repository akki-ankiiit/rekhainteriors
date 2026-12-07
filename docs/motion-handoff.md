# Motion and interaction handoff — Agent 3

## Scope and evidence

- Sources: `research/animation-report.md`, `research/interaction-report.md`, **and the corrections in `research/interaction-verification.md`**. Exact easing curves come from the preserved `src/styles/embeds.css`.
- Existing frontend integration contract: `docs/frontend-handoff.md`. No global CSS, page copy, routes, image manifests, or frontend architecture replaced.
- Motion utilities live in `src/animations/`. Small lifecycle adapters attach them to the existing Shell/PageShell/ScrollManager, coordinate ModalContext's scroll lock, and make the existing Video observer respect reduced motion.
- No additional dependencies or paid APIs used. Browser automation uses the existing Python Playwright environment.

## Implemented

| Interaction | Implementation |
|---|---|
| Hero entrance | Existing hero reveal markers run after the initial loader; masked words/lines, 1.2 s headings / 0.8 s paragraphs. |
| Text reveal/stagger | SplitText line masks, heading word stagger 0.08 s, paragraph line stagger 0.06 s; font readiness and automatic width re-splitting. Accessible original text retained. |
| Image clipping | Existing `data-scroll-reveal="slide"` markers use a 1.2 s inset reveal and inner image translation. |
| Scroll sections/footer | Only original explicit reveal markers animate; one-shot ScrollTriggers; no blanket animation of every element. Footer uses its existing container markers. |
| Parallax | Desktop image/hero scrubbing; extra image overscan prevents exposed edges. Mobile and reduced-motion users do not get continuous parallax. |
| Project hover | Desktop fine-pointer image scale and existing floating “View project” tip; disabled for reduced motion/coarse pointers. |
| Gallery/lightbox | Existing project modal, thumbnail expansion, numbered count/progress, PREV/NEXT click, arrow keys, wraparound, Escape/close button, focus containment/return, scroll lock. Backdrop is deliberately not a dismiss action. |
| Gallery zoom/drag | Desktop 1× ↔ 2.32×, mobile 1× ↔ 1.04×, clamped pointer pan; horizontal swipe changes images when unzoomed. |
| Inline gallery | Existing stacked slides switch with clipping; existing previous/next controls and pointer swipe are bound. |
| Route transition | Outgoing container scale 1 → .75 / opacity 1 → 0 over 1.15 s; no overlay/preloader on in-site navigation; new page appears immediately. Modified/external/download links keep native behavior. Back/forward navigation remains functional. |
| Header | Distance-accumulated hide/reveal, -200% travel (two header heights), height cached on refresh; theme follows sections; menu overrides with dark theme. |
| Menu/CTA | React remains sole owner of `show`; motion observes it instead of installing a conflicting toggle. Menu ~100 ms delay + 800 ms fade in / 800 ms fade out; aria state and keyboard focus handling. React releases its lock at the start of closing. |
| Navigation hover | Temporary aria-hidden second label rolls in as the first leaves; the original label never simply vanishes. |
| Sticky sections | Existing CSS owns geometry. Desktop About values and project Inside sections change image/copy based on scroll position; About names scroll to their corresponding marker. |
| Mobile values | Existing accordion content opens/closes without changing copy or adding a pin/spacer. |
| Other project controls | Existing pin/tip modals and video modal controls are wired; video modal uses the exact original trigger movie URL. |
| Smooth scroll | One shared Lenis instance on GSAP's ticker, ScrollTrigger synchronization, native touch scroll, coordinated independent lock owners. |
| Original ActiveFrame footage | Both home project cards decode the original `.af` H264 samples into their existing canvases with WebCodecs and scroll-addressed frames. Lazy fetches are aborted and decoders closed on cleanup. No proprietary remote runtime or placeholder footage required. |
| Responsive/reduced motion | Media-query rebuild tears down old work; reduced motion shows content without splitting, parallax, automatic movie playback or animated route departure. Automatic video preloads are limited to metadata while motion is reduced. Explicit user-requested gallery/video controls remain available. |

## Partial fidelity / intentional differences

1. **Initial loader:** functioning counter and 1.2 s fade after a 2.4 s counter. The reference's multi-stage title/logo Flip choreography and media-dependent 3–10 s loading duration are not reproduced. This is an explicit simplification, not a parity claim.
2. **Reveal timing:** 0.4 / 0.8 / 1.2 s durations and CSS easing curves are evidenced. Individual trigger offsets (92%/94%), word/line staggers and hero ordering are estimates; per-element reference keyframes were not captured.
3. **Menu:** overall fade timing and theme are matched; the original per-link fill stagger was not isolated and is not recreated. CTA uses the same fade system, but its reference motion was not independently timed.
4. **Parallax:** desktop uses up to 9% on the 125%-height portrait media (avoiding blank edges) and 6% plus 1.15× overscan on normal media. The exact original amplitudes for every wrapper remain unverified. Continuous mobile parallax is intentionally disabled.
5. **Project hover:** 1.04× scale is conservative and inferred. Original CSS-based `hover-img-card` / construction saturation effects remain intact; no claim that every JS hover curve matches.
6. **Galleries:** original Swiper is not installed. Existing layout and controls are retained with GSAP slide switching; inertial dragging, pinch zoom and exact direction-dependent clip choreography are not reproduced. Pan limits use image-versus-viewport bounds rather than an undocumented original clamp formula.
7. **Sticky mobile behavior:** original markup is used as a lightweight accordion. Exact original mobile pin height/choreography remains unverified; no synthetic pin spacers are inserted into the page layout.
8. **Route URL timing:** React navigation commits after outgoing motion; reference Barba updated the address earlier (~130 ms). Browser back/forward switches immediately, without an outgoing animation. No attempt was made to replace React Router to mimic that detail.
9. **ActiveFrame:** exact original files and frames are used, but the original scroll-to-frame mapping was not captured; the existing sticky range maps linearly to the 95-frame clip. Desktop browsers lacking a supported WebCodecs decoder receive the same project's original source MP4 playback, not frame-perfect scrubbing (and its opening imagery differs from the short AF clip). On mobile, the original CSS hides the desktop canvas wrappers and selects the existing project-card photographs; that viewport-specific design is retained, with no invented mobile movie overlay. Reduced motion pauses automatic footage and disables decoding. Desktop native MP4 fallback is a documented compatibility difference, not the primary implementation.

## Missing / not claimed

- **New route discovered concurrently:** `research/route-map.json` / `research/site-inventory.md` now document `/projects/project-g` (HTTP 200, absent from the original seven-route crawl). It is not implemented by the existing frontend router, so no motion or screenshot parity is claimed for it. This is a frontend/lead integration blocker; its content/architecture was not invented or added by the motion agent. The reusable PageShell motion hook can cover it once the page is supplied.
- Three.js fluid cursor/scene effects and the Lottie credits logo. Existing canvas/markup is preserved, not replaced by invented artwork.
- Exact initial-load logo/title Flip transitions and original per-link menu fill stagger.
- Physical-device GPU/FPS and real Safari/iOS testing; headless Chromium is not a substitute.
- Full visual/pixel parity against the original across every scroll position. Screenshots document current states; timing correctness cannot be established by a resting screenshot alone.

## Lifecycle and ownership

- `reactMotion.jsx`: persistent shell smooth-scroll/preloader/router handling; page-scoped responsive animation mount; scroll restoration.
- `index.js`: single initializer and media-query cleanup boundary.
- Module contexts revert inline animation styles, split wrappers, tweens and triggers; delegated listeners, Mutation/IntersectionObservers, rAF callbacks and pending fetches are removed/aborted on cleanup.
- `smoothScroll.js`: lock tokens prevent a closing menu from unlocking an open gallery or active route transition.
- No CSS was edited. `js-anim` activates the frontend's documented existing handoff rules.

## Verification

Commands (Vite is running separately on port 5184):

```sh
npm run build
.venv/bin/python tools/test_motion.py --url http://127.0.0.1:5184
.venv/bin/python tools/test_motion_details.py
.venv/bin/python tools/test_activeframe_motion.py
.venv/bin/python tools/test_motion_edge_cases.py
```

- `tools/test_motion.py`: all seven routes independently at 1440×900 and 390×844, hero/middle/footer screenshots, project galleries, mobile menus, route navigation/back, header travel, runtime reduced-motion toggles, uncaught JS errors.
- `tools/test_motion_details.py`: all five service tabs, project hover/cursor, all three About sticky states, project tip modal, inline gallery (visibility **and opacity**), repeated route-cycle trigger/clone checks, breakpoint changes and accordion. **6/6 passed.** Across all three route cycles: 48 live triggers, zero detached triggers, 14 hover clones; no accumulation.
- `tools/test_activeframe_motion.py`: both original project clips advance from frame 14 to 61 with scroll; no MP4 fallback in desktop Chromium; mobile and reduced-motion rebuilds tear down decoding. **4/4 passed.**
- `tools/test_motion_edge_cases.py`: reduced-motion initial load (text visible, movies paused), actual CDP touch swipe, bounded desktop pan, non-dismiss backdrop, moving original MP4 fallback with WebCodecs deliberately unavailable, desktop CTA fade/close and mobile movie-modal play/close. **6/6 passed.**
- An additional browser console audit loaded every route at both viewports: **14/14 route/viewport combinations with zero console errors or uncaught exceptions**. Evidence: `console-results.json`.
- Evidence: `screenshots/local/motion/`; machine-readable summaries: `results.json` and `details-results.json` there.
- Build succeeds; Vite reports the existing application bundle exceeds its 500 kB warning threshold. Code splitting is a lead/architecture decision, not changed here.

The first regression pass exposed an inactive inline gallery intercepting clicks (descendant visibility overriding the hidden parent). Inactive groups now use `display:none`, without changing their absolute layout. A hover/reveal ownership conflict was also fixed by avoiding whole-link SplitText wrapping. Screenshot review then caught a slide that was visible but still at zero opacity; slide activation now restores both properties, and the test asserts opacity too. Initial runtime reduced-motion test failures were an ambiguous test locator; it now selects the page's first heading. Fresh reduced-motion loads also exposed unnecessarily long paused movie downloads; limiting preload to metadata fixed the network-idle stall. Full suites were rerun after these corrections.

### Latest verification totals

- Full route/motion suite: **35/35 passed**, seven routes × desktop/mobile screenshots.
- Focused interaction/lifecycle suite: **6/6 passed**.
- Original-footage decoding/responsive suite: **4/4 passed** (desktop decoding; original mobile CSS imagery retained).
- Edge cases / extra modals: **6/6 passed**.
- Console audit: **14/14 route/viewport states without console errors or uncaught exceptions**.
- Build: passes, with the bundle-size warning noted above.
