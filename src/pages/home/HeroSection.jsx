import React from 'react'
import { Link } from 'react-router-dom'
import { Img, NavItem, U, Video } from '../../components/ui'

export default function HeroSection() {
  return (
    <div className="s-w">
      <section className="section theme_on-color" id="hero" data-bg="color" data-parallax-s-out="">
        <div className="container">
          <div className="hero-w">
            <div className="hero-s">
              <div className="hero-s_t" />
              <div className="hero-s_b">
                <div className="grid">
                  <div className="hero-s_title">
                    <div className="hero-s_title_">
                      <h1 className="h1 text-dark" data-prevent-flicker="" data-scroll-reveal="h">
                        {"Crafting Refined Indian Homes & Iconic Interiors"}
                      </h1>
                    </div>
                    <U n={64} />
                    <U n={48} className="b-mob" />
                    <div className="hero-s_btn b-desk">
                      <NavItem
                        href="#about"
                        label="scroll to explore"
                        data-prevent-flicker=""
                        data-scroll-reveal="p"
                      />
                    </div>
                    <U n={8} />
                  </div>
                </div>
              </div>
            </div>
            <div className="w_bg">
              <div className="img-over-grad x3 top _30" />
              <div className="smart-bg-cms w-dyn-list">
                <div className="smart-bg-cms_list w-dyn-items" role="list">
                  <div className="smart-bg-cms_list_item w-dyn-item" role="listitem">
                    <div className="smart-bg-card">
                      <div className="img-or-video" data-video-playpause="">
                        <div className="img-or-video_video">
                          <div className="video-w" data-parallax="w">
                            <Video
                              src="/assets/project-j_src.mp4"
                              className="video"
                              preload="auto"
                              disablePictureInPicture
                              data-parallax="img"
                            />
                          </div>
                        </div>
                        <div className="img-or-video_img">
                          <div className="img-w" data-parallax="w">
                            <Img
                              file="6a5d29004c8783adb443b469_image_2026-07-19_224344489.webp"
                              srcw="500 800 1080 1600 2000 2560"
                              sizes="100vw"
                              alt=""
                              className="img"
                              loading="eager"
                              data-parallax="img"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="smart-bg-card_c">
                        <div className="grid">
                          <div className="smart-bg-card_info">
                            <div className="projects-data-cms w-dyn-list">
                              <div className="projects-data-cms_list w-dyn-items" role="list">
                                <div className="projects-data-cms_list_item w-dyn-item" role="listitem">
                                  <Link
                                    className="projects-data-card w-inline-block"
                                    to="/projects/aangan-residence"
                                  >
                                    <div className="projects-data-card_index">
                                      <div
                                        className="l1 text-dark"
                                        data-scroll-reveal="p"
                                        data-prevent-flicker=""
                                      >
                                        P3
                                      </div>
                                    </div>
                                    <div className="projects-data-card_name">
                                      <div
                                        className="l1 text-dark"
                                        data-prevent-flicker=""
                                        data-scroll-reveal="p"
                                      >
                                        Aangan Residence
                                      </div>
                                      <div
                                        className="h3 s text-dark"
                                        data-prevent-flicker=""
                                        data-scroll-reveal="p"
                                      >
                                        Assagao, Goa
                                      </div>
                                    </div>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="img-over-grad x5 bot _30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
