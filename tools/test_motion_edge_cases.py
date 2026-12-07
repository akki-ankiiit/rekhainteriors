"""Reduced-motion first load, touch gallery, and original-MP4 compatibility fallback."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path('screenshots/local/motion')
OUT.mkdir(parents=True, exist_ok=True)
results = []


def check(name, fn):
    try:
        results.append({'test': name, 'status': 'pass', 'detail': fn()})
    except Exception as error:
        results.append({'test': name, 'status': 'fail', 'detail': str(error)})
    print(results[-1]['status'].upper(), name, flush=True)


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    def initial_reduced():
        context = browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce', is_mobile=True, has_touch=True)
        page = context.new_page()
        page.goto('http://127.0.0.1:5184/')
        page.wait_for_load_state('networkidle', timeout=90000)
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        assert page.locator('.split-word').count() == 0
        assert page.locator('h1').first.evaluate('(el)=>getComputedStyle(el).visibility') == 'visible'
        assert page.locator('video').evaluate_all('(els)=>els.every(el=>el.paused)')
        page.screenshot(path=str(OUT / 'initial-reduced-motion-mobile.png'))
        context.close()
    check('reduced-motion first load: visible text, paused movies, no splitting', initial_reduced)

    def touch_swipe():
        context = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        page = context.new_page()
        page.goto('http://127.0.0.1:5184/projects/project-j')
        page.wait_for_load_state('networkidle')
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        page.wait_for_timeout(1700)
        thumb = page.locator('img[data-lightbox]').first
        thumb.focus(); thumb.press('Enter')
        page.wait_for_timeout(800)
        image = page.locator('[data-lightbox-img]')
        rect = image.bounding_box()
        x, y = rect['x'] + rect['width'] / 2, rect['y'] + rect['height'] / 2
        cdp = context.new_cdp_session(page)
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x + 60, 'y': y}]})
        for delta in [20, 40, 60, 80, 100, 120]:
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x + 60 - delta, 'y': y}]})
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        page.wait_for_timeout(600)
        assert page.locator('[data-lightbox-modal] [data-slider="current"]').inner_text() == '02'
        page.screenshot(path=str(OUT / 'project-j-mobile-gallery-touch-swipe.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(500)
        assert page.locator('html').evaluate('(el)=>el.style.overflow') != 'hidden'
        context.close()
    check('mobile gallery actual touch swipe and unlock', touch_swipe)

    def bounded_pan():
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.goto('http://127.0.0.1:5184/projects/project-j')
        page.wait_for_load_state('networkidle')
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        page.wait_for_timeout(1700)
        thumb = page.locator('img[data-lightbox]').first
        thumb.focus(); thumb.press('Enter')
        page.wait_for_timeout(800)
        image = page.locator('[data-lightbox-img]')
        image.click(); page.wait_for_timeout(500)
        page.mouse.move(720, 450); page.mouse.down(); page.mouse.move(1100, 650, steps=12); page.mouse.up()
        page.wait_for_timeout(500)
        transform = image.evaluate('(el)=>{const m=new DOMMatrix(getComputedStyle(el).transform);return {x:m.m41,y:m.m42,scale:m.a}}')
        assert transform['scale'] > 2.3
        assert abs(transform['x']) < 1000 and abs(transform['y']) < 1000
        page.mouse.click(10, 100)
        assert page.locator('[data-lightbox-modal]').get_attribute('aria-hidden') == 'false', 'Backdrop must not dismiss'
        page.screenshot(path=str(OUT / 'project-j-desktop-gallery-pan.png'))
        page.keyboard.press('Escape')
        page.close()
        return transform
    check('desktop gallery bounded pan and non-dismiss backdrop', bounded_pan)

    def decoder_fallback():
        context = browser.new_context(viewport={'width': 1440, 'height': 900})
        context.add_init_script('delete window.VideoDecoder')
        page = context.new_page()
        page.goto('http://127.0.0.1:5184/')
        page.wait_for_load_state('networkidle')
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        page.evaluate("async()=>{const {scrollTo}=await import('/src/animations/smoothScroll.js');scrollTo(document.querySelector('[data-activeframe=\"w\"]'),{immediate:true,force:true})}")
        video = page.locator('[data-activeframe-fallback]').first
        video.wait_for(state='attached')
        page.wait_for_function("document.querySelector('[data-activeframe-fallback]').currentTime > 0.1")
        assert video.get_attribute('src') == '/assets/project-s_src.mp4'
        context.close()
    check('no WebCodecs: original source MP4 remains moving', decoder_fallback)

    def cta_fade():
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.goto('http://127.0.0.1:5184/about')
        page.wait_for_load_state('networkidle')
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        page.wait_for_timeout(1600)
        page.locator('.header_cta [data-modal-cta-btn]').click()
        modal = page.locator('[data-modal-cta]')
        page.wait_for_timeout(1100)
        assert modal.get_attribute('aria-hidden') == 'false'
        assert modal.evaluate('(el)=>parseFloat(getComputedStyle(el).opacity)') > .99
        page.screenshot(path=str(OUT / 'about-desktop-cta-open.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(1000)
        assert modal.evaluate('(el)=>getComputedStyle(el).display') == 'none'
        assert page.locator('html').evaluate('(el)=>el.style.overflow') != 'hidden'
        page.close()
    check('desktop CTA modal fade/Escape/unlock', cta_fade)

    def video_modal():
        page = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        page.goto('http://127.0.0.1:5184/projects/project-j')
        page.wait_for_load_state('networkidle')
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        page.wait_for_timeout(1600)
        page.locator('[data-modal-video-btn]').click()
        modal = page.locator('[data-modal-video]')
        assert modal.is_visible()
        assert modal.locator('video').get_attribute('src') == '/assets/project-j_src.mp4'
        page.wait_for_function("document.querySelector('[data-modal-video] video').currentTime > 0.1")
        page.screenshot(path=str(OUT / 'project-j-mobile-video-modal.png'))
        page.keyboard.press('Escape')
        assert not modal.is_visible()
        assert modal.locator('video').evaluate('(el)=>el.paused')
        assert page.locator('html').evaluate('(el)=>el.style.overflow') != 'hidden'
        page.close()
    check('mobile original video modal play/Escape/unlock', video_modal)

    browser.close()
(OUT / 'edge-case-results.json').write_text(json.dumps(results, indent=2))
raise SystemExit(any(value['status'] == 'fail' for value in results))
