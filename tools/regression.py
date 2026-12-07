"""Regression: 8 routes x (1440, 390, 375). Errors, failed requests, overflow, refresh, nav, modals,
galleries, scroll reveals, form validation, reduced motion, carousel entrance, accordion."""
import json, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173"
ROUTES = ["/", "/about", "/projects", "/contact", "/projects/project-j", "/projects/project-s", "/projects/the-den", "/projects/project-g"]
VPS = [("1440", 1440, 900, False), ("390", 390, 844, True), ("375", 375, 812, True)]
res = {"routes": {}, "checks": {}}
fails = []
def check(name, ok, info=""):
    res["checks"][name] = {"ok": bool(ok), "info": info}
    if not ok: fails.append(name)
def watch(pg, errs, bad):
    pg.on("console", lambda m: errs.append(m.text[:140]) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)[:140]))
    pg.on("response", lambda x: bad.append(f"{x.status} {x.url[-70:]}") if x.status >= 400 else None)
with sync_playwright() as p:
    b = p.chromium.launch()
    for vp, w, h, mob in VPS:
        ctx = b.new_context(viewport=dict(width=w, height=h), is_mobile=mob, has_touch=mob)
        for r in ROUTES:
            pg = ctx.new_page(); errs = []; bad = []; watch(pg, errs, bad)
            pg.goto(BASE + r, wait_until="domcontentloaded"); pg.wait_for_timeout(9000)
            pre_hidden = pg.evaluate("getComputedStyle(document.querySelector('[data-preloader]')).display === 'none'")
            pg.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)"); pg.wait_for_timeout(1500)
            ov = pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1")
            pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(2000)
            res["routes"][f"{vp} {r}"] = dict(errors=errs, failed=bad, overflowX=ov, preloaderHidden=pre_hidden, h=pg.evaluate("document.documentElement.scrollHeight"))
            if errs or bad or ov or not pre_hidden: fails.append(f"route {vp} {r}")
            pg.close()
        ctx.close()
    # ---- interaction checks (desktop + 390) ----
    for vp, w, h, mob in [VPS[0], VPS[1]]:
        ctx = b.new_context(viewport=dict(width=w, height=h), is_mobile=mob, has_touch=mob)
        pg = ctx.new_page(); errs = []; bad = []; watch(pg, errs, bad)
        pg.goto(BASE + "/", wait_until="domcontentloaded"); pg.wait_for_timeout(9000)
        pg.evaluate("document.querySelector('[data-cookie], .cookie')?.remove()")
        # navigation via links (client-side)
        for href in ["/about", "/projects", "/contact"]:
            if mob:
                pg.locator("[data-modal-menu-btn=mob]").first.click(); pg.wait_for_timeout(1500)
                pg.locator(f".modal.menu a[href='{href}']").first.click()
            else:
                pg.locator(f"header nav a[href='{href}']").first.click()
            pg.wait_for_timeout(2500)
            check(f"{vp} nav {href}", pg.evaluate("location.pathname") == href)
        # CTA modal
        cta = pg.locator("[data-modal-cta-btn]:visible")
        if cta.count(): cta.first.click(force=True)
        pg.wait_for_timeout(1500)
        check(f"{vp} cta modal opens (n/a if no visible trigger on /contact)", not cta.count() or pg.evaluate("document.querySelector('[data-modal-cta]').classList.contains('show')"))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(1200)
        check(f"{vp} cta modal closes on Escape", not pg.evaluate("document.querySelector('[data-modal-cta]').classList.contains('show')"))
        # project gallery
        pg.goto(BASE + "/projects/project-j", wait_until="domcontentloaded"); pg.wait_for_timeout(9000)
        pg.evaluate("document.querySelector('[data-cookie], .cookie')?.remove()")
        pg.evaluate("document.querySelector('.modal_gallery_content') && 0")
        thumb = pg.locator("img[data-lightbox]").first
        thumb.focus(); thumb.press("Enter"); pg.wait_for_timeout(1000)
        modal = pg.locator("[data-lightbox-modal]")
        check(f"{vp} lightbox opens", modal.get_attribute("aria-hidden") == "false")
        cur = modal.locator('[data-slider="current"]')
        modal.locator('[data-slider="next"]').click(); pg.wait_for_timeout(500)
        check(f"{vp} lightbox NEXT -> 02", cur.inner_text() == "02", cur.inner_text())
        modal.locator('[data-slider="prev"]').click(); pg.wait_for_timeout(500)
        check(f"{vp} lightbox PREV -> 01", cur.inner_text() == "01", cur.inner_text())
        pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(500)
        check(f"{vp} lightbox wraps to last", cur.inner_text() == modal.locator('[data-slider="total"]').inner_text())
        pg.keyboard.press("Escape"); pg.wait_for_timeout(800)
        # carousel entrance (slide starts offset then settles)
        pg.evaluate("window.scrollTo(0, 0)")
        tf = pg.evaluate("(()=>{const s=document.querySelector('.const-cms .swiper-slide');return s?getComputedStyle(s).opacity:null})()")
        check(f"{vp} construction carousel hidden before reveal", tf == "0", tf)
        pg.evaluate("document.querySelector('.const-cms').scrollIntoView({block:'center'})"); pg.wait_for_timeout(2500)
        check(f"{vp} construction carousel revealed", pg.evaluate("getComputedStyle(document.querySelector('.const-cms .swiper-slide')).opacity") == "1")
        check(f"{vp} no errors in interactions", not errs and not bad, str(errs[:2] + bad[:2]))
        ctx.close()
    # about accordion (mobile)
    ctx = b.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True); pg = ctx.new_page()
    pg.goto(BASE + "/about", wait_until="domcontentloaded"); pg.wait_for_timeout(9000)
    h0 = pg.evaluate("document.documentElement.scrollHeight")
    t = pg.locator("text=End to End Luxury >> visible=true").first; t.scroll_into_view_if_needed(); t.click(); pg.wait_for_timeout(2200)
    h1 = pg.evaluate("document.documentElement.scrollHeight")
    check("390 about accordion opens (+762px, same as original)", h1 - h0 == 762, f"{h0}->{h1}")
    ctx.close()
    # form validation
    ctx = b.new_context(viewport=dict(width=1440, height=900)); pg = ctx.new_page()
    pg.goto(BASE + "/contact", wait_until="domcontentloaded"); pg.wait_for_timeout(9000)
    pg.locator("header [data-modal-cta-btn]").first.click(force=True); pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('[data-form-btn] .btn_link').click()"); pg.wait_for_timeout(300)
    inv = pg.evaluate("[...document.querySelectorAll('#wf-form-Get-in-Touch [aria-invalid]')].map(e=>e.name)")
    check("form empty submit flags fields", set(inv) >= {"name", "email", "checkbox"}, str(inv))
    check("form never fakes success", not pg.evaluate("getComputedStyle(document.querySelector('.form_success')).display !== 'none'"))
    ctx.close()
    # reduced motion
    for vp, w, h, mob in [VPS[0], VPS[1]]:
        ctx = b.new_context(viewport=dict(width=w, height=h), is_mobile=mob, reduced_motion="reduce"); pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e, l=errs: l.append(str(e)[:120]))
        pg.goto(BASE + "/", wait_until="domcontentloaded"); pg.wait_for_timeout(3500)
        check(f"{vp} reduced motion: preloader skipped", pg.evaluate("getComputedStyle(document.querySelector('[data-preloader]')).display === 'none'"))
        check(f"{vp} reduced motion: hero heading visible", pg.evaluate("(()=>{const h=document.querySelector('main h1');const c=getComputedStyle(h);return c.visibility==='visible'&&+c.opacity>0})()"))
        check(f"{vp} reduced motion: home videos paused", pg.evaluate("[...document.querySelectorAll('main video')].every(v=>v.paused)"))
        pg.goto(BASE + "/projects/project-j", wait_until="domcontentloaded"); pg.wait_for_timeout(2500)
        pg.evaluate("document.querySelector('.const-cms').scrollIntoView()"); pg.wait_for_timeout(500)
        check(f"{vp} reduced motion: carousel not hidden", pg.evaluate("getComputedStyle(document.querySelector('.const-cms .swiper-slide')).opacity") == "1")
        check(f"{vp} reduced motion: no errors", not errs, str(errs))
        ctx.close()
    b.close()
json.dump(res, open("screenshots/comparison/regression-results.json", "w"), indent=1)
print("route/viewport combos:", len(res["routes"]), " checks:", len(res["checks"]), " FAILURES:", fails)
for k, v in res["checks"].items(): print(("PASS " if v["ok"] else "FAIL ") + k, v["info"] if not v["ok"] else "")
