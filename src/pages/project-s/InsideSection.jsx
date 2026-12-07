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
                            We sought to bring the tranquillity of Japanese landscapes to the Konkan coast, using sculptural bonsai, frangipani and intimate Zen gardens throughout the estate to create moments of calm and contemplation.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-scroll-reveal="ctn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="7" />
                          </div>
                        </div>
                      </div>
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-card="p">
                            Water features bring a sense of serenity to the arrival, while the entrance is carefully framed to reveal the sea from the very first glance.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="9" />
                          </div>
                        </div>
                      </div>
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-card="p">
                            Extended canopies create a bold architectural silhouette, while layers of Kota stone and limestone are paired with bronze and brass accents to form a striking yet timeless architectural statement.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="11" />
                          </div>
                        </div>
                      </div>
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-card="p">
                            The interiors embrace a warm, refined palette, while expansive glazing draws the surrounding gardens into the home, creating a seamless connection with nature.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="13" />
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
                          Landscaping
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
                          {"Entrance & Arrival"}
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
                          Facade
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
                          The Interior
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
                              file="6a77916b990004e5ded9c799_project-s-4.webp"
                              srcw="500 800 1080 1600 2000 2560"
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
                              file="6a7f93deea40c4b8efbed93e_project-s-5.webp"
                              srcw="500 800 1080 1600 2000 2560"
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
                              file="6a779181660d00c6bccd8862_project-s-3.webp"
                              srcw="500 800 1080 1600 2000 2560"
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
                              file="6a7f93d69d7eb232534bac12_project-s-1.webp"
                              srcw="500 800 1080 1600 2000 2560"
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
                              file="6a7791986ed37e5291785e45_project-s-8.webp"
                              srcw="500 800 1080 1600 2000 2560"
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
                              file="6a7f93eaf97ecf7713d45cba_project-s-6.webp"
                              srcw="500 800 1080 1600 2000 2560"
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
                              file="6a7f93f9bb3b94a929153b6f_project-s-12.webp"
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
                              file="6a7f93fc26e9e34cbb558841_project-s-11.webp"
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
                              file="6a7f940a08ca3dbc725ee2f5_project-s-13.webp"
                              srcw="500 800 1080 1358"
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
                              file="6a7f940aea40c4b8efbedfb7_project-s-14.webp"
                              srcw="500 800 1080 1358"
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
                              file="6a7f940a81382fd3fe9cbc81_project-s-15.webp"
                              srcw="500 800 1080 1358"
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
