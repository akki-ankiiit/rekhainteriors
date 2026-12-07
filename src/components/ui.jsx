import React, { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { asset } from '../data/assets'
import { IcoArrowRight, IcoArrowUpRight, IcoPlusH, IcoPlusV } from './icons'

/**
 * Reusable primitives. Each one renders the exact class/attribute structure of the original
 * site so the original CSS and the data-* hooks (used by the animation layer) keep working.
 */

const cx = (...a) => a.filter(Boolean).join(' ')

function useCurrent(href) {
  const { pathname } = useLocation()
  const internal = typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')
  return internal && (pathname.replace(/\/$/, '') || '/') === (href.replace(/\/$/, '') || '/')
}

// <a>/<Link> that behaves like Webflow's: '#' is inert, '/x' is client-side, others are native.
export function SmartLink({ href = '#', className, children, current, ...rest }) {
  const isCurrent = useCurrent(href)
  const extra = isCurrent ? { 'aria-current': 'page' } : {}
  const cls = cx(className, isCurrent && current && 'w--current')
  if (href.startsWith('/') && !href.startsWith('//')) {
    return <Link to={href} className={cls} {...extra} {...rest}>{children}</Link>
  }
  const onClick = href === '#' ? (e) => { e.preventDefault(); rest.onClick?.(e) } : rest.onClick
  const external = /^https?:/.test(href) && !href.startsWith(window.location.origin)
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest} onClick={onClick}>
      {children}
    </a>
  )
}

/** a.nav-item: single text label. The rolling hover duplicate (.nav-item_label_text.is-2) is created at runtime. */
export function NavItem({ href = '#', label, className, ...rest }) {
  return (
    <SmartLink href={href} className={cx('nav-item w-inline-block', className)} hover-nav-item="" {...rest}>
      <div className="nav-item_label">
        <div className="nav-item_label_text">
          <div className="l1" hover="text">{label}</div>
        </div>
      </div>
    </SmartLink>
  )
}

const BTN_ICONS = { arrowRight: IcoArrowRight, arrowUpRight: IcoArrowUpRight }

/** div.btn: label + icon + underline line + full-cover link. */
export function Btn({ href = '#', label, icon = 'arrowRight', linkHref, className, ...rest }) {
  const Icon = BTN_ICONS[icon]
  return (
    <div className={cx('btn', className)} hover-nav-item-trigger="" hover-btn="" {...rest}>
      <div className="btn_label">
        <NavItem href={href} label={label} />
      </div>
      <div className="btn_ico" hover="ico">
        <div className="ico-16">
          {icon === 'plus' ? (
            <div className="ico">
              <div className="ico w-embed" data-ico-plus="h"><IcoPlusH /></div>
              <div className="ico is-2 w-embed" data-ico-plus="v"><IcoPlusV /></div>
            </div>
          ) : (
            <div className="ico w-embed"><Icon /></div>
          )}
        </div>
      </div>
      <div className="btn_line" hover="line" />
      <SmartLink href={linkHref ?? href} className="btn_link w-inline-block" />
    </div>
  )
}

/** a.link: large text link with an underline that fills on hover. */
export function HoverLink({ href = '#', label, size = 'h2', className, ...rest }) {
  return (
    <SmartLink href={href} current className={cx('link w-inline-block', className)} hover-link="" {...rest}>
      <div className="link_label"><div className={size}>{label}</div></div>
      <div className="link_line"><div className="link_line_fill" hover="line" /></div>
    </SmartLink>
  )
}

/** Decorative grid lines (SVG masks defined in the stylesheet). */
export function Line({ shape, variant, wv, className }) {
  return (
    <div
      className={cx(`line-${shape}`, wv && `w-variant-${wv}`, className)}
      {...{ [`data-wf--line-${shape}--variant`]: variant }}
    />
  )
}

/** Vertical spacer: .u-N maps to the --_units---u-N design token. */
export function U({ n, className }) {
  return <div className={cx(`u-${n}`, className)} />
}

const splitExt = (f) => {
  const i = f.lastIndexOf('.')
  return [f.slice(0, i), f.slice(i + 1)]
}

/**
 * Responsive image. `file` is the original basename; `srcw` lists the widths of the original srcset
 * (all but the last map to the "-p-<w>" Webflow variants, the last is the full-size file).
 */
export function Img({ file, srcw, srcSetFiles, sizes, alt = '', ...rest }) {
  let srcSet
  if (file && srcw) {
    const widths = srcw.split(' ')
    const [stem, ext] = splitExt(file)
    srcSet = widths.map((w, i) => `${asset(i === widths.length - 1 ? file : `${stem}-p-${w}.${ext}`)} ${w}w`).join(', ')
  } else if (srcSetFiles) {
    srcSet = srcSetFiles.map(([f, w]) => `${asset(f)} ${w}w`).join(', ')
  }
  return <img src={file ? asset(file) : undefined} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt} {...rest} />
}

/**
 * <video> that plays while visible (the original's data-video-playpause behaviour) and pauses off-screen.
 * Videos flagged data-modal-video-el are driven by the video modal instead.
 */
export function Video({ src, sources, poster, className, ...rest }) {
  const ref = useRef(null)
  const modal = 'data-modal-video-el' in rest
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    const v = ref.current
    if (!v || modal || !('IntersectionObserver' in window)) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const update = () => {
      const preload = motion.matches ? 'metadata' : (rest.preload || 'auto')
      if (v.preload !== preload) {
        v.preload = preload
        // Cancel automatic movie downloads when a user turns motion off.
        if (motion.matches) v.load()
      }
      // Page videos wait for the first-load preloader (the original starts them after it).
      const gated = !v.closest('[data-preloader]') && Boolean(document.querySelector('[data-motion-loading]'))
      v.autoplay = !motion.matches && !gated && Boolean(rest.autoPlay)
      if (visible && !motion.matches && !gated) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        update()
      },
      { threshold: 0.01 },
    )
    io.observe(v)
    motion.addEventListener('change', update)
    window.addEventListener('rekha:motion-ready', update)
    return () => { io.disconnect(); motion.removeEventListener('change', update); window.removeEventListener('rekha:motion-ready', update); v.pause() }
  }, [modal])
  return (
    <video ref={ref} className={className} playsInline muted loop poster={asset(poster)} src={asset(src)} {...rest} autoPlay={!reducedMotion && rest.autoPlay} preload={reducedMotion ? 'metadata' : rest.preload}>
      {sources?.map(([s, type]) => <source key={s} src={asset(s)} type={type} />)}
    </video>
  )
}
