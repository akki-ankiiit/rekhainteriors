import React from 'react'
import { Line, NavItem, U, Video } from '../../components/ui'

export default function AboutHeroSection() {
  return (
    <div className="s-w">
      <section className="section theme_on-gray isolate" data-parallax-s-out="" data-bg="light">
        <div className="container">
          <div className="about-hero-w">
            <div className="about-hero-s">
              <U n={8} />
              <div className="grid fill">
                <div className="about-hero-s_l">
                  <div className="about-hero-s_l_t">
                    <U n={128} />
                    <div className="l1 text-dark" data-prevent-flicker="" data-scroll-reveal="p">
                      Rekha Interiors
                    </div>
                  </div>
                  <div className="about-hero-s_l_b b-desk">
                    <NavItem
                      href="#our-values"
                      label="scroll to explore"
                      data-prevent-flicker=""
                      data-scroll-reveal="p"
                    />
                  </div>
                </div>
                <div className="about-hero-s_c">
                  <h1 className="h1 a-center text-dark" data-prevent-flicker="" data-scroll-reveal="h">
                    A Design Studio Crafting Spaces For Generations
                  </h1>
                </div>
                <div className="about-hero-s_r">
                  <div className="about-hero-s_r_t">
                    <U n={128} className="b-desk" />
                    <p className="p1 text-dark" data-prevent-flicker="" data-scroll-reveal="p">
                      Rekha Interiors is an interior architecture and design studio led by Rekha, working across India. We focus on a select number of exceptional projects, each defined by an uncompromising commitment to design, craftsmanship, and the enduring quality of the spaces we create.
                    </p>
                  </div>
                  <div className="about-hero-s_r_b b-mob">
                    <U n={32} />
                    <NavItem
                      href="#our-values"
                      label="scroll to explore"
                      data-prevent-flicker=""
                      data-scroll-reveal="p"
                    />
                  </div>
                </div>
              </div>
              <U n={8} />
            </div>
            <div className="w_bg">
              <div className="w_bg_line">
                <div className="w_bg_line_100">
                  <Line shape="t-b" variant="dark" />
                </div>
                <div className="w_bg_line_l-50">
                  <Line shape="lb-rt" variant="dark" />
                </div>
                <div className="w_bg_line_r-50">
                  <Line shape="lb-rt" variant="dark" />
                </div>
              </div>
            </div>
            <div className="w_shadow _50" data-video-playpause="">
              <Video
                sources={[["/assets/shadow_about.webm", "video/webm"]]}
                poster="/assets/6a01256b7001b49d9b72188f_shadow_about_01.webp"
                className="video h-auto"
                preload="auto"
                disablePictureInPicture
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
