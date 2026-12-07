// Served only by Vite in the isolated Playwright lifecycle fixture, not an app route.
import React from 'react'
import { createRoot } from 'react-dom/client'
import FluidCursor from '../src/components/layout/FluidCursor'

let root
window.mountFluidFixture = () => {
  root = createRoot(document.getElementById('fixture'))
  root.render(<React.StrictMode><FluidCursor /></React.StrictMode>)
}
window.unmountFluidFixture = () => root.unmount()
window.mountFluidFixture()
