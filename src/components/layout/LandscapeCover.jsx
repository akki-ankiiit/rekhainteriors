import React from 'react'
import { Img } from '../../components/ui'

export default function LandscapeCover() {
  return (
    <div className="landscape-cover">
      <div className="landscape-cover_ctn">
        <Img
          file="6a8c839c1d892f3111d574bd_landscape-cover_text.svg"
          alt="This experience is designed for portrait mode. Please rotate your device to continue."
          className="landscape-cover_text"
          width="Auto"
          height="Auto"
          loading="eager"
        />
        <Img
          file="6a8c839c1d892f3111d574bc_landscape-cover_circle.svg"
          alt=""
          className="landscape-cover_circle"
          loading="eager"
        />
        <div className="landscape-cover_dot is-lt" />
        <div className="landscape-cover_dot is-rt" />
        <div className="landscape-cover_dot is-rb" />
        <div className="landscape-cover_dot is-lb" />
      </div>
    </div>
  )
}
