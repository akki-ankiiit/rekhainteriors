import { gsap, ScrollTrigger, EASE, DURATION, q, prefersReducedMotion } from './gsapConfig'
import { lockScroll, scrollTo } from './smoothScroll'

export function initProjectHovers(root) {
  if (prefersReducedMotion() || !window.matchMedia('(min-width: 992px) and (hover: hover)').matches) return () => {}
  const ctx = gsap.context(() => {}, root)
  const cleanups = []
  q(root, '.project-card').forEach((card) => {
    const target = card.querySelector('.project_img') || card.querySelector('.img-w')
    if (!target) return
    const enter = () => ctx.add(() => gsap.to(target, { scale: 1.04, duration: DURATION.slow, ease: EASE.out, overwrite: true }))
    const leave = () => ctx.add(() => gsap.to(target, { scale: 1, duration: DURATION.slow, ease: EASE.out, overwrite: true }))
    card.addEventListener('pointerenter', enter); card.addEventListener('pointerleave', leave)
    cleanups.push(() => { card.removeEventListener('pointerenter', enter); card.removeEventListener('pointerleave', leave) })
  })
  return () => { cleanups.forEach((fn) => fn()); ctx.revert() }
}

/** Pointer following uses existing cursor-tip CSS, with only one write per animation frame. */
export function initFloatingTips(root) {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  let active, frame, point
  const move = (event) => {
    point = event
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = null
      if (!active) return
      active.style.setProperty('--x', `${point.clientX}px`)
      active.style.setProperty('--y', `${point.clientY}px`)
    })
  }
  const over = (event) => {
    const trigger = event.target.closest('[floating-tip-trigger]')
    const next = trigger && q(root, '[floating-tip]').find((tip) => tip.getAttribute('floating-tip') === trigger.getAttribute('floating-tip-trigger'))
    if (active !== next) { active?.classList.remove('is-active'); active = next; active?.classList.add('is-active') }
    move(event)
  }
  root.addEventListener('pointerover', over); root.addEventListener('pointermove', move)
  return () => {
    root.removeEventListener('pointerover', over); root.removeEventListener('pointermove', move)
    cancelAnimationFrame(frame); active?.classList.remove('is-active')
  }
}

export function initTipModals(root) {
  const ctx = gsap.context(() => {}, root)
  let active, release, focus
  const close = () => {
    if (!active) return
    const old = active; active = null
    release?.(); release = null
    old.setAttribute('aria-hidden', 'true')
    old.inert = true
    ctx.add(() => gsap.to(old, { opacity: 0, duration: prefersReducedMotion() ? 0 : DURATION.fast, onComplete: () => gsap.set(old, { display: 'none' }) }))
    focus?.isConnected && focus.focus({ preventScroll: true })
  }
  const click = (event) => {
    const trigger = event.target.closest('[data-modal-tip-btn]')
    if (trigger) {
      const target = q(root, '[data-modal-tip]').find((el) => el.dataset.modalTip === trigger.dataset.modalTipBtn)
      if (!target) return
      event.preventDefault(); close(); focus = trigger
      active = target; release = lockScroll()
      target.inert = false
      target.setAttribute('role', 'dialog'); target.setAttribute('aria-modal', 'true'); target.setAttribute('aria-hidden', 'false')
      ctx.add(() => {
        gsap.killTweensOf(target)
        gsap.set(target, { display: 'block', opacity: 1 })
        gsap.fromTo(target.querySelector('[data-modal-container]'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: prefersReducedMotion() ? 0 : DURATION.base, ease: EASE.out })
      })
      target.querySelector('a')?.focus({ preventScroll: true })
    } else if (active && event.target.closest('[data-modal-close]')?.closest('[data-modal-tip]') === active) { event.preventDefault(); close() }
  }
  const key = (event) => { if (event.key === 'Escape') close() }
  root.addEventListener('click', click); document.addEventListener('keydown', key)
  return () => { release?.(); root.removeEventListener('click', click); document.removeEventListener('keydown', key); ctx.revert() }
}

/** Native sticky geometry is already present in the original CSS; only switch its content. */
export function initStickySections(root) {
  const ctx = gsap.context(() => {}, root)
  const cleanups = []
  const triggers = []
  q(root, '[data-sticky-slider]').forEach((wrap) => {
    if (window.matchMedia('(max-width: 991px)').matches) return
    const slides = q(wrap, '[data-sticky-slide]'), names = q(wrap, '[data-sticky-name]'), markers = q(wrap, '[data-sticky-trigger]')
    let current = -1
    const show = (i) => ctx.add(() => {
      if (i === current) return
      current = i
      slides.forEach((slide, j) => gsap.set(slide, { autoAlpha: i === j ? 1 : 0, pointerEvents: i === j ? 'auto' : 'none' }))
      names.forEach((name, j) => name.classList.toggle('is-active', i === j))
      if (!prefersReducedMotion() && slides[i]) gsap.fromTo(slides[i], { opacity: 0 }, { opacity: 1, duration: DURATION.base, ease: EASE.out, overwrite: true })
    })
    show(0)
    markers.forEach((marker, i) => {
      triggers.push(ScrollTrigger.create({ trigger: marker, start: 'top center', end: 'bottom center', onEnter: () => show(i), onEnterBack: () => show(i) }))
      const click = () => scrollTo(window.scrollY + marker.getBoundingClientRect().top - window.innerHeight / 2 + 1)
      names[i]?.addEventListener('click', click)
      cleanups.push(() => names[i]?.removeEventListener('click', click))
    })
    const progress = wrap.querySelector('.our-values-s_progress')
    if (progress) ctx.add(() => gsap.to(progress, { '--progress': 1, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom bottom', scrub: true } }))
  })
  q(root, '.inside-w').forEach((wrap) => {
    const titles = q(wrap, '.inside-title-cms_list_item'), images = q(wrap, '.inside-img-cms_list_item'), descriptions = q(wrap, '.inside-desc-cms_list_item')
    let current = -1
    const show = (i) => ctx.add(() => {
      if (current === i) return
      current = i
      // Descendants have their own reveal visibility. display, not inherited
      // visibility alone, prevents hidden groups intercepting the active slider.
      images.forEach((image, j) => gsap.set(image, { display: i === j ? 'block' : 'none', autoAlpha: i === j ? 1 : 0 }))
      descriptions.forEach((desc, j) => gsap.set(desc, { display: i === j ? 'block' : 'none', autoAlpha: i === j ? 1 : 0, pointerEvents: i === j ? 'auto' : 'none' }))
      if (!prefersReducedMotion() && images[i]) gsap.fromTo(images[i], { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0%)', duration: DURATION.slow, ease: EASE.inOut, overwrite: true })
    })
    show(0)
    titles.forEach((title, i) => triggers.push(ScrollTrigger.create({ trigger: title, start: 'top center', end: 'bottom center', onEnter: () => show(i), onEnterBack: () => show(i) })))
    q(wrap, '[data-slider=""]').forEach((slider) => {
      const slides = q(slider, '[data-slider="slide"]')
      slides.forEach((slide, i) => ctx.add(() => gsap.set(slide, { autoAlpha: i === 0 ? 1 : 0 })))
    })
  })
  return () => { triggers.forEach((st) => st.kill()); cleanups.forEach((fn) => fn()); ctx.revert() }
}

/** Mobile values use the original accordion markup rather than expensive scroll pinning. */
export function initAccordions(root) {
  const ctx = gsap.context(() => {}, root)
  const cleanups = []
  q(root, '[data-accordion-card=""]').forEach((card) => {
    const button = card.querySelector('.our-values-card'), content = card.querySelector('[data-accordion-card="content"]')
    if (!button || !content) return
    let open = false
    button.setAttribute('role', 'button'); button.tabIndex = 0; button.setAttribute('aria-expanded', 'false')
    // Original: content stays display:flex and its height animates 0 -> auto (measured ~1.2s, ease-out).
    ctx.add(() => gsap.set(content, { display: 'flex', height: 0, overflow: 'hidden' }))
    content.inert = true
    const toggle = () => {
      open = !open
      button.setAttribute('aria-expanded', String(open))
      ctx.add(() => {
        content.inert = !open
        gsap.to(content, {
          height: open ? 'auto' : 0, duration: prefersReducedMotion() ? 0 : DURATION.slow, ease: EASE.out,
          overwrite: true, onComplete: () => ScrollTrigger.refresh(),
        })
        const icon = button.querySelector('[data-ico-plus="v"]')
        if (icon) gsap.to(icon, { rotation: open ? 90 : 0, duration: prefersReducedMotion() ? 0 : DURATION.fast })
      })
    }
    const key = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }
    button.addEventListener('click', toggle); button.addEventListener('keydown', key)
    cleanups.push(() => { button.removeEventListener('click', toggle); button.removeEventListener('keydown', key) })
  })
  return () => { cleanups.forEach((fn) => fn()); ctx.revert() }
}
