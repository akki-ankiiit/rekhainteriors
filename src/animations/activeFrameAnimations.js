import { ScrollTrigger, q, prefersReducedMotion } from './gsapConfig'

/**
 * Original .af container format: H264 samples + JSON manifest + LE uint32 footer.
 * Format verified against https://assets.panacheproperties.com/ActiveFrame.js.
 * No replacement footage, remote runtime, global Promise patches, or static-video substitution.
 */
export function initActiveFrames(root) {
  // Original mobile CSS hides these desktop canvas wrappers and displays the
  // original project-card photographs. Do not insert an unrelated movie there.
  if (prefersReducedMotion() || window.matchMedia('(max-width: 991px)').matches) return () => {}
  const cleanups = []
  q(root, '[data-activeframe="w"]').forEach((wrap) => {
    const canvas = wrap.querySelector('canvas')
    const url = wrap.dataset.activeframeH264
    if (!canvas || !url) return
    let disposed = false, decoder, manifest, data, config, desired = 0, requested = -1, visible = false, fallbackVideo
    const abort = new AbortController()
    const context = canvas.getContext('2d', { alpha: false })
    const fallback = () => {
      if (disposed || fallbackVideo) return
      // The same project's original source movie remains moving on browsers
      // without WebCodecs. This is playback, not exact frame-addressed scrubbing.
      const video = document.createElement('video')
      fallbackVideo = video
      video.dataset.activeframeFallback = ''
      video.src = url.replace(/_short_1920_h264\.af$/, '_src.mp4')
      video.className = canvas.className
      video.muted = true; video.loop = true; video.playsInline = true
      video.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none'
      const parent = canvas.parentElement
      if (!parent) { fallbackVideo = null; return }
      parent.insertBefore(video, canvas.nextSibling)
      if (visible) video.play().catch(() => {})
      cleanups.push(() => { video.pause(); video.removeAttribute('src'); video.load(); video.remove(); fallbackVideo = null })
    }
    const draw = (frame) => {
      try {
        if (disposed || !visible || frame.timestamp !== manifest.frames[desired]?.t) return
        const scale = Math.max(canvas.width / frame.displayWidth, canvas.height / frame.displayHeight)
        const width = frame.displayWidth * scale, height = frame.displayHeight * scale
        context.drawImage(frame, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)
        canvas.dataset.activeframeReady = 'true'
        canvas.dataset.activeframeFrame = String(desired)
      } finally { frame.close() }
    }
    const render = () => {
      if (disposed || !visible || !decoder || !manifest || requested === desired) return
      requested = desired
      let key = desired
      while (key > 0 && manifest.frames[key].ty !== 'key') key--
      try {
        decoder.reset(); decoder.configure(config)
        for (let i = key; i <= desired; i++) {
          const frame = manifest.frames[i]
          decoder.decode(new EncodedVideoChunk({ type: frame.ty, timestamp: frame.t, data: new Uint8Array(data, frame.o, frame.l) }))
        }
      } catch { fallback() }
    }
    const load = async () => {
      if (!('VideoDecoder' in window) || !context) { fallback(); return }
      try {
        const response = await fetch(url, { signal: abort.signal })
        if (!response.ok) throw new Error('ActiveFrame asset unavailable')
        data = await response.arrayBuffer()
        if (disposed) return
        const offset = new DataView(data, data.byteLength - 4).getUint32(0, true)
        manifest = JSON.parse(new TextDecoder().decode(new Uint8Array(data, offset, data.byteLength - offset - 4)))
        desired = Math.round(trigger.progress * (manifest.totalFrames - 1))
        const base = { codec: manifest.codec, codedWidth: manifest.width, codedHeight: manifest.height,
          description: Uint8Array.from(atob(manifest.description), (c) => c.charCodeAt(0)), optimizeForLatency: true }
        for (const hardwareAcceleration of ['prefer-hardware', 'prefer-software', 'no-preference']) {
          const support = await VideoDecoder.isConfigSupported({ ...base, hardwareAcceleration })
          if (support.supported) { config = support.config; break }
        }
        if (disposed) return
        if (!config) { fallback(); return }
        decoder = new VideoDecoder({ output: draw, error: fallback })
        decoder.configure(config)
        render()
      } catch (error) { if (error.name !== 'AbortError') fallback() }
    }
    let loading = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !loading) { loading = true; load() }
      if (visible) { requested = -1; render() }
      const video = fallbackVideo
      if (video) visible ? video.play().catch(() => {}) : video.pause()
    }, { rootMargin: '100% 0px' })
    observer.observe(wrap)
    const trigger = ScrollTrigger.create({
      trigger: wrap, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => {
        desired = Math.round(self.progress * Math.max(0, (manifest?.totalFrames || 1) - 1))
        render()
      },
    })
    cleanups.push(() => {
      disposed = true; abort.abort(); observer.disconnect(); trigger?.kill()
      if (decoder && decoder.state !== 'closed') decoder.close()
      canvas.removeAttribute('data-activeframe-ready')
      canvas.removeAttribute('data-activeframe-frame')
      manifest = null; data = null
    })
  })
  return () => { cleanups.reverse().forEach((fn) => fn()) }
}
