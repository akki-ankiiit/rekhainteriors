import React from 'react'
import { U } from '../../components/ui'

export default function TipCards1() {
  return (
    <div className="floating-tips w-dyn-list">
      <div className="floating-tips_list w-dyn-items" role="list">
        <div className="floating-tip w-dyn-item" floating-tip="s-seamless-beachfront-living" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Seamless Beachfront Living
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                For Sukoon Residence, we reimagined the traditional layout by placing the master suite on the ground floor, with a seamless flow to the outdoors. A private bathing space flows from the indoor bathroom, creating an intimate retreat.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="s-elevated-entertaining" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Elevated Entertaining
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                We dedicated the second floor to formal entertaining, taking full advantage of its panoramic sea views. A discreet, carefully planned access route allows guests to enter without passing through the family’s private living areas.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="s-outdoor-living" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Outdoor Living
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                The outdoor pool deck connects seamlessly with a series of water features that flow throughout the estate, creating a continuous dialogue with water and enhancing the home’s sense of calm and tranquillity.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="s-fitness-zen-garden" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                {"Fitness & Zen Garden"}
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                We designed the gym with uninterrupted beach views to one side and direct access to an intimate Zen garden on the other. This tranquil outdoor space offers a private setting for relaxation, yoga and meditation, while also serving as an open-air fitness area.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
