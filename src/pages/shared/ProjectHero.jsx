import React from 'react'
import { Img, U } from '../../components/ui'

export default function ProjectHero({ location, title, tagline, file, srcw = '500 800 1080 1600 1920' }) {
  return (
    <section className="section theme_on-color" data-bg="color">
      <div className="container">
        <div className="project-hero-w">
          <div className="project-hero-s">
            <div className="project-hero-s_t">
              <U n={128} />
              <div className="grid">
                <div className="project-hero-s_title">
                  <div className="data-list a-center">
                    <p className="l1 text-dark" data-prevent-flicker="" data-scroll-reveal="p">
                      {location}
                    </p>
                  </div>
                  <U n={16} />
                  <h1 className="h1 a-center text-dark" data-prevent-flicker="" data-scroll-reveal="h">
                    {title}
                  </h1>
                </div>
              </div>
            </div>
            <div className="project-hero-s_b">
              <div className="grid">
                <div className="project-hero-s_desc">
                  <p className="h3 a-center text-dark" data-prevent-flicker="" data-scroll-reveal="p">
                    {tagline}
                  </p>
                  <U n={8} />
                </div>
              </div>
            </div>
          </div>
          <div className="w_bg">
            <div className="project_img">
              <div className="img-w" data-parallax="w">
                <Img
                  file={file}
                  srcw={srcw}
                  sizes="100vw"
                  alt=""
                  className="img"
                  data-parallax-img-out=""
                  data-lightbox=""
                  loading="eager"
                  floating-tip-trigger="gallery"
                />
              </div>
              <div className="img-over-grad x5 top _30" />
              <div className="img-over-grad x3 bot" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
