import { q, prefersReducedMotion } from './gsapConfig'

/** Footer credits logo: plays the original Lottie JSON (`data-json`) once it scrolls into view. */
export function initLottie(root) {
  const targets = q(root, '[data-json]')
  if (!targets.length) return () => {}
  let disposed = false
  const players = []
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(async (entry) => {
      if (!entry.isIntersecting) return
      const el = entry.target
      observer.unobserve(el)
      try {
        const { default: lottie } = await import('lottie-web/build/player/lottie_light')
        if (disposed) return
        const anim = lottie.loadAnimation({
          container: el,
          renderer: 'svg',
          loop: false,
          autoplay: !prefersReducedMotion(),
          path: el.getAttribute('data-json'),
        })
        if (prefersReducedMotion()) anim.addEventListener('DOMLoaded', () => anim.goToAndStop(anim.totalFrames - 1, true))
        players.push(anim)
      } catch (err) {
        console.warn('Lottie failed to load', err)
      }
    })
  }, { rootMargin: '200px' })
  targets.forEach((el) => observer.observe(el))
  return () => {
    disposed = true
    observer.disconnect()
    players.forEach((a) => a.destroy())
  }
}
