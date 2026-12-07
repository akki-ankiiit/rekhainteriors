import { gsap, EASE, DURATION, prefersReducedMotion, ScrollTrigger } from './gsapConfig'
import { lockScroll, scrollToTop } from './smoothScroll'

let current
let unlock
let settle

export function cancelTransition() {
  current?.kill(); current = null
  unlock?.(); unlock = null
  settle?.(false); settle = null
}

/** Verified Barba leave: page scale 1 → .75 / opacity 1 → 0 in ~1.15s. No overlay. */
export function leave({ container } = {}) {
  cancelTransition()
  if (!container || prefersReducedMotion()) return Promise.resolve(true)
  unlock = lockScroll()
  return new Promise((resolve) => {
    settle = resolve
    current = gsap.to(container, {
      scale: 0.75, opacity: 0, duration: 1.15, ease: EASE.inOut,
      onComplete: () => { settle = null; resolve(true) },
    })
  })
}

export function enter({ container, resetScroll = true } = {}) {
  cancelTransition()
  if (resetScroll) scrollToTop(true)
  if (container) gsap.set(container, { clearProps: 'transform,opacity' })
  ScrollTrigger.refresh()
  return Promise.resolve()
}

// Counter keyframes [seconds after the counter starts, percent], measured on the original (desktop 1440).
const COUNT = [[0, 0], [0.03, 3], [0.28, 22], [0.53, 37], [0.78, 46], [1.03, 52], [1.28, 55], [1.53, 58], [1.78, 67], [2.03, 79], [2.29, 88], [2.56, 96], [2.81, 99], [3.06, 100]]

/**
 * First-load preloader. Timings (seconds from the moment the scripted sequence starts) were captured
 * frame by frame on the original at 1440x900: logo fade-in, counter, logo/word moves, image clip
 * reveal, return, then the page scaling 0.5 -> 1 and the overlay hiding at 7.0s.
 * Targets for the moves come from the placeholder cells already in the markup (p1/p2/p3).
 * Not captured: mobile timings (the same sequence is used, unverified) and exact easing curves
 * (inOut is used for moves). Cancellable; never mounted during client-side navigation.
 */
export function runPreloader({ preloader, percentEl, onComplete } = {}) {
  if (!preloader) { onComplete?.(); return () => {} }
  const ctx = gsap.context(() => {}, preloader)
  const main = document.querySelector('main[data-barba="container"]')
  let disposed = false
  const release = lockScroll()
  const resetMain = () => main && gsap.set(main, { clearProps: 'transform,transformOrigin,clipPath,position,zIndex' })
  const finish = () => {
    if (disposed) return
    resetMain()
    gsap.set(preloader, { display: 'none' })
    release(); onComplete?.()
  }
  ctx.add(() => {
    if (prefersReducedMotion()) { finish(); return }
    const $ = (sel) => preloader.querySelector(sel)
    const words = [1, 2, 3, 4].map((n) => $(`.new-preloader_title_w${n}`))
    const logo = $('[data-preloader-logo]'), box = $('.new-preloader_img'), img = $('.new-preloader_img img')
    const loader = $('.new-preloader_loader')
    gsap.set(preloader, { display: 'block', opacity: 1 })
    gsap.set(preloader.querySelectorAll('[data-prevent-flicker]'), { visibility: 'visible' })
    const rect = (el) => el?.getBoundingClientRect()
    const p1 = rect($('.new-preloader_title-p1')), logoP1 = rect($('.new-preloader_logo_p1')), logoP2 = rect($('.new-preloader_logo_p2'))
    const own = words.map(rect), logoOwn = rect(logo)
    const cellTop = [$('.new-preloader_title-p3_c1'), $('.new-preloader_title-p3_c2'), $('.new-preloader_title-p3_c3'), $('.new-preloader_title-p3_c4')].map((c) => rect(c)?.top)
    // The p3 cells are zero-height lines: word 1 centres on its line, word 3 sits above, word 4 below.
    const place = [(t, h) => t - h / 2, (t) => t, (t, h) => t - h, (t) => t]
    const dy = words.map((_, i) => (cellTop[i] != null && own[i] ? place[i](cellTop[i], own[i].height) - own[i].top : 0))
    // On narrow layouts the second word also shifts to its p3 cell horizontally (0 on desktop).
    const dx2 = rect($('.new-preloader_title-p3_c2')) && own[1] ? rect($('.new-preloader_title-p3_c2')).left - own[1].left : 0
    const startX = words.map((_, i) => (p1 ? p1.left + own.slice(0, i).reduce((w, r) => w + r.width, 0) - own[i].left : 0))
    const ease = 'power2.inOut'
    const tl = gsap.timeline({ onComplete: finish, defaults: { ease } })
    const T = (n, v, at) => tl.to(n, v, n === main || at < 1 ? at : at + 0.1) // +0.1s: measured offset vs the original's start marker
    // initial states
    words.forEach((w, i) => gsap.set(w, { x: startX[i], display: 'inline-block' }))
    const lx0 = logoP1 ? logoP1.left - logoOwn.left : 0, ly0 = logoP1 ? logoP1.top - logoOwn.top : 0
    const ly1 = logoP2 ? logoP2.top - logoOwn.top : 0
    const sc0 = logoP1 ? Math.max(1, logoP1.height / logoOwn.height) : 1
    gsap.set(logo, { x: lx0, y: ly0 + 22, scale: sc0, transformOrigin: '0 0', opacity: 0 })
    gsap.set(box, { clipPath: 'inset(50% 0%)' }); gsap.set(img, { scale: 1.2 })
    if (main) gsap.set(main, { scale: 0.5, transformOrigin: '50% 50vh', position: 'relative', zIndex: 11001, clipPath: 'inset(0px 0px calc(100% - 100vh) 0px)', visibility: 'hidden' })
    gsap.set(loader, { '--progress': 0 })
    // logo in
    T(logo, { y: ly0, opacity: 1, duration: 0.94, ease: EASE.out }, 0)
    // counter and loader
    const state = { value: 0 }
    const count = gsap.timeline()
    COUNT.slice(1).forEach(([t, v], i) => count.to(state, { value: v, duration: t - COUNT[i][0], ease: 'none' }))
    count.eventCallback('onUpdate', () => {
      if (percentEl) percentEl.textContent = `${String(Math.round(state.value)).padStart(2, '0')}%`
      loader?.style.setProperty('--progress', state.value / 100)
    })
    tl.add(count, 1.196)
    // logo flies to the header, then across
    T(logo, { x: lx0, y: ly1, scale: 1, duration: 1.19 }, 1.196)
    T(logo, { x: 0, duration: 1.03 }, 2.873)
    // words slide into their columns
    ;[[1.374, 1.065], [1.507, 1.0], [1.656, 0.9], [1.857, 0.75]].forEach(([at, d], i) => T(words[i], { x: 0, duration: d }, at))
    // spread, image reveal, return
    T(words[0], { y: dy[0], duration: 0.7 }, 3.057)
    if (Math.abs(dx2) > 1) T(words[1], { x: dx2, duration: 0.7 }, 3.057)
    T(words[2], { y: dy[2], duration: 0.95 }, 2.923)
    T(words[3], { y: dy[3], duration: 0.94 }, 2.939)
    T(box, { clipPath: 'inset(0% 0%)', duration: 0.92 }, 3.0); T(img, { scale: 1, duration: 0.92 }, 3.0)
    T(words[2], { y: 0, duration: 0.89 }, 4.522); T(words[3], { y: 0, duration: 0.94 }, 4.522); T(words[0], { y: 0, duration: 0.69 }, 4.64)
    if (Math.abs(dx2) > 1) T(words[1], { x: 0, duration: 0.69 }, 4.64)
    T(box, { clipPath: 'inset(50% 0%)', duration: 0.55 }, 4.6); T(img, { scale: 1.2, duration: 0.55 }, 4.6)
    // page scales in over the overlay, overlay hides abruptly at 7.0s
    if (main) {
      tl.set(main, { visibility: 'visible' }, 5.21)
      T(main, { scale: 1, duration: 1.806 }, 5.21)
    }
    tl.set({}, {}, 7.016)
  })
  return () => { disposed = true; release(); ctx.revert(); resetMain() }
}
