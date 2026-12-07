import React from 'react'
import { Btn, Img, Line, U, Video } from '../../components/ui'

export default function AboutSection() {
  return (
    <section className="section theme_on-dark" id="about" data-bg="dark">
      <div className="container">
        <div className="about-w">
          <div className="about-s">
            <U n={128} />
            <div className="grid">
              <div className="about-s_img">
                <div className="img-w">
                  <Img
                    file="6a6f583c2c071c03352b3d5b_project-s-1.webp"
                    srcw="500 800 1080 1600 2000 2560"
                    sizes="(max-width: 2560px) 100vw, 2560px"
                    alt="Modern multi-level house with large glass windows, greenery on terraces, and palm trees in the background."
                    className="img"
                    loading="eager"
                  />
                </div>
                <div className="about-s_img_line b-mob">
                  <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
                </div>
              </div>
              <div className="about-s_lead w-clearfix">
                <div className="red-line_title">
                  <div className="l1 text-dark" data-scroll-reveal="p">
                    About
                  </div>
                </div>
                <h2 className="h2 text-dark text-pretty" data-scroll-reveal="p">
                  Rekha Interiors designs timeless interiors shaped by architecture, craftsmanship and considered detail, with a deep understanding of contemporary luxury. Each project begins with a clear vision - to create spaces that balance elegance, comfort and enduring character. The result is design that is timeless and quietly distinctive.
                </h2>
                <U n={64} />
                <div className="b-mob">
                  <div className="page-divider">
                    <Line shape="h" variant="10" />
                  </div>
                  <U n={8} />
                </div>
                <div className="about-s_lead_line b-mob">
                  <Line shape="lt-rb" variant="light" wv="94fca174-bee0-68b6-3405-902651807097" />
                </div>
              </div>
              <div className="about-s_content">
                <div className="grid _6-columns">
                  <div className="about-s_caption b-desk">
                    <p className="l1 med text-gray" data-scroll-reveal="p">
                      To craft exceptional interiors and refined experiences.
                    </p>
                  </div>
                  <div className="about-s_desc">
                    <U n={16} className="b-mob" />
                    <p className="p1 text-dark" data-scroll-reveal="p">
                      Rekha Interiors combines a refined design sensibility with meticulous execution to create exceptional residential, commercial, and hospitality interiors across India, rooted in Indian craft and ways of living. Our projects embody quality, innovation, and enduring value.
                      <br />
                      Every project is approached with an uncompromising attention to detail and a commitment to creating spaces people love to live and work in.
                    </p>
                    <U n={24} />
                    <div className="about-s_btn" data-scroll-reveal="ctn">
                      <Btn href="/about" label="Learn more" icon="arrowUpRight" />
                    </div>
                  </div>
                </div>
                <div className="about-s_content_line b-mob">
                  <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
                </div>
              </div>
            </div>
            <U n={128} />
            <div className="b-mob">
              <div className="page-divider">
                <Line shape="h" variant="10" />
              </div>
            </div>
          </div>
          <div className="w_bg b-desk">
            <div className="w_bg_line">
              <div className="w_bg_line_100">
                <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
              </div>
              <div className="w_bg_line_l-50">
                <Line shape="lb-rt" variant="light" wv="faa2e498-e647-6c77-1791-5acb983c77d8" />
              </div>
            </div>
          </div>
          <div className="w_shadow _75 about-w_shadow b-desk" data-video-playpause="">
            <Video
              sources={[["/assets/shadow_home.webm", "video/webm"]]}
              poster="/assets/6a014a5243ae1a46dba69ca2_shadow_home_01.webp"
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
