"""Capture original vs local at 1440x900 and 390x844 and write screenshots/comparison/ + results.json."""
import json, sys, time
from pathlib import Path
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ORIG = "https://panacheproperties.com"
LOCAL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173"
ROUTES = ["/", "/about", "/projects", "/contact", "/projects/project-j", "/projects/project-s", "/projects/the-den", "/projects/project-g"]
VPS = {"desktop": dict(width=1440, height=900), "mobile": dict(width=390, height=844), "mobile375": dict(width=375, height=812)}
OUT = Path("screenshots/comparison")
for d in ("original", "local", "side-by-side"):
    (OUT / d).mkdir(parents=True, exist_ok=True)

JS = """() => {
  const r = e => { const b = e.getBoundingClientRect(); return {top: Math.round(b.top + scrollY), h: Math.round(b.height), w: Math.round(b.width)} };
  const cs = (e, p) => e ? getComputedStyle(e)[p] : null;
  const h1 = document.querySelector('main h1') || document.querySelector('h1');
  const hd = document.querySelector('header');
  const secs = [...document.querySelectorAll('main > section, main > div > section, footer')].map(e => ({cls: e.className.replace(/\\s+/g,' ').slice(0,40), ...r(e)}));
  return {docH: document.documentElement.scrollHeight, secs,
    h1: h1 ? {text: h1.textContent.trim().slice(0,40), size: cs(h1,'fontSize'), font: cs(h1,'fontFamily').slice(0,30), lh: cs(h1,'lineHeight'), ...r(h1)} : null,
    header: hd ? r(hd) : null, bodyFont: cs(document.body,'fontFamily').slice(0,30), bg: cs(document.body,'backgroundColor')};
}"""

def capture(page, url, path):
    page.goto(url, wait_until="domcontentloaded", timeout=90000)
    try:
        page.wait_for_function("() => { const p = document.querySelector('.new-preloader, [data-preloader]'); return !p || getComputedStyle(p).display === 'none' || getComputedStyle(p).opacity === '0' }", timeout=20000)
    except Exception:
        pass
    page.wait_for_timeout(1500)
    page.add_style_tag(content="video{visibility:hidden!important} .cookie,[data-cookie]{display:none!important}")
    h = page.evaluate("document.documentElement.scrollHeight")
    y = 0
    while y < h:
        page.mouse.wheel(0, 700); y += 700; page.wait_for_timeout(120)
    page.wait_for_timeout(800)
    page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(1200)
    data = page.evaluate(JS)
    page.screenshot(path=str(path), full_page=True)
    return data

def bands(a, b, band):
    n = min(a.height, b.height)
    A = np.asarray(a.convert("L").crop((0, 0, a.width, n)), dtype=np.int16)
    B = np.asarray(b.convert("L").crop((0, 0, b.width, n)), dtype=np.int16)
    out = []
    for y in range(0, n, band):
        out.append(round(float(np.abs(A[y:y+band] - B[y:y+band]).mean()), 1))
    return out

ONLY = sys.argv[2].split(",") if len(sys.argv) > 2 else None
rf = OUT / "results.json"
results = json.loads(rf.read_text()) if rf.exists() else {}
with sync_playwright() as p:
    br = p.chromium.launch()
    for vp, size in VPS.items():
        ctx = br.new_context(viewport=size, is_mobile=vp != "desktop", has_touch=vp != "desktop", device_scale_factor=1)
        for r in ROUTES:
            if ONLY and r not in ONLY: continue
            name = ("home" if r == "/" else r.strip("/").replace("/", "-")) + f"-{vp}"
            pg = ctx.new_page()
            try:
                o = capture(pg, ORIG + r, OUT / "original" / f"{name}.png")
            except Exception as e:
                o = {"error": str(e)}
            pg.close(); pg = ctx.new_page()
            lcl = capture(pg, LOCAL + r, OUT / "local" / f"{name}.png")
            pg.close()
            entry = {"original": o, "local": lcl}
            try:
                io = Image.open(OUT / "original" / f"{name}.png").convert("RGB"); il = Image.open(OUT / "local" / f"{name}.png").convert("RGB")
                entry["pixel_band_diff_per_%dpx" % size["height"]] = bands(io, il, size["height"])
                entry["heightDelta"] = il.height - io.height
                sc = 0.35 if vp == "desktop" else 0.5
                H = max(io.height, il.height)
                sheet = Image.new("RGB", (io.width + il.width + 20, H), (255, 0, 255))
                sheet.paste(io, (0, 0)); sheet.paste(il, (io.width + 20, 0))
                sheet = sheet.resize((int(sheet.width * sc), int(H * sc)))
                sheet.save(OUT / "side-by-side" / f"{name}.png")
            except Exception as e:
                entry["diff_error"] = str(e)
            results[name] = entry
            print(name, "height orig/local:", o.get("docH"), lcl.get("docH"), "bands", entry.get("pixel_band_diff_per_%dpx" % size["height"]), flush=True)
        ctx.close()
    br.close()
(OUT / "results.json").write_text(json.dumps(results, indent=1))
