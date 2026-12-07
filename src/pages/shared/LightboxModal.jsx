import React from 'react'
import { Img, NavItem, U } from '../../components/ui'
import { IcoClose } from '../../components/icons'

export default function LightboxModal({ title }) {
  return (
    <div className="modal" data-lightbox-modal="">
      <div className="modal_c theme_on-color">
        <div className="modal_gallery">
          <div className="modal_close" data-slider="close">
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
          <div className="modal_gallery_content" data-lightbox-content="">
            <Img
              alt=""
              className="img modal_gallery_img"
              data-lightbox-img=""
              floating-tip-trigger="zoom"
              loading="eager"
            />
          </div>
          <div className="modal_pag">
            <div className="pag">
              <div className="pag_progress">
                <div className="pag_progress_active" data-slider="progress" />
              </div>
              <U n={32} />
              <div className="pag_list">
                <div className="pag_l">
                  <div className="l1 text-dark">
                    {title}
                  </div>
                </div>
                <div className="pag_r">
                  <div className="l1-list">
                    <div className="l1 med text-gray" data-slider="current">
                      00
                    </div>
                    <div className="l1 med text-gray">
                      /
                    </div>
                    <div className="l1 med text-gray" data-slider="total">
                      00
                    </div>
                  </div>
                  <div className="pag-list">
                    <div className="pag_prev" data-slider="prev">
                      <NavItem href="#" label="Prev" />
                    </div>
                    <div className="l1 med text-gray">
                      /
                    </div>
                    <div className="pag_next" data-slider="next">
                      <NavItem href="#" label="Next" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <U n={48} />
          </div>
          <div className="img-over-grad x3 bot base-1000" />
        </div>
      </div>
      <div className="modal_bg" data-modal-close="" data-modal-over="" />
    </div>
  )
}
