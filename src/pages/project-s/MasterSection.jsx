import React from 'react'
import { Img, Line } from '../../components/ui'
import { IcoArrowRight, IcoPlusH, IcoPlusV } from '../../components/icons'

export default function MasterSection() {
  return (
    <section className="section clip theme_on-color" data-snap="" data-bg="color">
      <div className="container">
        <div className="master-w master-sb" data-mob="off" data-parallax="w">
          <div className="master-w_bg" data-parallax-img-out="" data-parallax-img-in="">
            <div className="swipe-tip b-mob">
              <div className="swipe-tip_label">
                <div className="l1 text-dark">
                  Drag to explore
                </div>
                <div className="ico-16 text-dark">
                  <div className="ico w-embed">
                    <IcoArrowRight />
                  </div>
                </div>
              </div>
              <div className="swipe-tip_bar">
                <Line shape="h" variant="10" />
              </div>
            </div>
            <div className="pins-cms w-dyn-list">
              <div className="pins-cms_list w-dyn-items" role="list">
                <div
                  className="pins-cms_list_item w-dyn-item"
                  data-modal-tip-btn="s-seamless-beachfront-living"
                  data-pin="s-seamless-beachfront-living"
                  data-x="33"
                  data-y="68"
                  floating-tip-trigger="s-seamless-beachfront-living"
                  role="listitem"
                  style={{ top: '68%', left: '33%' }}
                >
                  <div className="pin">
                    <div className="ico-16">
                      <div className="ico">
                        <div className="ico w-embed" data-ico-plus="h">
                          <IcoPlusH />
                        </div>
                        <div className="ico is-2 w-embed" data-ico-plus="v">
                          <IcoPlusV />
                        </div>
                      </div>
                    </div>
                    <div className="pin_bg">
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                    </div>
                  </div>
                </div>
                <div
                  className="pins-cms_list_item w-dyn-item"
                  data-modal-tip-btn="s-elevated-entertaining"
                  data-pin="s-elevated-entertaining"
                  data-x="54"
                  data-y="52"
                  floating-tip-trigger="s-elevated-entertaining"
                  role="listitem"
                  style={{ top: '52%', left: '54%' }}
                >
                  <div className="pin">
                    <div className="ico-16">
                      <div className="ico">
                        <div className="ico w-embed" data-ico-plus="h">
                          <IcoPlusH />
                        </div>
                        <div className="ico is-2 w-embed" data-ico-plus="v">
                          <IcoPlusV />
                        </div>
                      </div>
                    </div>
                    <div className="pin_bg">
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                    </div>
                  </div>
                </div>
                <div
                  className="pins-cms_list_item w-dyn-item"
                  data-modal-tip-btn="s-outdoor-living"
                  data-pin="s-outdoor-living"
                  data-x="61"
                  data-y="78"
                  floating-tip-trigger="s-outdoor-living"
                  role="listitem"
                  style={{ top: '78%', left: '61%' }}
                >
                  <div className="pin">
                    <div className="ico-16">
                      <div className="ico">
                        <div className="ico w-embed" data-ico-plus="h">
                          <IcoPlusH />
                        </div>
                        <div className="ico is-2 w-embed" data-ico-plus="v">
                          <IcoPlusV />
                        </div>
                      </div>
                    </div>
                    <div className="pin_bg">
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                    </div>
                  </div>
                </div>
                <div
                  className="pins-cms_list_item w-dyn-item"
                  data-modal-tip-btn="s-fitness-zen-garden"
                  data-pin="s-fitness-zen-garden"
                  data-x="74"
                  data-y="67"
                  floating-tip-trigger="s-fitness-zen-garden"
                  role="listitem"
                  style={{ top: '67%', left: '74%' }}
                >
                  <div className="pin">
                    <div className="ico-16">
                      <div className="ico">
                        <div className="ico w-embed" data-ico-plus="h">
                          <IcoPlusH />
                        </div>
                        <div className="ico is-2 w-embed" data-ico-plus="v">
                          <IcoPlusV />
                        </div>
                      </div>
                    </div>
                    <div className="pin_bg">
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                      <div className="pin_bg_pulse" data-pin-pulse="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="img-w _w-auto">
              <Img
                file="6a7f4a29e8573e7486d7189d_project-s-7.webp"
                srcw="500 800 1080 1600 2000 2560"
                sizes="100vw"
                alt=""
                className="img _w-auto"
                loading="eager"
                data-lightbox=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
