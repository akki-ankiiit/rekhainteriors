import React from 'react'
import { HoverLink, Line, NavItem, U, Video } from '../../components/ui'
import { IcoDot } from '../../components/icons'

export default function ContactSection() {
  return (
    <div className="s-w">
      <section className="section" data-parallax-s-out="" data-bg="light">
        <div className="container">
          <div className="contact-w">
            <div className="contact-s v-2" data-scroll-reveal="w">
              <div className="grid fill">
                <div className="contact-s_l">
                  <div className="contact-s_t">
                    <U n={8} />
                    <div className="contact-s_title v-2">
                      <U n={128} />
                      <h1 className="l1 text-dark" data-prevent-flicker="" data-scroll-reveal="p">
                        Get in Touch
                      </h1>
                      <U n={16} className="b-mob" />
                    </div>
                  </div>
                  <div className="contact-s_c">
                    <div className="contact-s_lead">
                      <h2 className="h2 text-dark" data-prevent-flicker="" data-scroll-reveal="h">
                        We Look Forward to Designing with You
                      </h2>
                    </div>
                  </div>
                  <div className="contact-s_b b-desk">
                    <div className="contact-s_social">
                      <div className="socials-cms w-dyn-list">
                        <div className="cms_empty-none w-dyn-empty" />
                      </div>
                      <U n={32} />
                    </div>
                  </div>
                </div>
                <div className="contact-s_r">
                  <div className="contact-s_t b-desk" />
                  <div className="contact-s_c">
                    <div className="contact-s_email">
                      <U n={8} className="b-mob" />
                      <div className="contact-cms w-dyn-list">
                        <div className="contact-cms_list w-dyn-items" role="list">
                          <div
                            className="contact-cms_list_item v-2 w-dyn-item"
                            data-empty="item"
                            role="listitem"
                          >
                            <div className="h2 text-a-gray" data-prevent-flicker="" data-scroll-reveal="h">
                              Visit us
                            </div>
                            <div className="h2 text-dark">
                              Pune, Maharashtra, India
                            </div>
                          </div>
                          <div
                            className="contact-cms_list_item v-2 w-dyn-item"
                            data-empty="item"
                            role="listitem"
                          >
                            <div className="h2 text-a-gray" data-prevent-flicker="" data-scroll-reveal="h">
                              Call us
                            </div>
                            <HoverLink
                              href="tel:+917821895563"
                              label="+91 78218 95563"
                              size="h2"
                              data-modal-close="mob"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="b-mob">
                        <U n={32} />
                        <div className="contact-s_social">
                          <div className="socials-cms w-dyn-list">
                            <div className="cms_empty-none w-dyn-empty" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contact-s_b">
                    <div className="grid _4-columns">
                      <div className="contact-s_desc">
                        <p className="p1" data-prevent-flicker="" data-scroll-reveal="p">
                          We do not advertise. We respond. If you have found us, you already know what you are looking for. Every message is read and answered personally, in complete confidence. Studio hours: Monday to Saturday, 10:00 – 19:00 IST.
                        </p>
                        <U n={24} />
                        <div className="contact-s_btn" data-prevent-flicker="" data-scroll-reveal="ctn">
                          <div
                            className="btn"
                            data-modal-cta-btn="cta"
                            hover-btn=""
                            hover-nav-item-trigger=""
                          >
                            <div className="btn_label">
                              <NavItem href="#" label="Let’s Talk" />
                            </div>
                            <div className="btn_ico" hover="ico">
                              <div className="ico-16">
                                <div className="ico w-embed">
                                  <IcoDot />
                                </div>
                              </div>
                            </div>
                            <div className="btn_line" hover="line" />
                            <a className="btn_link w-inline-block" href="#" />
                          </div>
                        </div>
                        <U n={48} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w_shadow _50" data-video-playpause="">
              <Video
                sources={[["/assets/shadow_contact.webm", "video/webm"]]}
                poster="/assets/6a013ddfbd98b181a30de43c_shadow_contact_01.webp"
                className="video h-auto"
                preload="auto"
                disablePictureInPicture
              />
            </div>
            <div className="w_bg">
              <div className="w_bg_line b-desk">
                <div className="w_bg_line_100">
                  <Line shape="t-b" variant="dark" />
                </div>
                <div className="w_bg_line_r-50">
                  <Line shape="lb-rt" variant="dark" />
                </div>
              </div>
              <div className="w_bg_line b-mob">
                <div className="w_bg_line_100">
                  <Line shape="l-r" variant="dark" />
                </div>
                <div className="w_bg_line_b-50">
                  <Line shape="lb-rt" variant="dark" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
