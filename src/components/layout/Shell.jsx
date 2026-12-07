import React, { useRef } from 'react'
import { useSiteMotion } from '../../animations/reactMotion'
import LandscapeCover from './LandscapeCover'
import Preloader from './Preloader'
import FluidCursor from './FluidCursor'
import CookieBanner from './CookieBanner'

/** Persistent wrapper (<div data-barba="wrapper">): site chrome that survives route changes. */
export default function Shell({ children }) {
  const ref = useRef(null)
  useSiteMotion(ref)
  return (
    <div ref={ref} data-barba="wrapper" className="transition-wrapper">
      <LandscapeCover />
      <Preloader />
      <FluidCursor />
      <CookieBanner />
      {children}
    </div>
  )
}
