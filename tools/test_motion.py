"""Motion smoke/regression tests. Run against the existing Vite server with .venv/bin/python.

Screenshots are motion evidence, not an automated pixel-parity claim.
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:5184')
args = parser.parse_args()
OUT = Path('screenshots/local/motion')
OUT.mkdir(parents=True, exist_ok=True)
ROUTES = ['/', '/about', '/projects', '/contact', '/projects/project-j', '/projects/project-s', '/projects/the-den']
results = []


def check(name, fn):
    try:
        detail = fn()
        results.append({'test': name, 'status': 'pass', 'detail': detail})
    except Exception as error:
        results.append({'test': name, 'status': 'fail', 'detail': str(error)})
    print(results[-1]['status'].upper(), name, flush=True)


def settled(page):
    page.wait_for_function("!document.querySelector('[data-motion-loading]')")
    page.wait_for_function("document.querySelector('main') && document.querySelector('main').getAttribute('data-barba-namespace')")
    page.wait_for_timeout(1700)


def scroll(page, y, wait=1400):
    page.evaluate("async y => { const {getLenis} = await import('/src/animations/smoothScroll.js'); const l=getLenis(); if(l) l.scrollTo(y,{immediate:true,force:true}); else window.scrollTo(0,y) }", y)
    page.wait_for_timeout(wait)


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for label, size, mobile in [('desktop', {'width': 1440, 'height': 900}, False), ('mobile', {'width': 390, 'height': 844}, True)]:
        context = browser.new_context(viewport=size, is_mobile=mobile, has_touch=mobile)
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        for route in ROUTES:
            slug = route.strip('/').replace('/', '-') or 'home'

            def route_test():
                page.goto(args.url + route)
                page.wait_for_load_state('networkidle')
                settled(page)
                assert page.locator('h1').count(), 'Missing route heading'
                assert page.locator('[data-preloader]').evaluate('(el)=>getComputedStyle(el).display') == 'none'
                page.screenshot(path=str(OUT / f'{slug}-{label}-hero.png'))
                height = page.evaluate('document.documentElement.scrollHeight')
                # Step through reveals, rather than skipping every trigger in one jump.
                for y in range(600, height, 700):
                    scroll(page, y, 180)
                page.wait_for_timeout(1400)
                page.screenshot(path=str(OUT / f'{slug}-{label}-footer.png'))
                scroll(page, height // 2)
                page.screenshot(path=str(OUT / f'{slug}-{label}-middle.png'))
                return {'height': height, 'splitWords': page.locator('.split-word').count()}

            check(f'{label} {route} reveal/scroll/screenshots', route_test)

            if mobile:
                def menu_test():
                    scroll(page, 0)
                    page.locator('[data-modal-menu-btn]').click()
                    menu = page.locator('[data-modal-menu]')
                    page.wait_for_timeout(1100)
                    assert menu.get_attribute('aria-hidden') == 'false'
                    assert menu.locator('.modal_menu_list a').count() == 4
                    assert page.locator('html').evaluate('(el)=>el.style.overflow') == 'hidden'
                    page.screenshot(path=str(OUT / f'{slug}-mobile-menu.png'))
                    page.keyboard.press('Escape')
                    page.wait_for_timeout(1000)
                    assert menu.evaluate('(el)=>getComputedStyle(el).display') == 'none'
                    assert page.locator('html').evaluate('(el)=>el.style.overflow') != 'hidden'
                check(f'{label} {route} menu open/Escape/unlock', menu_test)

            if route.startswith('/projects/'):
                def gallery_test():
                    scroll(page, 0)
                    thumb = page.locator('img[data-lightbox]').first
                    # Keyboard activation deliberately also tests non-pointer access.
                    thumb.focus()
                    thumb.press('Enter')
                    page.wait_for_timeout(750)
                    modal = page.locator('[data-lightbox-modal]')
                    assert modal.get_attribute('aria-hidden') == 'false'
                    current = modal.locator('[data-slider="current"]')
                    assert current.inner_text() == '01'
                    modal.locator('[data-slider="next"]').click()
                    assert current.inner_text() == '02'
                    modal.locator('[data-slider="prev"]').click()
                    assert current.inner_text() == '01'
                    page.keyboard.press('ArrowLeft')
                    assert current.inner_text() == modal.locator('[data-slider="total"]').inner_text()
                    page.keyboard.press('ArrowRight')
                    assert current.inner_text() == '01'
                    page.wait_for_timeout(500)
                    img = modal.locator('[data-lightbox-img]')
                    img.click()
                    page.wait_for_timeout(500)
                    assert img.get_attribute('aria-label') == 'Reset image zoom'
                    page.screenshot(path=str(OUT / f'{slug}-{label}-gallery-zoom.png'))
                    img.click()
                    page.keyboard.press('Escape')
                    page.wait_for_timeout(550)
                    assert modal.evaluate('(el)=>getComputedStyle(el).display') == 'none'
                    assert page.locator('html').evaluate('(el)=>el.style.overflow') != 'hidden'
                check(f'{label} {route} gallery prev/next/wrap/zoom/Escape', gallery_test)

        def nav_test():
            page.goto(args.url + '/about')
            page.wait_for_load_state('networkidle')
            settled(page)
            if mobile:
                page.locator('[data-modal-menu-btn]').click()
                page.wait_for_timeout(1000)
                page.locator('[data-modal-menu] a[href="/projects"]').click()
            else:
                page.locator('.header_nav a[href="/projects"]').click()
            page.wait_for_timeout(350)
            transform = page.locator('main').evaluate('(el)=>getComputedStyle(el).transform')
            assert transform != 'none', 'Outgoing scale transition did not start'
            page.wait_for_url('**/projects')
            settled(page)
            assert page.locator('html').evaluate('(el)=>el.style.overflow') != 'hidden'
            assert page.locator('[data-preloader]').evaluate('(el)=>getComputedStyle(el).display') == 'none'
            page.screenshot(path=str(OUT / f'route-transition-{label}.png'))
            page.go_back()
            settled(page)
            assert page.url.endswith('/about')
            return {'outgoingTransform': transform}
        check(f'{label} route leave/menu navigation/back', nav_test)

        def header_test():
            scroll(page, 0)
            scroll(page, 250)
            hidden = page.locator('[data-header]').evaluate('(el)=>({y:new DOMMatrix(getComputedStyle(el).transform).m42,h:el.offsetHeight})')
            assert abs(hidden['y'] + hidden['h'] * 2) < 3, hidden
            scroll(page, 100)
            shown = page.locator('[data-header]').evaluate('(el)=>new DOMMatrix(getComputedStyle(el).transform).m42')
            assert abs(shown) < 3, shown
            return {'hidden': hidden, 'shownY': shown}
        check(f'{label} header -200%/upward reveal', header_test)

        def responsive_test():
            page.emulate_media(reduced_motion='reduce')
            page.wait_for_timeout(800)
            assert 'lenis' not in page.locator('html').get_attribute('class')
            assert page.locator('.split-word').count() == 0
            assert page.locator('h1').first.evaluate('(el)=>getComputedStyle(el).visibility') == 'visible'
            page.screenshot(path=str(OUT / f'reduced-motion-{label}.png'))
            page.emulate_media(reduced_motion='no-preference')
            page.wait_for_timeout(1800)
            assert page.locator('.split-word').count() > 0
            assert page.locator('.nav-item_label_text.is-2 .nav-item_label_text.is-2').count() == 0
        check(f'{label} runtime reduced-motion change', responsive_test)

        check(f'{label} no uncaught JavaScript errors', lambda: (_ for _ in ()).throw(AssertionError(errors)) if errors else {'errors': []})
        context.close()
    browser.close()

(OUT / 'results.json').write_text(json.dumps(results, indent=2))
failed = [result for result in results if result['status'] == 'fail']
print(f'{len(results) - len(failed)}/{len(results)} passed; results: {OUT}/results.json')
raise SystemExit(bool(failed))
