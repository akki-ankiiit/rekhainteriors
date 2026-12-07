import React from 'react'
import { Img, Line, U } from '../../components/ui'

export default function AmenSection() {
  return (
    <section className="section clip" data-bg="light">
      <div className="container">
        <div className="amen-w">
          <div className="amen-s">
            <U n={128} />
            <div className="amen-cms scrollbar-none w-dyn-list">
              <div className="amen-cms_list w-dyn-items" role="list">
                <div className="amen-cms_list_item w-dyn-item" role="listitem">
                  <div className="grid">
                    <div className="amen-card theme_on-color" data-scroll-reveal="card" hover-card="">
                      <div className="amen-card_info" />
                      <div className="img-w h-auto mob_amen-card_img">
                        <Img
                          file="6a6f800efaf835ece0bf44cc_project-j-interior-nine.webp"
                          srcw="500 800 1080 1575"
                          sizes="100vw"
                          alt=""
                          className="img h-auto mob_amen-card_img"
                          data-lightbox=""
                          hover="img"
                          loading="eager"
                          floating-tip-trigger="gallery"
                        />
                        <div className="img-over-grad x1 top _30" />
                        <div className="img-over-grad x2 bot _30" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="amen-cms_list_item w-dyn-item" role="listitem">
                  <div className="grid">
                    <div className="amen-card theme_on-color" data-scroll-reveal="card" hover-card="">
                      <div className="amen-card_info" />
                      <div className="img-w h-auto mob_amen-card_img">
                        <Img
                          file="6a6f805e197e117f7d7ea1ac_project-j-8.webp"
                          srcw="500 800 1080 1600 1920"
                          sizes="100vw"
                          alt=""
                          className="img h-auto mob_amen-card_img"
                          data-lightbox=""
                          hover="img"
                          loading="eager"
                          floating-tip-trigger="gallery"
                        />
                        <div className="img-over-grad x1 top _30" />
                        <div className="img-over-grad x2 bot _30" />
                      </div>
                    </div>
                    <div className="amen-s_quote b-desk">
                      <div className="a1" data-scroll-reveal="ctn">
                        “
                      </div>
                      <div className="amen-s_quote_c w-clearfix">
                        <div className="red-line_title" />
                        <p className="h2 text-dark text-pretty" data-scroll-reveal="p">
                          Our vision is to create a home the family never wishes to leave—where design, nature, wellness and work exist in harmony, rooted in Indian ways of living. Every element is considered to enrich daily life.
                        </p>
                      </div>
                      <U n={64} />
                      <div className="amen-s_quote_author">
                        <div className="l1 text-dark" data-scroll-reveal="p">
                          Rekha
                        </div>
                        <div className="h3 s text-dark" data-scroll-reveal="p">
                          Founder, Rekha Interiors
                        </div>
                      </div>
                      <U n={128} />
                    </div>
                  </div>
                </div>
                <div className="amen-cms_list_item w-dyn-item" role="listitem">
                  <div className="grid">
                    <div className="amen-card theme_on-color" data-scroll-reveal="card" hover-card="">
                      <div className="amen-card_info" />
                      <div className="img-w h-auto mob_amen-card_img">
                        <Img
                          file="6a6f80790ad91bcb028dc732_project-j-interior-three.webp"
                          srcw="500 800 1080 1600 1680"
                          sizes="100vw"
                          alt=""
                          className="img h-auto mob_amen-card_img"
                          data-lightbox=""
                          hover="img"
                          loading="eager"
                          floating-tip-trigger="gallery"
                        />
                        <div className="img-over-grad x1 top _30" />
                        <div className="img-over-grad x2 bot _30" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="amen-cms_list_item w-dyn-item" role="listitem">
                  <div className="grid">
                    <div className="amen-card theme_on-color" data-scroll-reveal="card" hover-card="">
                      <div className="amen-card_info" />
                      <div className="img-w h-auto mob_amen-card_img">
                        <Img
                          file="6a6f809ec13831cf357172e4_project-j-interior-18.webp"
                          srcw="500 800 1080 1600 1800"
                          sizes="100vw"
                          alt=""
                          className="img h-auto mob_amen-card_img"
                          data-lightbox=""
                          hover="img"
                          loading="eager"
                          floating-tip-trigger="gallery"
                        />
                        <div className="img-over-grad x1 top _30" />
                        <div className="img-over-grad x2 bot _30" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="amen-s_quote b-mob">
                      <div className="a1" data-scroll-reveal="ctn">
                        “
                      </div>
                      <div className="amen-s_quote_c w-clearfix">
                        <div className="red-line_title" />
                        <p className="h2 text-dark text-pretty" data-scroll-reveal="p">
                          Our vision is to create a home the family never wishes to leave—where design, nature, wellness and work exist in harmony, rooted in Indian ways of living. Every element is considered to enrich daily life.
                        </p>
                      </div>
                      <U n={64} />
                      <div className="amen-s_quote_author">
                        <div className="l1 text-dark" data-scroll-reveal="p">
                          Rekha
                        </div>
                        <div className="h3 s text-dark" data-scroll-reveal="p">
                          Founder, Rekha Interiors
                        </div>
                      </div>
                      <U n={128} />
                    </div>
            </div>
          </div>
          <div className="w_bg">
            <div className="w_bg_line">
              <div className="w_bg_line_l-50">
                <Line shape="t-b" variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
