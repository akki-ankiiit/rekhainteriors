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
                            Our design responds sensitively to its surroundings, allowing the interior to feel rooted in the Goan landscape, with calm, natural materials, deep verandahs and generous light.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-scroll-reveal="ctn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="6" />
                          </div>
                        </div>
                      </div>
                      <div className="inside-desc-cms_list_item" data-reveal-first="">
                        <div className="inside-desc-card">
                          <p className="p1 text-dark" data-card="p">
                            We design every entrance as a one-of-a-kind arrival—a considered threshold, a carved timber door and a first glimpse of the courtyard beyond—creating a sense of anticipation, beauty and belonging each time you come home.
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
                            {"Each project features a unique façade, distinctive textures and a carefully curated material palette. We favour timeless natural materials, selected for their enduring beauty, longevity and suitability for India’s tropical monsoon climate."}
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
                            Our ethos is to combine the finest materials with exceptional attention to detail, creating homes that feel effortlessly comfortable, relaxed and refined—where luxury is felt, never displayed.
                          </p>
                          <U n={24} />
                          <div className="inside-desc-card_btn" data-card="ctn">
                            <Btn href="#" label="View gallery" icon="plus" data-lightbox-btn="16" />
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
                              file="6a77784887400e8bbe0f9fbf_project-j-11.webp"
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
                              file="6a77811ea594e82a1eab26a0_project-j-7.webp"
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
                              file="6a7781681f6681ee558d0f8d_project-j-10.webp"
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
                              file="6a77788c5602baca072c3a39_project-j-2.webp"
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
                              file="6a77810629f713ececd44314_project-j-1.webp"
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
                              file="6a77810d8c899361d7665ee3_project-j-3.webp"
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
                              file="6a7781100fce7dcd2beb6631_project-j-4.webp"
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
                              file="6a777aaf5ccd5fb6f3e1300f_project-j-8.webp"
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
                              file="6a7780660f99e92877990218_project-j-5.webp"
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
                              file="6a77806b0fce7dcd2beb4872_project-j-6.webp"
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
                              file="6a77829c6073481f44b214cd_project-j-interior-1.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829c660d00c6bccb18e5_project-j-interior-11.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829c640a614f856c3b51_project-j-interior-13.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829c4d8e47d28664a3bf_project-j-interior-15.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829cade7614cd5d6d1ce_project-j-interior-17.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829cade7614cd5d6d1c0_project-j-interior-18.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829cd6588f0a29f23fb7_project-j-interior-26.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829c4d8e47d28664a3ab_project-j-interior-33.webp"
                              srcw="500 800 1080 1600 1800"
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
                              file="6a77829c990004e5ded780a5_project-j-interior-five.webp"
                              srcSetFiles={[["6a77829c990004e5ded780a5_project-j-interior-five-p-500.png", 500], ["6a77829c990004e5ded780a5_project-j-interior-five-p-800.png", 800], ["6a77829c990004e5ded780a5_project-j-interior-five.webp", 1680]]}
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
                              file="6a77829c962c0290fc4a0ec3_project-j-interior-three.webp"
                              srcw="500 800 1080 1600 1680"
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
                              file="6a77829cf6ef788d0eb92a2b_project-j-interior-two.webp"
                              srcw="500 800 1080 1600 1680"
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
