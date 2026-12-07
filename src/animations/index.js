import { gsap, prefersReducedMotion } from './gsapConfig'
import { initTextReveals, initHoverText } from './textAnimations'
import { initSlideReveals, initParallax } from './imageAnimations'
import { initSectionParallax, initRefreshTriggers, initTabs } from './scrollAnimations'
import { initVideoModal } from './videoAnimations'
import { initHeaderHide, initHeaderTheme, initMenuModal } from './navigationAnimations'
import { initGallery } from './galleryAnimations'
import { initSliders } from './sliderAnimations'
import { initActiveFrames } from './activeFrameAnimations'
import { initLottie } from './lottieAnimations'
import { initProjectHovers, initFloatingTips, initTipModals, initStickySections, initAccordions } from './interactionAnimations'

export * from './gsapConfig'
export * from './smoothScroll'
export * from './textAnimations'
export * from './imageAnimations'
export * from './scrollAnimations'
export * from './videoAnimations'
export * from './navigationAnimations'
export * from './pageTransitions'
export * from './galleryAnimations'
export * from './sliderAnimations'
export * from './interactionAnimations'
export * from './activeFrameAnimations'

/** Mount all page motion under `root`. Returns a cleanup. Call after route content renders. */
export function initPageMotion(root) {
  const media = gsap.matchMedia()
  media.add({
    desktop: '(min-width: 992px)', mobile: '(max-width: 991px)',
    reduced: '(prefers-reduced-motion: reduce)', fine: '(hover: hover) and (pointer: fine)',
  }, () => {
    if (prefersReducedMotion()) {
      gsap.set(root.querySelectorAll('[data-marquee-css="track"]'), { animation: 'none' })
      gsap.set(root.querySelectorAll('[hover-img-card] [hover="img"]'), { transition: 'none', transform: 'none' })
    }
    const mods = [initTextReveals, initHoverText, initSlideReveals, initParallax, initSectionParallax,
      initRefreshTriggers, initTabs, initHeaderHide, initHeaderTheme, initMenuModal, initGallery,
      initStickySections, initSliders, initProjectHovers, initFloatingTips, initTipModals, initAccordions, initVideoModal, initActiveFrames, initLottie]
    const cleanups = mods.map((init) => init(root))
    return () => cleanups.reverse().forEach((cleanup) => cleanup?.())
  }, root)
  return () => media.revert()
}

export { prefersReducedMotion }
