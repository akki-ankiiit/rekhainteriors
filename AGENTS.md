# PANACHE CLONE — PROJECT RULES

## Objective

Reconstruct https://panacheproperties.com/ as closely as
possible in appearance, behavior, responsive layout and motion.

## Stack

- React
- Vite
- React Router
- GSAP + ScrollTrigger
- Lenis
- Python
- Playwright

## Non-negotiable rules

1. Never use placeholder images if original assets are available.
2. Never replace original videos with static images unless
   the original asset is unavailable.
3. Preserve original asset URLs and source filenames in manifests.
4. Do not invent website content.
5. Do not simplify animations without recording the difference.
6. Do not change global CSS without coordinating with the lead.
7. Every discovered route must be implemented or documented.
8. Every page must be screenshot-tested.
9. Test desktop and mobile independently.
10. Keep all work within the $5 API spending limit.

## Visual requirements

- Match original typography, spacing, proportions and colors.
- Match image cropping and positioning.
- Reproduce shadow overlays and video behavior.
- Reproduce navigation and page transitions.
- Reproduce lightbox and gallery interactions.
- Preserve portrait-first design behavior.

## Agent coordination

- Research owns research/ and scraper/.
- Frontend owns src/pages/, src/components/ and src/styles/.
- Motion owns src/animations/.
- QA owns tests/ and screenshots/local/.
- Lead owns architecture, integration and final approval.

## Completion criteria

No missing routes, broken assets, console errors,
major visual mismatches or non-functional interactions.
