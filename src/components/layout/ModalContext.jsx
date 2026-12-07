import React, { createContext, useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { lockScroll } from '../../animations/smoothScroll'

const ModalContext = createContext({ open: null, setOpen: () => {} })
export const useModal = () => useContext(ModalContext)

/**
 * Open/close state for the two site-wide modals (CTA form + mobile menu).
 * Triggers are wired with event delegation on the original data attributes:
 *   [data-modal-cta-btn]  opens the form      [data-modal-menu-btn]  toggles the menu
 *   [data-modal-close]    closes              Escape also closes
 * No transitions here: the animation layer hooks the `show` class and data attributes.
 */
export function ModalProvider({ children }) {
  const [open, setOpen] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(null), [pathname])

  useEffect(() => {
    const onClick = (e) => {
      const t = e.target.closest('[data-modal-cta-btn], [data-modal-menu-btn], [data-modal-close]')
      if (!t) return
      if (t.hasAttribute('data-modal-cta-btn')) {
        e.preventDefault()
        setOpen('cta')
      } else if (t.hasAttribute('data-modal-menu-btn')) {
        e.preventDefault()
        setOpen((o) => (o === 'menu' ? null : 'menu'))
      } else if (t.closest('[data-modal-cta], [data-modal-menu]') || t.hasAttribute('data-modal-close')) {
        setOpen(null)
      }
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (open) return lockScroll()
  }, [open])

  return <ModalContext.Provider value={{ open, setOpen }}>{children}</ModalContext.Provider>
}
