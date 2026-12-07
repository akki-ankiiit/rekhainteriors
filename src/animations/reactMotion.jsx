import { useLayoutEffect, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { initPageMotion } from './index'
import { initSmoothScroll, scrollTo, scrollToTop } from './smoothScroll'
import { runPreloader, leave, enter, cancelTransition } from './pageTransitions'

let loaded = false

/** Integration contract from docs/frontend-handoff.md: no page markup or CSS changes. */
export function useSiteMotion(ref) {
  const navigate = useNavigate()
  const location = useLocation()
  useLayoutEffect(() => {
    const root = ref.current
    document.documentElement.classList.add('js-anim')
    let stopSmooth = initSmoothScroll()
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => {
      stopSmooth(); stopSmooth = initSmoothScroll()
      if (query.matches && root.hasAttribute('data-motion-loading')) {
        cancelLoad?.()
        root.querySelector('[data-preloader]')?.style.setProperty('display', 'none')
        ready()
      }
    }
    query.addEventListener('change', change)
    const ready = () => {
      loaded = true
      root.removeAttribute('data-motion-loading')
      window.dispatchEvent(new Event('rekha:motion-ready'))
    }
    let cancelLoad
    if (!loaded) {
      root.setAttribute('data-motion-loading', '')
      cancelLoad = runPreloader({ preloader: root.querySelector('[data-preloader]'), percentEl: root.querySelector('[data-preloader-percent]'), onComplete: ready })
    } else root.querySelector('[data-preloader]')?.style.setProperty('display', 'none')
    return () => {
      cancelLoad?.(); cancelTransition(); stopSmooth()
      query.removeEventListener('change', change)
      root.removeAttribute('data-motion-loading')
      document.documentElement.classList.remove('js-anim')
    }
  }, [ref])

  useEffect(() => {
    const root = ref.current
    let disposed = false, busy = false
    const click = async (event) => {
      const link = event.target.closest('a[href]')
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname || link.closest('[data-modal-cta-btn],[data-modal-menu-btn]')) return
      event.preventDefault(); event.stopPropagation()
      if (busy) return
      busy = true
      const completed = await leave({ container: root.querySelector('[data-barba="container"]') })
      if (!disposed && completed) navigate(url.pathname + url.search + url.hash)
    }
    root.addEventListener('click', click, true)
    return () => { disposed = true; root.removeEventListener('click', click, true); cancelTransition() }
  }, [navigate, ref, location.key])
}

export function usePageMotion(ref, namespace) {
  useLayoutEffect(() => {
    const root = ref.current
    let cleanup, frame, disposed = false
    const setup = () => {
      if (disposed || cleanup) return
      enter({ container: root, resetScroll: false })
      cleanup = initPageMotion(root)
    }
    frame = requestAnimationFrame(() => {
      if (!root.closest('[data-motion-loading]')) setup()
      else window.addEventListener('rekha:motion-ready', setup, { once: true })
    })
    return () => {
      disposed = true; cancelAnimationFrame(frame)
      window.removeEventListener('rekha:motion-ready', setup)
      cleanup?.()
    }
  }, [ref, namespace])
}

export function useMotionScrollRestoration() {
  const { pathname, hash, key } = useLocation()
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    cancelTransition()
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const target = document.getElementById(id)
      if (target) scrollTo(target, { immediate: true, force: true })
      else scrollToTop()
    } else scrollToTop()
    return () => { window.history.scrollRestoration = previous }
  }, [pathname, hash, key])
}
