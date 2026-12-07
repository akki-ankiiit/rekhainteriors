import React, { useState } from 'react'
import { NavItem, U } from '../../components/ui'

const KEY = 'rekha-cookies'

export default function CookieBanner() {
  const [choice, setChoice] = useState(() => {
    try { return localStorage.getItem(KEY) } catch { return null }
  })
  if (choice) return null
  const answer = (v) => () => {
    try { localStorage.setItem(KEY, v) } catch { /* storage unavailable */ }
    setChoice(v)
  }
  return (
    <div className="cookies" data-cookies="">
      <div className="cookies_c">
        <div className="grid">
          <div className="cookies_card theme_on-dark">
            <div className="cookies_card_title">
              <div className="h3 caps text-dark">
                Cookies
              </div>
              <div className="h3 text-dark">
                Rekha Interiors uses cookies to deliver a considered browsing experience. No data is shared with third parties.
              </div>
            </div>
            <U n={32} />
            <div className="cookies_card_btns">
              <NavItem href="#" label="Accept" data-cookies="accept" onClick={answer('accept')} />
              <NavItem href="#" label="Decline" data-cookies="decline" onClick={answer('decline')} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
