import React, { useEffect, useRef } from 'react'
import { ROUTES } from '../../data/site'
import { usePageMotion } from '../../animations/reactMotion'

/** The Barba-style page container (<main data-barba="container">). Sets the document title/description. */
export default function PageShell({ namespace, children }) {
  const ref = useRef(null)
  usePageMotion(ref, namespace)
  useEffect(() => {
    const route = ROUTES.find((r) => r.namespace === namespace)
    if (!route) return
    document.title = route.title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = route.description
  }, [namespace])

  return (
    <main ref={ref} data-barba-namespace={namespace} data-barba="container" className="transition-container">
      {children}
    </main>
  )
}
