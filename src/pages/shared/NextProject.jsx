import React from 'react'
import { Link } from 'react-router-dom'
import { Img, Line, NavItem, U } from '../../components/ui'
import { IcoArrowLeft } from '../../components/icons'

export default function NextProject({ current, next }) {
  return (
    <section className="section" data-bg="light">
      <div className="container">
        <div className="next-w">
          <div className="next-s">
            <div className="page-divider">
              <Line shape="h" variant="10" />
            </div>
            <div className="next-projects-cms w-dyn-list" data-next-entity={current}>
              <div className="next-projects-cms_list w-dyn-items" role="list">
                <div
                  className="next-projects-cms_list_item w-dyn-item"
                  data-next-entity-item={next.slug}
                  role="listitem"
                >
                  <div className="next-projects-card">
                    <Link
                      className="next-projects-card_link w-inline-block"
                      to={`/projects/${next.slug}`}
                      floating-tip-trigger="view-project"
                    />
                    <div className="next-projects-card_t">
                      <div className="next-projects-card_t_t">
                        <div className="b-mob">
                          <U n={128} />
                          <div className="next-projects-card_btn" data-scroll-reveal="p">
                            <div className="nav-item-ico" hover-nav-item-trigger="">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoArrowLeft />
                                </div>
                              </div>
                              <NavItem href="/projects" label="All projects" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="next-projects-card_t_b">
                        <div className="grid">
                          <div className="next-projects-card_title">
                            <div className="next-projects-card_btn" data-scroll-reveal="p">
                              <div className="b-mob">
                                <U n={16} />
                              </div>
                              <div className="b-desk">
                                <div className="nav-item-ico" hover-nav-item-trigger="">
                                  <div className="ico-16">
                                    <div className="ico w-embed">
                                      <IcoArrowLeft />
                                    </div>
                                  </div>
                                  <NavItem href="/projects" label="All projects" />
                                </div>
                              </div>
                            </div>
                            <div className="b-desk">
                              <U n={16} />
                              <div className="h1 text-dark" data-scroll-reveal="h">
                                Next
                              </div>
                            </div>
                            <div className="b-mob">
                              <U n={8} />
                              <div className="h2 text-dark" data-scroll-reveal="h">
                                Next
                              </div>
                            </div>
                          </div>
                          <div className="next-projects-card_name">
                            <div className="data-list a-center">
                              <div className="l1 text-dark" data-scroll-reveal="p">
                                {next.location}
                              </div>
                            </div>
                            <div className="b-desk">
                              <U n={16} />
                              <div className="h1 text-dark" data-scroll-reveal="h">
                                {next.title}
                              </div>
                            </div>
                            <div className="b-mob">
                              <U n={8} />
                              <div className="h2 text-dark" data-scroll-reveal="h">
                                {next.title.replace(' ', '')}
                              </div>
                            </div>
                          </div>
                        </div>
                        <U n={24} className="b-desk" />
                        <U n={8} className="b-mob" />
                      </div>
                    </div>
                    <div className="next-projects-card_b">
                      <div className="img-w" data-parallax="w">
                        <Img
                          file={next.file}
                          srcw={next.srcw}
                          sizes="100vw"
                          alt=""
                          className="img-p-s"
                          data-parallax="img"
                          loading="eager"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w_bg">
            <div className="w_bg_line b-desk">
              <div className="w_bg_line_r-50">
                <Line shape="lb-rt" variant="dark" />
              </div>
            </div>
            <div className="w_bg_line b-mob">
              <div className="w_bg_line_100">
                <Line shape="lb-rt" variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
