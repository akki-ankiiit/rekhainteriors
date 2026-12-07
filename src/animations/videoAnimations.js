import { q, registerTrigger, killTriggersWithPrefix, prefersReducedMotion } from './gsapConfig'
import { lockScroll } from './smoothScroll'

/** Use the original trigger's movie URL; the empty modal video is filled only on demand. */
export function initVideoModal(root) {
  const modal = root.querySelector('[data-modal-video]')
  const video = modal?.querySelector('video')
  if (!video) return () => {}
  let release, focus
  const close = () => {
    video.pause(); modal.style.display = 'none'; video.controls = false
    release?.(); release = null
    focus?.isConnected && focus.focus({ preventScroll: true })
  }
  const click = (event) => {
    const trigger = event.target.closest('[data-modal-video-btn]')
    if (trigger) {
      event.preventDefault(); focus = document.activeElement
      if (!release) release = lockScroll()
      modal.style.display = 'block'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true')
      video.src = trigger.dataset.modalVideoBtn; video.controls = true
      video.play().catch(() => {}); modal.querySelector('a')?.focus({ preventScroll: true })
    } else if (event.target.closest('[data-modal-close]')?.closest('[data-modal-video]') === modal) { event.preventDefault(); close() }
  }
  const key = (event) => { if (release && event.key === 'Escape') close() }
  root.addEventListener('click', click); document.addEventListener('keydown', key)
  return () => {
    close(); video.removeAttribute('src'); root.removeEventListener('click', click); document.removeEventListener('keydown', key)
    modal.style.removeProperty('display')
  }
}

/**
 * Background videos: all original <video> are muted, loop, playsinline, preload=auto,
 * and play only while on screen. [data-video-playpause] wrappers carry that behavior.
 */
export function initVideoBackgrounds(root) {
  const videos = q(root, 'video')
  if (!videos.length) return () => {}
  const reduce = prefersReducedMotion()
  videos.forEach((v) => {
    v.muted = true
    v.loop = v.loop || !v.closest('[data-modal-video]')
    v.playsInline = true
    if (reduce) v.pause()
  })
  if (reduce) return () => {}
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      }),
    { rootMargin: '10% 0px' },
  )
  videos.forEach((v) => io.observe(v))
  return () => io.disconnect()
}

/**
 * Optional source-MP4 scrub controller for external consumers. The page initializer uses
 * activeFrameAnimations.js and the original .af samples instead; this helper is not mounted
 * on top of that decoder. MP4 seeking is not frame-identical to the original ActiveFrame clip.
 */
export function initScrubVideo(videoEl, triggerEl, { prefix = 'scrub', start = 'top bottom', end = 'bottom top' } = {}) {
  if (!videoEl || prefersReducedMotion()) return () => {}
  const key = `${prefix}:${triggerEl?.className || ''}:${videoEl.currentSrc || videoEl.src}`
  videoEl.pause()
  let duration = videoEl.duration
  const setDur = () => (duration = videoEl.duration)
  videoEl.addEventListener('loadedmetadata', setDur)
  registerTrigger(key, {
    trigger: triggerEl || videoEl,
    start,
    end,
    scrub: 0.3,
    onUpdate: (self) => {
      if (!duration || !Number.isFinite(duration)) return
      const t = self.progress * duration
      if (Math.abs(videoEl.currentTime - t) > 0.03) videoEl.currentTime = t
    },
  })
  return () => {
    videoEl.removeEventListener('loadedmetadata', setDur)
    killTriggersWithPrefix(key)
  }
}
