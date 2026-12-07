import React from 'react'
import { Img, Line, NavItem, U } from '../../components/ui'
import { IcoDot } from '../../components/icons'

export default function CtaSection() {
  return (
    <section className="section theme_on-color" data-bg="color">
      <div className="container">
        <div className="cta-w">
          <div className="cta-s">
            <U n={128} />
            <div className="grid">
              <div className="cta-s_title">
                <h2 className="h1 text-dark" data-scroll-reveal="h">
                  “Every Rekha Interiors project begins and ends with the highest standards of integrity”
                </h2>
              </div>
            </div>
            <U n={96} />
            <div className="grid">
              <div className="cta-s_desc">
                <p className="p1 text-dark" data-scroll-reveal="p">
                  Integrity is the foundation of every decision we make. From understanding your brief and selecting materials to managing execution and handing over the finished space, we are guided by transparency and accountability.
                </p>
                <U n={24} />
                <div className="cta-s_desc_btn" data-scroll-reveal="ctn">
                  <div className="btn" data-modal-cta-btn="cta" hover-btn="" hover-nav-item-trigger="">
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
              </div>
            </div>
            <U n={128} />
          </div>
          <div className="w_bg">
            <div className="cta-w_bg_line">
              <div className="w_bg_line_100 b-desk">
                <Line shape="t-b" variant="white" wv="f8d82d40-67d0-264f-e8ef-ac8ecf7f8c05" />
              </div>
              <div className="w_bg_line_r-50 b-desk">
                <Line shape="lb-rt" variant="white" wv="faa2e498-e647-6c77-1791-5acb983c77d9" />
              </div>
              <div className="w_bg_line_100 b-mob">
                <Line shape="lb-rt" variant="white" wv="faa2e498-e647-6c77-1791-5acb983c77d9" />
              </div>
            </div>
            <div className="img-w top" data-parallax="w">
              <Img
                file="6a6f58ef197e117f7d74c485_the-den-18.webp"
                srcw="500 800 1080 1600 1697"
                sizes="(max-width: 1920px) 100vw, 1920px"
                alt="Modern living room with two brown leather armchairs, a stone coffee table, and a beige sofa."
                className="img-p-s"
                data-parallax="img"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
