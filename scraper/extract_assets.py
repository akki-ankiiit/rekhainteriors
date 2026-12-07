#!/usr/bin/env python3
"""Asset extraction for the Panache clone.

Stages (run in order, or `all`):
  capture  Playwright loads every route at desktop and mobile widths, scrolls to
           trigger lazy loading, records network responses, DOM references,
           computed backgrounds, videos, inline SVGs and scroll behaviour.
  fetch    Parses the capture plus CSS/JS text, downloads every asset into
           public/assets/ under its original filename, de-duplicates by SHA-256,
           probes for original (un-suffixed) Webflow images and records failures.
  report   Writes research/assets.json, asset-report.md, interaction-report.md
           and animation-report.md.
"""

import asyncio
import hashlib
import json
import os
import re
import shutil
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import unquote, urldefrag, urljoin, urlparse

import requests

ROOT = Path(__file__).resolve().parents[1]
RESEARCH = ROOT / "research"
RAW = RESEARCH / "raw"
CAP_DIR = RAW / "capture"
HTML_DIR = RAW / "html"
CSS_DIR = RAW / "css"
TMP = RAW / "tmp"
ASSETS = ROOT / "public" / "assets"
PAGES = json.loads((RESEARCH / "pages.json").read_text(encoding="utf-8"))
VIEWPORTS = {"desktop": (1440, 1000), "mobile": (390, 844)}
SCAN_HOSTS = {"panacheproperties.com", "www.panacheproperties.com", "assets.panacheproperties.com",
              "cdn.prod.website-files.com"}
HDRS = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                      "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept": "*/*", "Referer": "https://panacheproperties.com/"}

MEDIA_TYPES = {
    ".webp": "image", ".avif": "image", ".png": "image", ".jpg": "image", ".jpeg": "image",
    ".gif": "image", ".ico": "image", ".svg": "svg",
    ".mp4": "video", ".webm": "video", ".mov": "video", ".m4v": "video",
    ".woff": "font", ".woff2": "font", ".ttf": "font", ".otf": "font", ".eot": "font",
    ".pdf": "document", ".json": "data",
}
EXT_RE = re.compile(r"\.(%s)(?:[?#]|$)" % "|".join(e[1:] for e in MEDIA_TYPES), re.I)
VARIANT_RE = re.compile(r"-p-\d+(?=\.[A-Za-z0-9]+$)")
CSS_URL_RE = re.compile(r"url\(\s*(['\"]?)(.*?)\1\s*\)", re.I)
MEDIA_RE = re.compile(r"@media([^{]+)\{")
JS_ASSET_RE = re.compile(
    r"https?:(?:\\?/){2}[^\s\"'`<>()\\]+?\.(?:webp|avif|png|jpe?g|gif|svg|mp4|webm|woff2?|ttf|otf|pdf|json)"
    r"(?=[\s\"'`<>()\\?#]|$)", re.I)
IGNORE_ATTRS = {"alt", "title", "aria-label", "class", "id", "data-w-id"}

CAPTURE_JS = r"""
() => {
  const EXT = /\.(?:webp|avif|png|jpe?g|gif|svg|ico|mp4|webm|mov|m4v|woff2?|ttf|otf|eot|pdf|json)(?:[?#]|$|[\s"',)])/i;
  const sel = el => {
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 3).map(c => '.' + c).join('') : '';
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls;
  };
  const q = s => document.querySelectorAll(s).length;
  const out = { attrRefs: [], bgRefs: [], images: [], videos: [], inlineSvgs: [], fonts: [], scripts: [],
                links: [], meta: [], stylesheets: [], inlineStyles: [], globals: {}, counts: {}, anim: {} };
  out.htmlClass = document.documentElement.className;
  out.bodyClass = document.body.className;
  for (const el of document.querySelectorAll('*')) {
    for (const a of el.attributes) {
      if (a.value && EXT.test(a.value)) out.attrRefs.push({ attr: a.name, value: a.value, sel: sel(el), loading: el.getAttribute('loading') });
    }
    for (const pseudo of ['', '::before', '::after']) {
      const bg = getComputedStyle(el, pseudo || null).backgroundImage;
      if (bg && bg !== 'none' && bg.indexOf('url(') !== -1) out.bgRefs.push({ pseudo, value: bg, sel: sel(el) });
    }
  }
  for (const i of document.images) out.images.push({ currentSrc: i.currentSrc, src: i.getAttribute('src') || '', loading: i.loading, alt: i.alt, naturalWidth: i.naturalWidth, naturalHeight: i.naturalHeight, sel: sel(i) });
  for (const v of document.querySelectorAll('video')) {
    const r = v.getBoundingClientRect();
    out.videos.push({ currentSrc: v.currentSrc, src: v.getAttribute('src') || '', poster: v.getAttribute('poster') || '',
      sources: [...v.querySelectorAll('source')].map(s => s.getAttribute('src') || ''),
      autoplay: v.autoplay, muted: v.muted, loop: v.loop, playsInline: v.playsInline, controls: v.controls,
      preload: v.preload, readyState: v.readyState, networkState: v.networkState, sel: sel(v),
      rect: [Math.round(r.width), Math.round(r.height)] });
  }
  for (const s of document.querySelectorAll('svg')) {
    if (s.parentElement && s.parentElement.closest('svg')) continue;
    const r = s.getBoundingClientRect();
    out.inlineSvgs.push({ html: s.outerHTML, w: Math.round(r.width), h: Math.round(r.height), sel: sel(s) });
  }
  out.fonts = [...document.fonts].map(f => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }));
  out.scripts = [...document.scripts].map(s => ({ src: s.src, type: s.type || '', inlineLength: s.src ? 0 : s.textContent.length }));
  out.links = [...document.querySelectorAll('link[rel]')].map(l => ({ rel: l.rel, href: l.href, as: l.getAttribute('as') || '' }));
  out.stylesheets = [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => l.href);
  out.inlineStyles = [...document.querySelectorAll('style')].map(s => s.textContent);
  out.meta = [...document.querySelectorAll('meta[property], meta[name]')]
    .filter(m => /image|og:|twitter:/i.test((m.getAttribute('property') || '') + (m.getAttribute('name') || '')))
    .map(m => ({ key: m.getAttribute('property') || m.getAttribute('name'), content: m.getAttribute('content') || '' }));
  for (const n of ['gsap', 'ScrollTrigger', 'ScrollSmoother', 'SplitText', 'Lenis', 'lenis', 'Webflow', 'Swiper', 'barba', 'Lottie', 'lottie', 'Flip', 'Observer', 'Draggable', 'jQuery']) {
    out.globals[n] = typeof window[n];
  }
  try { out.globals.ix2 = !!(window.Webflow && Webflow.require('ix2')); } catch (e) { out.globals.ix2 = false; }
  out.counts = { dataWid: q('[data-w-id]'), dataAnimation: q('[data-animation]'), wNav: q('.w-nav'),
    wDropdown: q('.w-dropdown'), wSlider: q('.w-slider'), wLightbox: q('.w-lightbox'),
    lightboxAttr: q('[data-lightbox], [lightbox]'), imageLinks: q('a[href$=".webp"], a[href$=".jpg"], a[href$=".png"]'),
    swiper: q('[class*="swiper"]'), ariaExpanded: q('[aria-expanded]'), ariaControls: q('[aria-controls]'),
    dialogs: q('dialog, [role="dialog"]'), hashAnchors: q('a[href^="#"]'), iframes: q('iframe'), canvas: q('canvas'),
    picture: q('picture'), lazyImg: q('img[loading="lazy"]'), dataBarba: q('[data-barba]'),
    dataLenis: q('[data-lenis-prevent], [data-lenis]'), dataScroll: q('[data-scroll], [data-speed], [data-lag]'),
    forms: q('form'), buttons: q('button'), videos: q('video') };
  const transitions = {}, animations = {}, cursors = {};
  let transitionEls = 0, animationEls = 0, willChange = 0, fixed = 0, sticky = 0, blend = 0, backdrop = 0;
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (cs.transitionDuration && cs.transitionDuration !== '0s') {
      transitionEls++;
      const k = cs.transitionProperty.split(',').slice(0, 3).map(s => s.trim()).join(',') + ' | ' + cs.transitionDuration.split(',')[0] + ' | ' + cs.transitionTimingFunction.split(',')[0];
      transitions[k] = (transitions[k] || 0) + 1;
    }
    if (cs.animationName && cs.animationName !== 'none') { animationEls++; animations[cs.animationName] = (animations[cs.animationName] || 0) + 1; }
    if (cs.willChange && cs.willChange !== 'auto') willChange++;
    if (cs.position === 'fixed') fixed++;
    if (cs.position === 'sticky') sticky++;
    if (cs.mixBlendMode && cs.mixBlendMode !== 'normal') blend++;
    if (cs.backdropFilter && cs.backdropFilter !== 'none') backdrop++;
    cursors[cs.cursor] = (cursors[cs.cursor] || 0) + 1;
  }
  out.anim = { transitionEls, animationEls, transitions, animations, cursors, willChange, fixed, sticky, blend, backdrop };
  const h = document.querySelector('header, .w-nav, nav');
  if (h) { const cs = getComputedStyle(h); out.header = { tag: h.tagName.toLowerCase(), cls: typeof h.className === 'string' ? h.className : '', position: cs.position, transform: cs.transform, background: cs.backgroundColor }; }
  else out.header = null;
  return out;
}
"""

SNAP_JS = r"""
() => {
  if (!window.__probeEls) window.__probeEls = [...document.querySelectorAll('body *')].slice(0, 4000);
  const els = [];
  window.__probeEls.forEach((el, i) => {
    const cs = getComputedStyle(el);
    if (cs.transform !== 'none' || cs.opacity !== '1') els.push([i, cs.opacity, cs.transform]);
  });
  const h = document.querySelector('header, .w-nav, nav');
  return {
    y: Math.round(window.scrollY),
    header: h ? { cls: typeof h.className === 'string' ? h.className : '', transform: getComputedStyle(h).transform,
                  background: getComputedStyle(h).backgroundColor, position: getComputedStyle(h).position } : null,
    els
  };
}
"""

PICK_JS = r"""
([selectors, label]) => {
  for (const s of selectors) {
    const el = [...document.querySelectorAll(s)].find(e => {
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
    });
    if (el) {
      el.setAttribute('data-probe', label);
      el.scrollIntoView({ block: 'center' });
      return { selector: s, text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 60),
               href: el.getAttribute('href') || '' };
    }
  }
  return null;
}
"""

HOVER_TAG_JS = r"""
() => {
  const els = [...document.querySelectorAll('a[href], button')].filter(e => {
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && r.top >= 0 && r.top < innerHeight && cs.visibility !== 'hidden';
  }).slice(0, 12);
  return els.map((e, i) => { e.setAttribute('data-probe', 'h' + i);
    return { label: 'h' + i, tag: e.tagName.toLowerCase(), text: (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 50),
             href: e.getAttribute('href') || '' }; });
}
"""

STYLE_JS = r"""
(label) => {
  const el = document.querySelector(`[data-probe="${label}"]`);
  if (!el) return null;
  const cs = getComputedStyle(el);
  return { color: cs.color, backgroundColor: cs.backgroundColor, opacity: cs.opacity, transform: cs.transform,
           textDecorationLine: cs.textDecorationLine, borderColor: cs.borderTopColor, boxShadow: cs.boxShadow,
           transitionDuration: cs.transitionDuration, cursor: cs.cursor };
}
"""

OVERLAY_JS = r"""
() => {
  const vis = e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.01; };
  const fixedHigh = [...document.querySelectorAll('body *')].filter(e => {
    const cs = getComputedStyle(e);
    return cs.position === 'fixed' && (parseInt(cs.zIndex, 10) || 0) > 10 && vis(e) && e.getBoundingClientRect().width > innerWidth * 0.5;
  });
  return {
    url: location.pathname,
    fixedOverlays: fixedHigh.slice(0, 8).map(e => ({ tag: e.tagName.toLowerCase(), cls: String(e.getAttribute('class') || '').slice(0, 120),
      z: getComputedStyle(e).zIndex, opacity: getComputedStyle(e).opacity, bg: getComputedStyle(e).backgroundColor,
      box: [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)] })),
    largeImages: [...document.images].filter(i => vis(i) && i.getBoundingClientRect().width > innerWidth * 0.6).length,
    dialogs: document.querySelectorAll('dialog[open], [role="dialog"]').length,
    bodyOverflow: getComputedStyle(document.body).overflow,
    htmlOverflow: getComputedStyle(document.documentElement).overflow,
    header: (() => { const h = document.querySelector('header'); return h ? String(h.getAttribute('class') || '') : null; })(),
    visibleNavLinks: [...document.querySelectorAll('header a, nav a')].filter(vis).map(a => (a.innerText || '').trim()).filter(Boolean).slice(0, 12),
  };
}
"""

TRANS_JS = r"""
() => {
  const ns = document.querySelector('[data-barba-namespace]');
  return {
    path: location.pathname,
    namespace: ns ? ns.getAttribute('data-barba-namespace') : null,
    barbaAttrs: [...new Set([...document.querySelectorAll('[data-barba]')].map(e => e.getAttribute('data-barba')))],
    bodyClass: String(document.body.getAttribute('class') || ''),
    title: document.title,
    transitionLike: [...document.querySelectorAll('body *')].filter(e => {
      const cn = String(e.getAttribute('class') || '');
      const cs = getComputedStyle(e);
      return /transition|curtain|loader|overlay|wipe|reveal/i.test(cn) && cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.01;
    }).slice(0, 8).map(e => ({ cls: String(e.getAttribute('class') || '').slice(0, 100), opacity: getComputedStyle(e).opacity, transform: getComputedStyle(e).transform })),
  };
}
"""

PROBE_SELECTORS = {
    "lightbox": ['a[href$=".webp"]', 'a[href$=".jpg"]', 'a[href$=".png"]', '[data-lightbox]'],
    "menu": ['header button', 'header [role="button"]', 'button[aria-label*="menu" i]', '[class*="menu"] button',
             '[class*="burger"]', '[class*="nav"] button', 'header [class*="menu"]'],
}


async def run_probes(page, vp_name, url):
    out = {}

    async def safe(name, coro):
        try:
            return await coro
        except Exception as e:
            return {"error": f"{type(e).__name__}: {str(e)[:200]}"}

    async def hover_probe():
        tags = await page.evaluate(HOVER_TAG_JS)
        res = []
        for t in tags:
            before = await page.evaluate(STYLE_JS, t["label"])
            try:
                await page.hover(f'[data-probe="{t["label"]}"]', timeout=3000)
                await page.wait_for_timeout(700)
                after = await page.evaluate(STYLE_JS, t["label"])
            except Exception as e:
                res.append({**t, "error": type(e).__name__})
                continue
            await page.mouse.move(1, 1)
            await page.wait_for_timeout(500)
            res.append({**t, "diff": {k: [before[k], after[k]] for k in before if before and before[k] != after[k]}})
        return res

    async def click_probe(label, selectors, settle=1200, close=True, force=False):
        pick = await page.evaluate(PICK_JS, [selectors, label])
        if not pick:
            return {"found": False}
        before = await page.evaluate(OVERLAY_JS)
        if force:
            await page.evaluate("(l) => document.querySelector(`[data-probe=\"${l}\"]`).click()", label)
        else:
            await page.click(f'[data-probe="{label}"]', timeout=5000)
        await page.wait_for_timeout(settle)
        after = await page.evaluate(OVERLAY_JS)
        result = {"found": True, "target": pick, "before": before, "after": after}
        if close:
            await page.keyboard.press("Escape")
            await page.wait_for_timeout(800)
            result["afterEscape"] = await page.evaluate(OVERLAY_JS)
        return result

    async def transition_probe():
        here = url.rstrip("/")
        targets = [t for t in ("about", "projects", "contact") if here != f"https://panacheproperties.com/{t}"]
        selectors = []
        for t in targets:
            selectors += [f'header a[href="/{t}"]', f'header a[href="https://panacheproperties.com/{t}"]',
                          f'a[href="/{t}"]', f'a[href="https://panacheproperties.com/{t}"]']
        pick = await page.evaluate(PICK_JS, [selectors, "nav"])
        if not pick:
            return {"found": False}
        samples = [{"t": 0, **(await page.evaluate(TRANS_JS))}]
        await page.click('[data-probe="nav"]', timeout=5000)
        for t in (150, 500, 1000, 2000):
            await page.wait_for_timeout(t - (samples[-1]["t"]))
            try:
                samples.append({"t": t, **(await page.evaluate(TRANS_JS))})
            except Exception as e:
                samples.append({"t": t, "error": type(e).__name__})
        return {"found": True, "target": pick, "samples": samples}

    if vp_name == "desktop":
        out["hover"] = await safe("hover", hover_probe())
        await page.evaluate("window.scrollTo(0,0)")
        await page.wait_for_timeout(600)
        out["lightbox"] = await safe("lightbox", click_probe("lb", PROBE_SELECTORS["lightbox"]))
        await page.goto(url, wait_until="domcontentloaded", timeout=120000)
        await page.wait_for_timeout(2000)
        out["transition"] = await safe("transition", transition_probe())
    else:
        out["menu"] = await safe("menu", click_probe("menu", PROBE_SELECTORS["menu"], settle=900, close=False, force=True))
    return out


def slug_for(url):
    return urlparse(url).path.strip("/").replace("/", "-") or "home"


def page_url(slug):
    return next(p["url"] for p in PAGES if slug_for(p["url"]) == slug)


def file_sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 16), b""):
            h.update(chunk)
    return h.hexdigest()


# ---------------------------------------------------------------- capture

async def capture_one(browser, url, vp_name, sem):
    async with sem:
        w, h = VIEWPORTS[vp_name]
        mobile = vp_name == "mobile"
        slug = slug_for(url)
        ctx = await browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1,
                                        is_mobile=mobile, has_touch=mobile)
        page = await ctx.new_page()
        phase = {"v": "initial"}
        responses = []

        def on_resp(resp):
            try:
                responses.append({"url": resp.url, "status": resp.status, "type": resp.request.resource_type,
                                  "contentType": resp.headers.get("content-type", ""), "phase": phase["v"]})
            except Exception:
                pass

        page.on("response", on_resp)
        data = {"url": url, "slug": slug, "viewport": vp_name, "width": w, "height": h}
        try:
            resp = await page.goto(url, wait_until="domcontentloaded", timeout=120000)
            data["status"] = resp.status if resp else None
            try:
                await page.wait_for_load_state("load", timeout=20000)
            except Exception:
                data["loadEventTimedOut"] = True
            await page.wait_for_timeout(2000)
            phase["v"] = "scroll"
            total = await page.evaluate("document.documentElement.scrollHeight")
            y = 0
            while y < total:
                y += 400
                await page.evaluate(f"window.scrollTo(0,{y})")
                await page.wait_for_timeout(200)
                total = await page.evaluate("document.documentElement.scrollHeight")
            await page.wait_for_timeout(1500)
            samples = []
            for frac in (0, 0.25, 0.5, 0.75, 1):
                ty = int(max(total - h, 0) * frac)
                await page.evaluate(f"window.scrollTo(0,{ty})")
                await page.wait_for_timeout(1200)
                snap = await page.evaluate(SNAP_JS)
                snap["target"] = ty
                samples.append(snap)
            await page.evaluate("window.scrollTo(0,0)")
            await page.wait_for_timeout(1000)
            await page.mouse.move(w / 2, h / 2)
            await page.mouse.wheel(0, 600)
            wheel = []
            for _ in range(8):
                await page.wait_for_timeout(100)
                wheel.append(await page.evaluate("Math.round(window.scrollY)"))
            await page.evaluate("window.scrollTo(0,0)")
            await page.wait_for_timeout(800)
            data["documentHeight"] = total
            data["samples"] = samples
            data["wheelY"] = wheel
            data["dom"] = await page.evaluate(CAPTURE_JS)
            html = await page.content()
            (HTML_DIR / f"{slug}-{vp_name}.html").write_text(html, encoding="utf-8")
            phase["v"] = "probe"
            data["probes"] = await run_probes(page, vp_name, url)
            print("CAPTURED", vp_name, url, flush=True)
        except Exception as e:
            data["error"] = f"{type(e).__name__}: {e}"
            print("CAPTURE FAILED", vp_name, url, data["error"], flush=True)
        finally:
            data["responses"] = responses
            (CAP_DIR / f"{slug}-{vp_name}.json").write_text(json.dumps(data), encoding="utf-8")
            await ctx.close()


async def run_capture():
    from playwright.async_api import async_playwright
    for d in (CAP_DIR, HTML_DIR, CSS_DIR, TMP):
        d.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(3)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        jobs = [capture_one(browser, item["url"], vp, sem) for item in PAGES for vp in VIEWPORTS]
        await asyncio.gather(*jobs)
        await browser.close()


# ---------------------------------------------------------------- css / js parsing

def parse_css(text, base):
    """Returns (list of (url, info), stats) for one stylesheet or <style> block."""
    media = []
    for m in MEDIA_RE.finditer(text):
        depth, end = 0, len(text)
        for k in range(m.end() - 1, len(text)):
            if text[k] == "{":
                depth += 1
            elif text[k] == "}":
                depth -= 1
                if depth == 0:
                    end = k
                    break
        media.append((m.start(), end, " ".join(m.group(1).split())))

    def media_for(idx):
        ctx = [q for s, e, q in media if s <= idx <= e]
        return " & ".join(ctx) or "all"

    found = []
    for m in CSS_URL_RE.finditer(text):
        raw = m.group(2).strip()
        if not raw or raw.startswith("data:"):
            continue
        idx = m.start()
        head = text.rfind("{", 0, idx)
        if head == -1:
            continue
        sel_start = max(text.rfind(c, 0, head) for c in "{};") + 1
        selector = " ".join(text[sel_start:head].split())
        props = re.findall(r"([\w-]+)\s*:", text[head + 1:idx])
        prop = props[-1] if props else ""
        block_end = text.find("}", idx)
        block = text[head:block_end if block_end != -1 else len(text)]
        fam = re.search(r"font-family\s*:\s*([^;}]+)", block)
        found.append((urljoin(base, raw), {
            "selector": selector[:240], "property": prop, "media": media_for(idx),
            "hover": ":hover" in selector, "fontFace": "@font-face" in selector,
            "fontFamily": fam.group(1).strip().strip("'\"") if fam else None, "base": base,
        }))

    stats = {
        "bytes": len(text),
        "keyframes": re.findall(r"@keyframes\s+([\w-]+)", text),
        "transitions": Counter(" ".join(v.split()) for v in re.findall(
            r"(?<![-\w])transition\s*:\s*([^;}]+)", text)).most_common(25),
        "cubicBezier": Counter(re.findall(r"cubic-bezier\([^)]*\)", text)).most_common(20),
        "hoverSelectors": [" ".join(s.split())[:160] for s in re.findall(r"([^{}]+):hover[^{}]*\{", text)],
        "mediaQueries": dict(Counter(" ".join(q.split()) for _, _, q in media)),
        "reducedMotion": text.count("prefers-reduced-motion"),
        "willChange": text.count("will-change"),
        "scrollBehavior": text.count("scroll-behavior"),
        "scrollTimeline": text.count("animation-timeline") + text.count("view-timeline"),
    }
    return found, stats


def fetch_text(url):
    try:
        r = requests.get(url, headers=HDRS, timeout=60)
        if r.status_code == 200:
            return r.text, None
        return None, f"HTTP {r.status_code}"
    except Exception as e:
        return None, f"{type(e).__name__}: {e}"


# ---------------------------------------------------------------- collection

def get_cand(cands, url):
    url = urldefrag(url)[0]
    return cands.setdefault(url, {
        "url": url, "pages": set(), "viewports": set(), "sources": set(), "phases": set(),
        "lazy": False, "roles": set(), "alts": set(), "naturalSize": None, "css": [],
        "fontFamily": None, "variantOf": set(), "videoUsers": set(), "bg": [],
    })


def collect(caps):
    cands = {}
    inline = {}
    css_refs = defaultdict(set)
    js_refs = defaultdict(set)
    excluded = []
    response_errors = []
    page_info = {}
    capture_errors = []

    def cand(url):
        return get_cand(cands, url)

    def add_tokens(value, base, slug, vp, source, lazy=False, role=None):
        found = []
        for tok in re.split(r"[\s,\"'()<>]+", value or ""):
            if not tok or tok.startswith(("data:", "#", "javascript:", "mailto:")) or not EXT_RE.search(tok):
                continue
            url = urljoin(base, tok)
            if urlparse(url).scheme not in ("http", "https"):
                continue
            c = cand(url)
            c["pages"].add(slug)
            c["viewports"].add(vp)
            c["sources"].add(source)
            c["lazy"] = c["lazy"] or lazy
            if role:
                c["roles"].add(role)
            found.append(urldefrag(url)[0])
        return found

    for cap in caps:
        slug, vp, base = cap["slug"], cap["viewport"], cap["url"]
        info = page_info.setdefault(slug, {"url": base, "slug": slug, "viewports": {}})
        if cap.get("error"):
            capture_errors.append({"page": slug, "viewport": vp, "error": cap["error"]})
            continue
        dom = cap.get("dom") or {}
        info["viewports"][vp] = {
            "status": cap.get("status"), "documentHeight": cap.get("documentHeight"),
            "counts": dom.get("counts", {}), "globals": dom.get("globals", {}),
            "htmlClass": dom.get("htmlClass", ""), "anim": dom.get("anim", {}),
            "header": dom.get("header"), "samples": cap.get("samples", []),
            "wheelY": cap.get("wheelY", []), "fonts": dom.get("fonts", []),
            "videos": dom.get("videos", []), "scripts": dom.get("scripts", []),
        }

        for ref in dom.get("attrRefs", []):
            if ref["attr"] in IGNORE_ATTRS:
                continue
            add_tokens(ref["value"], base, slug, vp, f"dom:{ref['attr']}",
                       lazy=ref.get("loading") == "lazy",
                       role="poster" if ref["attr"] == "poster" else None)

        for im in dom.get("images", []):
            for url in add_tokens(im.get("currentSrc") or im.get("src"), base, slug, vp, "dom:img",
                                  lazy=im.get("loading") == "lazy"):
                c = cand(url)
                c["alts"].add(im.get("alt", ""))
                c["naturalSize"] = [im.get("naturalWidth"), im.get("naturalHeight")]

        for v in dom.get("videos", []):
            direct = [s for s in [v.get("src")] + v.get("sources", []) if s]
            if not direct:
                resolved = v.get("currentSrc") or ""
                excluded.append({"kind": "video-without-source", "page": slug, "viewport": vp,
                                 "selector": v["sel"], "resolvedTo": resolved or "(empty)",
                                 "reason": "<video> has no src or <source> in the rendered DOM; nothing to download"
                                 if not resolved else "<video> has no src; currentSrc resolves to a non-media URL"})
            for s in direct:
                for url in add_tokens(s, base, slug, vp, "dom:video", role="video"):
                    cand(url)["videoUsers"].add(f"{slug}:{v['sel']}")
            if v.get("poster"):
                for url in add_tokens(v["poster"], base, slug, vp, "dom:poster", role="poster"):
                    cand(url)["videoUsers"].add(f"{slug}:{v['sel']}")

        for b in dom.get("bgRefs", []):
            for url in add_tokens(b["value"], base, slug, vp, "computed-bg", role="background"):
                c = cand(url)
                entry = {"page": slug, "viewport": vp, "selector": b["sel"], "pseudo": b["pseudo"]}
                if entry not in c["bg"] and len(c["bg"]) < 12:
                    c["bg"].append(entry)

        for s in dom.get("inlineSvgs", []):
            sha = hashlib.sha256(s["html"].encode("utf-8")).hexdigest()
            e = inline.setdefault(sha, {"html": s["html"], "pages": set(), "viewports": set(), "samples": []})
            e["pages"].add(slug)
            e["viewports"].add(vp)
            if len(e["samples"]) < 4:
                e["samples"].append({"page": slug, "viewport": vp, "selector": s["sel"], "w": s["w"], "h": s["h"]})

        for m in dom.get("meta", []):
            add_tokens(m["content"], base, slug, vp, f"meta:{m['key']}", role="og-image")

        for l in dom.get("links", []):
            rel = l.get("rel", "")
            if "stylesheet" in rel:
                continue
            role = "icon" if "icon" in rel else ("font" if l.get("as") == "font" else None)
            add_tokens(l.get("href"), base, slug, vp, f"link:{rel}", role=role)

        for href in dom.get("stylesheets", []):
            css_refs[urldefrag(urljoin(base, href))[0]].add(slug)
        for s in dom.get("scripts", []):
            if s.get("src"):
                js_refs[s["src"]].add(slug)
        for text in dom.get("inlineStyles", []):
            found, stats = parse_css(text, base)
            info.setdefault("inlineCss", []).append(stats)
            for url, cinfo in found:
                apply_css(cand, url, cinfo, {slug}, {vp}, "css:inline")

        for r in cap.get("responses", []):
            t, u = r["type"], r["url"]
            if t == "stylesheet":
                css_refs[urldefrag(u)[0]].add(slug)
                continue
            if t == "script":
                js_refs[u].add(slug)
                continue
            if t == "document":
                continue
            if EXT_RE.search(urlparse(u).path):
                c = cand(u)
                c["pages"].add(slug)
                c["viewports"].add(vp)
                c["sources"].add(f"network:{t}")
                c["phases"].add(r["phase"])
                if r["status"] >= 400:
                    response_errors.append({"page": slug, "viewport": vp, "url": u, "status": r["status"]})

    for c in cands.values():
        c["lazy"] = c["lazy"] or ("scroll" in c["phases"] and "initial" not in c["phases"])

    return cands, inline, css_refs, js_refs, excluded, response_errors, page_info, capture_errors


def apply_css(cand, url, cinfo, slugs, vps, source):
    c = cand(url)
    c["pages"] |= set(slugs)
    c["viewports"] |= set(vps)
    c["sources"].add(source)
    prop = cinfo["property"]
    if cinfo["fontFace"]:
        c["roles"].add("font")
        c["fontFamily"] = c["fontFamily"] or cinfo["fontFamily"]
    elif "background" in prop or prop in ("mask", "mask-image", "-webkit-mask-image", "content", "border-image"):
        c["roles"].add("background")
    else:
        c["roles"].add("css")
    if len(c["css"]) < 8 and cinfo not in c["css"]:
        c["css"].append(cinfo)


def run_fetch():
    caps = [json.loads(p.read_text(encoding="utf-8")) for p in sorted(CAP_DIR.glob("*.json"))]
    if not caps:
        sys.exit("no capture data; run `capture` first")
    for d in (ASSETS, CSS_DIR, TMP):
        d.mkdir(parents=True, exist_ok=True)

    cands, inline, css_refs, js_refs, excluded, response_errors, page_info, capture_errors = collect(caps)

    # Stylesheets: download text, parse url() references and rule metadata.
    css_stats = {}
    css_failures = []
    css_urls = sorted(css_refs)
    with ThreadPoolExecutor(8) as ex:
        css_texts = list(ex.map(fetch_text, css_urls))
    for url, (text, err) in zip(css_urls, css_texts):
        name = unquote_name(url) or "stylesheet.css"
        if text is None:
            css_failures.append({"url": url, "pages": sorted(css_refs[url]), "error": err})
            continue
        (CSS_DIR / name).write_text(text, encoding="utf-8")
        found, stats = parse_css(text, url)
        stats["file"] = name
        css_stats[url] = stats
        for u, cinfo in found:
            apply_css(lambda x: get_cand(cands, x), u, cinfo, css_refs[url], {"desktop", "mobile"}, f"css:{name}")

    # Scripts: scanned for asset URLs only, never downloaded as assets.
    js_urls = sorted(js_refs)
    js_scanned, js_skipped = [], []
    scan_targets = []
    for u in js_urls:
        host = urlparse(u).netloc
        if host in SCAN_HOSTS or "webflow" in host or "cloudfront" in host:
            scan_targets.append(u)
        else:
            js_skipped.append({"url": u, "host": host, "pages": sorted(js_refs[u]), "reason": "third-party, not scanned"})
    with ThreadPoolExecutor(8) as ex:
        js_texts = list(ex.map(fetch_text, scan_targets))
    for u, (text, err) in zip(scan_targets, js_texts):
        if text is None:
            js_scanned.append({"url": u, "error": err, "pages": sorted(js_refs[u])})
            continue
        found_urls = set(m.group(0).replace("\\/", "/") for m in JS_ASSET_RE.finditer(text))
        js_scanned.append({"url": u, "bytes": len(text), "pages": sorted(js_refs[u]), "assetRefs": len(found_urls)})
        for fu in found_urls:
            c = get_cand(cands, fu)
            c["sources"].add(f"js:{urlparse(u).netloc}")
            c["pages"] |= js_refs[u]
            c["roles"].add("js-ref")

    # Probe original (un-suffixed Webflow) images for every -p-NNNN variant.
    probes = defaultdict(list)
    for url in list(cands):
        p = urlparse(url)
        raw_base = p.path.rsplit("/", 1)[-1]
        if not VARIANT_RE.search(raw_base):
            continue
        cands[url]["roles"].add("variant")
        new_base = VARIANT_RE.sub("", raw_base)
        stem, ext = os.path.splitext(new_base)
        prefix = f"{p.scheme}://{p.netloc}{p.path.rsplit('/', 1)[0]}/"
        for e in dict.fromkeys([ext, ".jpg", ".jpeg", ".png", ".webp"]):
            probe = prefix + stem + e
            if probe not in cands:
                probes[probe].append(url)

    # Download everything in one parallel pass.
    targets = sorted(set(cands) | set(probes))
    with ThreadPoolExecutor(8) as ex:
        results = dict(zip(targets, ex.map(download, targets)))

    original_attempts = []
    for probe, variants in probes.items():
        r = results[probe]
        original_attempts.append({"probe": probe, "variants": sorted(variants),
                                  "status": r.get("status"), "result": "ok" if r.get("sha256") else r.get("error")})
        if r.get("sha256") and probe not in cands:
            c = get_cand(cands, probe)
            c["roles"].add("original")
            c["sources"].add("original-probe")
            for v in variants:
                c["variantOf"].add(v)
                c["pages"] |= cands[v]["pages"]
                c["viewports"] |= cands[v]["viewports"]
                c["alts"] |= cands[v]["alts"]
                c["lazy"] = c["lazy"] or cands[v]["lazy"]

    # Fonts embedded as base64 data URIs in the stylesheets (e.g. webflow-icons) become files too.
    EMBED_RE = re.compile(r"url\(\s*['\"]?data:([\w/+.-]+)((?:;[\w=.-]+)*);base64,([A-Za-z0-9+/=]+)['\"]?\s*\)")
    FONT_EXT = {"application/x-font-ttf": ".ttf", "font/ttf": ".ttf", "font/woff2": ".woff2", "font/woff": ".woff",
            "application/font-woff": ".woff", "application/x-font-woff": ".woff", "font/otf": ".otf",
            "application/x-font-opentype": ".otf", "application/vnd.ms-fontobject": ".eot"}
    embedded = {}
    import base64
    for url, (text, _) in zip(css_urls, css_texts):
        if not text:
            continue
        for m in EMBED_RE.finditer(text):
            mime = m.group(1)
            if not mime.startswith(("font", "application/x-font", "application/font", "application/vnd.ms-font")):
                continue
            try:
                data = base64.b64decode(m.group(3))
            except Exception:
                continue
            fam = re.findall(r"font-family\s*:\s*['\"]?([^;'\"}]+)", text[max(0, m.start() - 800):m.start()])
            family = fam[-1].strip() if fam else "embedded-font"
            sha = hashlib.sha256(data).hexdigest()
            if sha in embedded:
                continue
            part = TMP / f"{sha}.embedded.part"
            part.write_bytes(data)
            embedded[sha] = {"family": family, "mime": mime, "tmp": part, "pages": css_refs[url], "bytes": len(data)}
    for sha, e in embedded.items():
        key = f"embedded:{sha}"
        ext = FONT_EXT.get(e["mime"], ".bin")
        name = f"{e['family'].lower().replace(' ', '-')}{ext}"
        results[key] = {"status": 200, "tmp": str(e["tmp"]), "sha256": sha, "bytes": e["bytes"],
                        "contentType": e["mime"], "name": name}
        c = cands.setdefault(key, {"url": key, "pages": set(), "viewports": {"desktop", "mobile"},
                                   "sources": {"css:embedded-font"}, "phases": set(), "lazy": False,
                                   "roles": {"font"}, "alts": set(), "naturalSize": None, "css": [],
                                   "fontFamily": e["family"], "variantOf": set(), "videoUsers": set(), "bg": []})
        c["pages"] |= e["pages"]
        targets.append(key)

    # Inline SVGs become files too.
    for sha, e in inline.items():
        key = f"inline:{sha}"
        out = TMP / f"{sha}.svg.part"
        html = e["html"]
        if not html.startswith("<svg") and "xmlns=" not in html[:200]:
            html = html.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"', 1)
        out.write_text(html, encoding="utf-8")
        results[key] = {"status": 200, "tmp": str(out), "sha256": sha_of_file(out), "bytes": out.stat().st_size,
                        "contentType": "image/svg+xml", "name": f"inline-{sha[:8]}.svg"}
        c = cands.setdefault(key, {"url": key, "pages": set(), "viewports": set(), "sources": {"dom:inline-svg"},
                                   "phases": set(), "lazy": False, "roles": {"inline-svg"}, "alts": set(),
                                   "naturalSize": None, "css": [], "fontFamily": None, "variantOf": set(),
                                   "videoUsers": set(), "bg": []})
        c["pages"] |= e["pages"]
        c["viewports"] |= e["viewports"]
        c["inlineSamples"] = e["samples"]
        targets.append(key)

    # Store files (dedupe by SHA-256), preserving original filenames.
    stored = {}
    failures = []
    url_to_sha = {}
    for url in targets:
        r = results[url]
        if url not in cands:
            continue
        if not r.get("sha256"):
            failures.append({"url": url, "pages": sorted(cands[url]["pages"]),
                             "viewports": sorted(cands[url]["viewports"]),
                             "roles": sorted(cands[url]["roles"]), "status": r.get("status"),
                             "error": r.get("error")})
            continue
        url_to_sha[url] = r["sha256"]
        if r["sha256"] in stored:
            if os.path.exists(r["tmp"]):
                os.remove(r["tmp"])
            continue
        if r.get("name"):
            name = r["name"]
        else:
            name = unquote_name(url) or f"asset-{r['sha256'][:8]}"
        target = ASSETS / name
        stem, ext = os.path.splitext(name)
        if target.exists() and file_sha(target) != r["sha256"]:
            name = f"{stem}__{r['sha256'][:8]}{ext}"
            target = ASSETS / name
        os.replace(r["tmp"], target)
        stored[r["sha256"]] = {"file": name, "bytes": r["bytes"], "contentType": r.get("contentType", ""),
                               "urls": []}
    for url, sha in url_to_sha.items():
        stored[sha]["urls"].append(url)

    # Build manifest entries
    entries = []
    for sha, s in sorted(stored.items(), key=lambda kv: kv[1]["file"]):
        urls = sorted(s["urls"], key=lambda u: (u.startswith("inline:"), u))
        merged = {"pages": set(), "viewports": set(), "sources": set(), "roles": set(), "lazy": False,
                  "alts": set(), "naturalSize": None, "css": [], "fontFamily": None, "variantOf": set(),
                  "videoUsers": set(), "bg": [], "phases": set()}
        for u in urls:
            c = cands[u]
            for k in ("pages", "viewports", "sources", "roles", "alts", "variantOf", "videoUsers", "phases"):
                merged[k] |= c.get(k, set())
            merged["lazy"] = merged["lazy"] or c["lazy"]
            merged["naturalSize"] = merged["naturalSize"] or c.get("naturalSize")
            merged["fontFamily"] = merged["fontFamily"] or c.get("fontFamily")
            merged["css"] += [x for x in c.get("css", []) if x not in merged["css"]]
            merged["bg"] += [x for x in c.get("bg", []) if x not in merged["bg"]]
        ext = os.path.splitext(s["file"])[1].lower()
        kind = MEDIA_TYPES.get(ext, "other")
        roles = sorted(merged["roles"])
        primary = next((r for r in ["original", "poster", "video", "font", "inline-svg", "icon",
                                    "background", "og-image", "variant", "css", "js-ref"] if r in roles),
                       roles[0] if roles else "image")
        entries.append({
            "id": f"A{len(entries) + 1:03d}",
            "file": s["file"],
            "publicPath": f"/assets/{s['file']}",
            "localPath": f"public/assets/{s['file']}",
            "originalFilename": unquote_name(urls[0], decode=False) if not urls[0].startswith("inline:") else s["file"],
            "sourceUrl": urls[0],
            "urls": urls,
            "duplicateUrls": urls[1:],
            "kind": kind,
            "primaryRole": primary,
            "roles": roles,
            "bytes": s["bytes"],
            "sha256": sha,
            "contentType": s["contentType"],
            "pages": sorted(merged["pages"]),
            "viewports": sorted(merged["viewports"]),
            "sources": sorted(merged["sources"]),
            "lazy": merged["lazy"],
            "loadedAfterScroll": "scroll" in merged["phases"] and "initial" not in merged["phases"],
            "variantOf": sorted(merged["variantOf"]),
            "naturalSize": merged["naturalSize"],
            "alt": next((a for a in sorted(merged["alts"]) if a), ""),
            "fontFamily": merged["fontFamily"],
            "cssContexts": merged["css"][:8],
            "backgroundUsage": merged["bg"][:12],
            "videoUsers": sorted(merged["videoUsers"]),
            "inlineSamples": cands[urls[0]].get("inlineSamples", []) if urls[0].startswith("inline:") else [],
        })

    originals_ok = [e for e in entries if "original" in e["roles"]]
    manifest = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "method": {
            "viewports": {k: {"width": v[0], "height": v[1]} for k, v in VIEWPORTS.items()},
            "capture": "Playwright/Chromium; load, scroll to bottom in 400px steps, wait for lazy loads, "
                       "record network responses, DOM attributes, computed backgrounds, CSS url() references.",
            "dedupe": "SHA-256 of downloaded bytes; identical content stored once under first filename.",
            "filenames": "Original basename from the CDN URL (percent-decoded). Name collisions with different "
                         "content get a __<sha8> suffix.",
        },
        "summary": {
            "pages": len(page_info),
            "assetsDownloaded": len(entries),
            "bytes": sum(e["bytes"] for e in entries),
            "failedDownloads": len(failures),
            "duplicateUrls": sum(len(e["duplicateUrls"]) for e in entries),
            "originalImagesAccessible": len(originals_ok),
            "originalProbes": len(original_attempts),
            "originalProbesReturningFile": sum(1 for o in original_attempts if o["result"] == "ok"),
            "excluded": len(excluded),
        },
        "pages": [{"slug": s, "url": info["url"],
                   "viewports": {vp: {"status": d["status"], "documentHeight": d["documentHeight"],
                                      "counts": d["counts"], "globals": d["globals"], "htmlClass": d["htmlClass"]}
                                 for vp, d in info["viewports"].items()}}
                  for s, info in page_info.items()],
        "assets": entries,
        "inlineSvgs": [{"sha256": sha, "pages": sorted(e["pages"]), "viewports": sorted(e["viewports"]),
                        "samples": e["samples"]} for sha, e in inline.items()],
        "fonts": [e for e in entries if e["kind"] == "font"],
        "originalAttempts": sorted(original_attempts, key=lambda x: x["probe"]),
        "failures": failures,
        "cssFailures": css_failures,
        "responseErrors": response_errors,
        "captureErrors": capture_errors,
        "excluded": excluded,
        "scripts": {"scanned": js_scanned, "notScanned": js_skipped},
        "cssStats": {u: {k: v for k, v in s.items()} for u, s in css_stats.items()},
    }
    (RESEARCH / "assets.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    shutil.rmtree(TMP, ignore_errors=True)
    print(json.dumps(manifest["summary"], indent=2))


def sha_of_file(path):
    return file_sha(path)


def unquote_name(url, decode=True):
    base = urlparse(url).path.rsplit("/", 1)[-1]
    if not base:
        return ""
    return unquote(base) if decode else base


def download(url):
    tmp = TMP / (hashlib.md5(url.encode("utf-8")).hexdigest() + ".part")
    last = {"status": None, "error": "unknown"}
    for _ in range(3):
        try:
            with requests.get(url, headers=HDRS, stream=True, timeout=(20, 240), allow_redirects=True) as r:
                ct = r.headers.get("content-type", "")
                if r.status_code != 200:
                    last = {"status": r.status_code, "error": f"HTTP {r.status_code}"}
                    if r.status_code < 500:
                        break
                    continue
                if ct.startswith("text/html"):
                    return {"status": 200, "error": "server returned text/html instead of the asset", "contentType": ct}
                h = hashlib.sha256()
                n = 0
                with open(tmp, "wb") as f:
                    for chunk in r.iter_content(1 << 16):
                        if chunk:
                            f.write(chunk)
                            h.update(chunk)
                            n += len(chunk)
                if n == 0:
                    return {"status": 200, "error": "empty response body", "contentType": ct}
                return {"status": 200, "tmp": str(tmp), "sha256": h.hexdigest(), "bytes": n,
                        "contentType": ct, "finalUrl": r.url}
        except requests.RequestException as e:
            last = {"status": None, "error": f"{type(e).__name__}: {e}"}
    return last


def run_report():
    from write_reports import write_reports
    write_reports()


if __name__ == "__main__":
    stage = sys.argv[1] if len(sys.argv) > 1 else "all"
    if stage in ("capture", "all"):
        asyncio.run(run_capture())
    if stage in ("fetch", "all"):
        run_fetch()
    if stage in ("report", "all"):
        run_report()
