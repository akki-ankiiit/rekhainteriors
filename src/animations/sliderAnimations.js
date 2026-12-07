import { gsap, EASE, DURATION, MQ, q, prefersReducedMotion } from './gsapConfig'

/** Existing stacked image galleries and construction carousels; no autoplay was verified. */
export function initSliders(root) {
  const ctx = gsap.context(() => {}, root)
  const cleanups = []
  q(root, '[data-slider=""],[data-carousel]').forEach((container) => {
    const carousel = container.hasAttribute('data-carousel')
    const slides = q(container, carousel ? '.swiper-slide' : '[data-slider="slide"]')
    const track = carousel && container.querySelector('.swiper-wrapper')
    let index = 0, start
    const show = (to, initial = false) => ctx.add(() => {
      index = (to + slides.length) % slides.length
      if (!slides.length) return
      if (carousel) {
        const offset = slides[index].offsetLeft - slides[0].offsetLeft
        gsap.to(track, { x: -offset, duration: initial || prefersReducedMotion() ? 0 : DURATION.base, ease: EASE.out, overwrite: true })
      } else slides.forEach((slide, i) => {
        gsap.set(slide, { opacity: i === index ? 1 : 0, visibility: i === index ? 'visible' : 'hidden', zIndex: i === index ? 2 : 1 })
        if (i === index && !initial && !prefersReducedMotion()) gsap.fromTo(slide, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0%)', duration: DURATION.slow, ease: EASE.inOut, overwrite: true })
      })
      const current = container.querySelector('[data-slider="current"]'), total = container.querySelector('[data-slider="total"]'), progress = container.querySelector('[data-slider="progress"]')
      if (current) current.textContent = String(index + 1)
      if (total) total.textContent = String(slides.length)
      if (progress) gsap.set(progress, { xPercent: (index + 1) / slides.length * 100 - 100 })
    })
    if (!slides.length) return
    show(0, true)
    // Measured on the original: slides start 72px right at 1440 (45.27px at 390) and fade/slide in
    // over 1.2s when the carousel reaches 92% of the viewport.
    if (carousel && !prefersReducedMotion()) {
      const fromX = innerWidth * (matchMedia(MQ.desktop).matches ? 0.05 : 0.11607)
      ctx.add(() => gsap.fromTo(slides, { x: fromX, opacity: 0 }, {
        x: 0, opacity: 1, duration: DURATION.slow, ease: EASE.out,
        scrollTrigger: { trigger: container, start: 'top 92%', once: true },
      }))
    }
    q(container, '[data-slider="prev"],[data-slider="next"]').forEach((button) => {
      button.setAttribute('role', 'button'); button.tabIndex = 0
      button.setAttribute('aria-label', button.dataset.slider === 'next' ? 'Next image' : 'Previous image')
      const click = (event) => { event.preventDefault(); show(index + (button.dataset.slider === 'next' ? 1 : -1)) }
      const key = (event) => { if (event.key === 'Enter' || event.key === ' ') click(event) }
      button.addEventListener('click', click); button.addEventListener('keydown', key)
      cleanups.push(() => { button.removeEventListener('click', click); button.removeEventListener('keydown', key) })
    })
    const down = (event) => { start = event.clientX }
    const up = (event) => { if (start != null && Math.abs(event.clientX - start) > 50) show(index + (event.clientX < start ? 1 : -1)); start = null }
    container.addEventListener('pointerdown', down); container.addEventListener('pointerup', up)
    cleanups.push(() => { container.removeEventListener('pointerdown', down); container.removeEventListener('pointerup', up) })
  })
  return () => { cleanups.forEach((fn) => fn()); ctx.revert() }
}
