import React from 'react'
import { Link } from 'react-router-dom'
import { Btn, Img, U } from '../../components/ui'

export default function PurposeSection() {
  return (
    <section className="section theme_on-color" data-snap="" data-bg="color">
      <div className="container">
        <div className="purpose-w">
          <div className="purpose-s">
            <div className="purpose-s_t b-desk" />
            <div className="purpose-s_c">
              <U n={192} className="b-mob" />
              <div className="b-desk">
                <h3 className="grid h1 text-dark" data-scroll-reveal="w">
                  <span className="purpose-s_title_line-1" data-scroll-reveal="h">
                    Creating
                  </span>
                  <span className="purpose-s_title_line-3" data-scroll-reveal="h">
                    Generational
                  </span>
                  <span className="purpose-s_title_line-4 a-right" data-scroll-reveal="h">
                    Spaces
                  </span>
                </h3>
              </div>
              <div className="b-mob">
                <div className="grid">
                  <div className="mob_purpose-s_title">
                    <h3 className="h1 text-dark" data-scroll-reveal="h">
                      Creating GenerationalSpaces
                    </h3>
                  </div>
                </div>
                <U n={64} />
              </div>
            </div>
            <div className="purpose-s_b">
              <div className="grid">
                <div className="purpose-s_desc">
                  <p className="p1 text-dark" data-scroll-reveal="p">
                    Each project begins with a clear vision to create spaces that balance elegance, comfort, and a strong sense of place. The result is design that feels timeless and quietly distinctive.
                  </p>
                  <U n={24} />
                  <div className="purpose-s_desc_btn" data-scroll-reveal="ctn" data-tab="ctn">
                    <Btn href="/projects" label="Learn more" icon="arrowUpRight" />
                  </div>
                  <U n={8} className="b-desk" />
                  <U n={192} className="b-mob" />
                </div>
              </div>
            </div>
          </div>
          <div className="w_bg">
            <div className="smart-bg-cms w-dyn-list">
              <div className="smart-bg-cms_list w-dyn-items" role="list">
                <div className="smart-bg-cms_list_item w-dyn-item" role="listitem">
                  <div className="smart-bg-card">
                    <div className="img-or-video" data-video-playpause="">
                      <div className="img-or-video_img">
                        <div className="img-w" data-parallax="w">
                          <Img
                            file="69f7d28e73a47563bcdae70c_img20 1.webp"
                            srcw="500 800 1080 1600 1920"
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
                                <Link className="projects-data-card w-inline-block" to="/projects/aangan-residence">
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
                    <div className="img-over-grad _30" />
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
