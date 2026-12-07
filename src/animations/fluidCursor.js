import {
  WebGLRenderer, WebGLRenderTarget, HalfFloatType, RGBAFormat, RGFormat, RedFormat,
  LinearFilter, NearestFilter, Camera, BufferGeometry, Float32BufferAttribute, Mesh,
  RawShaderMaterial, GLSL3, NoBlending, Vector2, Vector3, Vector4, DataTexture, Texture,
} from 'three'
import {
  vertexShader, fragmentPreamble, splatShader, divergenceShader, clearShader,
  pressureShader, gradientShader, advectionShader, displayShader,
} from './fluidCursorShaders'

// Measured original values, not generic fluid-demo defaults.
export const FLUID_CONFIG = Object.freeze({
  simulationSize: 128, densitySize: 512, pressureIterations: 3,
  densityDissipation: 0.98, velocityDissipation: 1, pressureDecay: 0.5,
  radius: 0.005, force: 5, dt: 0.016, intensity: 0.03, maskIntensity: 3,
  color: [249 / 255, 244 / 255, 238 / 255], maxDpr: 2, idleFrames: 300,
})

/** Owns one canvas, seven materials, seven half-float render targets and one rAF. */
export function createFluidCursor(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false, stencil: false })
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) throw new Error('Fluid cursor requires renderable half-float WebGL2 textures')
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: false, premultipliedAlpha: true, depth: false, stencil: false })
  renderer.setClearColor(0, 0)
  renderer.info.autoReset = false
  const c = FLUID_CONFIG
  const targets = []
  const materials = []
  const target = (size, format, filter) => {
    const result = new WebGLRenderTarget(size, size, { type: HalfFloatType, format, minFilter: filter, magFilter: filter, depthBuffer: false, stencilBuffer: false })
    targets.push(result)
    return result
  }
  const pair = (...args) => ({ read: target(...args), write: target(...args), swap() { [this.read, this.write] = [this.write, this.read] } })
  const density = pair(c.densitySize, RGBAFormat, LinearFilter)
  const velocity = pair(c.simulationSize, RGFormat, LinearFilter)
  const pressure = pair(c.simulationSize, RedFormat, NearestFilter)
  const divergence = target(c.simulationSize, RedFormat, NearestFilter)
  const texelSize = { value: new Vector2(1 / c.simulationSize, 1 / c.simulationSize) }
  const material = (shader, uniforms) => {
    const result = new RawShaderMaterial({
      glslVersion: GLSL3, vertexShader, fragmentShader: fragmentPreamble + shader,
      uniforms: { texelSize, ...uniforms }, blending: NoBlending, depthTest: false, depthWrite: false,
    })
    materials.push(result)
    return result
  }
  const emptyMask = new DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1)
  emptyMask.needsUpdate = true
  const splat = material(splatShader, {
    uTarget: { value: null }, uAspect: { value: 1 }, uColor: { value: new Vector3() },
    uPoint: { value: new Vector2() }, uRadius: { value: c.radius },
  })
  const advect = material(advectionShader, { uVelocity: { value: null }, uSource: { value: null }, uDt: { value: c.dt }, uDissipation: { value: 1 } })
  const diverge = material(divergenceShader, { uVelocity: { value: null } })
  const clear = material(clearShader, { uTexture: { value: null }, uValue: { value: c.pressureDecay } })
  const solve = material(pressureShader, { uPressure: { value: null }, uDivergence: { value: divergence.texture } })
  const subtract = material(gradientShader, { uPressure: { value: null }, uVelocity: { value: null } })
  const display = material(displayShader, {
    uDensity: { value: null }, uColor: { value: new Vector3(...c.color) }, uIntensity: { value: c.intensity },
    uMask: { value: emptyMask }, uMaskRect: { value: new Vector4(-2, -2, 1, 1) },
    uMaskIntensity: { value: c.maskIntensity }, uMaskOpacity: { value: 1 },
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  const mesh = new Mesh(geometry, display)
  mesh.frustumCulled = false
  const camera = new Camera()
  const points = []
  let frame = 0, disposed = false, suspended = false, idle = c.idleFrames
  let lastTick = -Infinity, previous = null, resizePending = true
  let width = window.innerWidth, height = window.innerHeight
  let maskElement = null, maskTexture = null, maskImage = null, maskGeneration = 0, maskAncestors = []
  let maskVisible = false, maskDirty = true
  const stats = { frames: 0, draws: 0, splats: 0 }
  const draw = (shader, output) => {
    mesh.material = shader
    renderer.setRenderTarget(output)
    renderer.render(mesh, camera)
    stats.draws++
  }
  const clearSurface = () => {
    renderer.setRenderTarget(null)
    renderer.clear()
  }
  // Explicit zero initialization also makes context restoration deterministic.
  targets.forEach((output) => { renderer.setRenderTarget(output); renderer.clear() })
  renderer.setRenderTarget(null)

  const maskObserver = new IntersectionObserver(([entry]) => { maskVisible = entry.isIntersecting })
  const discardMask = () => {
    maskGeneration++
    maskObserver.disconnect()
    if (maskImage) { maskImage.onload = null; maskImage.onerror = null; maskImage.src = '' }
    maskImage = null
    maskTexture?.dispose(); maskTexture = null
    display.uniforms.uMask.value = emptyMask
    display.uniforms.uMaskRect.value.set(-2, -2, 1, 1)
  }
  const updateMask = () => {
    if (maskDirty) {
      const loading = document.querySelector('[data-preloader]')
      const next = loading && loading.style.display !== 'none' ? null : document.querySelector('[data-fluid-mask] svg')
      maskDirty = false
      // A fine-pointer window can start below the desktop-logo breakpoint.
      // Retry that same SVG when resize makes it measurable, without duplicating
      // an already loaded/pending mask texture.
      if (next !== maskElement || (next && !maskTexture && !maskImage)) {
        discardMask(); maskElement = next; maskVisible = false; maskAncestors = []
        if (next) {
          maskObserver.observe(next)
          for (let element = next.parentElement; element; element = element.parentElement) maskAncestors.push(element)
          const rect = next.getBoundingClientRect()
          if (rect.width > 0 && rect.height > 0) {
            const svg = next.cloneNode(true)
            const size = Math.min(4096, renderer.capabilities.maxTextureSize)
            svg.removeAttribute('style')
            svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
            svg.setAttribute('width', size)
            svg.setAttribute('height', Math.max(1, Math.round(size * rect.height / rect.width)))
            svg.querySelectorAll('[fill]').forEach((node) => node.setAttribute('fill', '#fff'))
            const generation = maskGeneration
            maskImage = new Image()
            maskImage.onload = () => {
              if (disposed || generation !== maskGeneration) return
              maskTexture = new Texture(maskImage)
              maskTexture.anisotropy = renderer.capabilities.getMaxAnisotropy()
              maskTexture.needsUpdate = true
              display.uniforms.uMask.value = maskTexture
            }
            maskImage.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))
          }
        }
      }
    }
    if (!maskElement?.isConnected || !maskVisible || !maskTexture) {
      display.uniforms.uMaskRect.value.set(-2, -2, 1, 1)
      return
    }
    // Batch all DOM reads before the simulation/render writes. No layout mutation.
    const rect = maskElement.getBoundingClientRect()
    let opacity = 1
    maskAncestors.forEach((element) => { opacity *= Number.parseFloat(getComputedStyle(element).opacity) })
    display.uniforms.uMaskOpacity.value = opacity ** 4
    display.uniforms.uMaskRect.value.set(rect.left / width, 1 - rect.bottom / height, rect.width / width, rect.height / height)
  }

  const resize = () => {
    width = Math.max(1, window.innerWidth); height = Math.max(1, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, c.maxDpr))
    renderer.setSize(width, height, false)
    splat.uniforms.uAspect.value = width / height
    resizePending = false
  }
  resize()
  const step = () => {
    updateMask()
    points.splice(0).forEach(({ x, y, dx, dy }) => {
      splat.uniforms.uPoint.value.set(x, y)
      splat.uniforms.uColor.value.set(dx, dy, 1)
      splat.uniforms.uTarget.value = velocity.read.texture
      draw(splat, velocity.write); velocity.swap()
      splat.uniforms.uTarget.value = density.read.texture
      draw(splat, density.write); density.swap()
      stats.splats++
    })
    diverge.uniforms.uVelocity.value = velocity.read.texture
    draw(diverge, divergence)
    clear.uniforms.uTexture.value = pressure.read.texture
    draw(clear, pressure.write); pressure.swap()
    for (let i = 0; i < c.pressureIterations; i++) {
      solve.uniforms.uPressure.value = pressure.read.texture
      draw(solve, pressure.write); pressure.swap()
    }
    subtract.uniforms.uPressure.value = pressure.read.texture
    subtract.uniforms.uVelocity.value = velocity.read.texture
    draw(subtract, velocity.write); velocity.swap()
    advect.uniforms.uVelocity.value = velocity.read.texture
    advect.uniforms.uSource.value = velocity.read.texture
    advect.uniforms.uDissipation.value = c.velocityDissipation
    draw(advect, velocity.write); velocity.swap()
    advect.uniforms.uVelocity.value = velocity.read.texture
    advect.uniforms.uSource.value = density.read.texture
    advect.uniforms.uDissipation.value = c.densityDissipation
    draw(advect, density.write); density.swap()
    display.uniforms.uDensity.value = density.read.texture
    draw(display, null)
    stats.frames++
  }
  const tick = (time) => {
    frame = 0
    if (disposed || suspended || document.hidden) return
    // Original fixed dt / .98 per-frame decay, at a consistent 60Hz across displays.
    if (time - lastTick >= 1000 / 60 - 0.5) {
      lastTick = time
      if (resizePending) resize()
      step()
      idle++
    }
    if (idle <= c.idleFrames) frame = requestAnimationFrame(tick)
    else { clearSurface(); canvas.dataset.fluidState = 'idle' }
  }
  const wake = () => {
    if (disposed || suspended || document.hidden || frame || idle > c.idleFrames) return
    canvas.dataset.fluidState = 'running'
    frame = requestAnimationFrame(tick)
  }
  const pointer = (event) => {
    if (event.pointerType === 'touch' || document.hidden || suspended) return
    const { clientX: x, clientY: y } = event
    if (previous && (previous.x !== x || previous.y !== y)) {
      points.push({ x: x / width, y: 1 - y / height, dx: (x - previous.x) * c.force, dy: (previous.y - y) * c.force })
      // Bounded work if input arrives faster than the GPU; ordinary events are unfiltered.
      if (points.length > 32) points.shift()
      idle = 0
      wake()
    }
    previous = { x, y }
  }
  const leave = () => { previous = null }
  const onResize = () => {
    resizePending = true; previous = null; maskDirty = true
    if (!frame && !suspended && !document.hidden) { resize(); clearSurface() }
  }
  const visibility = () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; previous = null; points.length = 0 }
    else { lastTick = -Infinity; wake() }
  }
  // Only changes that can replace the route/footer mask invalidate its lookup.
  const routeObserver = new MutationObserver(() => { maskDirty = true })
  const wrapper = canvas.closest('[data-barba="wrapper"]')
  if (wrapper) routeObserver.observe(wrapper, { childList: true, subtree: true })
  const loader = document.querySelector('[data-preloader]')
  const loaderObserver = new MutationObserver(() => { maskDirty = true })
  if (loader) loaderObserver.observe(loader, { attributes: true, attributeFilter: ['style'] })
  window.addEventListener('pointermove', pointer, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  document.documentElement.addEventListener('mouseleave', leave)
  document.addEventListener('visibilitychange', visibility)
  canvas.dataset.fluidState = 'idle'
  canvas.style.removeProperty('display')

  return {
    stats,
    suspend() { suspended = true; cancelAnimationFrame(frame); frame = 0; previous = null; points.length = 0 },
    dispose() {
      if (disposed) return
      disposed = true
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('resize', onResize)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.removeEventListener('visibilitychange', visibility)
      routeObserver.disconnect(); loaderObserver.disconnect(); discardMask()
      targets.forEach((output) => output.dispose())
      materials.forEach((shader) => shader.dispose())
      geometry.dispose(); emptyMask.dispose(); renderer.dispose()
      canvas.style.display = 'none'
    },
  }
}
