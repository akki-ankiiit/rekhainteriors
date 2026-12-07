# Fluid cursor — investigation and handoff

## Outcome and confidence

The existing persistent `FluidCursor` canvas now runs a Three.js/WebGL2 fluid simulation. Its seven fragment shaders, common vertex shader, simulation parameters and display/compositing model were inspected in the **live original**, not guessed from a generic fluid demo.

**Verified shader-source match:** the eight unique compiled shader strings (one vertex + seven fragments) match the original captures after whitespace normalization. This verifies the shader equations, not frame-for-frame/pixel-perfect equivalence of the whole website. Scheduling, accessibility and lifecycle adaptations are listed below.

No page layout, global CSS or existing GSAP animation was modified. The existing Shell already mounts the cursor outside the route container, including all eight current routes.

## Investigation

### Sources and method

1. Searched local `research/`, `assets-source/`, `public/` and the existing frontend first. Local reports identified Three.js and the Slater bundle but did not include its implementation. No local shader assets were present. The original `.fluid-cur` CSS and footer `[data-fluid-mask]` SVG hook were already preserved.
2. Loaded `https://panacheproperties.com/about` in desktop Chromium (1440×900) and touch/mobile Chromium (390×844), waiting for the real loader to close.
3. Instrumented `HTMLCanvasElement.getContext`, WebGL `shaderSource`, draw calls and texture allocations **before** the site's scripts ran. Browser requests showed no separate `.frag`, `.vert` or `.glsl` downloads: the GLSL is embedded in the site JavaScript.
4. Inspected the readable `initFluidCursor` implementation in:
   - `https://assets.slater.app/slater/19858/59707.js?v=1.0`
   - Original Three.js import: `https://cdn.jsdelivr.net/npm/three@0.157.0/build/three.module.js`
   - Captured full bundle SHA-256: `7a23e856f9a4f492e8b5d234a044e3ebe0ea9d79f136b0b08aa1b91c85ec45a8`.
5. Compiled the local port in Chromium and compared the resulting GLSL strings with the original probe. Eight unique shaders matched; repeated vertex compilations produce fourteen `shaderSource` calls in total.

Evidence:

- `tools/probe_fluid_cursor.py` — repeatable original-site investigation.
- `screenshots/original/fluid-cursor/{desktop,mobile}-probe.json` — actual context attributes, shader source strings, canvas CSS and network URLs.
- `screenshots/local/fluid-cursor/shader-comparison.json` — normalized shader comparison and source checksum.
- Original full-bundle downloads remain in the session temporary inspection folder, not in the production app. The application does **not** execute the remote bundle or modify its GSAP functions.

### What the effect actually does

- A subtle, broad, **warm ivory dye trail**, not a replacement mouse pointer. The native cursor remains visible.
- Movement injects `(dx × 5, -dy × 5, 1)` into the velocity/dye fields. Greater per-event displacement produces stronger flow and deformation. There is no separate acceleration easing curve, random noise, rainbow colouring or hover-specific mode.
- Pressure projection and advection make the trail bend and merge organically. No separate curl/vorticity pass was found.
- **Not page refraction:** no shader samples a screenshot, DOM image, background texture or scene render. Apparent lightening/distortion comes from advected dye and CSS compositing. Adding true scene refraction would be an unrelated effect.
- The output uses premultiplied ivory RGB/alpha. CSS composites it with `mix-blend-mode:screen`, `opacity:.25`, `z-index:12000`, `position:fixed`, full viewport, `pointer-events:none`.
- Light backgrounds show very subtle lightening; the same field is more visible on dark surfaces and media. Buttons and images do not change simulation settings.
- The footer has a special SVG mask. The existing logo is rasterized into a white alpha texture, mapped into viewport UVs, and lit much more strongly where dye overlaps it. Ancestor opacity is multiplied and raised to the fourth power to follow route/section fading.
- Mobile is **not disabled in the original code**: the original creates WebGL2 even on touch. An initial tap produced no shaders/draws, but a real touch-drag subsequently produced all fourteen shader compilations and draw calls. Our coarse-pointer policy deliberately differs (below).

### Verified values

| Setting | Original / local |
|---|---|
| Three.js | `0.157.0`, pinned locally |
| Simulation / velocity | 128×128, RG half-float, linear filtering |
| Dye | 512×512, RGBA half-float, linear filtering |
| Pressure / divergence | 128×128, R half-float, nearest filtering |
| Pressure iterations | 3 Jacobi iterations |
| Pressure multiplier | 0.5 per simulation tick |
| Velocity dissipation | 1.0 |
| Density dissipation | 0.98 per simulation tick |
| Fixed simulation timestep | 0.016 |
| Gaussian radius | 0.005, aspect-corrected in X |
| Pointer force | CSS-pixel deltas × 5 |
| Dye colour | `(249,244,238)/255` (`#f9f4ee`) |
| Display intensity | 0.03 |
| Footer-mask intensity | 3 |
| Mask resolution | 4096px wide, capped to the GPU's maximum texture size |
| Device pixel ratio | capped at 2 |
| Idle simulation limit | approximately 300 ticks after the last input |

Density's mathematical half-life is about 34 simulation ticks (~0.57 s at 60 Hz); visible residual flow continues for several seconds. The original fixed per-frame decay also varies with its GSAP ticker's frequency.

The shaders intentionally share the original `texelSize = (1/128,1/128)`, including dye advection on the 512px target. Changing it to a generic dye-resolution texel size would change the observed flow.

### Original renderer and pass order

The original requested WebGL2 with `alpha:true`, `premultipliedAlpha:true`, `antialias:false`, `preserveDrawingBuffer:false`, default power preference, and default depth/stencil canvas buffers. Render targets have no depth buffer. A single full-screen triangle is reused with raw GLSL3 materials and blending disabled inside the renderer.

Per simulation tick:

1. Splat each pointer event into velocity and dye (2 passes per event).
2. Compute divergence (1).
3. Decay prior pressure (1).
4. Solve pressure (3).
5. Subtract the pressure gradient (1).
6. Advect velocity (1).
7. Advect dye (1).
8. Display dye / optional logo mask (1).

Thus **9 draws per active tick, plus 2 per injected pointer sample**. There are no mesh subdivisions, particle objects or scene captures.

## Implementation and integration

| File | Responsibility |
|---|---|
| `src/animations/fluidCursorShaders.js` | Verified GLSL stages, with source URL/evidence attribution. |
| `src/animations/fluidCursor.js` | Three renderer, seven half-float targets, ping-pong fields, pass ordering, bounded pointer queue, mask, rAF, resize/visibility handling and disposal. |
| `src/animations/useFluidCursor.js` | React lifecycle, lazy engine import, fine-pointer/reduced-motion media queries, generation-guarded async initialization, context loss/recovery. |
| `src/components/layout/FluidCursor.jsx` | Adds the ref/hook to the existing persistent canvas; marks it aria-hidden. |
| `package.json`, `package-lock.json` | Adds exactly `three@0.157.0`. |
| `tools/probe_fluid_cursor.py` | Original browser/network/shader investigation. |
| `tools/test_fluid_cursor.py` | Eight-route desktop/mobile checks and original/local comparison scenarios. |
| `tools/fluidCursorFixture.html`, `tools/fluidCursorFixture.jsx` | Isolated Vite-served, test-only React StrictMode mount/unmount/remount fixture, not a production route or build entry. |
| This document and `screenshots/{original,local}/fluid-cursor/` | Handoff and evidence. |

The Shell, pages, router, global styles, asset manifests and GSAP utilities are unchanged. No cursor canvas is inserted inside an individual route, so normal navigation keeps the same canvas/context. Original inline SVG content is reused for the mask; no substitute graphic or new image asset was invented.

## Performance, cleanup and accessibility

- Fine hover-capable pointers only. Initial coarse/touch or reduced-motion sessions do not load the Three engine or allocate a WebGL context.
- One lazy engine chunk; no external runtime/shader requests in production.
- Current production build isolates the engine/Three.js in a **456.14 kB / 114.56 kB gzip** dynamic chunk, outside the initial entry bundle.
- Original small, fixed simulation grids; seven half-float targets total approximately **4.22 MiB**, excluding canvas/mask/driver overhead. Canvas backing resolution is capped at DPR 2.
- One rAF loop, capped to a nominal 60 Hz. No idle rAF or GPU simulation passes after dissipation completes. No production `readPixels`, screenshot capture, debug globals or per-frame React state updates.
- Hidden pages cancel rendering immediately. Visible pages resume without integrating a huge elapsed timestep.
- Pointer events are passive. Neither canvas hit testing nor native cursor styling is changed.
- SVG mask lookup is invalidated by route/loader DOM changes; viewport intersection gates its layout reads. Reads are batched before GPU rendering, with no per-frame layout writes.
- Context loss suspends rendering, hides the canvas and prevents default permanent loss. Restoration creates a fresh, cleared simulation on the **same DOM canvas**.
- Unsupported WebGL2/half-float support fails closed: the optional canvas stays hidden and normal navigation remains available.
- Unmount/preference changes cancel rAF, remove listeners/observers, guard pending imports/image callbacks, and dispose every render target, shader material, geometry, mask texture and renderer.

## Intentional differences / remaining limits

1. **Touch and reduced motion:** the original can render during touch movement and has no preference check in this initializer. This port intentionally disables the effect on coarse pointers and for reduced motion, as requested. It does not alter touch scrolling.
2. **Scheduling:** original uses GSAP's ticker; this implementation uses the requested rAF, limited to nominal 60 Hz. High-refresh displays therefore keep consistent dissipation instead of the original frame-rate-dependent speed. No GSAP animation is changed.
3. **Idle/visibility:** the original ticker callback continues being invoked after its 300-tick cutoff. This port stops scheduling rAF and clears the barely perceptible final residual. Hidden-page cancellation is explicit rather than relying on browser ticker throttling.
4. **Renderer buffers:** unused default canvas depth/stencil buffers are disabled. Simulation equations, texture formats and display blending are unchanged.
5. **Input safety:** a maximum of 32 queued samples bounds GPU work after input bursts; pointer re-entry/resize resets the prior coordinate to avoid a cross-window impulse. Ordinary paths retain the original event-delta model; no decorative smoothing or new velocity law is substituted.
6. **Mask safety:** mask resolution is constrained by the actual GPU limit. Route images/imports are race-guarded and old mask textures disposed; original code's DOM-attached texture mutation is not copied.
7. **No whole-site pixel-parity claim:** page/video state, existing typography/wrapping, browser GPU and event/tick scheduling affect combined screenshots. Matching compiled GLSL does not make the complete application identical to the original.
8. Physical iOS/Safari, integrated/mobile GPU benchmarks and 120/144 Hz hardware were not available in this environment. Browser tests use headless Chromium; timing under software rendering is not a physical-device FPS guarantee.

## Validation

```sh
.venv/bin/python tools/probe_fluid_cursor.py
.venv/bin/python tools/test_fluid_cursor.py --url http://127.0.0.1:5184 --reference
npm run build
```

The browser regression checks cover all **eight** routes at desktop and touch/mobile sizes, slow/fast/reversed movement, image/button hover, scroll, route transition, decay/idle, footer mask, hidden-page pause, context loss/restoration, runtime and initial reduced motion, DPR 3 → 2 capping, unsupported WebGL, StrictMode teardown/remount, and fine-pointer narrow-to-wide resizing. The latter caught and fixed a mask initialization edge case: an initially CSS-hidden desktop SVG must be retried once widening the viewport makes it measurable. Screenshot and numerical evidence is written to `screenshots/local/fluid-cursor/`; the same scripted comparison paths on the live original are saved to `screenshots/original/fluid-cursor/`.

Visibility pause is exercised with a deterministic `document.hidden` override plus `visibilitychange` event. The context-loss test uses the real `WEBGL_lose_context` extension. Readback/draw interception is injected only by Playwright and is never shipped to the application.

The idle regression waits for the actual 300-tick cutoff instead of assuming that software-rendered Chromium always delivers 60 FPS within 5.4 seconds. It then verifies zero additional draws. This is a scheduling-independent idle assertion, not an FPS claim.

### Final results

- **30/30 automated checks passed**, including the original-site comparison run. Full results: `screenshots/local/fluid-cursor/results.json`.
- All eight routes have independent desktop/mobile screenshots. Desktop checks found one cursor canvas/context per route; client navigation retains that same context. Mobile checks found one hidden cursor element with **zero WebGL contexts/draws**.
- **8/8 unique compiled shaders match** the original after whitespace normalization (one vertex + seven fragments).
- Context loss/restoration, StrictMode unmount/remount, hidden-page/idle zero-draw assertions, DPR capping, unsupported WebGL and preference changes passed.
- Additional native mobile CDP touch-drag check: `/about` scrolled from **0 → 235px** with the cursor disabled and normal input intact. Evidence: `mobile-native-touch-scroll.{json,png}` in the local evidence directory.
- `npm run build` **passes**, with no bundle-size warning. No production layout, GSAP or global CSS changes were needed.

Physical-device GPU performance and whole-site pixel parity remain explicitly unclaimed; see the differences/limits above.
