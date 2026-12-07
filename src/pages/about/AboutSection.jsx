import React from 'react'
import { Line, U } from '../../components/ui'

export default function AboutSection() {
  return (
    <section className="section clip theme_on-dark" data-bg="dark">
      <div className="container">
        <div className="about-w">
          <div className="about-s">
            <U n={8} />
            <U n={128} className="b-mob" />
            <div className="grid">
              <div className="about-s_title w-clearfix">
                <div className="about-s_title_quote">
                  <div className="about-s_title_quote_marks">
                    <div className="a1 text-dark" data-scroll-reveal="ctn">
                      “
                    </div>
                  </div>
                </div>
                <div className="red-line_title" data-scroll-reveal="p">
                  <h2 className="l1 text-dark" data-scroll-reveal="p">
                    Our values
                  </h2>
                </div>
                <h3 className="h2 text-dark" data-scroll-reveal="p">
                  At Rekha Interiors, integrity, quality, and client focus are the foundation of everything we do. We uphold the highest ethical standards, partner with skilled Indian artisans, suppliers and specialists, and pursue excellence in every detail.
                </h3>
                <U n={64} />
                <div className="amen-s_quote_author">
                  <div className="l1 text-dark" data-scroll-reveal="p">
                    <strong />
                    <strong>
                      Rekha
                    </strong>
                  </div>
                  <div className="h3 s text-dark" data-scroll-reveal="p">
                    Founder, Rekha Interiors
                  </div>
                </div>
              </div>
            </div>
            <U n={128} />
            <div className="page-divider">
              <Line shape="h" variant="10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
