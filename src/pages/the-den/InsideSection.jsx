import React from 'react'
import { Btn, Img, Line, U } from '../../components/ui'

export default function InsideSection() {
  return (
    <section className="section clip theme_on-color" data-bg="color">
      <div className="container">
        <div className="inside-w" data-parallax="w">
          <div className="inside-s">
            <div className="inside-s_screen">
              <div className="inside-s_screen_t">
                <U n={128} />
                <div className="grid">
                  <div className="inside-s_screen_title">
                    <h2 className="l1 text-dark" data-scroll-reveal="p">
                      What's Inside
                    </h2>
                  </div>
                </div>
              </div>
              <div className="inside-s_screen_b">
                <div className="grid">
                  <div className="inside-desc-cms">
                    <div className="inside-desc-cms_list">
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-scroll-reveal="p" data-card="p">
                            The boardroom combines fully bespoke furniture with high-gloss timber cladding and advanced lighting, creating a sophisticated setting for focused discussions and decisive thinking.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-scroll-reveal="ctn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="8" />
                          </div>
                        </div>
                      </div>
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-card="p">
                            The office evokes the gravitas of traditional executive and statesmanlike interiors, reimagined for a new generation—a distinguished setting for focused work, private conversations and hosting meetings of importance.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="13" />
                          </div>
                        </div>
                      </div>
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-card="p">
                            The modern executive office is a setting for meaningful conversations and important decisions, elevated by best-in-class service and dining. Advanced media technology also transforms the space, offering an immersive, cinema-like experience.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="19" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <U n={48} className="b-desk" />
                <U n={128} className="b-mob" />
              </div>
            </div>
            <div className="inside-title-cms">
              <div className="inside-title-cms_list">
                <div className="inside-title-cms_list_item">
                  <div className="inside-title-card">
                    <div className="grid">
                      <div className="inside-title-card_title">
                        <h3 className="h1 text-dark" data-scroll-reveal="h">
                          Board Room
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="inside-title-cms_list_item">
                  <div className="inside-title-card">
                    <div className="grid">
                      <div className="inside-title-card_title">
                        <h3 className="h1 text-dark" data-scroll-reveal="h">
                          The Office
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="inside-title-cms_list_item">
                  <div className="inside-title-card">
                    <div className="grid">
                      <div className="inside-title-card_title">
                        <h3 className="h1 text-dark" data-scroll-reveal="h">
                          Executive Lounge
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w_bg">
            <div className="w_bg_line">
              <div className="w_bg_line_l-50">
                <Line shape="t-b" variant="white" wv="f8d82d40-67d0-264f-e8ef-ac8ecf7f8c05" />
              </div>
            </div>
            <div className="inside-img-cms" data-parallax-img-out="" data-parallax-img-in="">
              <div className="inside-img-cms_list">
                <div className="inside-img-cms_list_item" data-slider="">
                  <div className="gallery-cms w-dyn-list">
                    <div className="gallery-cms_list w-dyn-items" role="list">
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778c79962c0290fc4badd1_the-den-6.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778dceb9173d8e558ea965_the-den-5.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778dce06fed1a542211828_the-den-9.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778dce9e4a4c8559ead87c_the-den-10.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778dceed13f247275976f6_the-den-12.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gallery-slide_pag" data-slider="pag">
                    <div className="gallery-slide_pag_prev" floating-tip-trigger="prev" data-slider="prev" />
                    <div className="gallery-slide_pag_next" floating-tip-trigger="next" data-slider="next" />
                  </div>
                </div>
                <div className="inside-img-cms_list_item" data-slider="">
                  <div className="gallery-cms w-dyn-list">
                    <div className="gallery-cms_list w-dyn-items" role="list">
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778c91f4e3c41569a4f01f_the-den-15.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e4c2e5bff50f4334363_the-den-13.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e4ce05c99db3fbe890f_the-den-14.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e4c3da82c4b99fed18c_the-den-19.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e4c39669d4a49061121_the-den-20.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e4c2e5bff50f4334371_the-den-21.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gallery-slide_pag" data-slider="pag">
                    <div className="gallery-slide_pag_prev" floating-tip-trigger="prev" data-slider="prev" />
                    <div className="gallery-slide_pag_next" floating-tip-trigger="next" data-slider="next" />
                  </div>
                </div>
                <div className="inside-img-cms_list_item" data-slider="">
                  <div className="gallery-cms w-dyn-list">
                    <div className="gallery-cms_list w-dyn-items" role="list">
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778cad4d8e47d286663608_the-den-17.webp"
                              srcw="500 800 1080 1600 1920"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e7d6073481f44b422b0_the-den-1.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e7e971741fc33157cd9_the-den-4.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                      <div
                        className="gallery-cms_list_item w-dyn-item w-dyn-repeater-item"
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="inside-img-card">
                          <div className="img-w">
                            <Img
                              file="6a778e7eb2ad1918e61d7fd9_the-den-22.webp"
                              srcw="500 800 1080 1600 1697"
                              sizes="100vw"
                              alt=""
                              className="img inside-img-card_img"
                              data-slider="img"
                              data-lightbox=""
                              loading="eager"
                            />
                            <div className="img-over-grad x3 top _30" />
                            <div className="img-over-grad x5 bot" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="gallery-slide_pag" data-slider="pag">
                    <div className="gallery-slide_pag_prev" floating-tip-trigger="prev" data-slider="prev" />
                    <div className="gallery-slide_pag_next" floating-tip-trigger="next" data-slider="next" />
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
