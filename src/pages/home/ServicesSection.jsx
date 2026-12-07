import React from 'react'
import { Img, NavItem, U, Video } from '../../components/ui'
import { IcoDot } from '../../components/icons'

export default function ServicesSection() {
  return (
    <section className="section" data-bg="light">
      <div className="container">
        <div className="services-w">
          <div className="services-s">
            <U n={128} />
            <div className="services-s_cms" data-tabs="">
              <div className="services-s_t">
                <div className="services-s_title b-mob">
                  <h2 className="l1" data-scroll-reveal="p">
                    Services
                  </h2>
                  <U n={8} />
                </div>
                <div className="grid">
                  <div className="services-s_tabs" data-scroll-reveal="w">
                    <div className="tabs-cms w-dyn-list">
                      <div className="tabs-cms_list w-dyn-items" data-index="" role="list">
                        <div
                          className="tabs-cms_list_item w-dyn-item"
                          data-scroll-reveal="ctn"
                          role="listitem"
                        >
                          <div className="tab is-active" data-tab-trigger="the-opportunity">
                            <div className="tab_index">
                              <div className="l1" data-index="text">
                                1.0
                              </div>
                            </div>
                            <div className="tab_label">
                              <div className="l1">
                                Consultation
                              </div>
                            </div>
                            <div className="tab_line">
                              <div className="tab_line_fill" />
                            </div>
                            <div className="tab_dot">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoDot />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="tabs-cms_list_item w-dyn-item"
                          data-scroll-reveal="ctn"
                          role="listitem"
                        >
                          <div className="tab" data-tab-trigger="investment-analysis">
                            <div className="tab_index">
                              <div className="l1" data-index="text">
                                2.0
                              </div>
                            </div>
                            <div className="tab_label">
                              <div className="l1">
                                Concept Design
                              </div>
                            </div>
                            <div className="tab_line">
                              <div className="tab_line_fill" />
                            </div>
                            <div className="tab_dot">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoDot />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="tabs-cms_list_item w-dyn-item"
                          data-scroll-reveal="ctn"
                          role="listitem"
                        >
                          <div className="tab" data-tab-trigger="the-partners">
                            <div className="tab_index">
                              <div className="l1" data-index="text">
                                3.0
                              </div>
                            </div>
                            <div className="tab_label">
                              <div className="l1">
                                Detailing & Materials
                              </div>
                            </div>
                            <div className="tab_line">
                              <div className="tab_line_fill" />
                            </div>
                            <div className="tab_dot">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoDot />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="tabs-cms_list_item w-dyn-item"
                          data-scroll-reveal="ctn"
                          role="listitem"
                        >
                          <div className="tab" data-tab-trigger="project-management">
                            <div className="tab_index">
                              <div className="l1" data-index="text">
                                4.0
                              </div>
                            </div>
                            <div className="tab_label">
                              <div className="l1">
                                Project Management
                              </div>
                            </div>
                            <div className="tab_line">
                              <div className="tab_line_fill" />
                            </div>
                            <div className="tab_dot">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoDot />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="tabs-cms_list_item w-dyn-item"
                          data-scroll-reveal="ctn"
                          role="listitem"
                        >
                          <div className="tab" data-tab-trigger="sale-execution">
                            <div className="tab_index">
                              <div className="l1" data-index="text">
                                5.0
                              </div>
                            </div>
                            <div className="tab_label">
                              <div className="l1">
                                Styling & Handover
                              </div>
                            </div>
                            <div className="tab_line">
                              <div className="tab_line_fill" />
                            </div>
                            <div className="tab_dot">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoDot />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <U n={64} className="b-mob" />
              </div>
              <div className="services-cms w-dyn-list">
                <div className="services-cms_list w-dyn-items" role="list">
                  <div
                    className="services-cms_list_item w-dyn-item is-active"
                    data-reveal-first=""
                    data-tab-content="the-opportunity"
                    role="listitem"
                  >
                    <div className="services-card">
                      <div className="grid">
                        <div className="services-card_img-1" data-scroll-reveal="slide" data-tab="slide">
                          <div className="img-w">
                            <Img
                              file="6a6f7b46f7fdfc3470ed2f3f_project-s-4.webp"
                              srcw="500 800 1080 1600 2000 2560"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                        <div className="services-card_title">
                          <h3 className="h1 text-dark" data-scroll-reveal="h" data-tab="h">
                            Consultation
                          </h3>
                          <U n={16} />
                        </div>
                        <div className="services-card_desc">
                          <p className="p1 text-dark" data-scroll-reveal="p" data-tab="p">
                            Understanding your space, family, lifestyle and aspirations—including Vastu preferences—to define a clear design brief and budget in rupees.
                          </p>
                          <U n={24} />
                          <div className="services-card_info_btn" data-scroll-reveal="ctn" data-tab="ctn">
                            <div
                              className="btn"
                              data-modal-cta-btn="cta"
                              hover-btn=""
                              hover-nav-item-trigger=""
                            >
                              <div className="btn_label">
                                <NavItem href="#" label="Let’s Talk" />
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
                          <U n={24} className="b-mob" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="services-cms_list_item w-dyn-item"
                    data-reveal-first=""
                    data-tab-content="investment-analysis"
                    role="listitem"
                  >
                    <div className="services-card">
                      <div className="grid">
                        <div className="services-card_img-1" data-tab="slide">
                          <div className="img-w">
                            <Img
                              file="6a6f7b5b2c071c033534008c_the-den-6.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                        <div className="services-card_title">
                          <h3 className="h1 text-dark" data-tab="h">
                            Concept Design
                          </h3>
                          <U n={16} />
                        </div>
                        <div className="services-card_desc">
                          <p className="p1 text-dark" data-tab="p">
                            Developing mood boards, layouts, 3D visuals and material palettes that bring the vision to life before work begins.
                          </p>
                          <U n={24} />
                          <div className="services-card_info_btn" data-tab="ctn">
                            <div
                              className="btn"
                              data-modal-cta-btn="cta"
                              hover-btn=""
                              hover-nav-item-trigger=""
                            >
                              <div className="btn_label">
                                <NavItem href="#" label="Let’s Talk" />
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
                          <U n={24} className="b-mob" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="services-cms_list_item w-dyn-item"
                    data-reveal-first=""
                    data-tab-content="the-partners"
                    role="listitem"
                  >
                    <div className="services-card">
                      <div className="grid">
                        <div className="services-card_img-1" data-tab="slide">
                          <div className="img-w">
                            <Img
                              file="6a7f814c174edb2c4f475306_project-s-9.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                        <div className="services-card_title">
                          <h3 className="h1 text-dark" data-tab="h">
                            Detailing & Materials
                          </h3>
                          <U n={16} />
                        </div>
                        <div className="services-card_desc">
                          <p className="p1 text-dark" data-tab="p">
                            Working with trusted Indian craftspeople, stone yards and suppliers to specify finishes, joinery, lighting and furniture of the highest quality.
                          </p>
                          <U n={24} />
                          <div className="services-card_info_btn" data-tab="ctn">
                            <div
                              className="btn"
                              data-modal-cta-btn="cta"
                              hover-btn=""
                              hover-nav-item-trigger=""
                            >
                              <div className="btn_label">
                                <NavItem href="#" label="Let’s Talk" />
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
                          <U n={24} className="b-mob" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="services-cms_list_item w-dyn-item"
                    data-reveal-first=""
                    data-tab-content="project-management"
                    role="listitem"
                  >
                    <div className="services-card">
                      <div className="grid">
                        <div className="services-card_img-1" data-tab="slide">
                          <div className="img-w">
                            <Img
                              file="6a6f7ba2faf835ece0bdee1e_project-j-interior-18.webp"
                              srcw="500 800 1080 1600 1800"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                        <div className="services-card_title">
                          <h3 className="h1 text-dark" data-tab="h">
                            Project Management
                          </h3>
                          <U n={16} />
                        </div>
                        <div className="services-card_desc">
                          <p className="p1 text-dark" data-tab="p">
                            Our in-house team oversees every stage of execution on site, ensuring efficient delivery, cost control, and uncompromising quality.
                          </p>
                          <U n={24} />
                          <div className="services-card_info_btn" data-tab="ctn">
                            <div
                              className="btn"
                              data-modal-cta-btn="cta"
                              hover-btn=""
                              hover-nav-item-trigger=""
                            >
                              <div className="btn_label">
                                <NavItem href="#" label="Let’s Talk" />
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
                          <U n={24} className="b-mob" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="services-cms_list_item w-dyn-item"
                    data-reveal-first=""
                    data-tab-content="sale-execution"
                    role="listitem"
                  >
                    <div className="services-card">
                      <div className="grid">
                        <div className="services-card_img-1" data-tab="slide">
                          <div className="img-w">
                            <Img
                              file="6a6f7bb3d699d52295056f32_the-den-14.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                            />
                          </div>
                        </div>
                        <div className="services-card_title">
                          <h3 className="h1 text-dark" data-tab="h">
                            Styling & Handover
                          </h3>
                          <U n={16} />
                        </div>
                        <div className="services-card_desc">
                          <p className="p1 text-dark" data-tab="p">
                            Completing the space with furniture, art and accessories, and handing over a finished interior ready for your griha pravesh.
                          </p>
                          <U n={24} />
                          <div className="services-card_info_btn" data-tab="ctn">
                            <div
                              className="btn"
                              data-modal-cta-btn="cta"
                              hover-btn=""
                              hover-nav-item-trigger=""
                            >
                              <div className="btn_label">
                                <NavItem href="#" label="Let’s Talk" />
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
                          <U n={24} className="b-mob" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <U n={128} />
          </div>
          <div className="w_shadow _30" data-video-playpause="">
            <Video
              sources={[["/assets/shadow_services.webm", "video/webm"]]}
              poster="/assets/6a0143cf42fe49cfaaf561cb_shadow_services_01.webp"
              className="video h-auto"
              preload="auto"
              disablePictureInPicture
            />
          </div>
        </div>
      </div>
    </section>
  )
}
