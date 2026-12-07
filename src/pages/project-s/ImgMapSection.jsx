import React from 'react'
import { Img, Line, U } from '../../components/ui'
import { IcoArrowRight, IcoPlusH, IcoPlusV } from '../../components/icons'

export default function ImgMapSection() {
  return (
    <section className="section clip" data-mob="off" data-bg="color" data-parallax="w">
      <div className="container">
        <div className="img-map-s f-mob">
          <U n={128} />
          <div className="grid">
            <div className="img-map-s_title">
              <h2 className="h1 text-dark text-balance" data-scroll-reveal="h">
                Alibaug, Maharashtra
              </h2>
              <U n={24} />
              <p className="p1 text-dark w-dyn-bind-empty" data-scroll-reveal="p" />
            </div>
          </div>
          <U n={8} />
        </div>
        <div className="img-map-w master-sb theme_on-color">
          <div className="img-map-s f-desc">
            <div className="img-map-s_t">
              <U n={128} />
              <div className="grid">
                <div className="img-map-s_title">
                  <h2 className="h1 text-dark text-balance" data-scroll-reveal="h">
                    Alibaug, Maharashtra
                  </h2>
                  <U n={24} />
                </div>
              </div>
            </div>
            <div className="img-map-s_b">
              <div className="grid" />
              <U n={16} />
            </div>
          </div>
          <div className="img-map-w_bg" data-parallax="img">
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
                  data-modal-tip-btn="j-lighting-design"
                  data-pin="j-lighting-design"
                  data-x="56"
                  data-y="15"
                  floating-tip-trigger="j-lighting-design"
                  role="listitem"
                  style={{ top: '15%', left: '56%' }}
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
                  data-modal-tip-btn="j-material-palette"
                  data-pin="j-material-palette"
                  data-x="24"
                  data-y="36"
                  floating-tip-trigger="j-material-palette"
                  role="listitem"
                  style={{ top: '36%', left: '24%' }}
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
                  data-modal-tip-btn="j-bespoke-joinery"
                  data-pin="j-bespoke-joinery"
                  data-x="54"
                  data-y="81"
                  floating-tip-trigger="j-bespoke-joinery"
                  role="listitem"
                  style={{ top: '81%', left: '54%' }}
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
                  data-modal-tip-btn="j-art-accessories"
                  data-pin="j-art-accessories"
                  data-x="78"
                  data-y="48"
                  floating-tip-trigger="j-art-accessories"
                  role="listitem"
                  style={{ top: '48%', left: '78%' }}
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
                  data-modal-tip-btn="j-curated-furniture"
                  data-pin="j-curated-furniture"
                  data-x="26"
                  data-y="43"
                  floating-tip-trigger="j-curated-furniture"
                  role="listitem"
                  style={{ top: '43%', left: '26%' }}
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
            <div className="img-w h-auto mob_amen-card_img">
              <div className="img-over-grad x5 top" />
              <div className="img-over-grad x5 bot" />
              <Img
                file="6a778f86ed13f2472759c477_jubail-island.webp"
                srcw="500 800 1080 1600 2000 2560"
                sizes="100vw"
                alt=""
                className="img h-auto mob_amen-card_img"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
    </section>
  )
}
