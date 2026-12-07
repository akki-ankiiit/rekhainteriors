import React from 'react'
import { U } from '../../components/ui'

export default function TipCards1() {
  return (
    <div className="floating-tips w-dyn-list">
      <div className="floating-tips_list w-dyn-items" role="list">
        <div className="floating-tip w-dyn-item" floating-tip="j-world-class-amenities" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Signature Features
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Bespoke joinery and built-in furniture are thoughtfully integrated throughout, offering the comfort and exclusivity of a private retreat within the home.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-wellness" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Wellness
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Wellness is central to our approach, with spaces for rest, yoga and quiet that combine thoughtful design with comfort.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-outdoor-living" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Outdoor Living
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Our outdoor spaces embody the spirit of a private resort—creating a relaxed, immersive setting where every day feels like an escape.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-privacy" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Privacy
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Privacy and discretion are fundamental to every Rekha Interiors residence, with thoughtful planning giving each generation of the family its own space while keeping shared areas open and welcoming.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-landscape" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Landscape
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                A seamless connection between indoors and outdoors is central to every Rekha Interiors project, bringing nature, light and tranquillity into everyday living.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
