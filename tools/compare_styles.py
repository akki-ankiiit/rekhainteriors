"""Compare typography and geometry (computed style + rect) of text elements, original vs local."""
import json, sys
from playwright.sync_api import sync_playwright
LOCAL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173"
ROUTES = ["/", "/about", "/projects", "/contact", "/projects/project-j", "/projects/project-s", "/projects/the-den", "/projects/project-g"]
JS = """()=>{const seen={};return [...document.querySelectorAll('main h1,main h2,main h3,main p,main .l1,main .p1,main .h1,main .h2,main .h3,header a,footer a')]
 .filter(e=>!e.closest('.split-line,.split-word,.modal,.nav-item_label_text.is-2')&&e.getClientRects().length&&e.textContent.trim())
 .map(e=>{const c=getComputedStyle(e),b=e.getBoundingClientRect();const k=e.textContent.replace(/\\s+/g,'').slice(0,24);seen[k]=(seen[k]||0)+1;
  return {k:k+'#'+seen[k],fs:c.fontSize,lh:c.lineHeight,ls:c.letterSpacing,ff:c.fontFamily.split(',')[0],col:c.color,x:Math.round(b.left),w:Math.round(b.width),h:Math.round(b.height),top:Math.round(b.top+scrollY)}})}"""
out = {}
with sync_playwright() as p:
    br = p.chromium.launch()
    for vp, size, mob in [("desktop", dict(width=1440, height=900), False), ("mobile", dict(width=390, height=844), True)]:
        ctx = br.new_context(viewport=size, is_mobile=mob)
        for r in ROUTES:
            data = {}
            for n, base in [("o", "https://panacheproperties.com"), ("l", LOCAL)]:
                pg = ctx.new_page(); pg.goto(base + r, wait_until="domcontentloaded", timeout=90000); pg.wait_for_timeout(9000)
                pg.evaluate("window.scrollTo(0,0)"); data[n] = {e["k"]: e for e in pg.evaluate(JS)}; pg.close()
            miss_local = [k for k in data["o"] if k not in data["l"]]
            extra_local = [k for k in data["l"] if k not in data["o"]]
            diffs = []
            for k, o in data["o"].items():
                l = data["l"].get(k)
                if not l: continue
                d = {f: (o[f], l[f]) for f in ("fs", "lh", "ls", "ff", "col") if o[f] != l[f]}
                d.update({f: (o[f], l[f]) for f in ("x", "w", "h", "top") if abs(o[f] - l[f]) > 2})
                if d: diffs.append({"el": k, **d})
            out[f"{vp} {r}"] = {"compared": len(set(data["o"]) & set(data["l"])), "onlyOriginal": miss_local[:10], "onlyLocal": extra_local[:10], "diffs": diffs[:25], "diffCount": len(diffs)}
            print(vp, r, "compared", out[f"{vp} {r}"]["compared"], "diffs", len(diffs), "onlyO", len(miss_local), "onlyL", len(extra_local), flush=True)
        ctx.close()
json.dump(out, open("screenshots/comparison/style-diff.json", "w"), indent=1)
