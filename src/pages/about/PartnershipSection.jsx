import React from 'react'
import { Link } from 'react-router-dom'
import { Img, Line, NavItem, U } from '../../components/ui'
import { IcoDot } from '../../components/icons'

export default function PartnershipSection() {
  return (
    <section className="section clip theme_on-color" data-bg="color">
      <div className="container">
        <div className="partnership-w">
          <div className="partnership-s">
            <div className="partnership-s_t" />
            <div className="partnership-s_c">
              <div className="grid">
                <div className="partnership-s_title">
                  <h2 className="h2 text-dark" data-scroll-reveal="p">
                    Partnership
                  </h2>
                  <U n={32} />
                </div>
                <div className="partnership-s_desc">
                  <p className="h2 text-dark" data-scroll-reveal="p">
                    We work with a select circle of partners who share our commitment to craftsmanship. Every collaboration is built on a shared vision, uncompromising standards, and the highest levels of integrity.
                  </p>
                  <U n={32} />
                  <div className="partnership-s_desc_btn" data-scroll-reveal="ctn">
                    <div className="btn" data-modal-cta-btn="cta" hover-btn="" hover-nav-item-trigger="">
                      <div className="btn_label">
                        <NavItem href="#" label="Begin the Conversation" />
                      </div>
                      <div className="btn_ico" hover="ico">
                        <div className="ico-16">
                          <div className="ico w-embed">
                            <IcoDot />
                          </div>
                        </div>
                      </div>
                      <div className="btn_line" hover="line" />
                      <a className="btn_link w-inline-block" href="#" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="partnership-s_b" />
          </div>
          <div className="w_bg">
            <div className="w_bg_line">
              <div className="w_bg_line_100">
                <Line shape="t-b" variant="white" wv="f8d82d40-67d0-264f-e8ef-ac8ecf7f8c05" />
              </div>
              <div className="w_bg_line_r-50">
                <Line shape="lb-rt" variant="white" wv="faa2e498-e647-6c77-1791-5acb983c77d9" />
              </div>
            </div>
            <div className="smart-bg-cms w-dyn-list">
              <div className="smart-bg-cms_list w-dyn-items" role="list">
                <div className="smart-bg-cms_list_item w-dyn-item" role="listitem">
                  <div className="smart-bg-card">
                    <div className="img-or-video" data-video-playpause="">
                      <div className="img-or-video_img">
                        <div className="img-w" data-parallax="w">
                          <Img
                            file="6a6f5c11e6f68c68c78354ad_project-j-interior-13.webp"
                            srcw="500 800 1080 1600 1800"
                            sizes="100vw"
                            alt=""
                            className="img"
                            loading="eager"
                            data-parallax="img"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="smart-bg-card_c">
                      <div className="grid">
                        <div className="smart-bg-card_info">
                          <div className="projects-data-cms w-dyn-list">
                            <div className="projects-data-cms_list w-dyn-items" role="list">
                              <div className="projects-data-cms_list_item w-dyn-item" role="listitem">
                                <Link className="projects-data-card w-inline-block" to="/projects/aangan-residence">
                                  <div className="projects-data-card_index">
                                    <div
                                      className="l1 text-dark"
                                      data-scroll-reveal="p"
                                      data-prevent-flicker=""
                                    >
                                      P3
                                    </div>
                                  </div>
                                  <div className="projects-data-card_name">
                                    <div
                                      className="l1 text-dark"
                                      data-prevent-flicker=""
                                      data-scroll-reveal="p"
                                    >
                                      Aangan Residence
                                    </div>
                                    <div
                                      className="h3 s text-dark"
                                      data-prevent-flicker=""
                                      data-scroll-reveal="p"
                                    >
                                      Assagao, Goa
                                    </div>
                                  </div>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="img-over-grad _30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
