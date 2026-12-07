import React from 'react'
import { Img, Line, NavItem, U } from '../../components/ui'

export default function ConstSection() {
  return (
    <section className="section clip" data-bg="light">
      <div className="container">
        <div className="const-w">
          <div className="const-s">
            <div className="const-s_t">
              <U n={128} />
              <div className="grid">
                <div className="const-s_title">
                  <h2 className="h1 text-dark text-balance" data-scroll-reveal="h">
                    A Residence Coming to Life
                  </h2>
                  <U n={64} className="b-mob" />
                </div>
                <div className="const-s_desc">
                  <p className="p1 text-dark" data-scroll-reveal="p">
                    At Rekha Interiors, execution and project management are as important as the design itself. Exceptional delivery is critical, and our team oversees every detail to ensure quality, efficiency and performance throughout the project.
                  </p>
                </div>
              </div>
              <U n={64} />
              <div className="page-divider">
                <Line shape="h" variant="10" />
              </div>
              <div className="w_bg">
                <div className="w_bg_line">
                  <div className="w_bg_line_l-50">
                    <Line shape="t-b" variant="dark" />
                  </div>
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="const-s_cms" data-carousel="">
                <U n={48} />
                <div className="const-cms swiper w-dyn-list">
                  <div
                    className="const-cms_list swiper-wrapper w-dyn-items"
                    data-scroll-reveal="carousel"
                    role="list"
                  >
                    <div className="const-cms_list_item swiper-slide w-dyn-item" role="listitem">
                      <div
                        className="const-card theme_on-color"
                        hover-const-card=""
                        hover-card=""
                        hover-img-card=""
                      >
                        <div className="const-card_info">
                          <div className="const-card_info_t">
                            <div className="h3 text-dark a-right">
                              Q4 2026
                            </div>
                          </div>
                          <div className="const-card_info_b">
                            <div className="card_desc" hover="info">
                              <p className="h3 text-dark" hover="p">
                                Site measurements are complete, and the detailed design and joinery drawings are progressing, with stone and timber samples being finalised with our artisans ahead of the execution phase.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="img-w _w-auto">
                          <div className="img-over-grad x1 top _30" />
                          <div className="img-over-grad x2 bot _30" />
                          <Img
                            file="6a82d3e6ba61a2937ff62eba_project-j-aug-2026.webp"
                            srcw="500 800 960"
                            sizes="100vw"
                            alt=""
                            className="img _w-auto"
                            hover="img"
                            loading="eager"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <U n={48} />
                <div className="pag">
                  <div className="pag_progress">
                    <div className="pag_progress_active" data-slider="progress" />
                  </div>
                  <U n={32} />
                  <div className="pag_list">
                    <div className="pag_l">
                      <div className="l1 text-dark">
                        Construction progress
                      </div>
                    </div>
                    <div className="pag_r">
                      <div className="l1-list">
                        <div className="l1 med text-gray" data-slider="current">
                          1
                        </div>
                        <div className="l1 med text-gray">
                          /
                        </div>
                        <div className="l1 med text-gray" data-slider="total">
                          1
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
                  <U n={32} />
                </div>
                <U n={32} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
