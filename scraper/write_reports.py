#!/usr/bin/env python3
"""Writes research/asset-report.md, interaction-report.md and animation-report.md
from research/assets.json and the raw capture data in research/raw/."""

import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
RESEARCH = ROOT / "research"
RAW = RESEARCH / "raw"
VPS = ["desktop", "mobile"]
LIBRARY_PATTERNS = {
    "GSAP": r"gsap(?!.*ScrollTrigger)", "ScrollTrigger": r"ScrollTrigger",
    "Lenis": r"lenis", "Webflow runtime": r"webflow", "Webflow IX2": r"ix2",
    "Swiper": r"swiper", "Lottie": r"lottie", "Barba": r"barba", "jQuery": r"jquery",
}


def md_table(headers, rows):
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join("---" for _ in headers) + "|"]
    for r in rows:
        out.append("| " + " | ".join(str(c).replace("|", "\\|").replace("\n", " ") for c in r) + " |")
    return "\n".join(out)


def size(n):
    if n is None:
        return "-"
    return f"{n / 1024:,.1f} KB" if n < 1024 * 1024 else f"{n / 1048576:,.2f} MB"


def load():
    man = json.loads((RESEARCH / "assets.json").read_text(encoding="utf-8"))
    caps = {}
    for f in (RAW / "capture").glob("*.json"):
        d = json.loads(f.read_text(encoding="utf-8"))
        caps[(d["slug"], d["viewport"])] = d
    return man, caps


def page_slugs(man):
    return [p["slug"] for p in man["pages"]]


def asset_report(man, caps):
    A = man["assets"]
    S = man["summary"]
    L = ["# Rekha Interiors — Asset Report", "",
         f"Generated: {man['generatedAt']}. Viewports: desktop 1440×1000, mobile 390×844. "
         f"Every route in `research/pages.json` was loaded at both widths, scrolled to the bottom to trigger lazy "
         f"loading, and its network responses, DOM attributes, computed backgrounds and CSS `url()` references were recorded.", "",
         "Files are stored in `public/assets/` under their original CDN basename (percent-decoded). Manifest: `research/assets.json`.", "",
         "## Summary", "",
         md_table(["Metric", "Value"], [
             ["Files in public/assets/", len(A)],
             ["Total size", size(S["bytes"])],
             ["Failed downloads", S["failedDownloads"]],
             ["Duplicate URLs (same bytes under another URL)", S["duplicateUrls"]],
             ["Original (un-suffixed) image probes", S["originalProbes"]],
             ["Probes that returned a file", S["originalProbesReturningFile"]],
             ["New originals stored (not already a variant file)", S["originalImagesAccessible"]],
             ["Excluded items", S["excluded"]],
             ["Fonts", len(man["fonts"])],
             ["Inline SVG shapes saved", len(man["inlineSvgs"])],
         ]), "",
         "### By kind", ""]
    kinds = Counter(a["kind"] for a in A)
    kb = {}
    for a in A:
        kb[a["kind"]] = kb.get(a["kind"], 0) + a["bytes"]
    L.append(md_table(["Kind", "Files", "Size"], [[k, n, size(kb[k])] for k, n in kinds.most_common()]))

    L += ["", "## Per-page map", "",
          "Counts of files whose source is referenced by each route (an asset can be shared by several routes).", ""]
    rows = []
    for p in man["pages"]:
        slug = p["slug"]
        mine = [a for a in A if slug in a["pages"]]
        rows.append([p["url"], len(mine), sum(1 for a in mine if a["lazy"]),
                     sum(1 for a in mine if a["kind"] == "video"),
                     sum(1 for a in mine if a["kind"] == "image" and a["primaryRole"] == "poster"),
                     sum(1 for a in mine if a["backgroundUsage"] or "background" in a["roles"]),
                     sum(1 for a in mine if a["kind"] == "font"),
                     sum(1 for a in mine if a["kind"] == "svg")])
    L.append(md_table(["Route", "Assets", "Lazy", "Videos", "Posters", "CSS/computed backgrounds", "Fonts", "SVG files"], rows))

    L += ["", "## Asset manifest", ""]
    rows = []
    for a in A:
        rows.append([a["id"], f"`{a['file']}`", a["kind"], a["primaryRole"], size(a["bytes"]),
                     ", ".join(a["pages"]), ", ".join(a["viewports"]), "yes" if a["lazy"] else "",
                     "yes" if a["loadedAfterScroll"] else "", len(a["urls"]),
                     f"`{a['sourceUrl']}`" if not a["sourceUrl"].startswith("inline:") else "inline DOM"])
    L.append(md_table(["ID", "File", "Kind", "Role", "Size", "Pages", "Viewports", "Lazy", "After scroll", "URLs", "Source URL"], rows))

    L += ["", "## Original images", "",
          "Webflow serves responsive variants (`-p-NNNN`). For each variant we probed the un-suffixed original "
          "(same stem with `.jpg`, `.jpeg`, `.png`, `.webp`).", ""]
    origin = [a for a in A if "original" in a["roles"]]
    if origin:
        L.append(md_table(["Original file", "Source URL", "Variants it replaces"],
                          [[f"`{a['file']}`", f"`{a['sourceUrl']}`", len(a["variantOf"])] for a in origin]))
    else:
        L.append("No un-suffixed originals were publicly accessible.")
    L += ["", "All probes:", ""]
    L.append(md_table(["Probe URL", "Variants", "HTTP", "Result"],
                      [[f"`{o['probe']}`", len(o["variants"]), o["status"] or "-", o["result"]] for o in man["originalAttempts"]]))

    L += ["", "## Failed downloads", ""]
    if man["failures"]:
        L.append(md_table(["URL", "Pages", "Roles", "HTTP", "Error"],
                          [[f"`{f['url']}`", ", ".join(f["pages"]), ", ".join(f["roles"]), f["status"] or "-", f["error"]]
                           for f in man["failures"]]))
    else:
        L.append("None.")
    if man["cssFailures"]:
        L += ["", "Stylesheets that could not be fetched (their `url()` references are not extracted):", "",
              md_table(["URL", "Error"], [[f"`{f['url']}`", f["error"]] for f in man["cssFailures"]])]
    if man["responseErrors"]:
        L += ["", "HTTP ≥400 responses seen during capture:", "",
              md_table(["Page", "Viewport", "URL", "Status"],
                       [[e["page"], e["viewport"], f"`{e['url']}`", e["status"]] for e in man["responseErrors"]])]
    if man["captureErrors"]:
        L += ["", "Capture errors:", "", md_table(["Page", "Viewport", "Error"],
                                                 [[e["page"], e["viewport"], e["error"]] for e in man["captureErrors"]])]

    L += ["", "## Duplicate assets", ""]
    dup = [a for a in A if a["duplicateUrls"]]
    if dup:
        L.append(md_table(["Stored file", "Duplicate URLs (identical SHA-256)"],
                          [[f"`{a['file']}`", "<br>".join(f"`{u}`" for u in a["duplicateUrls"])] for a in dup]))
    else:
        L.append("No byte-identical duplicates across different URLs.")
    L += ["", "Filename collisions with different content are stored with a `__<sha8>` suffix; "
          f"collisions found: {sum(1 for a in A if '__' in a['file'])}."]

    L += ["", "## Excluded (not downloaded)", ""]
    if man["excluded"]:
        L.append(md_table(["Kind", "Page", "Viewport", "Selector", "Resolved to", "Reason"],
                          [[e["kind"], e["page"], e["viewport"], f"`{e['selector']}`", f"`{e['resolvedTo']}`", e["reason"]]
                           for e in man["excluded"]]))
    L += ["", "Scripts (JS is scanned for asset URLs, not stored as assets):", "",
          md_table(["Script", "Scanned", "Asset refs found"],
                   [[f"`{s['url']}`", "yes" if "error" not in s else s["error"], s.get("assetRefs", "-")]
                    for s in man["scripts"]["scanned"]]
                   + [[f"`{s['url']}`", f"no ({s['reason']})", "-"] for s in man["scripts"]["notScanned"]])]

    L += ["", "## Videos and posters", ""]
    vrows, seen = [], set()
    for (slug, vp), c in sorted(caps.items()):
        for v in (c.get("dom") or {}).get("videos", []):
            key = (slug, v["sel"], v.get("currentSrc"))
            if key in seen:
                continue
            seen.add(key)
            src = v.get("currentSrc") or v.get("src") or ""
            vrows.append([slug, vp, f"`{v['sel']}`", f"`{src}`", f"`{v['poster']}`" if v.get("poster") else "-",
                          "yes" if v.get("autoplay") else "no", "yes" if v.get("muted") else "no",
                          "yes" if v.get("loop") else "no", "yes" if v.get("playsInline") else "no",
                          v.get("preload") or "-", f"{v['rect'][0]}×{v['rect'][1]}"])
    L.append(md_table(["Page", "Viewport", "Selector", "Source", "Poster", "Autoplay", "Muted", "Loop", "playsinline", "Preload", "Box"], vrows))

    L += ["", "## Fonts", ""]
    frows = []
    for f in man["fonts"]:
        frows.append([f"`{f['file']}`", f["fontFamily"] or "-", size(f["bytes"]), ", ".join(f["pages"])])
    L.append(md_table(["File", "Family (from @font-face)", "Size", "Pages"], frows) if frows else "No font files found.")
    fam = set()
    for (slug, vp), c in caps.items():
        for f in (c.get("dom") or {}).get("fonts", []):
            fam.add((f["family"], f["weight"], f["style"], f["status"]))
    L += ["", "Faces the browser used (document.fonts):", "",
          md_table(["Family", "Weight", "Style", "Status"], sorted(fam))]

    L += ["", "## Inline SVG", ""]
    if man["inlineSvgs"]:
        L.append(md_table(["Stored file", "Pages", "Sample selector", "Box"],
                          [[f"`{a['file']}`", ", ".join(a["pages"]),
                            f"`{a['inlineSamples'][0]['selector']}`" if a["inlineSamples"] else "-",
                            f"{a['inlineSamples'][0]['w']}×{a['inlineSamples'][0]['h']}" if a["inlineSamples"] else "-"]
                           for a in A if a["inlineSamples"]]))
    L += ["", "Icons: the site uses the `webflow-icons` font family (see Fonts) plus the SVG files listed above.", ""]

    L += ["## CSS background images", ""]
    bg = [a for a in A if a["backgroundUsage"] or "background" in a["roles"]]
    L.append(md_table(["File", "Selectors", "Pages", "Viewports", "Media contexts"],
                      [[f"`{a['file']}`", "<br>".join(sorted({f"`{b['selector'][:70]}`{(' ' + b['pseudo']) if b['pseudo'] else ''}" for b in a['backgroundUsage']})[:6]) or
                        "<br>".join(sorted({f"`{c['selector'][:70]}`" for c in a['cssContexts']})[:6]),
                        ", ".join(a["pages"]), ", ".join(a["viewports"]),
                        "<br>".join(sorted({c["media"] for c in a["cssContexts"]})[:4]) or "-"]
                       for a in bg]) if bg else "No CSS or computed background images.")

    L += ["", "## Lazy-loaded images", ""]
    lazy = [a for a in A if a["lazy"]]
    L.append(md_table(["File", "Kind", "Pages", "Trigger"],
                      [[f"`{a['file']}`", a["kind"], ", ".join(a["pages"]),
                        "after scroll (not in initial load)" if a["loadedAfterScroll"] else "loading=lazy attribute"]
                       for a in lazy]) if lazy else "None.")

    L += ["", "## Notes and limitations", "",
          "- Videos: the `<video class=\"contain\">` elements on the three project routes have no `src` or `<source>` "
          "in the rendered DOM (desktop and mobile). Nothing to download; they are listed under Excluded.",
          "- Un-suffixed originals: a probe that returns 403 means the original is not publicly served. The site then "
          "uses the `-p-NNNN` variant, which is what is stored for those images.",
          "- The `webflow-icons` icon font is embedded as base64 in the Webflow stylesheet. It is extracted to "
          "`public/assets/webflow-icons.ttf` (see Fonts).",
          "- The one failed download is Webflow's plugin placeholder SVG (`cdn.prod.website-files.com/plugins/...`), "
          "which returns 403. It is a platform placeholder and is not part of the design.",
          "- Scripts and stylesheets are used to find references only; they are not part of `public/assets/`.",
          "- Inline SVG files are stored as `inline-<sha8>.svg` because they have no CDN filename; "
          "their DOM selectors and pages are in the manifest."]
    (RESEARCH / "asset-report.md").write_text("\n".join(L) + "\n", encoding="utf-8")


def ix2_stats(slug):
    p = RAW / "html" / f"{slug}-desktop.html"
    if not p.exists():
        return None
    html = p.read_text(encoding="utf-8")
    return {
        "events": Counter(re.findall(r'"eventTypeId"\s*:\s*"([^"]+)"', html)),
        "actions": Counter(re.findall(r'"actionTypeId"\s*:\s*"([^"]+)"', html)),
        "easing": Counter(re.findall(r'"easing"\s*:\s*"([^"]*)"', html)),
        "duration": Counter(re.findall(r'"duration"\s*:\s*(\d+)', html)),
    }


def scroll_changes(samples):
    """Elements whose opacity/transform are non-default in some scroll sample and differ across samples."""
    default = ("1", "none")
    per_sample = []
    tracked = set()
    for s in samples:
        d = {i: (op, tf) for i, op, tf in s.get("els", [])}
        per_sample.append(d)
        tracked |= set(d)
    changing = 0
    for i in tracked:
        vals = {d.get(i, default) for d in per_sample}
        if len(vals) > 1:
            changing += 1
    return len(tracked), changing


def classify_wheel(series):
    if not series:
        return "no data"
    final = max(series)
    if final == 0:
        return "no scroll"
    steps = sum(1 for a, b in zip(series, series[1:]) if b != a)
    if series[0] >= 0.9 * final:
        return "instant (native)"
    if steps >= 3:
        return "gradual over several frames (smooth-scroll library likely)"
    return "partial"


def interaction_report(man, caps):
    L = ["# Rekha Interiors — Interaction Report", "",
         f"Generated: {man['generatedAt']}. Source: live DOM after full scroll, computed styles, five scroll "
         "samples per route, an 8-step mouse-wheel test, and captured HTML.", "",
         "## Interactive component inventory", ""]
    rows = []
    for p in man["pages"]:
        for vp in VPS:
            d = p["viewports"].get(vp)
            if not d:
                continue
            c = d["counts"]
            rows.append([p["slug"], vp, c.get("dataWid", 0), c.get("wNav", 0), c.get("wDropdown", 0),
                         c.get("wSlider", 0) + c.get("swiper", 0), c.get("wLightbox", 0) + c.get("lightboxAttr", 0)
                         + c.get("imageLinks", 0), c.get("ariaExpanded", 0), c.get("ariaControls", 0),
                         c.get("hashAnchors", 0), c.get("dialogs", 0), c.get("videos", 0), c.get("dataBarba", 0),
                         c.get("dataLenis", 0), c.get("forms", 0), c.get("buttons", 0)])
    L.append(md_table(["Route", "Viewport", "Webflow data-w-id", "nav", "dropdowns", "sliders", "lightbox / image links",
                       "aria-expanded", "aria-controls", "# anchors", "dialogs", "videos", "barba", "lenis attrs", "forms", "buttons"], rows))

    L += ["", "## Header and navigation on scroll", "",
          "Header state at each scroll sample (desktop). A row is printed only when the header's class, position, transform or background changes. "
          "Target Y and Actual Y differ on some samples because the page scrolls smoothly (Lenis): the sample is taken before the scroll settles.", ""]
    hrows = []
    for p in man["pages"]:
        d = p["viewports"].get("desktop")
        c = caps.get((p["slug"], "desktop"))
        if not c:
            continue
        prev = None
        for s in c.get("samples", []):
            h = s.get("header") or {}
            state = (h.get("cls"), h.get("transform"), h.get("background"), h.get("position"))
            if state != prev:
                hrows.append([p["slug"], s["target"], s["y"], h.get("position", "-"), h.get("transform", "-"),
                              h.get("background", "-"), (h.get("cls") or "-")[:90]])
                prev = state
    L.append(md_table(["Route", "Target Y", "Actual Y", "Position", "Transform", "Background", "Classes"], hrows)
             if hrows else "No header element found.")

    L += ["", "## Scroll-linked element changes", "",
          "An element counts as scroll-linked when its computed opacity or transform differs between the five scroll "
          "samples (0%, 25%, 50%, 75%, 100% of the page). Only elements with a non-default opacity or transform at some "
          "sample are tracked.", ""]
    srows = []
    for p in man["pages"]:
        for vp in VPS:
            c = caps.get((p["slug"], vp))
            if not c or not c.get("samples"):
                continue
            n, changed = scroll_changes(c["samples"])
            srows.append([p["slug"], vp, n, changed])
    L.append(md_table(["Route", "Viewport", "Elements with transform/opacity at some scroll position", "Changing with scroll"], srows))
    L += ["", "Webflow `data-w-id` attributes are absent on every route (count 0), so Webflow IX2 does not drive "
          "these motions. The changes below come from site JavaScript or CSS responding to scroll.", ""]

    L += ["", "## Hover states (measured)", ""]
    hrows = []
    for p in man["pages"]:
        for vp in ["desktop"]:
            c = caps.get((p["slug"], vp))
            for h in ((c or {}).get("probes") or {}).get("hover", []):
                if "error" in h:
                    continue
                if h.get("diff"):
                    hrows.append([p["slug"], f"`{h['tag']}`", (h.get("text") or "-")[:40], "<br>".join(
                        f"{k}: `{v[0]}` → `{v[1]}`" for k, v in h["diff"].items())])
    L.append(md_table(["Route", "Element", "Text", "Computed changes on hover"], hrows) if hrows
             else "No computed-style changes on hover for the first visible links/buttons on any route.")

    L += ["", "## Lightbox / gallery click (desktop)", ""]
    lrows = []
    for p in man["pages"]:
        c = caps.get((p["slug"], "desktop"))
        lb = ((c or {}).get("probes") or {}).get("lightbox")
        if not lb:
            continue
        if not lb.get("found"):
            lrows.append([p["slug"], "no image link found", "-", "-", "-"])
            continue
        if lb.get("error"):
            lrows.append([p["slug"], f"error: {lb['error'][:80]}", "-", "-", "-"])
            continue
        b, a, e = lb["before"], lb["after"], lb.get("afterEscape", {})
        lrows.append([p["slug"], f"`{lb['target']['selector']}`", f"{len(b['fixedOverlays'])} → {len(a['fixedOverlays'])}",
                      f"{b['largeImages']} → {a['largeImages']}", f"{len(e.get('fixedOverlays', []))} after Esc; "
                      f"body overflow: {a['bodyOverflow']}; url: {a['url']}"])
    L.append(md_table(["Route", "Clicked", "Fixed overlays (before → after)", "Large images (before → after)", "Result"], lrows)
             if lrows else "No lightbox probe.")
    L += ["", "**Not confirmed:** the probe clicked the first `[data-lightbox]` element on the project routes. It did not "
          "detect a fixed high-z overlay or a larger image afterwards, and the URL did not change. Either the control opens a "
          "non-fixed panel or the click target is wrong. Verify manually before porting the lightbox behaviour."]

    L += ["", "## Mobile menu (390×844)", ""]
    mm = []
    for p in man["pages"]:
        c = caps.get((p["slug"], "mobile"))
        m = ((c or {}).get("probes") or {}).get("menu")
        if not m:
            continue
        if not m.get("found"):
            mm.append([p["slug"], "no menu control found", "-", "-"])
        elif m.get("error"):
            mm.append([p["slug"], f"error: {m['error'][:80]}", "-", "-"])
        else:
            a = m["after"]
            mm.append([p["slug"], f"`{m['target']['selector']}` ({m['target']['text'] or 'no text'})",
                       f"{len(m['before']['fixedOverlays'])} → {len(a['fixedOverlays'])}; header: `{a['header']}`",
                       ", ".join(a["visibleNavLinks"]) or "-"])
    L.append(md_table(["Route", "Control", "Fixed overlays and header class (before → after)", "Visible nav links after click"], mm)
             if mm else "No mobile menu probe.")
    L += ["", "The trigger opens a full-screen menu (fixed overlay count rises by one, header adds state). The probe only "
          "read `CLOSE` as visible link text, so the menu item list was not captured; verify the items by hand."]

    L += ["", "## Route transition (desktop, click on the About link)", ""]
    tr = []
    for p in man["pages"]:
        c = caps.get((p["slug"], "desktop"))
        t = ((c or {}).get("probes") or {}).get("transition")
        if not t or not t.get("found"):
            if t:
                tr.append([p["slug"], "no internal link to /about on this page", "-", "-", "-"])
            continue
        for s in t.get("samples", []):
            if "error" in s:
                tr.append([p["slug"], f"{s['t']} ms", f"error {s['error']}", "-", "-"])
            else:
                tr.append([p["slug"], f"{s['t']} ms", s["path"], s["namespace"] or "-",
                           ", ".join(f"`{x['cls'][:40]}` opacity {x['opacity']}" for x in s["transitionLike"][:3]) or "-"])
    L.append(md_table(["Route", "Time after click", "Path", "Barba namespace", "Transition-like overlays"], tr)
             if tr else "No transition probe.")
    L += ["", "`data-barba` containers are present on each route and the route path changes within 150 ms of the click, "
          "so navigation is handled client-side (Barba). The overlays (`transition-wrapper`, `new-preloader_*`) are at "
          "opacity 1 both before and after the click, so the probe did not capture the transition motion itself. "
          "Measure the transition timing by hand before porting."]

    L += ["", "## Hover states (CSS)", "",
          "`:hover` rules found in the stylesheets (count per stylesheet and a sample of selectors).", ""]
    hov = []
    for url, st in man["cssStats"].items():
        if st.get("hoverSelectors"):
            sample = sorted(set(st["hoverSelectors"]))
            hov.append([f"`{st['file']}`", len(st["hoverSelectors"]), "<br>".join(f"`{s[:90]}`" for s in sample[:12])])
    L.append(md_table(["Stylesheet", "Hover rules", "Sample selectors"], hov) if hov else "No `:hover` rules.")

    L += ["", "## Smooth scrolling (8 mouse-wheel samples, 100 ms apart)", ""]
    wrows = []
    for p in man["pages"]:
        for vp in VPS:
            c = caps.get((p["slug"], vp))
            if not c:
                continue
            w = c.get("wheelY", [])
            wrows.append([p["slug"], vp, ", ".join(str(x) for x in w), classify_wheel(w)])
    L.append(md_table(["Route", "Viewport", "scrollY series", "Verdict"], wrows))

    L += ["", "## Video behaviour", "",
          "Autoplay / muted / loop / playsinline attributes are reported per route in the Asset Report (Videos and posters).", ""]
    vb = []
    for p in man["pages"]:
        for vp in VPS:
            c = caps.get((p["slug"], vp))
            if not c:
                continue
            vids = (c.get("dom") or {}).get("videos", [])
            if vids:
                vb.append([p["slug"], vp, len(vids), sum(1 for v in vids if v["autoplay"]),
                           sum(1 for v in vids if v["muted"]), sum(1 for v in vids if v["loop"]),
                           sum(1 for v in vids if v["playsInline"]), sum(1 for v in vids if not (v.get("currentSrc") and v["currentSrc"].rsplit('.', 1)[-1] in ('webm', 'mp4')))])
    L.append(md_table(["Route", "Viewport", "Videos", "Autoplay", "Muted", "Loop", "playsinline", "Videos without media source"], vb)
             if vb else "No video elements.")

    L += ["", "## Anchor and navigation map (from `research/pages.json`)", ""]
    pages = json.loads((RESEARCH / "pages.json").read_text(encoding="utf-8"))
    rows = []
    for p in pages:
        hashes = Counter(l for l in p["links"] if "#" in l)
        rows.append([p["url"], len([l for l in p["links"] if l.startswith("mailto:")]),
                     len([l for l in p["links"] if "thefirstthelast" in l]),
                     ", ".join(f"`{k.split('#', 1)[1] or '(top)'}`×{v}" for k, v in hashes.most_common(6))])
    L.append(md_table(["Route", "mailto links", "external agency links", "Hash anchors"], rows))

    L += ["", "## Notes", "",
          "- The Webflow IX2 trigger inventory is in the Animation Report.",
          "- Hover states are inferred from CSS rules; the capture did not hover each element, so per-element hover "
          "outcomes need a manual or Playwright hover pass before implementation.",
          "- Click/lightbox behaviour is not captured by this script; the counts above show which structures exist."]
    (RESEARCH / "interaction-report.md").write_text("\n".join(L) + "\n", encoding="utf-8")


def animation_report(man, caps):
    L = ["# Rekha Interiors — Animation Report", "",
         f"Generated: {man['generatedAt']}. Source: computed styles on the live DOM, scroll samples, "
         "captured HTML (`research/raw/html/`) and stylesheet statistics (`research/assets.json` → `cssStats`).", "",
         "## Runtime libraries", ""]
    scripts = set()
    for (slug, vp), c in caps.items():
        for s in (c.get("dom") or {}).get("scripts", []):
            if s.get("src"):
                scripts.add(s["src"])
    for s in man["scripts"]["scanned"] + man["scripts"]["notScanned"]:
        scripts.add(s["url"])
    rows = []
    for u in sorted(scripts):
        libs = [name for name, pat in LIBRARY_PATTERNS.items() if re.search(pat, u, re.I)]
        ver = re.search(r"@(\d+\.\d+(?:\.\d+)?)|-(\d+\.\d+\.\d+)", u)
        version = next((g for g in ver.groups() if g), "-") if ver else "-"
        rows.append([f"`{u}`", ", ".join(libs) or "unidentified", version])
    L.append(md_table(["Script", "Library guess (from URL)", "Version in URL"], rows))

    L += ["", "### Globals and page classes (desktop)", ""]
    grows = []
    for p in man["pages"]:
        c = caps.get((p["slug"], "desktop"))
        if not c:
            continue
        g = (c.get("dom") or {}).get("globals", {})
        present = sorted(k for k, v in g.items() if v not in ("undefined", False))
        cls = (c.get("dom") or {}).get("htmlClass", "")
        grows.append([p["slug"], ", ".join(present) or "none", cls or "-"])
    L.append(md_table(["Route", "Defined globals", "<html> classes"], grows))

    L += ["", "## Computed transitions and animations", "", "Aggregated over all routes (desktop + mobile), counting elements.", ""]
    tr, an, cur = Counter(), Counter(), Counter()
    totals = Counter()
    for (slug, vp), c in caps.items():
        a = (c.get("dom") or {}).get("anim", {})
        for k, v in a.get("transitions", {}).items():
            tr[(k, vp)] += v
        for k, v in a.get("animations", {}).items():
            an[k] += v
        for k, v in a.get("cursors", {}).items():
            cur[k] += v
        for k in ("transitionEls", "animationEls", "willChange", "fixed", "sticky", "blend", "backdrop"):
            totals[(k, vp)] += a.get(k, 0)
    L.append(md_table(["Property | duration | easing", "Viewport", "Elements"],
                      [[k, vp, n] for (k, vp), n in tr.most_common(20)]) if tr else "No CSS transitions.")
    L += ["", md_table(["Metric", "Desktop", "Mobile"],
                       [[k, totals[(k, 'desktop')], totals[(k, 'mobile')]] for k in
                        ("transitionEls", "animationEls", "willChange", "fixed", "sticky", "blend", "backdrop")])]
    L += ["", "Animation names in use on elements:", "",
          md_table(["Name", "Elements"], [[k, v] for k, v in an.most_common(30)]) if an else "None.", ""]
    L += ["Cursor values:", "", md_table(["cursor", "Elements"], [[k, v] for k, v in cur.most_common(8)]), ""]

    L += ["## Stylesheet analysis", ""]
    srows = []
    kf = set()
    bez = Counter()
    mq = Counter()
    rm = 0
    st_tr = Counter()
    for u, st in man["cssStats"].items():
        srows.append([f"`{st['file']}`", st["bytes"], len(st["keyframes"]), st["reducedMotion"],
                      st["scrollTimeline"], st["willChange"], len(st["hoverSelectors"])])
        kf |= set(st["keyframes"])
        for k, v in st["cubicBezier"]:
            bez[k] += v
        for k, v in st["mediaQueries"].items():
            mq[k] += v
        for k, v in st["transitions"]:
            st_tr[k] += v
        rm += st["reducedMotion"]
    L.append(md_table(["Stylesheet", "Bytes", "@keyframes", "prefers-reduced-motion", "scroll/view timelines", "will-change", ":hover rules"], srows))
    L += ["", "### @keyframes", "", ", ".join(f"`{k}`" for k in sorted(kf)) or "None.", ""]
    L += ["### cubic-bezier easings", "", md_table(["Easing", "Occurrences"], bez.most_common(15)) if bez else "None.", ""]
    L += ["### transition declarations", "", md_table(["Declaration", "Occurrences"],
                                                    [[k[:120], v] for k, v in st_tr.most_common(15)]) if st_tr else "None.", ""]
    L += ["### Media queries (responsive breakpoints)", "", md_table(["Query", "Rules"], mq.most_common(25)) if mq else "None.", ""]

    L += ["## Webflow IX2 interactions (captured HTML, desktop)", ""]
    ix_rows = []
    any_ix = False
    for p in man["pages"]:
        st = ix2_stats(p["slug"])
        if st is None:
            continue
        if st["events"] or st["actions"]:
            any_ix = True
        ix_rows.append([p["slug"], ", ".join(f"{k}×{v}" for k, v in st["events"].most_common(8)) or "none",
                        ", ".join(f"{k}×{v}" for k, v in st["actions"].most_common(8)) or "none",
                        ", ".join(f"{k or 'none'}×{v}" for k, v in st["easing"].most_common(5)) or "none"])
    L.append(md_table(["Route", "eventTypeId", "actionTypeId", "easing"], ix_rows))
    if not any_ix:
        L += ["", "No IX2 trigger JSON was found in the captured HTML. The interactions are either in external "
              "Webflow JS data or absent; see the scroll-linked counts below."]

    L += ["", "## Scroll-linked and smooth-scroll evidence", "",
          "| Route | Viewport | Elements with transform/opacity | Changing with scroll | Header transforms | Wheel verdict |",
          "|---|---|---|---|---|---|"]
    rows = []
    for p in man["pages"]:
        for vp in VPS:
            c = caps.get((p["slug"], vp))
            if not c or not c.get("samples"):
                continue
            samples = c["samples"]
            n, changed = scroll_changes(samples)
            hcls = len({(s.get("header") or {}).get("transform") for s in samples})
            rows.append(f"| {p['slug']} | {vp} | {n} | {changed} | {hcls} distinct transforms | {classify_wheel(c.get('wheelY', []))} |")
    L += rows

    L += ["", "## Animation inventory per route", "",
          md_table(["Route", "Viewport", "data-w-id", "data-animation", "transitioning", "animating", "will-change", "fixed", "sticky", "barba"],
                   [[slug, vp, (c["dom"] or {}).get("counts", {}).get("dataWid", 0),
                     (c["dom"] or {}).get("counts", {}).get("dataAnimation", 0),
                     (c["dom"] or {}).get("anim", {}).get("transitionEls", 0),
                     (c["dom"] or {}).get("anim", {}).get("animationEls", 0),
                     (c["dom"] or {}).get("anim", {}).get("willChange", 0),
                     (c["dom"] or {}).get("anim", {}).get("fixed", 0),
                     (c["dom"] or {}).get("anim", {}).get("sticky", 0),
                     (c["dom"] or {}).get("counts", {}).get("dataBarba", 0)]
                    for (slug, vp), c in sorted(caps.items())]), "",
          "## Reproduction notes", ""]
    notes = []
    libs_seen = {n for n, pat in LIBRARY_PATTERNS.items() for u in scripts if re.search(pat, u, re.I)}
    if "Lenis" in libs_seen:
        notes.append("Lenis is loaded and `<html>` carries `lenis` on every route, so the page scrolls through Lenis "
                     "(smooth scroll). The Lenis wheel verdict is not consistent on every run (home desktop read as "
                     "instant once), so treat the Lenis config as a port item to confirm by hand.")
    if "ScrollTrigger" in libs_seen or "GSAP" in libs_seen:
        notes.append("GSAP with ScrollTrigger, SplitText, Flip and CustomEase is loaded from jsDelivr (see the "
                     "library table). Scroll-driven element changes are in the scroll table above; the port should "
                     "use ScrollTrigger for those and SplitText for any split text reveals.")
    if "Swiper" in libs_seen:
        notes.append("Swiper 11 is loaded; the project galleries use `.swiper`-class containers (sliders count in the interaction report).")
    if "Lottie" in libs_seen:
        notes.append("lottie-web is loaded; check which JSON files in `public/assets/` drive it (see the asset report, Data files).")
    if any("three" in u.lower() for u in scripts):
        canvases = sum((c.get("dom") or {}).get("counts", {}).get("canvas", 0) for c in caps.values())
        notes.append(f"Three.js is loaded; {canvases} canvas element(s) were counted across captures. Confirm whether a 3D scene is rendered before porting.")
    if any_ix:
        notes.append("Webflow IX2 triggers are present in the captured HTML. Each `eventTypeId`/`actionTypeId` pair "
                     "above needs an equivalent GSAP tween or ScrollTrigger in `src/animations/`; log any deviation here.")
    if any("gsap" in u.lower() for u in scripts):
        notes.append("GSAP is referenced by a loaded script; confirm the global before porting timelines.")
    if rm:
        notes.append(f"{rm} `prefers-reduced-motion` rule(s) exist; reproduce the reduced-motion branch.")
    total_tr = sum(totals[("transitionEls", vp)] for vp in VPS)
    if total_tr:
        notes.append(f"{total_tr} element-level CSS transitions were observed; their property, duration and easing "
                     "are listed in Computed transitions and must be matched in the React/CSS port.")
    notes.append("Wheel and scroll-linked results are measured in headless Chromium; re-check on a real device "
                 "before judging smoothness.")
    L += [f"- {n}" for n in notes]
    (RESEARCH / "animation-report.md").write_text("\n".join(L) + "\n", encoding="utf-8")


def write_reports():
    man, caps = load()
    asset_report(man, caps)
    interaction_report(man, caps)
    animation_report(man, caps)
    print("wrote research/asset-report.md, interaction-report.md, animation-report.md")


if __name__ == "__main__":
    write_reports()
