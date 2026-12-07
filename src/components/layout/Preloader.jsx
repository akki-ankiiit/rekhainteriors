import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PROJECTS } from '../../data/projects'
import { Img, Line, U, Video } from '../../components/ui'
import { RekhaLogo } from '../../components/icons'

// The original shows the image of the page being loaded: project pages use their hero, others Project J's.
const DEFAULT_IMG = { file: '6a6f537b8860947ad7bbfc1f_project-j-3.webp', srcw: '500 800 1080 1600 1920' }

export default function Preloader() {
  const { pathname } = useLocation()
  const [pic] = useState(() => Object.values(PROJECTS).find((p) => p.slug === pathname.replace(/^\/projects\//, '')) || DEFAULT_IMG)
  return (
    <div className="new-preloader" data-preloader="">
      <div className="new-preloader_c theme_on-dark">
        <div className="new-preloader_t">
          <U n={8} className="b-mob" />
          <U n={8} />
          <div className="grid">
            <div className="new-preloader_logo_p2" />
            <div className="new-preloader_logo_p3">
              <div
                className="new-preloader_logo_c"
                data-prevent-flicker=""
                data-preloader-logo=""
                data-el="ctn"
                data-flip-id="auto-5"
              >
                <div className="logo w-embed">
                  <RekhaLogo />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="new-preloader_c_c h1 text-dark">
          <U n={8} />
          <div className="new-preloader_c_c_cell is-top">
            <div className="grid">
              <span className="new-preloader_title-p3_c4" />
            </div>
          </div>
          <div className="new-preloader_c_c_cell">
            <div className="grid">
              <span className="new-preloader_title-p3_c1" />
            </div>
          </div>
          <div className="new-preloader_c_c_cell">
            <div className="grid">
              <span className="new-preloader_title-p1" data-el="h" data-prevent-flicker="" />
              <div className="new-preloader_logo_p1" />
              <span className="new-preloader_title-p2_c1">
                <span className="new-preloader_title_w1" data-flip-id="auto-1">
                  A New
                </span>
              </span>
              <span className="new-preloader_title-p2_c2">
                <span className="new-preloader_title_w2" data-flip-id="auto-2">
                  Standard
                </span>
              </span>
              <span className="new-preloader_title-p2_c3">
                <span className="new-preloader_title_w3" data-flip-id="auto-3">
                  Of
                </span>
              </span>
              <span className="new-preloader_title-p2_c4">
                <span className="new-preloader_title_w4" data-flip-id="auto-4">
                  Living
                </span>
              </span>
              <span className="new-preloader_title-p3_c2" />
              <div className="new-preloader_img-w">
                <div className="new-preloader_img">
                  <div className="img-w">
                    <Img
                      file={pic.file}
                      srcw={pic.srcw}
                      sizes="(max-width: 1920px) 100vw, 1920px"
                      alt=""
                      className="img"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="new-preloader_c_c_cell" />
          <div className="new-preloader_c_c_cell is-bot">
            <div className="grid">
              <span className="new-preloader_title-p3_c3" />
            </div>
          </div>
          <U n={8} />
        </div>
        <div className="new-preloader_b">
          <div className="grid">
            <div className="new-preloader_desc">
              <div className="l1 text-dark" data-prevent-flicker="" data-el="p">
                Rekha Interiors
              </div>
              <div className="h3 s text-dark" data-prevent-flicker="" data-el="p">
                Interior Architects & Designers
              </div>
            </div>
          </div>
          <U n={8} />
        </div>
        <div className="new-preloader_loader">
          <div className="grid">
            <div className="new-preloader_loader_label">
              <div className="h3 text-dark" data-prevent-flicker="" data-el="p">
                Loading
              </div>
            </div>
            <div className="new-preloader_loader_percent">
              <div className="h3 text-dark" data-prevent-flicker="" data-preloader-percent="" data-el="p">
                100%
              </div>
            </div>
          </div>
          <div className="new-preloader_loader_line">
            <Line shape="h" variant="10" />
          </div>
        </div>
      </div>
      <div className="preloader_bg">
        <div className="grid-c fill theme_on-dark">
          <div className="preloader_bg_line-1">
            <Line shape="v" variant="10" />
          </div>
          <div className="preloader_bg_line-2">
            <Line shape="v" variant="10" />
          </div>
          <div className="preloader_bg_line-3">
            <Line shape="v" variant="10" />
          </div>
        </div>
      </div>
      <div className="preloader_shadow">
        <Video
          sources={[["/assets/shadow_leaves.webm", "video/webm"]]}
          poster="/assets/6a01262c1c587d087a9ea11b_shadow_leaves_01.webp"
          className="video h-auto"
          preload="auto"
          disablePictureInPicture
          autoPlay
        />
      </div>
    </div>
  )
}
