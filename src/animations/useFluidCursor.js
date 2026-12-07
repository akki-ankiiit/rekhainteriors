import { useEffect } from 'react'

/** Lazy, persistent React adapter; no renderer/chunk allocation on touch or reduced motion. */
export function useFluidCursor(ref) {
  useEffect(() => {
    const canvas = ref.current
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let engine, disposed = false, generation = 0, lost = false
    const reconcile = async () => {
      const token = ++generation
      engine?.dispose(); engine = null
      canvas.style.display = 'none'
      if (disposed || lost) return
      if (!pointer.matches || reduced.matches) { canvas.dataset.fluidState = 'disabled'; return }
      canvas.dataset.fluidState = 'loading'
      try {
        const { createFluidCursor } = await import('./fluidCursor')
        if (disposed || token !== generation || lost) return
        engine = createFluidCursor(canvas)
      } catch {
        // Optional decoration must never break navigation or leave a visible blank overlay.
        if (!disposed && token === generation) canvas.dataset.fluidState = 'unavailable'
      }
    }
    const contextLost = (event) => {
      event.preventDefault()
      lost = true; generation++
      engine?.suspend()
      canvas.style.display = 'none'
      canvas.dataset.fluidState = 'context-lost'
    }
    const contextRestored = () => { lost = false; reconcile() }
    canvas.addEventListener('webglcontextlost', contextLost)
    canvas.addEventListener('webglcontextrestored', contextRestored)
    pointer.addEventListener('change', reconcile)
    reduced.addEventListener('change', reconcile)
    reconcile()
    return () => {
      disposed = true; generation++
      pointer.removeEventListener('change', reconcile)
      reduced.removeEventListener('change', reconcile)
      canvas.removeEventListener('webglcontextlost', contextLost)
      canvas.removeEventListener('webglcontextrestored', contextRestored)
      engine?.dispose()
      canvas.style.display = 'none'
    }
  }, [ref])
}
