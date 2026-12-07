import React from 'react'
import { Video } from '../../components/ui'
import { IcoClose } from '../../components/icons'

export default function VideoModal() {
  return (
    <div className="modal video" data-modal-video="">
      <div className="modal_c">
        <div className="modal_video theme_on-color">
          <Video className="video contain" preload="none" disablePictureInPicture data-modal-video-el="" />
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
    </div>
  )
}
