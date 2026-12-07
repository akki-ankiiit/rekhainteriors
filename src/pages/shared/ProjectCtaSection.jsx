import React from 'react'
import { HoverLink, Line, Video } from '../../components/ui'

export default function ProjectCtaSection() {
  return (
    <section className="section" data-snap="" data-bg="light">
      <div className="container">
        <div className="project-cta-w" data-parallax="w">
          <div className="project-cta-s">
            <div className="project-cta-s_line">
              <div className="page-divider">
                <Line shape="h" variant="10" />
              </div>
            </div>
            <h3 className="project-cta-s_title grid h1" data-parallax="img">
              <span className="project-cta-s_title_word-1">
                Interested
              </span>
              <span className="project-cta-s_title_word-2">
                to
              </span>
              <span className="project-cta-s_title_word-3">
                Learn more?
              </span>
              <div className="project-cta-s_title_cta">
                <HoverLink href="#" label="Let’s Talk" size="h1" data-modal-cta-btn="cta" />
              </div>
            </h3>
          </div>
          <div className="w_bg">
            <div className="w_bg_line">
              <div className="w_bg_line_l-50">
                <Line shape="lb-rt" variant="dark" />
              </div>
              <div className="w_bg_line_r-50">
                <Line shape="lb-rt" variant="dark" />
              </div>
              <div className="w_bg_line_100">
                <Line shape="t-b" variant="dark" />
              </div>
            </div>
          </div>
          <div className="w_shadow _30 project-cta-w_shadow" data-video-playpause="">
            <Video
              sources={[["/assets/shadow_cta.webm", "video/webm"]]}
              poster="/assets/6a0139ebd598c0a9b7f0da09_shadow_cta_01.webp"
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
