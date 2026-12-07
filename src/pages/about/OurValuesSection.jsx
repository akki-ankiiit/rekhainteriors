import React from 'react'
import { Img, Line, U, Video } from '../../components/ui'
import { IcoMinusH, IcoMinusV } from '../../components/icons'

export default function OurValuesSection() {
  return (
    <section className="section theme_on-dark" id="our-values" data-bg="dark">
      <div className="container">
        <div className="our-values-w" data-sticky-slider="" data-video-playpause="">
          <div className="our-values-w_shadow">
            <Video
              sources={[["/assets/shadow_leaves.webm", "video/webm"]]}
              poster="/assets/6a01262c1c587d087a9ea11b_shadow_leaves_01.webp"
              className="video h-auto"
              preload="auto"
              disablePictureInPicture
            />
          </div>
          <div className="our-values-s">
            <div className="grid fill">
              <div className="our-values-s_l">
                <div className="our-values-s_l_t">
                  <U n={128} />
                  <div className="grid _6-columns">
                    <div className="our-values-s_title">
                      <h2 className="l1 text-dark" data-scroll-reveal="p">
                        What we do
                      </h2>
                    </div>
                  </div>
                </div>
                <div className="our-values-content-cms b-desk w-dyn-list">
                  <div className="our-values-content-cms_list w-dyn-items" role="list">
                    <div
                      className="our-values-content-cms_list_item w-dyn-item"
                      data-sticky-slide=""
                      data-reveal-first=""
                      role="listitem"
                    >
                      <div className="our-values-content-card">
                        <div className="our-values-content-card_t">
                          <U n={128} />
                        </div>
                        <div className="our-values-content-card_c">
                          <div className="grid _6-columns">
                            <div className="our-values-content-card_img">
                              <div className="img-w" data-scroll-reveal="slide" data-el="slide">
                                <Img
                                  file="6a6f610e7d0bc9978e429da2_project-j-interior-28.webp"
                                  srcw="500 800 1080 1273"
                                  sizes="100vw"
                                  alt=""
                                  className="img"
                                  loading="eager"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="our-values-content-card_b">
                          <div className="grid _6-columns">
                            <div className="our-values-content-card_desc">
                              <p className="p1 text-dark" data-scroll-reveal="p" data-el="p">
                                We study each space and client brief closely, creating concepts that maximise its potential. Following careful planning and budgeting, we partner with skilled Indian craftspeople, suppliers and specialists to deliver exceptional interiors. We then manage every stage of execution through to handover.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="our-values-content-cms_list_item w-dyn-item"
                      data-sticky-slide=""
                      data-reveal-first=""
                      role="listitem"
                    >
                      <div className="our-values-content-card">
                        <div className="our-values-content-card_t">
                          <U n={128} />
                        </div>
                        <div className="our-values-content-card_c">
                          <div className="grid _6-columns">
                            <div className="our-values-content-card_img">
                              <div className="img-w" data-el="slide">
                                <Img
                                  file="6a6f61216a5148e28a0d1c2b_the-den-2.webp"
                                  srcw="500 800 1080 1600 1697"
                                  sizes="100vw"
                                  alt=""
                                  className="img"
                                  loading="eager"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="our-values-content-card_b">
                          <div className="grid _6-columns">
                            <div className="our-values-content-card_desc">
                              <p className="p1 text-dark" data-el="p">
                                At Rekha Interiors, we also provide design consultation for selected clients. From space planning and concept development to material selection and styling, we offer guidance throughout the entire process.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="our-values-content-cms_list_item w-dyn-item"
                      data-sticky-slide=""
                      data-reveal-first=""
                      role="listitem"
                    >
                      <div className="our-values-content-card">
                        <div className="our-values-content-card_t">
                          <U n={128} />
                        </div>
                        <div className="our-values-content-card_c">
                          <div className="grid _6-columns">
                            <div className="our-values-content-card_img">
                              <div className="img-w" data-el="slide">
                                <Img
                                  file="6a6f6147b0c3a22e9f20cd10_project-j-interior-six.webp"
                                  srcw="500 800 1080 1575"
                                  sizes="100vw"
                                  alt=""
                                  className="img"
                                  loading="eager"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="our-values-content-card_b">
                          <div className="grid _6-columns">
                            <div className="our-values-content-card_desc">
                              <p className="p1 text-dark" data-el="p">
                                At Rekha Interiors, we work closely with a select group of clients, delivering bespoke solutions tailored to their unique objectives. Across residential, commercial, and hospitality spaces in Mumbai, Goa, Delhi and beyond, we combine design expertise with a trusted network of craftspeople to realise exceptional projects.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w_bg b-desk">
                  <div className="w_bg_line">
                    <div className="w_bg_line_100">
                      <Line shape="lb-rt" variant="light" wv="faa2e498-e647-6c77-1791-5acb983c77d8" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="our-values-s_r">
                <div className="our-values-s_r_t">
                  <U n={128} className="b-desk" />
                  <U n={8} className="b-mob" />
                  <div className="grid _6-columns">
                    <div className="our-values-s_desc">
                      <p className="l1 med text-gray" data-scroll-reveal="p">
                        Our ambition is to create timeless, iconic interiors that enrich lives and endure for generations.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="our-values-s_r_c b-desk">
                  <div className="our-values-cms w-dyn-list">
                    <div className="our-values-cms_list w-dyn-items" data-sticky-names="" role="list">
                      <div
                        className="our-values-cms_list_item w-dyn-item is-active"
                        data-sticky-name=""
                        role="listitem"
                      >
                        <div className="our-values-card">
                          <h3 className="l1 text-dark" data-scroll-reveal="p">
                            Our core
                          </h3>
                          <U n={16} />
                          <h4 className="h1 text-dark" data-scroll-reveal="h">
                            End to End Luxury Interiors
                          </h4>
                          <div className="our-values-card_line">
                            <Line shape="h" variant="10" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="our-values-cms_list_item w-dyn-item"
                        data-sticky-name=""
                        role="listitem"
                      >
                        <div className="our-values-card">
                          <h3 className="l1 text-dark" data-scroll-reveal="p">
                            Helping our clients
                          </h3>
                          <U n={16} />
                          <h4 className="h1 text-dark" data-scroll-reveal="h">
                            Consultation
                          </h4>
                          <div className="our-values-card_line">
                            <Line shape="h" variant="10" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="our-values-cms_list_item w-dyn-item"
                        data-sticky-name=""
                        role="listitem"
                      >
                        <div className="our-values-card">
                          <h3 className="l1 text-dark" data-scroll-reveal="p">
                            Bespoke Solutions
                          </h3>
                          <U n={16} />
                          <h4 className="h1 text-dark" data-scroll-reveal="h">
                            Trusted Partnerships
                          </h4>
                          <div className="our-values-card_line">
                            <Line shape="h" variant="10" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="our-values-s_r_b b-desk" />
              </div>
            </div>
            <div className="mob_our-values-s_cms b-mob">
              <U n={64} />
              <div className="mob_our-values-cms w-dyn-list">
                <div className="mob_our-values-cms_list w-dyn-items" role="list">
                  <div
                    className="mob_our-values-cms_list_item w-dyn-item"
                    data-accordion-card=""
                    role="listitem"
                  >
                    <div className="our-values-card">
                      <h3 className="l1 text-dark" data-scroll-reveal="p">
                        Our core
                      </h3>
                      <U n={8} />
                      <div className="our-values-card_label">
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          End to End LuxuryInteriors
                        </h3>
                        <div className="ico-48 text-dark">
                          <div className="ico">
                            <div className="ico w-embed" data-ico-plus="h">
                              <IcoMinusH />
                            </div>
                            <div className="ico is-2 w-embed" data-ico-plus="v">
                              <IcoMinusV />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="our-values-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                    </div>
                    <div className="our-values-content-card" data-accordion-card="content">
                      <U n={48} />
                      <div className="grid">
                        <div className="our-values-content-card_img">
                          <div className="img-w" data-accordion-card="img">
                            <Img
                              file="6a6f610e7d0bc9978e429da2_project-j-interior-28.webp"
                              srcw="500 800 1080 1273"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                      </div>
                      <U n={48} />
                      <div className="grid">
                        <div className="our-values-content-card_desc">
                          <p className="p1 text-dark" data-accordion-card="p">
                            We study each space and client brief closely, creating concepts that maximise its potential. Following careful planning and budgeting, we partner with skilled Indian craftspeople, suppliers and specialists to deliver exceptional interiors. We then manage every stage of execution through to handover.
                          </p>
                        </div>
                      </div>
                      <U n={16} />
                    </div>
                  </div>
                  <div
                    className="mob_our-values-cms_list_item w-dyn-item"
                    data-accordion-card=""
                    role="listitem"
                  >
                    <div className="our-values-card">
                      <h3 className="l1 text-dark" data-scroll-reveal="p">
                        Helping our clients
                      </h3>
                      <U n={8} />
                      <div className="our-values-card_label">
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          Consultation
                        </h3>
                        <div className="ico-48 text-dark">
                          <div className="ico">
                            <div className="ico w-embed" data-ico-plus="h">
                              <IcoMinusH />
                            </div>
                            <div className="ico is-2 w-embed" data-ico-plus="v">
                              <IcoMinusV />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="our-values-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                    </div>
                    <div className="our-values-content-card" data-accordion-card="content">
                      <U n={48} />
                      <div className="grid">
                        <div className="our-values-content-card_img">
                          <div className="img-w" data-accordion-card="img">
                            <Img
                              file="6a6f61216a5148e28a0d1c2b_the-den-2.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                      </div>
                      <U n={48} />
                      <div className="grid">
                        <div className="our-values-content-card_desc">
                          <p className="p1 text-dark" data-accordion-card="p">
                            At Rekha Interiors, we also provide design consultation for selected clients. From space planning and concept development to material selection and styling, we offer guidance throughout the entire process.
                          </p>
                        </div>
                      </div>
                      <U n={16} />
                    </div>
                  </div>
                  <div
                    className="mob_our-values-cms_list_item w-dyn-item"
                    data-accordion-card=""
                    role="listitem"
                  >
                    <div className="our-values-card">
                      <h3 className="l1 text-dark" data-scroll-reveal="p">
                        Bespoke Solutions
                      </h3>
                      <U n={8} />
                      <div className="our-values-card_label">
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          TrustedPartnerships
                        </h3>
                        <div className="ico-48 text-dark">
                          <div className="ico">
                            <div className="ico w-embed" data-ico-plus="h">
                              <IcoMinusH />
                            </div>
                            <div className="ico is-2 w-embed" data-ico-plus="v">
                              <IcoMinusV />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="our-values-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                    </div>
                    <div className="our-values-content-card" data-accordion-card="content">
                      <U n={48} />
                      <div className="grid">
                        <div className="our-values-content-card_img">
                          <div className="img-w" data-accordion-card="img">
                            <Img
                              file="6a6f6147b0c3a22e9f20cd10_project-j-interior-six.webp"
                              srcw="500 800 1080 1575"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                      </div>
                      <U n={48} />
                      <div className="grid">
                        <div className="our-values-content-card_desc">
                          <p className="p1 text-dark" data-accordion-card="p">
                            At Rekha Interiors, we work closely with a select group of clients, delivering bespoke solutions tailored to their unique objectives. Across residential, commercial, and hospitality spaces in Mumbai, Goa, Delhi and beyond, we combine design expertise with a trusted network of craftspeople to realise exceptional projects.
                          </p>
                        </div>
                      </div>
                      <U n={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <U n={8} />
            <div className="our-values-s_progress b-desk" />
          </div>
          <div className="our-values-phantom-cms b-desk w-dyn-list">
            <div className="our-values-phantom-cms_list w-dyn-items" role="list">
              <div
                className="our-values-phantom-cms_list_item w-dyn-item"
                data-sticky-trigger=""
                role="listitem"
              />
              <div
                className="our-values-phantom-cms_list_item w-dyn-item"
                data-sticky-trigger=""
                role="listitem"
              />
              <div
                className="our-values-phantom-cms_list_item w-dyn-item"
                data-sticky-trigger=""
                role="listitem"
              />
            </div>
          </div>
          <div className="w_bg">
            <div className="w_bg_line b-desk">
              <div className="w_bg_line_100">
                <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
