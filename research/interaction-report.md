# Panache — Interaction Report

Generated: 2026-11-10T17:59:18+00:00. Source: live DOM after full scroll, computed styles, five scroll samples per route, an 8-step mouse-wheel test, and captured HTML.

## Interactive component inventory

| Route | Viewport | Webflow data-w-id | nav | dropdowns | sliders | lightbox / image links | aria-expanded | aria-controls | # anchors | dialogs | videos | barba | lenis attrs | forms | buttons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| about | desktop | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 0 | 3 | 2 | 0 | 1 | 0 |
| about | mobile | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 0 | 3 | 2 | 0 | 1 | 0 |
| contact | desktop | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 2 | 2 | 0 | 1 | 0 |
| contact | mobile | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 2 | 2 | 0 | 1 | 0 |
| home | desktop | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 23 | 0 | 5 | 2 | 0 | 1 | 0 |
| home | mobile | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 23 | 0 | 6 | 2 | 0 | 1 | 0 |
| projects | desktop | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 2 | 2 | 0 | 1 | 0 |
| projects | mobile | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 2 | 2 | 0 | 1 | 0 |
| projects-project-j | desktop | 0 | 0 | 0 | 5 | 27 | 0 | 0 | 34 | 0 | 5 | 2 | 0 | 1 | 0 |
| projects-project-j | mobile | 0 | 0 | 0 | 5 | 27 | 0 | 0 | 34 | 0 | 5 | 2 | 0 | 1 | 0 |
| projects-project-s | desktop | 0 | 0 | 0 | 5 | 18 | 0 | 0 | 33 | 0 | 5 | 2 | 0 | 1 | 0 |
| projects-project-s | mobile | 0 | 0 | 0 | 5 | 18 | 0 | 0 | 33 | 0 | 5 | 2 | 0 | 1 | 0 |
| projects-the-den | desktop | 0 | 0 | 0 | 0 | 23 | 0 | 0 | 19 | 0 | 3 | 2 | 0 | 1 | 0 |
| projects-the-den | mobile | 0 | 0 | 0 | 0 | 23 | 0 | 0 | 19 | 0 | 3 | 2 | 0 | 1 | 0 |

## Header and navigation on scroll

Header state at each scroll sample (desktop). A row is printed only when the header's class, position, transform or background changes. Target Y and Actual Y differ on some samples because the page scrolls smoothly (Lenis): the sample is taken before the scroll settles.

| Route | Target Y | Actual Y | Position | Transform | Background | Classes |
|---|---|---|---|---|---|---|
| about | 0 | 0 | fixed | matrix(1, 0, 0, 1, 0, 0) | rgba(0, 0, 0, 0) | header theme_on-color |
| about | 1504 | 1504 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-dark |
| about | 4513 | 4513 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-color |
| about | 6018 | 6018 | fixed | matrix(1, 0, 0, 1, 0, 0) | rgba(0, 0, 0, 0) | header theme_on-color |
| contact | 0 | 0 | fixed | none | rgba(0, 0, 0, 0) | header theme_on-light |
| contact | 154 | 154 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-light |
| contact | 617 | 617 | fixed | matrix(1, 0, 0, 1, 0, -0.000129563) | rgba(0, 0, 0, 0) | header theme_on-light |
| home | 0 | 0 | fixed | matrix(1, 0, 0, 1, 0, -0.000259125) | rgba(0, 0, 0, 0) | header theme_on-color |
| home | 3305 | 3305 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-color |
| home | 9915 | 9523 | fixed | matrix(1, 0, 0, 1, 0, -0.466425) | rgba(0, 0, 0, 0) | header theme_on-dark |
| home | 13220 | 9507 | fixed | matrix(1, 0, 0, 1, 0, -0.000906938) | rgba(0, 0, 0, 0) | header theme_on-dark |
| projects | 0 | 0 | fixed | matrix(1, 0, 0, 1, 0, 0) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects | 1439 | 1439 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects | 5757 | 5757 | fixed | matrix(1, 0, 0, 1, 0, -0.000259125) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects-project-j | 0 | 12699 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects-project-s | 0 | 0 | fixed | matrix(1, 0, 0, 1, 0, 0) | rgba(0, 0, 0, 0) | header theme_on-color |
| projects-project-s | 3532 | 3532 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects-project-s | 7064 | 7064 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-color |
| projects-project-s | 14128 | 14128 | fixed | matrix(1, 0, 0, 1, 0, -0.000475062) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects-the-den | 0 | 0 | fixed | matrix(1, 0, 0, 1, 0, 0) | rgba(0, 0, 0, 0) | header theme_on-color |
| projects-the-den | 2437 | 2437 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-color |
| projects-the-den | 7311 | 7311 | fixed | matrix(1, 0, 0, 1, 0, -86.375) | rgba(0, 0, 0, 0) | header theme_on-light |
| projects-the-den | 9749 | 9749 | fixed | matrix(1, 0, 0, 1, 0, -0.000431875) | rgba(0, 0, 0, 0) | header theme_on-light |

## Scroll-linked element changes

An element counts as scroll-linked when its computed opacity or transform differs between the five scroll samples (0%, 25%, 50%, 75%, 100% of the page). Only elements with a non-default opacity or transform at some sample are tracked.

| Route | Viewport | Elements with transform/opacity at some scroll position | Changing with scroll |
|---|---|---|---|
| about | desktop | 308 | 36 |
| about | mobile | 114 | 12 |
| contact | desktop | 166 | 23 |
| contact | mobile | 73 | 42 |
| home | desktop | 380 | 11 |
| home | mobile | 172 | 7 |
| projects | desktop | 209 | 11 |
| projects | mobile | 85 | 47 |
| projects-project-j | desktop | 404 | 28 |
| projects-project-j | mobile | 186 | 43 |
| projects-project-s | desktop | 410 | 72 |
| projects-project-s | mobile | 180 | 40 |
| projects-the-den | desktop | 238 | 54 |
| projects-the-den | mobile | 106 | 18 |

Webflow `data-w-id` attributes are absent on every route (count 0), so Webflow IX2 does not drive these motions. The changes below come from site JavaScript or CSS responding to scroll.


## Hover states (measured)

No computed-style changes on hover for the first visible links/buttons on any route.

## Lightbox / gallery click (desktop)

| Route | Clicked | Fixed overlays (before → after) | Large images (before → after) | Result |
|---|---|---|---|---|
| about | no image link found | - | - | - |
| contact | no image link found | - | - | - |
| home | no image link found | - | - | - |
| projects | no image link found | - | - | - |
| projects-project-j | `[data-lightbox]` | 8 → 8 | 25 → 25 | 8 after Esc; body overflow: visible; url: /projects/project-j |
| projects-project-s | `[data-lightbox]` | 8 → 8 | 15 → 16 | 8 after Esc; body overflow: visible; url: /projects/project-s |
| projects-the-den | `[data-lightbox]` | 8 → 8 | 17 → 18 | 8 after Esc; body overflow: visible; url: /projects/the-den |

**Not confirmed:** the probe clicked the first `[data-lightbox]` element on the project routes. It did not detect a fixed high-z overlay or a larger image afterwards, and the URL did not change. Either the control opens a non-fixed panel or the click target is wrong. Verify manually before porting the lightbox behaviour.

## Mobile menu (390×844)

| Route | Control | Fixed overlays and header class (before → after) | Visible nav links after click |
|---|---|---|---|
| about | `header [class*="menu"]` (MENU MENU) | 3 → 4; header: `header theme_on-light theme_on-dark` | CLOSE CLOSE |
| contact | `header [class*="menu"]` (MENU MENU) | 3 → 4; header: `header theme_on-light theme_on-dark` | CLOSE CLOSE |
| home | `header [class*="menu"]` (MENU MENU) | 3 → 4; header: `header theme_on-color theme_on-dark` | CLOSE CLOSE |
| projects | `header [class*="menu"]` (MENU MENU) | 3 → 4; header: `header theme_on-color theme_on-dark` | CLOSE CLOSE |
| projects-project-j | `header [class*="menu"]` (MENU MENU) | 5 → 6; header: `header theme_on-color theme_on-dark` | CLOSE CLOSE |
| projects-project-s | `header [class*="menu"]` (MENU MENU) | 5 → 6; header: `header theme_on-color theme_on-dark` | CLOSE CLOSE |
| projects-the-den | `header [class*="menu"]` (MENU MENU) | 5 → 6; header: `header theme_on-color theme_on-dark` | CLOSE CLOSE |

The trigger opens a full-screen menu (fixed overlay count rises by one, header adds state). The probe only read `CLOSE` as visible link text, so the menu item list was not captured; verify the items by hand.

## Route transition (desktop, click on the About link)

| Route | Time after click | Path | Barba namespace | Transition-like overlays |
|---|---|---|---|---|
| about | 0 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| about | 150 ms | /projects | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| about | 500 ms | /projects | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| about | 1000 ms | /projects | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| about | 2000 ms | /projects | projects | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| contact | 0 ms | /contact | contact | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| contact | 150 ms | /about | contact | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| contact | 500 ms | /about | contact | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| contact | 1000 ms | /about | contact | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| contact | 2000 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| home | 0 ms | / | home | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| home | 150 ms | /about | home | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| home | 500 ms | /about | home | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| home | 1000 ms | /about | home | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| home | 2000 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects | 0 ms | /projects | projects | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects | 150 ms | /about | projects | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects | 500 ms | /about | projects | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects | 1000 ms | /about | projects | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects | 2000 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-j | 0 ms | /projects/project-j | project-j | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-j | 150 ms | /about | project-j | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-j | 500 ms | /about | project-j | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-j | 1000 ms | /about | project-j | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-j | 2000 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-s | 0 ms | /projects/project-s | project-s | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-s | 150 ms | /about | project-s | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-s | 500 ms | /about | project-s | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-s | 1000 ms | /about | project-s | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-project-s | 2000 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-the-den | 0 ms | /projects/the-den | the-den | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-the-den | 150 ms | /about | the-den | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-the-den | 500 ms | /about | the-den | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-the-den | 1000 ms | /about | the-den | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |
| projects-the-den | 2000 ms | /about | about | `transition-wrapper` opacity 1, `new-preloader_c theme_on-dark` opacity 1, `new-preloader_t` opacity 1 |

`data-barba` containers are present on each route and the route path changes within 150 ms of the click, so navigation is handled client-side (Barba). The overlays (`transition-wrapper`, `new-preloader_*`) are at opacity 1 both before and after the click, so the probe did not capture the transition motion itself. Measure the transition timing by hand before porting.

## Hover states (CSS)

`:hover` rules found in the stylesheets (count per stylesheet and a sample of selectors).

| Stylesheet | Hover rules | Sample selectors |
|---|---|---|
| `panacheproperties.webflow.shared.25fe0f737.min.css` | 5 | `.article-text a`<br>`.text-link`<br>`.w-lightbox-control`<br>`.w-lightbox-inactive,.w-lightbox-inactive`<br>`a:active,a` |

## Smooth scrolling (8 mouse-wheel samples, 100 ms apart)

| Route | Viewport | scrollY series | Verdict |
|---|---|---|---|
| about | desktop | 324, 438, 516, 554, 572, 587, 593, 596 | gradual over several frames (smooth-scroll library likely) |
| about | mobile | 256, 399, 504, 541, 572, 583, 590, 596 | gradual over several frames (smooth-scroll library likely) |
| contact | desktop | 312, 433, 503, 547, 573, 586, 591, 596 | gradual over several frames (smooth-scroll library likely) |
| contact | mobile | 202, 304, 370, 401, 416, 425, 430, 432 | gradual over several frames (smooth-scroll library likely) |
| home | desktop | 9808, 9941, 10010, 10055, 10076, 10089, 10098, 10102 | instant (native) |
| home | mobile | 297, 431, 502, 548, 570, 585, 592, 595 | gradual over several frames (smooth-scroll library likely) |
| projects | desktop | 356, 461, 525, 560, 578, 588, 594, 597 | gradual over several frames (smooth-scroll library likely) |
| projects | mobile | 290, 437, 510, 556, 576, 583, 593, 596 | gradual over several frames (smooth-scroll library likely) |
| projects-project-j | desktop | 297, 429, 506, 547, 570, 584, 591, 595 | gradual over several frames (smooth-scroll library likely) |
| projects-project-j | mobile | 285, 423, 501, 543, 570, 585, 591, 595 | gradual over several frames (smooth-scroll library likely) |
| projects-project-s | desktop | 335, 459, 513, 557, 577, 586, 593, 596 | gradual over several frames (smooth-scroll library likely) |
| projects-project-s | mobile | 295, 430, 504, 547, 570, 584, 591, 596 | gradual over several frames (smooth-scroll library likely) |
| projects-the-den | desktop | 314, 432, 508, 552, 573, 585, 592, 596 | gradual over several frames (smooth-scroll library likely) |
| projects-the-den | mobile | 295, 429, 504, 547, 570, 584, 591, 596 | gradual over several frames (smooth-scroll library likely) |

## Video behaviour

Autoplay / muted / loop / playsinline attributes are reported per route in the Asset Report (Videos and posters).

| Route | Viewport | Videos | Autoplay | Muted | Loop | playsinline | Videos without media source |
|---|---|---|---|---|---|---|---|
| about | desktop | 3 | 1 | 3 | 3 | 3 | 0 |
| about | mobile | 3 | 1 | 3 | 3 | 3 | 0 |
| contact | desktop | 2 | 1 | 2 | 2 | 2 | 0 |
| contact | mobile | 2 | 1 | 2 | 2 | 2 | 0 |
| home | desktop | 5 | 1 | 5 | 5 | 5 | 0 |
| home | mobile | 6 | 1 | 6 | 5 | 6 | 0 |
| projects | desktop | 2 | 1 | 2 | 2 | 2 | 0 |
| projects | mobile | 2 | 1 | 2 | 2 | 2 | 0 |
| projects-project-j | desktop | 5 | 1 | 5 | 5 | 5 | 1 |
| projects-project-j | mobile | 5 | 1 | 5 | 5 | 5 | 1 |
| projects-project-s | desktop | 5 | 1 | 5 | 5 | 5 | 1 |
| projects-project-s | mobile | 5 | 1 | 5 | 5 | 5 | 1 |
| projects-the-den | desktop | 3 | 1 | 3 | 3 | 3 | 1 |
| projects-the-den | mobile | 3 | 1 | 3 | 3 | 3 | 1 |

## Anchor and navigation map (from `research/pages.json`)

| Route | mailto links | external agency links | Hash anchors |
|---|---|---|---|
| https://panacheproperties.com/ | 2 | 1 | `(top)`×21, `hero`×1, `about`×1 |
| https://panacheproperties.com/about | 2 | 1 | `(top)`×13, `our-values`×2 |
| https://panacheproperties.com/projects | 2 | 1 | `(top)`×11 |
| https://panacheproperties.com/contact | 3 | 1 | `(top)`×11 |
| https://panacheproperties.com/projects/project-j | 0 | 0 | `(top)`×34 |
| https://panacheproperties.com/projects/project-s | 0 | 0 | `(top)`×33 |
| https://panacheproperties.com/projects/the-den | 0 | 0 | `(top)`×19 |

## Notes

- The Webflow IX2 trigger inventory is in the Animation Report.
- Hover states are inferred from CSS rules; the capture did not hover each element, so per-element hover outcomes need a manual or Playwright hover pass before implementation.
- Click/lightbox behaviour is not captured by this script; the counts above show which structures exist.
