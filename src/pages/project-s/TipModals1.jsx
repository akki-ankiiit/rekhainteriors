import React from 'react'
import { U } from '../../components/ui'
import { IcoClose } from '../../components/icons'

export default function TipModals1() {
  return (
    <div className="modal show w-dyn-list">
      <div className="modal_list w-dyn-items" role="list">
        <div
          className="modal_list_item w-dyn-item"
          data-modal-tip="s-seamless-beachfront-living"
          role="listitem"
        >
          <div className="modal_tip theme_on-color">
            <div className="grid">
              <div className="modal_tip_c" data-modal-container="">
                <div className="modal_tip_c_title">
                  <div className="h2 text-dark">
                    Seamless Beachfront Living
                  </div>
                </div>
                <U n={96} />
                <div className="modal_tip_c_desc">
                  <p className="p1 text-dark">
                    For Sukoon Residence, we reimagined the traditional layout by placing the master suite on the ground floor, with a seamless flow to the outdoors. A private bathing space flows from the indoor bathroom, creating an intimate retreat.
                  </p>
                </div>
                <div className="modal_close" data-modal-close="">
                  <div className="btn-close" data-magnetic-strength="">
                    <div className="btn-close_ico" data-magnetic-inner-target="">
                      <div className="ico-16 text-dark">
                        <div className="ico w-embed">
                          <IcoClose />
                        </div>
                      </div>
                    </div>
                    <a className="btn-close_link w-inline-block" href="#" />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal_over" data-modal-close="" data-modal-over="" />
          </div>
        </div>
        <div className="modal_list_item w-dyn-item" data-modal-tip="s-elevated-entertaining" role="listitem">
          <div className="modal_tip theme_on-color">
            <div className="grid">
              <div className="modal_tip_c" data-modal-container="">
                <div className="modal_tip_c_title">
                  <div className="h2 text-dark">
                    Elevated Entertaining
                  </div>
                </div>
                <U n={96} />
                <div className="modal_tip_c_desc">
                  <p className="p1 text-dark">
                    We dedicated the second floor to formal entertaining, taking full advantage of its panoramic sea views. A discreet, carefully planned access route allows guests to enter without passing through the family’s private living areas.
                  </p>
                </div>
                <div className="modal_close" data-modal-close="">
                  <div className="btn-close" data-magnetic-strength="">
                    <div className="btn-close_ico" data-magnetic-inner-target="">
                      <div className="ico-16 text-dark">
                        <div className="ico w-embed">
                          <IcoClose />
                        </div>
                      </div>
                    </div>
                    <a className="btn-close_link w-inline-block" href="#" />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal_over" data-modal-close="" data-modal-over="" />
          </div>
        </div>
        <div className="modal_list_item w-dyn-item" data-modal-tip="s-outdoor-living" role="listitem">
          <div className="modal_tip theme_on-color">
            <div className="grid">
              <div className="modal_tip_c" data-modal-container="">
                <div className="modal_tip_c_title">
                  <div className="h2 text-dark">
                    Outdoor Living
                  </div>
                </div>
                <U n={96} />
                <div className="modal_tip_c_desc">
                  <p className="p1 text-dark">
                    The outdoor pool deck connects seamlessly with a series of water features that flow throughout the estate, creating a continuous dialogue with water and enhancing the home’s sense of calm and tranquillity.
                  </p>
                </div>
                <div className="modal_close" data-modal-close="">
                  <div className="btn-close" data-magnetic-strength="">
                    <div className="btn-close_ico" data-magnetic-inner-target="">
                      <div className="ico-16 text-dark">
                        <div className="ico w-embed">
                          <IcoClose />
                        </div>
                      </div>
                    </div>
                    <a className="btn-close_link w-inline-block" href="#" />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal_over" data-modal-close="" data-modal-over="" />
          </div>
        </div>
        <div className="modal_list_item w-dyn-item" data-modal-tip="s-fitness-zen-garden" role="listitem">
          <div className="modal_tip theme_on-color">
            <div className="grid">
              <div className="modal_tip_c" data-modal-container="">
                <div className="modal_tip_c_title">
                  <div className="h2 text-dark">
                    {"Fitness & Zen Garden"}
                  </div>
                </div>
                <U n={96} />
                <div className="modal_tip_c_desc">
                  <p className="p1 text-dark">
                    We designed the gym with uninterrupted beach views to one side and direct access to an intimate Zen garden on the other. This tranquil outdoor space offers a private setting for relaxation, yoga and meditation, while also serving as an open-air fitness area.
                  </p>
                </div>
                <div className="modal_close" data-modal-close="">
                  <div className="btn-close" data-magnetic-strength="">
                    <div className="btn-close_ico" data-magnetic-inner-target="">
                      <div className="ico-16 text-dark">
                        <div className="ico w-embed">
                          <IcoClose />
                        </div>
                      </div>
                    </div>
                    <a className="btn-close_link w-inline-block" href="#" />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal_over" data-modal-close="" data-modal-over="" />
          </div>
        </div>
      </div>
    </div>
  )
}
