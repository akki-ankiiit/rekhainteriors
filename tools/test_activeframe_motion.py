"""Verify original .af frame scrubbing and responsive teardown after motion integration."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path('screenshots/local/motion')
OUT.mkdir(parents=True, exist_ok=True)
results = []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto('http://127.0.0.1:5184/')
    page.wait_for_load_state('networkidle')
    page.wait_for_function("!document.querySelector('[data-motion-loading]')")
    for i in range(2):
        frames = []
        for fraction in [.15, .65]:
            page.evaluate("async ({i,fraction})=>{const {scrollTo}=await import('/src/animations/smoothScroll.js');const el=document.querySelectorAll('[data-activeframe=\"w\"]')[i];scrollTo(scrollY+el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*fraction,{immediate:true,force:true})}", {'i': i, 'fraction': fraction})
            canvas = page.locator('[data-activeframe="canvas"]').nth(i)
            page.wait_for_function("i=>document.querySelectorAll('[data-activeframe=\"canvas\"]')[i].dataset.activeframeReady==='true'", arg=i)
            page.wait_for_timeout(900)
            assert not page.locator('[data-activeframe="w"]').nth(i).locator('video').count(), 'Unexpected fallback instead of WebCodecs'
            frames.append(int(canvas.get_attribute('data-activeframe-frame')))
        assert frames[1] > frames[0], frames
        page.screenshot(path=str(OUT / f'activeframe-project-{i}-desktop-scrub.png'))
        results.append({'test': f'original AF canvas {i} advances with scroll', 'frames': frames, 'status': 'pass'})
    page.set_viewport_size({'width': 390, 'height': 844})
    page.wait_for_timeout(900)
    assert page.locator('[data-activeframe-ready]').count() == 0, 'Desktop decoder not torn down at mobile breakpoint'
    assert page.locator('[data-activeframe-fallback]').count() == 0
    results.append({'test': 'mobile tears down frame decoders and retains original CSS-selected project imagery', 'status': 'pass'})
    page.set_viewport_size({'width': 1440, 'height': 900})
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_timeout(900)
    assert page.locator('[data-activeframe-ready]').count() == 0
    results.append({'test': 'reduced motion has no frame scrubbing', 'status': 'pass'})
    assert not errors, errors
    browser.close()
(OUT / 'activeframe-results.json').write_text(json.dumps(results, indent=2))
print(json.dumps(results, indent=2))
