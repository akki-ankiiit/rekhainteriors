import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { NavItem, SmartLink } from '../../components/ui'
import { NAV, SITE } from '../../data/site'
import { useModal } from './ModalContext'
import { IcoMenu, RekhaLogo } from '../../components/icons'

function useIndiaTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: SITE.timezone }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000 * 15)
    return () => clearInterval(id)
  }, [])
  return t
}

/** theme: initial theme_on-* class of the header; wrap: optional themed wrapper (home and project pages). */
export default function Header({ theme, wrap }) {
  const time = useIndiaTime()
  const { open } = useModal()
  const { pathname } = useLocation()
  const menuOpen = open === 'menu'
  const header = (
    <header className={`header ${theme}`} data-theme="" data-header="">
      <div className="header_c">
        <div className="grid">
          <div className="header_menu" hover-nav-item-trigger="" data-modal-menu-btn="mob">
            <div className="ico-24 text-dark">
              <div className="ico w-embed" data-ico-menu="">
                <IcoMenu />
              </div>
            </div>
            <div className={`header_menu_label${menuOpen ? '' : ' is-active'}`}>
              <NavItem href="#" label="Menu" />
            </div>
            <div className={`header_menu_label${menuOpen ? ' is-active' : ''}`}>
              <NavItem href="#" label="Close" />
            </div>
          </div>
          <nav className="header_nav">
            {NAV.map((n) => (
              <NavItem key={n.href} href={n.href} label={n.label} />
            ))}
          </nav>
          <div className="header_logo">
            <SmartLink className="logo_rekha w-inline-block" data-header-logo="" href={pathname === '/' ? '#hero' : '/'}>
              <div className="logo w-embed">
                <RekhaLogo />
              </div>
            </SmartLink>
          </div>
          <div className="header_cta">
            <div className="l1-list">
              <div className="l1 text-dark" data-current-time="">
                {time}
              </div>
              <div className="l1 text-dark">
                IN
              </div>
            </div>
            <div className="b-desk">
              <div className="nav-cta" data-modal-cta-btn="cta" hover-nav-cta="">
                <div className="nav-cta_ico" hover="dot-1">
                  <div className="nav-cta_ico_dot" />
                </div>
                <NavItem href="#" label="Let’s Talk" />
                <div className="nav-cta_ico" hover="dot-2">
                  <div className="nav-cta_ico_dot" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
  return wrap ? <div className={wrap}>{header}</div> : header
}
