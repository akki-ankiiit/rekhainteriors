"""Focused interaction + lifecycle checks (same server as test_motion.py)."""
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
    context = browser.new_context(viewport={'width': 1440, 'height': 900})
    page = context.new_page()

    def goto(route):
        page.goto('http://127.0.0.1:5184' + route)
        page.wait_for_load_state('networkidle')
        page.wait_for_function("!document.querySelector('[data-motion-loading]')")
        page.wait_for_timeout(1800)

    def scroll_to(selector):
        page.evaluate("async selector => { const {scrollTo} = await import('/src/animations/smoothScroll.js'); scrollTo(document.querySelector(selector),{immediate:true,force:true}) }", selector)
        page.wait_for_timeout(1600)

    def tabs():
        goto('/')
        scroll_to('[data-tabs]')
        for tab in page.locator('[data-tab-trigger]').all():
            tab.click()
            page.wait_for_timeout(1000)
            name = tab.get_attribute('data-tab-trigger')
            active = page.locator(f'[data-tab-content="{name}"]')
            assert active.is_visible(), name
            assert active.evaluate('(el)=>parseFloat(getComputedStyle(el).opacity)') == 1
            assert page.locator('[data-tab-content][aria-hidden="false"]').count() == 1
        page.screenshot(path=str(OUT / 'home-desktop-services-last-tab.png'))
    check('desktop all five service tabs', tabs)

    def hover():
        scroll_to('.project-card')
        card = page.locator('.project-card').first
        card.hover()
        page.wait_for_timeout(1400)
        scale = card.locator('.project_img').evaluate('(el)=>new DOMMatrix(getComputedStyle(el).transform).a')
        assert scale > 1.03, scale
        assert page.locator('[floating-tip="view-project"]').evaluate('(el)=>el.classList.contains("is-active")')
        page.screenshot(path=str(OUT / 'home-desktop-project-hover.png'))
        page.mouse.move(2, 2)
        page.wait_for_timeout(1400)
        assert abs(card.locator('.project_img').evaluate('(el)=>new DOMMatrix(getComputedStyle(el).transform).a') - 1) < .001
        return {'scale': scale}
    check('desktop project hover and cursor tip', hover)

    def sticky():
        goto('/about')
        markers = page.locator('[data-sticky-trigger]')
        for i in range(markers.count()):
            page.evaluate("async i => { const {scrollTo}=await import('/src/animations/smoothScroll.js'); const el=document.querySelectorAll('[data-sticky-trigger]')[i]; scrollTo(window.scrollY+el.getBoundingClientRect().top-innerHeight/2+20,{immediate:true,force:true}) }", i)
            page.wait_for_timeout(1400)
            assert page.locator('[data-sticky-name]').nth(i).evaluate('(el)=>el.classList.contains("is-active")'), i
            assert page.locator('[data-sticky-slide]').nth(i).evaluate('(el)=>getComputedStyle(el).visibility') == 'visible'
        page.screenshot(path=str(OUT / 'about-desktop-sticky-last.png'))
    check('desktop all three sticky values', sticky)

    def project_interactions():
        goto('/projects/project-j')
        scroll_to('[data-modal-tip-btn]')
        trigger = page.locator('[data-modal-tip-btn]').first
        trigger.click()
        page.wait_for_timeout(1000)
        name = trigger.get_attribute('data-modal-tip-btn')
        assert page.locator(f'[data-modal-tip="{name}"]').is_visible()
        page.screenshot(path=str(OUT / 'project-j-desktop-tip-modal.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(500)
        assert not page.locator(f'[data-modal-tip="{name}"]').is_visible()
        scroll_to('.inside-title-cms_list_item')
        page.wait_for_timeout(500)
        slider = page.locator('[data-slider=""]').first
        slider.locator('[data-slider="next"]').click()
        page.wait_for_timeout(1400)
        assert slider.locator('[data-slider="slide"]').nth(1).evaluate('(el)=>getComputedStyle(el).visibility') == 'visible'
        assert slider.locator('[data-slider="slide"]').nth(1).evaluate('(el)=>parseFloat(getComputedStyle(el).opacity)') > .99
        page.screenshot(path=str(OUT / 'project-j-desktop-inline-gallery.png'))
    check('desktop project pin modal and inline gallery', project_interactions)

    def lifecycle():
        goto('/about')
        counts = []
        for _ in range(3):
            page.locator('.header_nav a[href="/projects"]').click()
            page.wait_for_url('**/projects')
            page.wait_for_timeout(1700)
            page.locator('.header_nav a[href="/about"]').click()
            page.wait_for_url('**/about')
            page.wait_for_timeout(1700)
            counts.append(page.evaluate("async()=>{const {ScrollTrigger}=await import('/src/animations/gsapConfig.js');return {triggers:ScrollTrigger.getAll().length,detached:ScrollTrigger.getAll().filter(t=>t.trigger&&!t.trigger.isConnected).length,clones:document.querySelectorAll('.nav-item_label_text.is-2').length}}"))
        assert len({value['triggers'] for value in counts}) == 1, counts
        assert len({value['clones'] for value in counts}) == 1, counts
        assert all(value['detached'] == 0 for value in counts), counts
        return counts
    check('desktop three route cycles: no trigger/clone accumulation', lifecycle)

    def resize_and_accordion():
        page.set_viewport_size({'width': 390, 'height': 844})
        page.wait_for_timeout(1800)
        scroll_to('[data-accordion-card=""]')
        first = page.locator('[data-accordion-card=""]').first
        first.locator('.our-values-card').click()
        page.wait_for_timeout(1000)
        assert first.locator('[data-accordion-card="content"]').is_visible()
        page.screenshot(path=str(OUT / 'about-mobile-accordion-open.png'))
        first.locator('.our-values-card').click()
        assert not first.locator('[data-accordion-card="content"]').is_visible()
        page.set_viewport_size({'width': 1440, 'height': 900})
        page.wait_for_timeout(1800)
        assert page.locator('.nav-item_label_text.is-2 .nav-item_label_text.is-2').count() == 0
    check('desktop → mobile → desktop and mobile accordion', resize_and_accordion)

    browser.close()

(OUT / 'details-results.json').write_text(json.dumps(results, indent=2))
raise SystemExit(any(value['status'] == 'fail' for value in results))
