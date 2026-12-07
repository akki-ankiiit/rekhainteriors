import { gsap, EASE, DURATION, q, prefersReducedMotion } from './gsapConfig'
import { lockScroll } from './smoothScroll'

/** Original in-page gallery: thumbnail expansion, wrap navigation, tap zoom and bounded pan. */
export function initGallery(root) {
  const modal = root.querySelector('[data-lightbox-modal]')
  const image = modal?.querySelector('[data-lightbox-img]')
  const thumbs = q(root, 'img[data-lightbox]')
  if (!image || !thumbs.length) return () => {}
  const ctx = gsap.context(() => {}, modal)
  const listeners = []
  const attributes = []
  let index = 0, open = false, zoomed = false, release, focus, drag, dragged = false
  let bounds = { x: 0, y: 0 }, pan = { x: 0, y: 0 }
  const duration = () => prefersReducedMotion() ? 0 : DURATION.fast
  const listen = (el, type, fn, options) => {
    el.addEventListener(type, fn, options)
    listeners.push(() => el.removeEventListener(type, fn, options))
  }
  const attr = (el, name, value) => {
    attributes.push([el, name, el.getAttribute(name)])
    el.setAttribute(name, value)
  }
  const animate = (target, vars) => ctx.add(() => gsap.to(target, { duration: duration(), ease: EASE.out, overwrite: 'auto', ...vars }))
  let xTo, yTo
  ctx.add(() => {
    xTo = gsap.quickTo(image, 'x', { duration: 0.08, ease: EASE.out })
    yTo = gsap.quickTo(image, 'y', { duration: 0.08, ease: EASE.out })
  })
  attr(modal, 'role', 'dialog')
  attr(modal, 'aria-modal', 'true')
  attr(modal, 'aria-label', 'Project gallery')
  attr(modal, 'aria-hidden', 'true')
  attr(image, 'tabindex', '0')
  attr(image, 'role', 'button')
  const update = () => {
    zoomed = false
    pan = { x: 0, y: 0 }
    const thumb = thumbs[index]
    image.src = thumb.currentSrc || thumb.src
    image.alt = thumb.alt
    image.setAttribute('aria-label', 'Zoom image')
    modal.querySelector('[data-slider="current"]').textContent = String(index + 1).padStart(2, '0')
    modal.querySelector('[data-slider="total"]').textContent = String(thumbs.length).padStart(2, '0')
    const progress = modal.querySelector('[data-slider="progress"]')
    if (progress) progress.style.transform = `translateX(${(index + 1) / thumbs.length * 100 - 100}%)`
    ctx.add(() => gsap.set(image, { x: 0, y: 0, scale: 1, cursor: 'zoom-in', touchAction: 'none' }))
  }
  const go = (to) => {
    if (!open) return
    index = (to + thumbs.length) % thumbs.length
    update()
    ctx.add(() => gsap.fromTo(image, { opacity: 0.3 }, { opacity: 1, duration: duration(), ease: EASE.out }))
  }
  const close = () => {
    if (!open) return
    open = false
    modal.setAttribute('aria-hidden', 'true')
    modal.inert = true
    release?.(); release = null
    animate(modal, { opacity: 0, onComplete: () => {
      gsap.set(modal, { display: 'none' })
      if (focus?.isConnected) focus.focus({ preventScroll: true })
    } })
  }
  const show = (to) => {
    const rect = thumbs[to]?.getBoundingClientRect()
    if (!rect) return
    focus = document.activeElement
    index = to
    if (!open) release = lockScroll()
    open = true
    modal.inert = false
    modal.setAttribute('aria-hidden', 'false')
    update()
    ctx.add(() => {
      gsap.killTweensOf(modal)
      gsap.set(modal, { display: 'block', opacity: 1 })
      const target = image.getBoundingClientRect()
      gsap.fromTo(image, {
        x: rect.left + rect.width / 2 - (target.left + target.width / 2),
        y: rect.top + rect.height / 2 - (target.top + target.height / 2),
        scale: Math.max(0.05, Math.min(1, rect.width / (target.width || 1))), opacity: 0.5,
      }, { x: 0, y: 0, scale: 1, opacity: 1, duration: prefersReducedMotion() ? 0 : 0.6, ease: EASE.out, overwrite: true })
    })
    image.focus({ preventScroll: true })
  }
  const zoom = () => {
    if (!open || dragged) return
    const rect = image.getBoundingClientRect()
    zoomed = !zoomed
    const scale = zoomed ? (window.matchMedia('(max-width: 991px)').matches ? 1.04 : 2.32) : 1
    bounds = { x: Math.max(0, (rect.width * scale - window.innerWidth) / 2), y: Math.max(0, (rect.height * scale - window.innerHeight) / 2) }
    pan = { x: 0, y: 0 }
    image.setAttribute('aria-label', zoomed ? 'Reset image zoom' : 'Zoom image')
    animate(image, { x: 0, y: 0, scale, cursor: zoomed ? 'zoom-out' : 'zoom-in' })
  }
  thumbs.forEach((thumb, i) => {
    attr(thumb, 'tabindex', '0'); attr(thumb, 'role', 'button'); attr(thumb, 'aria-label', `Open gallery image ${i + 1}`)
    listen(thumb, 'click', () => show(i))
    listen(thumb, 'keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); show(i) } })
  })
  q(root, '[data-lightbox-btn]').forEach((button) => listen(button, 'click', (event) => {
    event.preventDefault()
    show(Math.max(0, Math.min(thumbs.length - 1, Number(button.dataset.lightboxBtn) || 0)))
  }))
  q(modal, '[data-slider="prev"],[data-slider="next"],[data-slider="close"]').forEach((button) => {
    attr(button, 'role', 'button'); attr(button, 'tabindex', '0')
    attr(button, 'aria-label', button.dataset.slider === 'close' ? 'Close gallery' : button.dataset.slider === 'next' ? 'Next image' : 'Previous image')
    const action = (event) => { event.preventDefault(); button.dataset.slider === 'close' ? close() : go(index + (button.dataset.slider === 'next' ? 1 : -1)) }
    listen(button, 'click', action)
    listen(button, 'keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') action(event) })
  })
  listen(document, 'keydown', (event) => {
    if (!open) return
    if (event.key === 'Escape') close()
    else if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1) }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1) }
    else if (event.key === 'Tab') {
      const items = [image, ...q(modal, '[data-slider="prev"],[data-slider="next"],[data-slider="close"]')]
      const current = items.indexOf(document.activeElement)
      event.preventDefault(); items[(current + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus()
    }
  })
  listen(image, 'click', zoom)
  listen(image, 'keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); zoom() } })
  listen(image, 'dragstart', (event) => event.preventDefault())
  listen(image, 'pointerdown', (event) => {
    drag = { x: event.clientX, y: event.clientY, pan: { ...pan } }
    dragged = false
    image.setPointerCapture(event.pointerId)
  })
  listen(image, 'pointermove', (event) => {
    if (!drag) return
    const x = event.clientX - drag.x, y = event.clientY - drag.y
    if (Math.abs(x) + Math.abs(y) > 8) dragged = true
    if (!zoomed) return
    pan = { x: Math.max(-bounds.x, Math.min(bounds.x, drag.pan.x + x)), y: Math.max(-bounds.y, Math.min(bounds.y, drag.pan.y + y)) }
    xTo(pan.x); yTo(pan.y)
  })
  listen(image, 'pointerup', (event) => {
    if (drag && !zoomed && Math.abs(event.clientX - drag.x) > 50) go(index + (event.clientX < drag.x ? 1 : -1))
    drag = null
  })
  listen(image, 'pointercancel', () => { drag = null })
  return () => {
    open = false; release?.(); listeners.forEach((fn) => fn()); ctx.revert(); modal.inert = false
    attributes.forEach(([el, name, value]) => value == null ? el.removeAttribute(name) : el.setAttribute(name, value))
    image.removeAttribute('src')
  }
}
