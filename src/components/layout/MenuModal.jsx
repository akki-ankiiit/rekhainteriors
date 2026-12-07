import React from 'react'
import { HoverLink, U } from '../../components/ui'
import { useModal } from './ModalContext'

export default function MenuModal() {
  const { open } = useModal()
  return (
    <div className={`modal menu${open === 'menu' ? ' show' : ''}`} data-modal-menu="mob">
      <div className="modal_c">
        <div className="modal_menu theme_on-dark" data-modal="container">
          <div className="modal_menu_t" />
          <div className="modal_menu_c">
            <div className="modal_menu_list" data-modal="list">
              <HoverLink href="/" label="Home" size="h2" data-modal-close="mob" />
              <div className="modal_menu_divider" />
              <HoverLink href="/about" label="About us" size="h2" data-modal-close="mob" />
              <div className="modal_menu_divider" />
              <HoverLink href="/projects" label="Projects" size="h2" data-modal-close="mob" />
              <div className="modal_menu_divider" />
              <HoverLink href="/contact" label="Contact" size="h2" data-modal-close="mob" />
            </div>
          </div>
          <div className="modal_menu_b">
            <div className="l1 text-dark" data-modal-p="">
              ©
              <span className="year">
                {new Date().getFullYear()}
              </span>
              .
            </div>
            <div className="l1 text-dark" data-modal-p="">
              Rekha Interiors.
            </div>
            <div className="l1 text-dark" data-modal-p="">
              All rights reserved
            </div>
            <U n={8} />
          </div>
        </div>
      </div>
      <div className="modal_bg" data-modal-over="" />
    </div>
  )
}
