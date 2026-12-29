"""Offline image regression for the Mürren adapter. No network or external media."""
import argparse
from base64 import b64decode
from hashlib import sha256
from io import BytesIO
import json
import os
from pathlib import Path
import shutil
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
values=dict(treeScale=.84,crownScale=.77,leafDetail=.65,meadowHeight=.66,eaveDepth=.83,
            roadValue=.75,foliageValue=.85,sun=.93,lampGain=.78,chromaGain=.8,
            bloomGain=.6,aperture=.24,toneSteps=19,grainGain=.32,wind=.36,flow=.2)

def rgb(data):
    return np.array(Image.open(BytesIO(data)).convert('RGB'))

def diff(a,b):
    return int(np.any(rgb(a)!=rgb(b),axis=2).sum())

def options(software):
    if not software:return {}
    return dict(executable_path=shutil.which('chromium') or shutil.which('chromium-browser'),
                args=['--ignore-gpu-blocklist','--enable-gpu','--use-gl=angle','--use-angle=gl-egl','--ozone-platform=headless'],
                env=dict(os.environ,EGL_PLATFORM='surfaceless',LIBGL_ALWAYS_SOFTWARE='1',
                         GALLIUM_DRIVER='llvmpipe',LP_NUM_THREADS='4'))

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--software',action='store_true')
    parser.add_argument('-o','--out',type=Path,required=True)
    args=parser.parse_args()
    build=(ROOT/'index.html').read_bytes()
    scene=json.loads((ROOT/'art-scene.json').read_text())
    tests={}
    log=dict(build=sha256(build).hexdigest(),size=[640,400],time=3.25,controls=tests)
    with sync_playwright() as p:
        b=p.chromium.launch(**options(args.software))
        log['chromium']=b.version
        page=b.new_page(viewport=dict(width=1280,height=800))
        page.context.set_offline(True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.evaluate('window.__STILL__=true')
        page.set_content(build.decode(),timeout=120000)
        baseline=page.evaluate('({...garden.cfg})')
        baseline['density']=640/790
        assert set(values)==set(baseline)-{'density'}
        def shot(camera,key=None,t=3.25):
            cfg=baseline.copy()
            if key:cfg[key]=values[key]
            raw=page.evaluate('''([camera,cfg,t])=>{
              const g=garden;
              Object.assign(g.cameraState,camera);
              Object.assign(g.cfg,cfg);
              if(g.renderer.domElement.width!==640)g.resize();
              g.draw(t);
              if(g.renderer.getContext().getError())throw Error('WebGL');
              return g.renderer.domElement.toDataURL().split(',')[1];
            }''',[camera,cfg,t])
            return b64decode(raw)
        for name,group in [('street',[k for k in values if k not in ('flow','meadowHeight')]),
                           ('lane',['meadowHeight']),('spring',['flow'])]:
            camera=scene['views'][name]['camera'] if name!='spring' else dict(
                x=-32/3.5,y=2.23,z=-4/3.5,yaw=-41,alt=41,span=3.5,lens=0,focus=0)
            original=shot(camera)
            for key in group:
                changed=diff(original,shot(camera,key))
                identical=original==shot(camera)
                tests[key]=dict(view=name,baseline=baseline[key],candidate=values[key],
                                changedPixels=changed,resetVerified=identical)
                print(key,changed,identical,flush=True)
        motion=scene['views']['lane']['camera']
        hashes=[sha256(shot(motion,t=t)).hexdigest() for t in [0,3.25,6.5,3.25]]
        log['motion']=dict(times=[0,3.25,6.5,3.25],hashes=hashes)
        assert len(set(hashes))==3 and hashes[1]==hashes[3]
        assert not errors,errors
        b.close()
    args.out.write_text(json.dumps(log,indent=2)+'\n')
    assert all(t['changedPixels'] and t['resetVerified'] for t in tests.values())

if __name__=='__main__':main()
