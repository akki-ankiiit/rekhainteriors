import React from 'react'
import { Line, U, Video } from '../../components/ui'
import { IcoPlay } from '../../components/icons'

export default function OverviewSection() {
  return (
    <section className="section clip" data-bg="light">
      <div className="container">
        <div className="overview-w">
          <div className="overview-s">
            <U n={128} />
            <div className="grid">
              <div className="overview-s_lead">
                <div className="overview-s_lead_overview w-clearfix">
                  <div className="red-line_title">
                    <div className="l1 text-dark" data-scroll-reveal="p">
                      Overview
                    </div>
                  </div>
                  <h2 className="h2 text-dark" data-scroll-reveal="p">
                    Rekha Interiors is designing a private beachfront residence in Alibaug, Maharashtra, crafted around the sea breeze, soft coastal light and a strong sense of privacy. Every room is considered in detail, from Vastu-informed layouts and joinery to lighting and furniture, creating a truly rare weekend-home experience.
                  </h2>
                  <U n={128} />
                </div>
                <div className="grid _7-columns">
                  <div className="overview-s_desc">
                    <p className="p1 text-dark" data-scroll-reveal="p">
                      The sea, soft light and a restrained palette of limestone and brass offer a rare sense of privacy and connection to nature.
                    </p>
                    <U n={48} />
                  </div>
                </div>
                <div className="overview-s_lead_line">
                  <Line shape="lb-rt" variant="dark" />
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="overview-s_data">
                <div className="overview-s_data_list">
                  <div className="overview-s_data_list_item">
                    <div className="overview-data-card">
                      <div className="overview-data-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                      <div className="grid _9-columns">
                        <div className="overview-data-card_title">
                          <div className="l1 text-dark" data-scroll-reveal="p">
                            <strong />
                            <strong>
                              Location
                            </strong>
                          </div>
                        </div>
                        <div className="overview-data-card_value">
                          <h3 className="h3 text-dark mob_a-right" data-scroll-reveal="p">
                            Alibaug, Maharashtra
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overview-s_data_list_item">
                    <div className="overview-data-card">
                      <div className="overview-data-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                      <div className="grid _9-columns">
                        <div className="overview-data-card_title">
                          <div className="l1 text-dark" data-scroll-reveal="p">
                            Built-up Area
                          </div>
                        </div>
                        <div className="overview-data-card_value">
                          <h3 className="h3 text-dark mob_a-right" data-scroll-reveal="p">
                            12,000 sq ft
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overview-s_data_list_item">
                    <div className="overview-data-card">
                      <div className="overview-data-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                      <div className="grid _9-columns">
                        <div className="overview-data-card_title">
                          <div className="l1 text-dark" data-scroll-reveal="p">
                            Completion
                          </div>
                        </div>
                        <div className="overview-data-card_value">
                          <h3 className="h3 text-dark mob_a-right" data-scroll-reveal="p">
                            Q2 2028
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overview-s_data_list_item">
                    <div className="overview-data-card">
                      <div className="overview-data-card_line">
                        <Line shape="h" variant="10" />
                      </div>
                      <div className="grid _9-columns">
                        <div className="overview-data-card_title">
                          <div className="l1 text-dark" data-scroll-reveal="p">
                            {"Architecture & Interiors"}
                          </div>
                        </div>
                        <div className="overview-data-card_value">
                          <h3 className="h3 text-dark mob_a-right" data-scroll-reveal="p">
                            Rekha Interiors
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <U n={128} />
            <div className="grid">
              <div
                className="overview-s_video theme_on-color"
                data-modal-video-btn="/assets/project-s_src.mp4"
                data-video-playpause=""
                hover-img-card=""
              >
                <div className="video-w">
                  <div className="img-over-grad _30" />
                  <Video
                    src="/assets/project-s_src.mp4"
                    className="video"
                    preload="metadata"
                    disablePictureInPicture
                    hover="img"
                  />
                </div>
                <div className="overview-s_video_label">
                  <div className="ico-16 text-dark">
                    <div className="ico w-embed">
                      <IcoPlay />
                    </div>
                  </div>
                  <div className="l1 text-dark">
                    Play reel
                  </div>
                </div>
              </div>
            </div>
            <U n={8} />
          </div>
          <div className="w_bg">
            <div className="w_bg_line">
              <div className="w_bg_line_l-50">
                <Line shape="t-b" variant="dark" />
              </div>
            </div>
          </div>
          <div className="overview-w_shadow" data-video-playpause="">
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
