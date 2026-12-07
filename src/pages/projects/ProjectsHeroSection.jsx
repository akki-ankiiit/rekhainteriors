import React from 'react'
import { Line, U, Video } from '../../components/ui'

export default function ProjectsHeroSection() {
  return (
    <section className="section" data-bg="light">
      <div className="container">
        <div className="projects-hero-w">
          <div className="projects-hero-s">
            <div className="projects-hero-s_t">
              <U n={128} />
              <div className="grid">
                <div className="projects-hero-s_title">
                  <h1
                    className="h2 a-center text-dark text-balance"
                    data-prevent-flicker=""
                    data-scroll-reveal="h"
                  >
                    Spaces Defined by Uncompromising Detail
                  </h1>
                </div>
              </div>
            </div>
            <div className="projects-hero-s_c">
              <div className="grid">
                <div className="projects-hero-s_desc">
                  <U n={64} className="b-mob" />
                  <p className="l1 med a-center text-gray" data-prevent-flicker="" data-scroll-reveal="p">
                    Considered interiors built with intention and designed to endure
                  </p>
                  <U n={96} className="b-mob" />
                </div>
              </div>
            </div>
            <div className="projects-hero-s_b">
              <div className="grid">
                <div className="projects-hero-s_lead">
                  <h2 className="h3 a-center text-dark" data-prevent-flicker="" data-scroll-reveal="p">
                    Homes, Offices and Hospitality Across India
                  </h2>
                </div>
              </div>
              <U n={8} />
            </div>
          </div>
          <div className="w_bg">
            <div className="w_bg_line b-desk">
              <div className="w_bg_line_l-50">
                <Line shape="t-b" variant="dark" />
              </div>
              <div className="w_bg_line_l-25">
                <Line shape="lt-rb" variant="dark" />
              </div>
              <div className="w_bg_line_r-50">
                <Line shape="t-b" variant="dark" />
              </div>
              <div className="w_bg_line_r-25">
                <Line shape="lb-rt" variant="dark" />
              </div>
            </div>
          </div>
          <div className="w_shadow _30 projects-hero-w_shadow" data-video-playpause="">
            <Video
              sources={[["/assets/shadow_projects_export.webm", "video/webm"]]}
              poster="/assets/6a01267b2163cef7bb84d342_shadow_projects_01.webp"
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
