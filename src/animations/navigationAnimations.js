import { gsap, ScrollTrigger, EASE, DURATION, q, prefersReducedMotion } from './gsapConfig'

/** Verified -200% travel; accumulate scroll distance instead of binary direction toggles. */
export function initHeaderHide(root) {
  const header = root.querySelector('[data-header]')
  if (!header || prefersReducedMotion()) return () => {}
  let last = window.scrollY
  let travel = 0
  let height = header.offsetHeight
  const ctx = gsap.context(() => {}, root)
  const move = gsap.quickTo(header, 'yPercent', { duration: 0.4, ease: EASE.out })
  const st = ScrollTrigger.create({
    start: 0, end: 'max',
    onRefresh: () => { height = header.offsetHeight },
    onUpdate: (self) => {
      const y = self.scroll()
      travel = root.querySelector('.modal.menu.show') ? 0 : Math.max(0, Math.min(height * 2, travel + y - last))
      if (y < height) travel = 0
      last = y
      move(height ? -travel / height * 100 : 0)
    },
  })
  return () => { st.kill(); move.tween.kill(); ctx.revert(); gsap.set(header, { clearProps: 'transform' }) }
}

/** Theme is independent of visibility; a menu temporarily adds its own dark theme. */
export function initHeaderTheme(root) {
  const header = root.querySelector('[data-header]')
  if (!header) return () => {}
  const original = header.className
  let theme = original.match(/theme_on-(light|color|dark)/)?.[1] || 'light'
  const apply = () => {
    header.classList.remove('theme_on-light', 'theme_on-color', 'theme_on-dark')
    header.classList.add(`theme_on-${root.querySelector('.modal.menu.show') ? 'dark' : theme}`)
  }
  const triggers = q(root, 'section[data-bg],footer[data-bg]').map((sec) => ScrollTrigger.create({
    trigger: sec, start: () => `top ${header.offsetHeight / 2}px`, end: () => `bottom ${header.offsetHeight / 2}px`,
    onToggle: (self) => { if (self.isActive) { theme = sec.dataset.bg; apply() } },
  }))
  const menu = root.querySelector('[data-modal-menu]')
  const observer = new MutationObserver(apply)
  if (menu) observer.observe(menu, { attributes: true, attributeFilter: ['class'] })
  apply()
  return () => { triggers.forEach((st) => st.kill()); observer.disconnect(); header.className = original }
}

/** Observe React's show class. React remains the only owner of menu/CTA open state. */
export function initMenuModal(root) {
  const disposers = []
  q(root, '[data-modal-menu],[data-modal-cta]').forEach((modal) => {
    const ctx = gsap.context(() => {}, modal)
    let animation
    let previousFocus
    let open = modal.classList.contains('show')
    modal.setAttribute('role', 'dialog')
    modal.setAttribute('aria-modal', 'true')
    modal.setAttribute('aria-label', modal.hasAttribute('data-modal-menu') ? 'Navigation' : 'Contact form')
    modal.setAttribute('aria-hidden', String(!open))
    const update = () => {
      const next = modal.classList.contains('show')
      if (next === open) return
      open = next
      animation?.kill()
      modal.setAttribute('aria-hidden', String(!open))
      modal.inert = !open
      const button = root.querySelector('[data-modal-menu-btn]')
      if (modal.hasAttribute('data-modal-menu')) button?.setAttribute('aria-expanded', String(open))
      ctx.add(() => {
        if (open) {
          previousFocus = document.activeElement
          gsap.set(modal, { display: 'block', pointerEvents: 'auto' })
          animation = gsap.fromTo(modal, { opacity: 0 }, {
            opacity: 1, duration: prefersReducedMotion() ? 0 : DURATION.base,
            delay: prefersReducedMotion() ? 0 : 0.1, ease: EASE.out,
            onComplete: () => modal.querySelector('a,input,button')?.focus({ preventScroll: true }),
          })
        } else {
          previousFocus?.isConnected && previousFocus.focus({ preventScroll: true })
          animation = gsap.to(modal, {
            opacity: 0, pointerEvents: 'none', duration: prefersReducedMotion() ? 0 : DURATION.base,
            ease: 'power3.in', onComplete: () => gsap.set(modal, { clearProps: 'display,opacity,pointerEvents' }),
          })
        }
      })
    }
    const key = (event) => {
      if (!open || event.key !== 'Tab') return
      const items = q(modal, 'a[href],button,input,select,textarea,[tabindex="0"]').filter((el) => el.getClientRects().length && !el.disabled)
      const first = items[0], last = items.at(-1)
      if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { event.preventDefault(); first?.focus() }
    }
    const observer = new MutationObserver(update)
    observer.observe(modal, { attributes: true, attributeFilter: ['class'] })
    document.addEventListener('keydown', key)
    disposers.push(() => { observer.disconnect(); document.removeEventListener('keydown', key); animation?.kill(); ctx.revert(); modal.inert = false })
  })
  return () => disposers.forEach((fn) => fn())
}
