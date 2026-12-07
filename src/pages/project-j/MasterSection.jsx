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
                  data-modal-tip-btn="j-world-class-amenities"
                  data-pin="j-world-class-amenities"
                  data-x="24"
                  data-y="57"
                  floating-tip-trigger="j-world-class-amenities"
                  role="listitem"
                  style={{ top: '57%', left: '24%' }}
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
                  data-modal-tip-btn="j-wellness"
                  data-pin="j-wellness"
                  data-x="40"
                  data-y="44"
                  floating-tip-trigger="j-wellness"
                  role="listitem"
                  style={{ top: '44%', left: '40%' }}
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
                  data-modal-tip-btn="j-outdoor-living"
                  data-pin="j-outdoor-living"
                  data-x="51"
                  data-y="69"
                  floating-tip-trigger="j-outdoor-living"
                  role="listitem"
                  style={{ top: '69%', left: '51%' }}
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
                  data-modal-tip-btn="j-privacy"
                  data-pin="j-privacy"
                  data-x="72"
                  data-y="51"
                  floating-tip-trigger="j-privacy"
                  role="listitem"
                  style={{ top: '51%', left: '72%' }}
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
                  data-modal-tip-btn="j-landscape"
                  data-pin="j-landscape"
                  data-x="78"
                  data-y="24"
                  floating-tip-trigger="j-landscape"
                  role="listitem"
                  style={{ top: '24%', left: '78%' }}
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
                file="6a777631e1d1df4f6103c5e3_project-j-9.webp"
                srcw="500 800 1080 1600 1920"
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
