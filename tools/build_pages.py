#!/usr/bin/env python3
"""One-shot scaffold: converts the captured original DOM into React components.

Reads (read-only): research/raw/html/<page>-desktop.html, src/data/assetIndex.json
Writes: src/pages/*, src/components/generated/*, src/components/icons.jsx

What the converter does to the captured (post-JS) DOM:
  * unwraps SplitText output (split-line/word/char spans) back to plain text
  * drops GSAP/Lenis/Swiper runtime state (inline styles, swiper-* state classes, w--current)
  * drops the cloned hover label (.nav-item_label_text.is-2) - it is created by JS at runtime
  * keeps every class and every data-*/hover-* attribute (the hook contract for animations)
  * replaces repeated structures with components (NavItem, Btn, HoverLink, Line, U, Img, Video, icons)

After the first run the generated files are the source of truth and are edited by hand.
Re-running regenerates src/pages/* and icons.jsx but never overwrites existing src/components/layout/*.
NOTE: page component names must differ case-insensitively (macOS): Projects vs ProjectS collided once.
"""
import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

from bs4 import BeautifulSoup, Comment, NavigableString, Tag

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "research/raw/html"
SRC = ROOT / "src"
INDEX = json.loads((SRC / "data/assetIndex.json").read_text(encoding="utf-8"))

PAGES = [  # (capture slug, route, barba namespace, Component)
    ("home", "/", "home", "HomePage"),
    ("about", "/about", "about", "AboutPage"),
    ("projects", "/projects", "projects", "ProjectsIndexPage"),
    ("contact", "/contact", "contact", "ContactPage"),
    ("projects-project-j", "/projects/project-j", "project-j", "ProjectJPage"),
    ("projects-project-s", "/projects/project-s", "project-s", "ProjectSPage"),
    ("projects-the-den", "/projects/the-den", "the-den", "TheDenPage"),
]

SPLIT_CLASSES = {"split-char", "split-word", "split-line", "split-line-mask", "split-word-mask", "split-char-mask"}
RUNTIME_CLASS = re.compile(r"^(swiper-(initialized|horizontal|free-mode|backface-hidden|slide-(active|next|prev|visible|duplicate.*)|button-(disabled|lock))|w--current|lenis-(scrolling|smooth|stopped))$")
DROP_ATTRS = {"data-engine", "style", "aria-label", "aria-hidden", "data-wf-page-id", "data-wf-element-id", "data-wf-site", "data-w-id", "target_dropped"}
BOOL_ATTRS = {"required", "muted", "loop", "autoplay", "playsinline", "disabled", "checked", "readonly", "multiple", "controls", "selected", "disablepictureinpicture", "disableremoteplayback"}
ATTR_MAP = {"class": "className", "for": "htmlFor", "tabindex": "tabIndex", "maxlength": "maxLength", "autocomplete": "autoComplete",
            "srcset": "srcSet", "playsinline": "playsInline", "autoplay": "autoPlay", "readonly": "readOnly", "colspan": "colSpan",
            "crossorigin": "crossOrigin", "novalidate": "noValidate", "enctype": "encType", "accept-charset": "acceptCharset", "disablepictureinpicture": "disablePictureInPicture", "disableremoteplayback": "disableRemotePlayback"}
SVG_ATTR = {"viewbox": "viewBox", "preserveaspectratio": "preserveAspectRatio", "clippathunits": "clipPathUnits",
            "gradientunits": "gradientUnits", "gradienttransform": "gradientTransform", "patternunits": "patternUnits",
            "maskunits": "maskUnits", "maskcontentunits": "maskContentUnits", "stddeviation": "stdDeviation"}
INLINE_TAGS = {"span", "a", "strong", "em", "b", "i", "br", "small", "label"}
SIMPLE_TEXT = re.compile(r"^[A-Za-z0-9 .,;:!?'’‘“”\-–—()/+%@©\[\]*_#$]+$")

ICON_NAMES = {
    "0915e1": "RekhaLogo", "d14ccf": "IcoMenu", "af9247": "IcoMinusH", "7f749b": "IcoMinusV", "bb3402": "IcoDot",
    "42a2f8": "IcoArrowRight", "a6a18a": "IcoClose", "0a8bb4": "IcoArrowUpRight", "e2fc71": "IcoPlay",
    "1424bd": "IcoPlusH", "d93987": "IcoPlusV", "560816": "IcoArrowLeft", "634ce6": "FooterLogoDesktop",
    "f2c002": "FooterLogoMobile",
}
SKIP_SVG = {"13d402"}  # lottie-rendered credits logo (1.4 MB); animated from /assets/tftl-logo_white.json
ICONS = {}  # name -> jsx source


def asset_url(url):
    """Original CDN URL -> local /assets path (through the manifest index); unchanged if unknown."""
    if not isinstance(url, str) or not url.startswith("http"):
        return url
    base = unquote(urlparse(url).path.rsplit("/", 1)[-1])
    return f"/assets/{INDEX[base]}" if base in INDEX else url


def pascal(s):
    return "".join(p.capitalize() for p in re.split(r"[^A-Za-z0-9]+", s) if p)


def jstr(v):
    v = re.sub(r"\s+", " ", v)
    return '"' + v + '"' if '"' not in v and "\\" not in v else "{" + json.dumps(v, ensure_ascii=False) + "}"


# ---------------------------------------------------------------- cleaning

def clean(root):
    for t in root.find_all(["script", "style", "noscript"]):
        t.decompose()
    for c in root.find_all(string=lambda s: isinstance(s, Comment)):
        c.extract()
    for t in root.select(".w-dyn-hide, .style-css"):
        t.decompose()
    for t in root.select(".nav-item_label_text.is-2"):
        t.decompose()
    # Make line boundaries explicit before unwrapping split lines.
    for m in root.select(".split-line-mask"):
        prev = m.previous_sibling
        if prev is not None and m.parent is not None and (prev.name == "span" and "split-line-mask" in (prev.get("class") or [])):
            m.insert_before(NavigableString(" "))
    for _ in range(4):
        for el in root.find_all("span"):
            cls = set(el.get("class") or [])
            if cls & SPLIT_CLASSES or (not cls and set(el.attrs) <= {"style", "aria-hidden"}):
                el.unwrap()
    root.smooth()
    return root


# ---------------------------------------------------------------- svg -> jsx

def svg_attr(k):
    if k.startswith(("data-", "aria-")):
        return k
    if k in SVG_ATTR:
        return SVG_ATTR[k]
    if k == "class":
        return "className"
    if k.startswith("xmlns:") or k.startswith("xlink:"):
        return None
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), k)


def svg_jsx(el, depth=1):
    attrs = []
    for k, v in el.attrs.items():
        name = svg_attr(k)
        if name is None or k in ("style",):
            continue
        if isinstance(v, list):
            v = " ".join(v)
        attrs.append(f"{name}={jstr(v)}")
    pad = "  " * depth
    kids = [c for c in el.children if isinstance(c, Tag)]
    head = el.name + (" " + " ".join(attrs) if attrs else "")
    if not kids:
        return f"{pad}<{head} />"
    inner = "\n".join(svg_jsx(c, depth + 1) for c in kids)
    return f"{pad}<{head}>\n{inner}\n{pad}</{el.name}>"


def icon_component(svg):
    h = hashlib.md5(str(svg).encode()).hexdigest()[:6]
    if h in SKIP_SVG:
        return None
    name = ICON_NAMES.get(h, f"Svg{h}")
    if name not in ICONS:
        body = svg_jsx(svg, 2)
        body = body.replace("<svg", "<svg {...props}", 1)
        ICONS[name] = f"export const {name} = (props) => (\n{body}\n)\n"
    return name


# ---------------------------------------------------------------- jsx emit

class Ctx:
    def __init__(self):
        self.uses = set()

    def use(self, n):
        self.uses.add(n)


def classes(el):
    return [c for c in (el.get("class") or []) if not RUNTIME_CLASS.match(c)]


def attr_items(el, skip=(), keep_class=True):
    out = []
    for k, v in el.attrs.items():
        if k in DROP_ATTRS or k in skip:
            continue
        if k == "class":
            continue
        if isinstance(v, list):
            v = " ".join(v)
        if k == "id" and (not v or v.startswith("w-node")):
            continue
        if k.startswith("data-wf--"):
            continue
        if isinstance(v, str) and v.startswith("http"):
            v = asset_url(v)
        name = ATTR_MAP.get(k, k)
        if k in BOOL_ATTRS:
            out.append(name)
        else:
            out.append(f"{name}={jstr(v)}")
    return out


def text_of(el):
    return re.sub(r"\s+", " ", el.get_text()).strip()


def pad(d):
    return "  " * d


def open_tag(tag, parts, selfclose, d):
    parts = [p for p in parts if p]
    single = f"<{tag}" + ("".join(" " + p for p in parts)) + (" />" if selfclose else ">")
    if len(single) + len(pad(d)) <= 110 or not parts:
        return pad(d) + single
    inner = "\n".join(pad(d + 1) + p for p in parts)
    return f"{pad(d)}<{tag}\n{inner}\n{pad(d)}" + ("/>" if selfclose else ">")


def cls_attr(el, extra_drop=()):
    c = [x for x in classes(el) if x not in extra_drop]
    return f"className={jstr(' '.join(c))}" if c else ""


def emit_children(el, ctx, d):
    lines = []
    kids = [c for c in el.children]
    mixed = any(isinstance(c, NavigableString) and c.strip() for c in kids)
    for i, c in enumerate(kids):
        if isinstance(c, NavigableString):
            t = re.sub(r"\s+", " ", str(c))
            if not t.strip():
                if mixed and 0 < i < len(kids) - 1:
                    lines.append(pad(d) + '{" "}')
                continue
            if i == 0:
                t = t.lstrip()
            if i == len(kids) - 1:
                t = t.rstrip()
            lines.append(pad(d) + (t if SIMPLE_TEXT.match(t) else "{" + json.dumps(t, ensure_ascii=False) + "}"))
        elif isinstance(c, Tag):
            r = emit(c, ctx, d)
            if r:
                lines.append(r)
    return lines


def emit_svg(el, ctx, d):
    name = icon_component(el)
    if name is None:
        return ""
    ctx.use(name)
    return f"{pad(d)}<{name} />"


def emit_navitem(el, ctx, d):
    lab = el.select_one(".nav-item_label_text .l1") or el.select_one(".nav-item_label_text")
    if lab is None:
        return None
    ctx.use("NavItem")
    href = el.get("href", "#")
    parts = [f"href={jstr(href)}", f"label={jstr(text_of(lab))}"]
    extra = [c for c in classes(el) if c not in ("nav-item", "w-inline-block")]
    if extra:
        parts.append(f"className={jstr(' '.join(extra))}")
    skip = {"href", "hover-nav-item"}
    if href.startswith("#"):
        skip.add("target")
    parts += attr_items(el, skip)
    return open_tag("NavItem", parts, True, d)


def emit_btn(el, ctx, d):
    a = el.select_one(".btn_label a.nav-item")
    ico = el.select_one(".btn_ico")
    if a is None or ico is None:
        return None
    lab = a.select_one(".l1")
    if ico.select_one("[data-ico-plus]"):
        icon = "plus"
    else:
        svg = ico.find("svg")
        icon = {"42a2f8": "arrowRight", "0a8bb4": "arrowUpRight"}.get(hashlib.md5(str(svg).encode()).hexdigest()[:6])
        if icon is None:
            return None
    ctx.use("Btn")
    parts = [f"href={jstr(a.get('href', '#'))}", f"label={jstr(text_of(lab))}", f"icon={jstr(icon)}"]
    link = el.select_one("a.btn_link")
    if link is not None and link.get("href") != a.get("href"):
        parts.append(f"linkHref={jstr(link.get('href', '#'))}")
    extra = [c for c in classes(el) if c != "btn"]
    if extra:
        parts.append(f"className={jstr(' '.join(extra))}")
    parts += attr_items(el, {"hover-btn", "hover-nav-item-trigger"})
    return open_tag("Btn", parts, True, d)


def emit_hoverlink(el, ctx, d):
    lab = el.select_one(".link_label > div")
    if lab is None:
        return None
    ctx.use("HoverLink")
    size = next((c for c in classes(lab) if re.fullmatch(r"h[1-3]|p1|l1", c)), "h2")
    parts = [f"href={jstr(el.get('href', '#'))}", f"label={jstr(text_of(lab))}", f"size={jstr(size)}"]
    extra = [c for c in classes(el) if c not in ("link", "w-inline-block")]
    if extra:
        parts.append(f"className={jstr(' '.join(extra))}")
    skip = {"href", "hover-link", "aria-current"}
    if el.get("href", "#").startswith("#"):
        skip.add("target")
    parts += attr_items(el, skip)
    return open_tag("HoverLink", parts, True, d)


def emit_line(el, ctx, d):
    cs = classes(el)
    shape = next((c[5:] for c in cs if re.match(r"^line-(t-b|l-r|lb-rt|lt-rb|h|v)$", c)), None)
    if not shape:
        return None
    variant = next((v for k, v in el.attrs.items() if k.startswith("data-wf--line-")), "")
    wv = next((c[10:] for c in cs if c.startswith("w-variant-")), "")
    ctx.use("Line")
    parts = [f"shape={jstr(shape)}", f"variant={jstr(variant)}"]
    if wv:
        parts.append(f"wv={jstr(wv)}")
    extra = [c for c in cs if not (c.startswith("line-") or c.startswith("w-variant-"))]
    if extra:
        parts.append(f"className={jstr(' '.join(extra))}")
    return open_tag("Line", parts, True, d)


def emit_img(el, ctx, d):
    src = el.get("src", "")
    base = unquote(urlparse(src).path.rsplit("/", 1)[-1])
    if "placeholder" in base:
        src_parts = []
    else:
        src_parts = [f"file={jstr(base)}"]
    parts = list(src_parts)
    ss = el.get("srcset")
    if ss and src_parts:
        ents = re.findall(r"(\S+)\s+(\d+)w", ss)
        stem, ext = base.rsplit(".", 1)
        widths, ok = [], True
        for i, (u, w) in enumerate(ents):
            b = unquote(urlparse(u).path.rsplit("/", 1)[-1])
            exp = base if i == len(ents) - 1 else f"{stem}-p-{w}.{ext}"
            if b != exp:
                ok = False
            widths.append(w)
        if ok and ents:
            parts.append(f"srcw={jstr(' '.join(widths))}")
        else:
            parts.append("srcSetFiles={" + json.dumps([[unquote(urlparse(u).path.rsplit('/', 1)[-1]), int(w)] for u, w in ents], ensure_ascii=False) + "}")
    if el.get("sizes"):
        parts.append(f"sizes={jstr(el['sizes'])}")
    parts.append(f"alt={jstr(el.get('alt', ''))}")
    c = cls_attr(el)
    if c:
        parts.append(c)
    parts += attr_items(el, {"src", "srcset", "sizes", "alt", "class"})
    ctx.use("Img")
    return open_tag("Img", parts, True, d)


def emit_video(el, ctx, d):
    parts = []
    src = el.get("src") or ""
    srcs = [(asset_url(s.get("src")), s.get("type", "")) for s in el.find_all("source") if s.get("src")]
    if src:
        parts.append(f"src={jstr(asset_url(src))}")
    if srcs:
        parts.append("sources={" + json.dumps(srcs, ensure_ascii=False) + "}")
    if el.get("poster"):
        parts.append(f"poster={jstr(asset_url(el['poster']))}")
    c = cls_attr(el)
    if c:
        parts.append(c)
    parts += attr_items(el, {"src", "poster", "class", "playsinline", "muted", "loop"})
    ctx.use("Video")
    return open_tag("Video", parts, True, d)


def emit(el, ctx, d):
    if not isinstance(el, Tag):
        return ""
    name = el.name
    cs = classes(el)
    if name == "svg":
        return emit_svg(el, ctx, d)
    if name == "a" and "nav-item" in cs:
        r = emit_navitem(el, ctx, d)
        if r:
            return r
    if name == "a" and "link" in cs and el.has_attr("hover-link"):
        r = emit_hoverlink(el, ctx, d)
        if r:
            return r
    if name == "div" and "btn" in cs and el.has_attr("hover-btn"):
        r = emit_btn(el, ctx, d)
        if r:
            return r
    if name == "div" and any(re.match(r"^line-(t-b|l-r|lb-rt|lt-rb|h|v)$", c) for c in cs):
        r = emit_line(el, ctx, d)
        if r:
            return r
    if name == "div" and not el.contents and any(re.fullmatch(r"u-\d+", c) for c in cs):
        n = next(c[2:] for c in cs if re.fullmatch(r"u-\d+", c))
        extra = [c for c in cs if not re.fullmatch(r"u-\d+", c)]
        ctx.use("U")
        parts = [f"n={{{n}}}"] + ([f"className={jstr(' '.join(extra))}"] if extra else [])
        return open_tag("U", parts, True, d)
    if name == "img":
        return emit_img(el, ctx, d)
    if name == "video":
        return emit_video(el, ctx, d)
    if name == "source" and el.parent and el.parent.name == "video":
        return ""

    parts = [cls_attr(el)]
    tag = name
    if name == "a":
        href = el.get("href", "")
        if href.startswith("/") and not href.startswith("//"):
            ctx.use("Link")
            tag = "Link"
            parts.append(f"to={jstr(href)}")
            parts += attr_items(el, {"href", "class", "target"})
        else:
            parts += attr_items(el, {"class"})
    elif el.has_attr("data-pin"):
        parts += attr_items(el, {"class"})
        parts.append(f"style={{{{ top: '{el.get('data-y')}%', left: '{el.get('data-x')}%' }}}}")
    else:
        parts += attr_items(el, {"class"})
    if name == "form":
        parts.append("onSubmit={onSubmit}")
        ctx.use("__form")
    # data-json credits logo: drop the 1.4 MB lottie-rendered svg
    kids = [c for c in el.children if not (isinstance(c, Tag) and c.name == "svg" and hashlib.md5(str(c).encode()).hexdigest()[:6] in SKIP_SVG)]
    if name == "video":
        kids = []
    has_content = any((isinstance(c, Tag)) or (isinstance(c, NavigableString) and c.strip()) for c in kids)
    if not has_content:
        return open_tag(tag, parts, True, d)
    lines = emit_children(el, ctx, d + 1)
    if not lines:
        return open_tag(tag, parts, True, d)
    return "\n".join([open_tag(tag, parts, False, d)] + lines + [f"{pad(d)}</{tag}>"])


# ---------------------------------------------------------------- files

def imports_for(ctx, rel):
    """rel = path prefix from the file to src/ (e.g. '../../')"""
    lines = ["import React from 'react'"]
    if "Link" in ctx.uses:
        lines.append("import { Link } from 'react-router-dom'")
    ui = sorted(n for n in ctx.uses if n in ("NavItem", "Btn", "HoverLink", "Line", "U", "Img", "Video"))
    if ui:
        lines.append(f"import {{ {', '.join(ui)} }} from '{rel}components/ui'")
    ic = sorted(n for n in ctx.uses if n.startswith(("Ico", "Svg", "RekhaLogo", "FooterLogo")))
    if ic:
        lines.append(f"import {{ {', '.join(ic)} }} from '{rel}components/icons'")
    return "\n".join(lines) + "\n"


def write_component(path, name, node, rel, props="", extra_head=""):
    ctx = Ctx()
    body = emit(node, ctx, 2)
    form = "__form" in ctx.uses
    sig = props or ("{ onSubmit }" if form else "")
    code = imports_for(ctx, rel) + extra_head + f"\nexport default function {name}({sig}) {{\n  return (\n{body}\n  )\n}}\n"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(code, encoding="utf-8")
    return ctx


def section_name(el, taken):
    inner = el
    if el.name == "div":
        inner = el.find("section") or el
    cont = inner.find(class_="container") if inner else None
    first = cont.find(True, recursive=False) if cont else None
    base = None
    if first is not None:
        cs = classes(first)
        if cs:
            base = re.sub(r"-(w|s)$", "", cs[0])
    if not base:
        base = f"section{len(taken) + 1}"
    if inner is not None and inner.get("id"):
        base = inner.get("id")
    n = pascal(base) + "Section"
    k = 2
    while n in taken:
        n = pascal(base) + str(k) + "Section"
        k += 1
    taken.add(n)
    return n


def norm(code):
    code = re.sub(r"theme_on-\w+", "THEME", code)
    code = re.sub(r"\d\d:\d\d", "HH:MM", code)
    return code


def build():
    shared = {}  # kind -> (code, node)
    report = []
    for slug, route, ns, comp in PAGES:
        soup = BeautifulSoup((RAW / f"{slug}-desktop.html").read_text(encoding="utf-8"), "html.parser")
        main = clean(soup.find("main"))
        for sv in main.find_all("svg"):
            if sv.find_parent("svg") is None:
                icon_component(sv)  # register every icon, including ones only rendered by Btn
        pdir = SRC / "pages" / ns
        units, taken = [], set()
        header_info = None
        for node in [c for c in main.children if isinstance(c, Tag)]:
            cs = classes(node)
            hdr = node if node.name == "header" else node.find("header", recursive=False)
            if hdr is not None:
                wrap = None if node.name == "header" else " ".join(cs)
                header_info = (" ".join(c for c in classes(hdr) if c.startswith("theme_")), wrap)
                key = "Header"
                ctx = Ctx()
                code = norm(emit(hdr, ctx, 2))
                shared.setdefault(key, (code, hdr, comp))
                report.append((comp, key, shared[key][0] == code))
                if shared[key][0] != code:
                    import difflib
                    for l in list(difflib.unified_diff(shared[key][0].split("\n"), code.split("\n"), lineterm="", n=0))[:12]:
                        print(comp, key, l)
                units.append(("shared", "Header", None))
            elif node.name == "footer":
                code = norm(emit(node, Ctx(), 2))
                shared.setdefault("Footer", (code, node, comp))
                report.append((comp, "Footer", shared["Footer"][0] == code))
                units.append(("shared", "Footer", None))
            elif node.name == "div" and "modal" in cs and node.get("data-modal-cta"):
                code = norm(emit(node, Ctx(), 2))
                shared.setdefault("CtaModal", (code, node, comp))
                report.append((comp, "CtaModal", shared["CtaModal"][0] == code))
                units.append(("shared", "CtaModal", None))
            elif node.name == "div" and "modal" in cs and "menu" in cs:
                code = norm(emit(node, Ctx(), 2))
                shared.setdefault("MenuModal", (code, node, comp))
                report.append((comp, "MenuModal", shared["MenuModal"][0] == code))
                units.append(("shared", "MenuModal", None))
            elif node.name == "div" and "floating-tips" in cs and "w-dyn-list" not in cs:
                code = norm(emit(node, Ctx(), 2))
                shared.setdefault("FloatingTips", (code, node, comp))
                report.append((comp, "FloatingTips", shared["FloatingTips"][0] == code))
                if shared["FloatingTips"][0] != code:
                    import difflib
                    for l in list(difflib.unified_diff(shared["FloatingTips"][0].split("\n"), code.split("\n"), lineterm="", n=0))[:12]:
                        print(comp, "FloatingTips", l)
                units.append(("shared", "FloatingTips", None))
            elif "trigger-refresh" in cs:
                units.append(("raw", None, node))
            else:
                if node.name == "section" or (node.name == "div" and node.find("section")):
                    nm = section_name(node, taken)
                elif node.get("data-lightbox-modal") is not None:
                    nm = "LightboxModal"
                elif "video" in cs and "modal" in cs:
                    nm = "VideoModal"
                elif "floating-tips" in cs:
                    nm = f"TipCards{len([t for t in taken if t.startswith('TipCards')]) + 1}"
                    taken.add(nm)
                elif "modal" in cs:
                    nm = f"TipModals{len([t for t in taken if t.startswith('TipModals')]) + 1}"
                    taken.add(nm)
                else:
                    nm = f"Block{len(taken) + 1}"
                    taken.add(nm)
                write_component(pdir / f"{nm}.jsx", nm, node, "../../")
                units.append(("local", nm, None))
        # page file
        lines, imps = [], []
        used_shared, local = set(), []
        for kind, nm, node in units:
            if kind == "shared":
                used_shared.add(nm)
                if nm == "Header":
                    theme, wrap = header_info
                    props = f"theme={jstr(theme)}" + (f" wrap={jstr(wrap)}" if wrap else "")
                    lines.append(f"      <Header {props} />")
                else:
                    lines.append(f"      <{nm} />")
            elif kind == "local":
                local.append(nm)
                lines.append(f"      <{nm} />")
            else:
                lines.append('      <div className="trigger-refresh" data-scroll-trigger="refresh" />')
        imp = ["import React from 'react'", "import PageShell from '../components/layout/PageShell'"]
        for s in sorted(used_shared):
            imp.append(f"import {s} from '../components/layout/{s}'")
        for l in local:
            imp.append(f"import {l} from './{ns}/{l}'")
        (SRC / "pages" / f"{comp}.jsx").write_text(
            "\n".join(imp) + f"\n\nexport default function {comp}() {{\n  return (\n    <PageShell namespace=\"{ns}\">\n" + "\n".join(lines) + "\n    </PageShell>\n  )\n}\n", encoding="utf-8")

    # shared layout components from the first page that has each
    lay = SRC / "components/layout"
    lay.mkdir(parents=True, exist_ok=True)
    for key, (code, node, comp) in shared.items():
        props = "{ theme, wrap }" if key == "Header" else ""
        if not (lay / f"{key}.jsx").exists():
            write_component(lay / f"{key}.jsx", key, node, "../../", props=props)

    # page shell pieces that live outside <main>
    wrapper = soup.select_one(".transition-wrapper")
    shell = {
        "LandscapeCover": wrapper.select_one(".landscape-cover"),
        "Preloader": wrapper.select_one(".new-preloader"),
        "FluidCursor": wrapper.select_one("canvas.fluid-cur"),
        "CookieBanner": wrapper.select_one(".cookies"),
    }
    for nm, node in shell.items():
        if not (lay / f"{nm}.jsx").exists():
            write_component(lay / f"{nm}.jsx", nm, clean(node), "../../")

    (SRC / "components/icons.jsx").write_text("import React from 'react'\n\n" + "\n".join(ICONS[k] for k in sorted(ICONS)), encoding="utf-8")
    print("icons:", sorted(ICONS))
    diff = [(c, k) for c, k, same in report if not same]
    print("shared components differing between pages:", diff or "none")


if __name__ == "__main__":
    build()
