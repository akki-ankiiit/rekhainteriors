import React from 'react'
import { Line, U, Video } from '../../components/ui'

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
                    Rekha Interiors' first commercial project is an exclusive private office in Mumbai's Bandra Kurla Complex. Designed for creativity and execution, every detail enhances efficiency and work-life balance, while sophisticated hosting spaces create an elegant setting for welcoming guests with true Indian hospitality.
                  </h2>
                  <U n={128} />
                </div>
                <div className="grid _7-columns" />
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
                            Bandra Kurla Complex, Mumbai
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
                            Buildable Area
                          </div>
                        </div>
                        <div className="overview-data-card_value">
                          <h3 className="h3 text-dark mob_a-right" data-scroll-reveal="p">
                            5,000 sq ft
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
                            Q2 2027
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
            <div className="grid" />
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
