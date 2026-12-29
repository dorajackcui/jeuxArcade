"""Render directly from the two offline builds. Run in an empty output folder."""
import argparse, base64, io, json, os, shutil
from pathlib import Path

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--reference', type=Path, default=ROOT.parent/'01-niwa/index.html')
parser.add_argument('--windpost', type=Path, default=ROOT/'index.html')
parser.add_argument('--software', action='store_true', help='Mesa via system Chromium on Linux')
args=parser.parse_args()

# Scene-specific targets (x, y, z, vertical span), then common yaw and elevation.
views=[
 ((0,3.7,0,37.5),(0,5.8,0,36),38,27),
 ((.85,4,1.3,22.8),(0,7.05,0,23.6),38,26),
 ((-4.1,6.3,-2,10.2),(.2,11.74,1,12.7),32,25),
 ((4.33,1.48,6.14,10.5),(-.1,5.4,2,12.5),50,23),
 ((0,3,0,32),(0,5.8,0,31),-137,31)]
times=[1.34,3.41,6.19]

def grab(page, pose, sun, t):
    png=page.evaluate("""([pose,sun,t])=>{
      const g=window.garden||window.post;
      const [x,y,z,span,yaw,alt]=pose;
      Object.assign(g.cameraState||g.state,{x,y,z,yaw,alt,span,dist:span/(2*Math.tan(Math.PI*37/360))});
      g.cfg.sun=sun;
      const canvas=g.renderer.domElement;
      if(canvas.width!==720){g.cfg.density*=720/canvas.width;g.resize()}
      g.draw(t);return canvas.toDataURL().split(',')[1]
    }""",[pose,sun,t])
    return base64.b64decode(png)

def start(browser,ref,mask):
    page=browser.new_page(viewport={'width':1280,'height':800})
    page.on('pageerror',lambda e:print('Page error',str(e)))
    page.on('console',lambda m:print(m.text) if m.type=='error' else None)
    page.context.set_offline(True)
    html=(args.reference if ref else args.windpost).read_text(encoding='utf8')
    if mask:
        # Only for measuring occupied area. Keep the beauty renders untouched.
        before='gl_FragColor=vec4(col,1.);'
        assert html.count(before)==1
        html=html.replace(before,'gl_FragColor=vec4(vec3(1.-isSky),1.);')
    page.evaluate('window.__STILL__=true')
    page.set_content(html)
    if not ref:
        page.evaluate('post.style(1);post.resize()')
    return page

def launch(p):
    if not args.software:
        return p.chromium.launch()
    return p.chromium.launch(executable_path=shutil.which('chromium'),args=[
        '--no-sandbox','--ignore-gpu-blocklist','--enable-gpu','--use-gl=angle',
        '--use-angle=gl-egl','--ozone-platform=headless'],
        env=dict(os.environ,EGL_PLATFORM='surfaceless',LIBGL_ALWAYS_SOFTWARE='1',
                 GALLIUM_DRIVER='llvmpipe',LP_NUM_THREADS='4'))

with sync_playwright() as p:
    browser=launch(p)
    for ref,groups in [(True,['ref']),(False,['new','fit','old','dusk'])]:
        page=start(browser,ref,False)
        for name in groups:
            if not ref:
                page.evaluate("""name=>{
                  const g=post;g.style(+!['old','dusk'].includes(name));
                  g.cfg.oldRoof=+(name==='fit');g.resize();
                }""",name)
            for i,(a,b,yaw,alt) in enumerate(views):
                for k,t in enumerate(times):
                    raw=grab(page,[*(a if ref else b),yaw,alt],.24 if name=='dusk' else .51,t)
                    Path(f'{name}{i}_{k}.png').write_bytes(raw)
            print(name,'15 renders')
        page.close()

    # A second independent check. Same orthographic camera, no fit to the scene.
    area={}
    for ref in [True,False]:
        page=start(browser,ref,True)
        name='ref' if ref else 'new'
        raw=grab(page,[0,4.1,0,38,38,27],.51,times[0])
        Path(name+'-mask.png').write_bytes(raw)
        a=np.asarray(Image.open(io.BytesIO(raw)))[:,:,0]>128
        y,x=np.where(a)
        assert 0<x.min()<x.max()<719 and 0<y.min()<y.max()<449
        area[name]=dict(width=int(x.max()-x.min()+1),height=int(y.max()-y.min()+1),
                        fraction=float(a.mean()),cx=float(x.mean()),cy=float(y.mean()))
        page.close()
    print(area)
    Path('composition.json').write_text(json.dumps(area,indent=2))
    browser.close()
