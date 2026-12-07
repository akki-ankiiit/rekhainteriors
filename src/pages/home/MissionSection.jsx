import React from 'react'
import { Img, Line, U } from '../../components/ui'

export default function MissionSection() {
  return (
    <section className="section theme_on-dark" data-bg="dark">
      <div className="container">
        <div className="mission-w">
          <div className="mission-s">
            <U n={8} />
            <h3 className="grid h1 text-dark">
              <span className="mission-s_title-l b-desk">
                <span className="mission-s_title_line" data-scroll-reveal="h">
                  Exceptional
                </span>
              </span>
              <span className="mission-s_title-r w-clearfix" data-scroll-reveal="h">
                <span className="mob_mission-s_title_word">
                  Exceptional
                </span>
                <span className="mission-s_title_line">
                  Spaces
                </span>
                <span className="mission-s_title_offset" />
                <span className="mission-s_title_line">
                  for Refined
                </span>
                <span className="mission-s_title_line">
                  Living
                </span>
              </span>
            </h3>
            <U n={48} />
            <div className="grid">
              <div className="mission-s_img">
                <div className="img-w">
                  <Img
                    file="6a7f7f8d8121287c482aced6_project-s-9.webp"
                    srcw="500 800 1080 1600 1920"
                    sizes="(max-width: 1920px) 100vw, 1920px"
                    alt="Modern living room with beige sofas, armchairs, tall lamps, and abstract wall art behind."
                    className="img"
                    loading="eager"
                  />
                </div>
              </div>
              <div className="mission-s_content">
                <U n={16} />
                <div className="grid _4-columns">
                  <div className="mission-s_title">
                    <h2 className="p1 bold text-dark" data-scroll-reveal="p">
                      Mission
                    </h2>
                    <U n={8} />
                  </div>
                  <div className="mission-s_desc">
                    <p className="p1 text-dark" data-scroll-reveal="p">
                      To deliver a seamless alignment of design thinking and meticulous execution—controlling the narrative from concept to detailing to site delivery, to create interiors of enduring relevance.
                    </p>
                    <U n={128} className="b-mob" />
                  </div>
                </div>
              </div>
            </div>
            <U n={8} />
          </div>
          <div className="w_bg">
            <div className="w_bg_line b-desk">
              <div className="w_bg_line_100">
                <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
              </div>
              <div className="w_bg_line_r-50">
                <Line shape="lb-rt" variant="light" wv="faa2e498-e647-6c77-1791-5acb983c77d8" />
              </div>
            </div>
            <div className="w_bg_line b-mob">
              <div className="w_bg_line_100">
                <Line shape="lb-rt" variant="light" wv="faa2e498-e647-6c77-1791-5acb983c77d8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
