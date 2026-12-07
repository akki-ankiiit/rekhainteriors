"""Final QA: 8 routes x 2 viewports (errors, failed requests, direct refresh) + contact form + lottie."""
import json, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173"
ROUTES = ["/", "/about", "/projects", "/contact", "/projects/project-j", "/projects/project-s", "/projects/the-den", "/projects/project-g"]
res = {"routes": {}, "checks": {}}
with sync_playwright() as p:
    b = p.chromium.launch()
    for vp, size, mob in [("desktop", dict(width=1440, height=900), False), ("mobile", dict(width=390, height=844), True)]:
        ctx = b.new_context(viewport=size, is_mobile=mob, has_touch=mob)
        for r in ROUTES:
            pg = ctx.new_page(); errs = []; bad = []
            pg.on("console", lambda m, e=errs: e.append(m.text[:160]) if m.type == "error" else None)
            pg.on("pageerror", lambda e, l=errs: l.append(str(e)[:160]))
            pg.on("response", lambda x, l=bad: l.append(f"{x.status} {x.url[-80:]}") if x.status >= 400 else None)
            pg.on("requestfailed", lambda x, l=bad: l.append(f"FAILED {x.url[-80:]}") if "webm" not in x.url and "mp4" not in x.url else None)
            pg.goto(BASE + r, wait_until="domcontentloaded"); pg.wait_for_timeout(4000)
            res["routes"][f"{vp} {r}"] = dict(h1=pg.locator("h1").first.inner_text()[:40] if pg.locator("h1").count() else None,
                title=pg.title(), docH=pg.evaluate("document.documentElement.scrollHeight"),
                overflowX=pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1"), errors=errs, failed=bad)
            pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(1500)
            pg.close()
        ctx.close()
    # contact form
    ctx = b.new_context(viewport=dict(width=1440, height=900)); pg = ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(BASE + "/contact", wait_until="domcontentloaded"); pg.wait_for_timeout(4000)
    pg.evaluate("document.querySelector('.cookie, [data-cookie]')?.remove()")
    pg.locator("header [data-modal-cta-btn]").first.click(force=True); pg.wait_for_timeout(1500)
    c = {"countryOptions": pg.locator("#country-code option").count(), "countryDefault": pg.locator("#country-code").input_value()}
    pg.evaluate("document.querySelector('[data-form-btn] .btn_link').click()"); pg.wait_for_timeout(300)
    c["emptySubmitInvalidFields"] = pg.evaluate("[...document.querySelectorAll('#wf-form-Get-in-Touch [aria-invalid]')].map(e=>e.name)")
    c["emptySubmitShowsSuccess"] = pg.evaluate("getComputedStyle(document.querySelector('.form_success')).display !== 'none'")
    pg.fill("#name", "QA Test"); pg.fill("#email", "bad"); pg.evaluate("document.querySelector('#checkbox').click()")
    pg.evaluate("document.querySelector('[data-form-btn] .btn_link').click()"); pg.wait_for_timeout(300)
    c["badEmailInvalid"] = pg.evaluate("[...document.querySelectorAll('#wf-form-Get-in-Touch [aria-invalid]')].map(e=>e.name)")
    pg.fill("#email", "qa@example.com")
    pg.evaluate("document.querySelector('[data-form-btn] .btn_link').click()"); pg.wait_for_timeout(500)
    c["validNoEndpoint_success"] = pg.evaluate("getComputedStyle(document.querySelector('.form_success')).display !== 'none'")
    c["validNoEndpoint_error"] = pg.evaluate("getComputedStyle(document.querySelector('.form_error')).display !== 'none'")
    res["checks"]["form"] = c; res["checks"]["form_pageerrors"] = errs
    # lottie
    pg.goto(BASE + "/"); pg.wait_for_timeout(5000); pg.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)"); pg.wait_for_timeout(4000)
    res["checks"]["lottieSvg"] = pg.evaluate("document.querySelectorAll('.credits_logo svg').length")
    # unknown route
    pg.goto(BASE + "/privacy-policy"); pg.wait_for_timeout(1500); res["checks"]["unknownRouteFinalPath"] = pg.evaluate("location.pathname")
    b.close()
json.dump(res, open("screenshots/comparison/qa-results.json", "w"), indent=1)
bad = {k: v for k, v in res["routes"].items() if v["errors"] or v["failed"] or v["overflowX"]}
print("route combos:", len(res["routes"]), "with problems:", len(bad))
for k, v in bad.items(): print(k, v["errors"][:2], v["failed"][:3], "overflowX" if v["overflowX"] else "")
print(json.dumps(res["checks"], indent=1))
