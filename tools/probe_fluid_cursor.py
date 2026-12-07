"""Read-only live-site cursor investigation. Captures shader/context evidence before site JS runs."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path('screenshots/original/fluid-cursor')
OUT.mkdir(parents=True, exist_ok=True)
TEMP = Path('/private/var/folders/ny/7jdn8w_x11z7jnwrrl4qz2x00000gn/T/opencode/panache-fluid-source')
TEMP.mkdir(parents=True, exist_ok=True)
INSTRUMENT = r"""(() => {
  window.__fluidProbe = {contexts:[], shaders:[], draws:0, uniforms:[], sizes:[]};
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(type, attributes) {
    const gl = original.call(this,type,attributes);
    if(!gl || !/webgl/.test(type)) return gl;
    const p=window.__fluidProbe;
    p.contexts.push({canvas:this.className,type,attributes,actual:gl.getContextAttributes(),renderer:gl.getParameter(gl.RENDERER)});
    if(this.hasAttribute('data-fluid-cursor') || this.classList.contains('fluid-cur')) {
      const source=gl.shaderSource.bind(gl);
      gl.shaderSource=(shader,text)=>{p.shaders.push({type:gl.getShaderParameter(shader,gl.SHADER_TYPE),text});return source(shader,text)};
      const draw=gl.drawArrays.bind(gl);gl.drawArrays=(...args)=>{p.draws++;return draw(...args)};
      const drawE=gl.drawElements.bind(gl);gl.drawElements=(...args)=>{p.draws++;return drawE(...args)};
      const tex=gl.texImage2D.bind(gl);gl.texImage2D=(...args)=>{if(p.sizes.length<100)p.sizes.push(args.slice(0,9).map(v=>typeof v==='object'?String(v):v));return tex(...args)};
    }
    return gl;
  };
})();"""

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for name, size, mobile in [('desktop', {'width':1440,'height':900},False), ('mobile', {'width':390,'height':844},True)]:
        context=browser.new_context(viewport=size,is_mobile=mobile,has_touch=mobile)
        context.add_init_script(INSTRUMENT)
        page=context.new_page()
        requests=[]
        def response(res):
            url=res.url
            if any(ext in url for ext in ['.js','.glsl','.frag','.vert']):
                requests.append({'url':url,'status':res.status})
                if 'assets.slater.app/slater/' in url:
                    try: (TEMP / 'original-site.js').write_text(res.text())
                    except Exception: pass
        page.on('response',response)
        page.goto('https://panacheproperties.com/about',wait_until='domcontentloaded',timeout=90000)
        page.wait_for_load_state('networkidle',timeout=90000)
        page.wait_for_function("getComputedStyle(document.querySelector('[data-preloader]')).display === 'none'",timeout=90000)
        page.wait_for_timeout(1000)
        page.screenshot(path=str(OUT/f'{name}-idle.png'))
        if mobile:
            page.touchscreen.tap(190,430)
            cdp = context.new_cdp_session(page)
            cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':[{'x':190,'y':500}]})
            for y in [490,480,465,445,420]:
                cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':[{'x':190,'y':y}]})
            cdp.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
        else:
            for x,y in [(200,250),(400,400),(700,280),(1100,500),(650,600),(1200,300)]:
                page.mouse.move(x,y,steps=10)
                page.wait_for_timeout(80)
        page.screenshot(path=str(OUT/f'{name}-moving.png'))
        page.wait_for_timeout(1200)
        page.screenshot(path=str(OUT/f'{name}-after-1200ms.png'))
        data=page.evaluate("""() => ({...window.__fluidProbe,canvases:Array.from(document.querySelectorAll('canvas')).map(c=>{const s=getComputedStyle(c);return {class:c.className,width:c.width,height:c.height,style:c.getAttribute('style'),display:s.display,opacity:s.opacity,blend:s.mixBlendMode,zIndex:s.zIndex,pointer:s.pointerEvents}}),scripts:Array.from(document.scripts).map(s=>s.src).filter(Boolean)})""")
        data['requests']=requests
        (OUT/f'{name}-probe.json').write_text(json.dumps(data,indent=2))
        print(name, 'contexts',len(data['contexts']),'shaders',len(data['shaders']),'draws',data['draws'],flush=True)
        context.close()
    browser.close()
print('Source inspection directory:',TEMP)
