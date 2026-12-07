import React from 'react'
import { U } from '../../components/ui'

export default function TipCards2() {
  return (
    <div className="floating-tips w-dyn-list">
      <div className="floating-tips_list w-dyn-items" role="list">
        <div
          className="floating-tip w-dyn-item"
          floating-tip="j-lighting-design"
          role="listitem"
        >
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Lighting Design
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Considered lighting layers—ambient, task and accent—shape the mood of every room and highlight the materials and craftsmanship.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-material-palette" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Material Palette
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                A restrained palette of Indian stone, teak, cane and handloom textiles creates a sense of calm and continuity from room to room.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-curated-furniture" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Curated Furniture
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Every piece is selected or custom-made to suit the space, balancing comfort, proportion and enduring quality.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-art-accessories" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Art & Accessories
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Art, objects and soft furnishings—from regional crafts to contemporary Indian art—are curated to give each space a personal, finished character.
              </p>
            </div>
          </div>
        </div>
        <div className="floating-tip w-dyn-item" floating-tip="j-bespoke-joinery" role="listitem">
          <div className="floating-tip-card theme_on-dark">
            <div className="floating-tip-card_title">
              <h1 className="h2 text-dark" data-el="h">
                Bespoke Joinery
              </h1>
            </div>
            <U n={96} />
            <div className="floating-tip-card_desc">
              <p className="p1 text-dark" data-el="p">
                Precision-crafted joinery and storage—including a dedicated pooja unit—are designed to disappear into the architecture, keeping spaces calm and uncluttered.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
