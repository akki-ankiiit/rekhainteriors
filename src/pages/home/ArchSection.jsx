import React from 'react'
import { Btn, Line, U, Video } from '../../components/ui'

export default function ArchSection() {
  return (
    <section className="section" data-snap="" data-bg="light">
      <div className="container">
        <div className="arch-w" data-video-playpause="">
          <div className="arch-s">
            <div className="arch-s_t">
              <div className="grid">
                <div className="arch-s_title">
                  <U n={192} className="b-mob" />
                  <h2 className="h1 text-dark" data-scroll-reveal="h">
                    Interiors for a Bespoke Life
                  </h2>
                  <U n={8} />
                </div>
              </div>
              <div className="arch-s_t_line b-mob">
                <Line shape="lb-rt" variant="dark" />
              </div>
              <div className="page-divider b-mob">
                <Line shape="h" variant="10" />
              </div>
            </div>
            <div className="arch-s_sketch" data-parallax="w">
              <canvas
                className="arch-s_sketch_scene"
                data-skech-scene=""
                data-parallax="img"
                width="300"
                height="150"
              />
            </div>
            <div className="arch-s_b">
              <div className="grid">
                <div className="arch-s_desc">
                  <U n={64} className="b-mob" />
                  <div className="grid _6-columns">
                    <div className="arch-s_desc_c">
                      <p className="p1 text-dark" data-scroll-reveal="p">
                        We do not subscribe to a single design style. Instead, we act as curators—hand-picking Indian stone, timber, textiles, artisans and finishes to match the unique identity of each client and space.
                      </p>
                      <U n={16} className="b-mob" />
                    </div>
                    <div className="arch-s_desc_c">
                      <p className="p1 text-dark" data-scroll-reveal="p">
                        Whether crafting a family home in Goa, an inspiring workspace in Mumbai, or a hospitality destination, we bring together craft, material and light to deliver interiors of uncompromising distinction and enduring character.
                      </p>
                    </div>
                  </div>
                  <U n={24} />
                  <div className="arch-s_btn" data-scroll-reveal="ctn">
                    <Btn href="/about" label="Learn more" icon="arrowUpRight" />
                  </div>
                  <U n={48} className="b-desk" />
                  <U n={96} className="b-mob" />
                </div>
              </div>
            </div>
          </div>
          <div className="w_bg e-none b-desk">
            <div className="w_bg_line">
              <div className="w_bg_line_100">
                <Line shape="l-r" variant="dark" />
              </div>
              <div className="w_bg_line_t-50">
                <Line shape="lb-rt" variant="dark" />
              </div>
            </div>
          </div>
          <div className="arch-w_shadow flip-h" data-video-playpause="">
            <Video
              sources={[["/assets/shadow_leaves.webm", "video/webm"]]}
              poster="/assets/6a01262c1c587d087a9ea11b_shadow_leaves_01.webp"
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
