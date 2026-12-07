import React, { useRef } from 'react'
import { useFluidCursor } from '../../animations/useFluidCursor'

export default function FluidCursor() {
  const ref = useRef(null)
  useFluidCursor(ref)
  return (
    <canvas ref={ref} className="fluid-cur" data-fluid-cursor="" aria-hidden="true" style={{ display: 'none' }} />
  )
}
