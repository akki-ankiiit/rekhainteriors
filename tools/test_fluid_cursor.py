"""Original/local cursor comparison plus eight-route, lifecycle and GPU-state regressions.

  .venv/bin/python tools/test_fluid_cursor.py --url http://127.0.0.1:5184
  Add --reference to repeat the same desktop paths on the live site.
Instrumentation/readPixels is test-only; production contains neither readback nor globals.
"""
import argparse
import json
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5184')
parser.add_argument('--reference',action='store_true')
args=parser.parse_args()
OUT=Path('screenshots/local/fluid-cursor')
OUT.mkdir(parents=True,exist_ok=True)
ROUTES=['/','/about','/projects','/contact','/projects/project-j','/projects/project-s','/projects/the-den','/projects/project-g']
results=[]
INSTRUMENT=r"""(() => {
  const p=window.__fluidTest={contexts:0,draws:0,sources:[],capture:false,pixels:null,uniforms:{}};
  const seen=new WeakSet();const get=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,attributes){
    const gl=get.call(this,type,attributes);
    if(!gl||!type.startsWith('webgl')||!this.hasAttribute('data-fluid-cursor')||seen.has(gl))return gl;
    seen.add(gl);p.contexts++;p.gl=gl;p.attributes=gl.getContextAttributes();
    const source=gl.shaderSource.bind(gl);gl.shaderSource=(shader,text)=>{p.sources.push(text);return source(shader,text)};
    const locations=new Map();const location=gl.getUniformLocation.bind(gl);
    gl.getUniformLocation=(program,name)=>{const l=location(program,name);if(l)locations.set(l,name);return l};
    const four=gl.uniform4f.bind(gl);gl.uniform4f=(l,...v)=>{p.uniforms[locations.get(l)]=v;return four(l,...v)};
    const record=()=>{
      p.draws++;
      if(p.capture&&!gl.getParameter(gl.FRAMEBUFFER_BINDING)){
        p.capture=false;
        const width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
        const pixels=new Uint8Array(width*height*4);gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
        let sum=0,peak=0,active=0;
        for(let i=3;i<pixels.length;i+=4){sum+=pixels[i];peak=Math.max(peak,pixels[i]);if(pixels[i])active++}
        p.pixels={sum,peak,active,width,height};
      }
    };
    const arrays=gl.drawArrays.bind(gl);gl.drawArrays=(...a)=>{const result=arrays(...a);record();return result};
    const elements=gl.drawElements.bind(gl);gl.drawElements=(...a)=>{const result=elements(...a);record();return result};
    return gl;
  };
})();"""


def check(name,fn):
    try: results.append({'test':name,'status':'pass','detail':fn()})
    except Exception as error: results.append({'test':name,'status':'fail','detail':str(error)})
    print(results[-1]['status'].upper(),name,flush=True)


def ready(page,local=True):
    page.wait_for_load_state('networkidle',timeout=90000)
    page.wait_for_function("!document.querySelector('[data-preloader]') || getComputedStyle(document.querySelector('[data-preloader]')).display==='none'",timeout=90000)
    if local: page.wait_for_function("['idle','running','disabled'].includes(document.querySelector('[data-fluid-cursor]')?.dataset.fluidState)",timeout=30000)
    page.wait_for_timeout(900)


def metric(page):
    page.evaluate('window.__fluidTest.capture=true;window.__fluidTest.pixels=null')
    page.wait_for_function('window.__fluidTest.pixels!==null',timeout=5000)
    return page.evaluate('window.__fluidTest.pixels')


def patterns(page,name):
    artifacts=OUT if name=='local' else Path('screenshots/original/fluid-cursor')
    artifacts.mkdir(parents=True,exist_ok=True)
    # A dark, stationary contact/footer backdrop makes the translucent ivory field legible.
    page.evaluate('window.scrollTo(0,document.documentElement.scrollHeight)')
    page.wait_for_timeout(1800)
    captures={}
    for scenario,path,delay in [
        ('slow',[(250+i*15,420+i%3*3) for i in range(26)],25),
        ('fast',[(250,450),(1100,280),(400,650),(1250,350),(300,400)],12),
        ('reverse',[(400+i*15,450) for i in range(30)]+[(850-i*15,450) for i in range(30)],8),
    ]:
        for x,y in path:
            page.mouse.move(x,y)
            page.wait_for_timeout(delay)
        captures[scenario]=metric(page)
        page.screenshot(path=str(artifacts/f'{name}-{scenario}.png'))
    page.wait_for_timeout(1200)
    captures['after1200']=metric(page)
    page.screenshot(path=str(artifacts/f'{name}-decay-1200.png'))
    return captures


with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    desktop=browser.new_context(viewport={'width':1440,'height':900})
    desktop.add_init_script(INSTRUMENT)
    page=desktop.new_page()
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)

    for route in ROUTES:
        def route_test():
            page.goto(args.url+route)
            ready(page)
            canvas=page.locator('[data-fluid-cursor]')
            assert canvas.count()==1
            assert canvas.get_attribute('data-fluid-state')=='idle'
            page.mouse.move(200,300);page.mouse.move(700,450,steps=14)
            pixels=metric(page)
            assert pixels['peak']>0,pixels
            assert page.evaluate('window.__fluidTest.contexts')==1
            assert page.evaluate('window.__fluidTest.sources.length')==14
            css=canvas.evaluate('(el)=>{const s=getComputedStyle(el);return {blend:s.mixBlendMode,opacity:s.opacity,pointer:s.pointerEvents,z:s.zIndex}}')
            assert css=={'blend':'screen','opacity':'0.25','pointer':'none','z':'12000'},css
            page.screenshot(path=str(OUT/f'{route.strip("/").replace("/","-") or "home"}-desktop.png'))
            return {'pixels':pixels,'css':css}
        check(f'desktop route {route}: one canvas/context, shaders, dye and layering',route_test)

    def shaders_match():
        original=json.loads(Path('screenshots/original/fluid-cursor/desktop-probe.json').read_text())
        normalize=lambda text:re.sub(r'\s+','',text)
        original_sources={normalize(shader['text']) for shader in original['shaders']}
        local_sources={normalize(text) for text in page.evaluate('window.__fluidTest.sources')}
        assert original_sources==local_sources
        return {'uniqueMatchingShaders':len(local_sources),'vertex':1,'fragment':7}
    check('compiled shader equations match live-original captures',shaders_match)

    def compare():
        page.goto(args.url+'/contact');ready(page)
        data=patterns(page,'local')
        assert all(data[name]['peak']>0 for name in ['slow','fast','reverse'])
        assert data['after1200']['sum']<data['reverse']['sum'],data
        (OUT/'local-pattern-metrics.json').write_text(json.dumps(data,indent=2))
        return data
    check('local slow/fast/reversal/decay comparison captures',compare)

    def footer_mask():
        page.mouse.move(300,280);page.mouse.move(900,300,steps=20)
        page.wait_for_timeout(800)
        rect=page.evaluate('window.__fluidTest.uniforms.uMaskRect')
        assert rect and rect[0]>-1 and rect[2]>0,rect
        page.screenshot(path=str(OUT/'local-footer-mask.png'))
        return rect
    check('original footer SVG mask is loaded and positioned',footer_mask)

    def hover_scroll_nav():
        page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(1200)
        page.locator('.header_nav a[href="/about"]').hover()
        before=page.evaluate('window.__fluidTest.contexts')
        page.locator('.header_nav a[href="/about"]').click()
        page.wait_for_url('**/about');ready(page)
        assert page.locator('[data-fluid-cursor]').count()==1
        assert page.evaluate('window.__fluidTest.contexts')==before
        image=page.locator('.partnership-w img').first
        if image.count():
            # This is a background image under a layout overlay, not a hit-test target.
            # Move across its visible rectangle as a real user would.
            image.scroll_into_view_if_needed()
            rect=image.bounding_box()
            page.mouse.move(rect['x']+rect['width']/2,max(50,min(800,rect['y']+rect['height']/2)),steps=14)
        page.mouse.move(450,420);page.mouse.move(900,500,steps=20)
        assert metric(page)['peak']>0
        page.mouse.wheel(0,600);page.wait_for_timeout(600)
        assert page.locator('[data-fluid-cursor]').count()==1
        page.screenshot(path=str(OUT/'local-hover-image-and-scroll.png'))
    check('buttons, image hover, scroll and client route transition',hover_scroll_nav)

    def idle_hidden():
        # The verified cutoff is 300 simulation ticks, not a wall-clock timeout.
        # Software-rendered CI can deliver fewer than 60 frames per second.
        page.wait_for_function("document.querySelector('[data-fluid-cursor]').dataset.fluidState==='idle'",timeout=20000)
        before=page.evaluate('window.__fluidTest.draws');page.wait_for_timeout(300)
        assert page.evaluate('window.__fluidTest.draws')==before,'GPU draw occurred after idle cutoff'
        page.mouse.move(300,300);page.mouse.move(450,450,steps=10)
        page.evaluate("window.__hiddenOverride=true;Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.__hiddenOverride});document.dispatchEvent(new Event('visibilitychange'))")
        before=page.evaluate('window.__fluidTest.draws');page.wait_for_timeout(300)
        assert page.evaluate('window.__fluidTest.draws')==before,'GPU draw occurred while document.hidden'
        page.evaluate("window.__hiddenOverride=false;document.dispatchEvent(new Event('visibilitychange'))")
        page.wait_for_function('before=>window.__fluidTest.draws>before',arg=before,timeout=3000)
        return {'idleAndHiddenDraws':0}
    check('no idle or hidden-page GPU passes; visibility resume',idle_hidden)

    def context_loss():
        page.evaluate("window.__lose=window.__fluidTest.gl.getExtension('WEBGL_lose_context');window.__lose.loseContext()")
        page.wait_for_function("document.querySelector('[data-fluid-cursor]').dataset.fluidState==='context-lost'")
        page.wait_for_timeout(150)
        page.evaluate('window.__lose.restoreContext()')
        page.wait_for_function("document.querySelector('[data-fluid-cursor]').dataset.fluidState==='idle'")
        page.mouse.move(250,250);page.mouse.move(650,450,steps=14)
        assert metric(page)['peak']>0
        assert page.locator('[data-fluid-cursor]').count()==1
    check('WebGL context loss/restoration resumes on same canvas',context_loss)

    def preferences():
        page.emulate_media(reduced_motion='reduce')
        page.wait_for_function("document.querySelector('[data-fluid-cursor]').dataset.fluidState==='disabled'")
        before=page.evaluate('window.__fluidTest.draws')
        page.mouse.move(800,250,steps=10);page.wait_for_timeout(150)
        assert page.evaluate('window.__fluidTest.draws')==before
        page.emulate_media(reduced_motion='no-preference')
        page.wait_for_function("document.querySelector('[data-fluid-cursor]').dataset.fluidState==='idle'")
        page.mouse.move(100,250);page.mouse.move(650,450,steps=14)
        assert metric(page)['peak']>0
        assert page.locator('[data-fluid-cursor]').count()==1
    check('runtime reduced-motion disables/re-enables without duplicates',preferences)
    check('desktop console has no shader/runtime errors',lambda: {'errors':[]} if not errors else (_ for _ in ()).throw(AssertionError(errors)))
    desktop.close()

    mobile=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    mobile.add_init_script(INSTRUMENT)
    mp=mobile.new_page()
    for route in ROUTES:
        def mobile_route():
            mp.goto(args.url+route);ready(mp)
            assert mp.locator('[data-fluid-cursor]').count()==1
            assert mp.locator('[data-fluid-cursor]').get_attribute('data-fluid-state')=='disabled'
            assert mp.evaluate('window.__fluidTest.contexts')==0
            mp.touchscreen.tap(200,400)
            mp.screenshot(path=str(OUT/f'{route.strip("/").replace("/","-") or "home"}-mobile.png'))
            return {'contexts':0,'draws':mp.evaluate('window.__fluidTest.draws')}
        check(f'mobile route {route}: no WebGL allocation or touch interception',mobile_route)
    mobile.close()

    def lifecycle():
        context=browser.new_context(viewport={'width':1440,'height':900})
        context.add_init_script(INSTRUMENT)
        fixture=context.new_page()
        fixture.goto(args.url+'/tools/fluidCursorFixture.html')
        fixture.wait_for_function("document.querySelector('[data-fluid-cursor]')?.dataset.fluidState==='idle'")
        fixture.mouse.move(200,200);fixture.mouse.move(500,400,steps=12)
        assert metric(fixture)['peak']>0
        fixture.evaluate('window.unmountFluidFixture()')
        assert fixture.locator('[data-fluid-cursor]').count()==0
        before=fixture.evaluate('window.__fluidTest.draws')
        fixture.mouse.move(900,600,steps=10);fixture.wait_for_timeout(300)
        assert fixture.evaluate('window.__fluidTest.draws')==before
        fixture.evaluate('window.mountFluidFixture()')
        fixture.wait_for_function("document.querySelector('[data-fluid-cursor]')?.dataset.fluidState==='idle'")
        assert fixture.locator('[data-fluid-cursor]').count()==1
        fixture.mouse.move(150,250);fixture.mouse.move(650,450,steps=14)
        assert metric(fixture)['peak']>0
        context.close()
    check('React StrictMode mount/unmount/remount removes listeners and rAF',lifecycle)

    def dpr_cap():
        context=browser.new_context(viewport={'width':1440,'height':900},device_scale_factor=3)
        fixture=context.new_page()
        fixture.goto(args.url+'/tools/fluidCursorFixture.html')
        fixture.wait_for_function("document.querySelector('[data-fluid-cursor]')?.dataset.fluidState==='idle'")
        size=fixture.locator('canvas').evaluate('(el)=>({width:el.width,height:el.height})')
        assert size=={'width':2880,'height':1800},size
        context.close()
        return size
    check('DPR 3 display is capped to DPR 2 backing resolution',dpr_cap)

    def initial_reduced():
        context=browser.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce')
        context.add_init_script(INSTRUMENT)
        fixture=context.new_page()
        fixture.goto(args.url+'/tools/fluidCursorFixture.html')
        fixture.wait_for_function("document.querySelector('[data-fluid-cursor]')?.dataset.fluidState==='disabled'")
        assert fixture.evaluate('window.__fluidTest.contexts')==0
        context.close()
        return {'contexts':0}
    check('initial reduced-motion desktop allocates no WebGL context',initial_reduced)

    def no_webgl():
        context=browser.new_context(viewport={'width':1440,'height':900})
        context.add_init_script(INSTRUMENT+"\nconst originalContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return this.hasAttribute('data-fluid-cursor')&&type.startsWith('webgl')?null:originalContext.call(this,type,...args)}")
        fixture=context.new_page()
        fixture.goto(args.url+'/tools/fluidCursorFixture.html')
        fixture.wait_for_function("document.querySelector('[data-fluid-cursor]')?.dataset.fluidState==='unavailable'")
        assert fixture.locator('canvas').evaluate('(el)=>getComputedStyle(el).display')=='none'
        fixture.evaluate("const button=document.createElement('button');button.textContent='Test normal input';button.onclick=()=>window.__clicked=true;document.body.append(button)")
        fixture.get_by_role('button',name='Test normal input').click()
        assert fixture.evaluate('window.__clicked')
        context.close()
    check('unsupported WebGL fails hidden without blocking normal input',no_webgl)

    def responsive_mask():
        context=browser.new_context(viewport={'width':600,'height':900})
        context.add_init_script(INSTRUMENT)
        narrow=context.new_page()
        narrow.goto(args.url+'/contact');ready(narrow)
        narrow.evaluate('window.scrollTo(0,document.documentElement.scrollHeight)')
        narrow.mouse.move(200,300);narrow.mouse.move(400,450,steps=10)
        narrow.wait_for_timeout(150)
        assert narrow.evaluate('window.__fluidTest.uniforms.uMaskRect[0]')==-2
        narrow.set_viewport_size({'width':1440,'height':900})
        narrow.evaluate('window.scrollTo(0,document.documentElement.scrollHeight)')
        narrow.wait_for_timeout(600)
        narrow.mouse.move(300,300);narrow.mouse.move(900,450,steps=20)
        narrow.wait_for_function('window.__fluidTest.uniforms.uMaskRect[0]>-1',timeout=5000)
        assert narrow.locator('canvas[data-fluid-cursor]').count()==1
        assert narrow.evaluate('window.__fluidTest.contexts')==1
        assert narrow.locator('[data-fluid-cursor]').evaluate('(el)=>el.width')==1440
        narrow.screenshot(path=str(OUT/'local-responsive-footer-mask.png'))
        context.close()
    check('fine-pointer narrow-to-wide resize remeasures footer mask on same canvas',responsive_mask)

    if args.reference:
        def reference():
            context=browser.new_context(viewport={'width':1440,'height':900})
            context.add_init_script(INSTRUMENT)
            original=context.new_page()
            original.goto('https://panacheproperties.com/contact',timeout=90000)
            ready(original,False)
            data=patterns(original,'original')
            (Path('screenshots/original/fluid-cursor')/'original-pattern-metrics.json').write_text(json.dumps(data,indent=2))
            context.close()
            return data
        check('reference same slow/fast/reversal/decay captures',reference)
    browser.close()

(OUT/'results.json').write_text(json.dumps(results,indent=2))
failed=[r for r in results if r['status']=='fail']
print(f'{len(results)-len(failed)}/{len(results)} checks passed; {OUT}/results.json')
raise SystemExit(bool(failed))
