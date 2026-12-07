import React from 'react'
import { Link } from 'react-router-dom'
import { Img, U } from '../../components/ui'

export default function ProjectsSection() {
  return (
    <section className="section theme_on-color" data-bg="color">
      <div className="container">
        <div className="projects-w">
          <div className="projects-s">
            <div className="projects-cms w-dyn-list">
              <div className="projects-cms_list w-dyn-items" role="list">
                <div className="projects-cms_list_item w-dyn-item" role="listitem">
                  <div className="project-card" data-mob="off" data-parallax="w">
                    <Link
                      className="project-card_link w-inline-block"
                      to="/projects/sukoon-residence"
                      floating-tip-trigger="view-project"
                    />
                    <div className="project-card_img">
                      <div className="project_img">
                        <div className="img-w">
                          <Img
                            file="6a7782f206fed1a5421f33b9_project-s-7.webp"
                            srcw="500 800 1080 1600 2000 2560"
                            sizes="100vw"
                            alt=""
                            className="img-p-s"
                            data-parallax-img-in=""
                            data-parallax-img-out=""
                            loading="eager"
                          />
                          <div className="img-over-grad x5 bot" />
                        </div>
                      </div>
                    </div>
                    <div className="project-card_info">
                      <div className="project-card_info_c">
                        <div className="data-list">
                          <p className="l1 text-dark" data-scroll-reveal="p">
                            Alibaug, Maharashtra
                          </p>
                        </div>
                        <U n={8} />
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          Sukoon Residence
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="projects-cms_list_item w-dyn-item" role="listitem">
                  <div className="project-card" data-mob="off" data-parallax="w">
                    <Link
                      className="project-card_link w-inline-block"
                      to="/projects/aangan-residence"
                      floating-tip-trigger="view-project"
                    />
                    <div className="project-card_img">
                      <div className="project_img">
                        <div className="img-w">
                          <Img
                            file="6a6f7ebe9b897dc237a9b051_project-j-5.webp"
                            srcw="500 800 1080 1600 1920"
                            sizes="100vw"
                            alt=""
                            className="img-p-s"
                            data-parallax-img-in=""
                            data-parallax-img-out=""
                            loading="eager"
                          />
                          <div className="img-over-grad x5 bot" />
                        </div>
                      </div>
                    </div>
                    <div className="project-card_info">
                      <div className="project-card_info_c">
                        <div className="data-list">
                          <p className="l1 text-dark" data-scroll-reveal="p">
                            Assagao, Goa
                          </p>
                        </div>
                        <U n={8} />
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          Aangan Residence
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="projects-cms_list_item w-dyn-item" role="listitem">
                  <div className="project-card" data-mob="off" data-parallax="w">
                    <Link
                      className="project-card_link w-inline-block"
                      to="/projects/the-diwan"
                      floating-tip-trigger="view-project"
                    />
                    <div className="project-card_img">
                      <div className="project_img">
                        <div className="img-w">
                          <Img
                            file="6a778aab1f6681ee558e6866_the-den-13.webp"
                            srcw="500 800 1080 1600 1920"
                            sizes="100vw"
                            alt=""
                            className="img-p-s"
                            data-parallax-img-in=""
                            data-parallax-img-out=""
                            loading="eager"
                          />
                          <div className="img-over-grad x5 bot" />
                        </div>
                      </div>
                    </div>
                    <div className="project-card_info">
                      <div className="project-card_info_c">
                        <div className="data-list">
                          <p className="l1 text-dark" data-scroll-reveal="p">
                            Bandra Kurla Complex, Mumbai
                          </p>
                        </div>
                        <U n={8} />
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          The Diwan
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="projects-cms_list_item w-dyn-item" role="listitem">
                  <div className="project-card" data-mob="off" data-parallax="w">
                    <div className="project-card_img">
                      <div className="project_img">
                        <div className="img-w">
                          <Img
                            file="69f7d29f3fc5f681b08f23eb_img22 1.webp"
                            srcw="500 800 1080 1600 1920"
                            sizes="100vw"
                            alt=""
                            className="img-p-s"
                            data-parallax-img-in=""
                            data-parallax-img-out=""
                            loading="eager"
                          />
                          <div className="img-over-grad x5 bot" />
                        </div>
                      </div>
                    </div>
                    <div className="project-card_info">
                      <div className="project-card_info_c">
                        <div className="data-list">
                          <p className="l1 text-dark" data-scroll-reveal="p">
                            New Delhi
                          </p>
                          <div className="data-list_divider" data-scroll-reveal="p" />
                          <p className="l1 text-dark" data-scroll-reveal="p">
                            Coming soon
                          </p>
                        </div>
                        <U n={8} />
                        <h3 className="h2 text-dark" data-scroll-reveal="h">
                          Gulmohar Residence
                        </h3>
                      </div>
                    </div>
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
