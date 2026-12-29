"""Capture deterministic native frames from the single-file build, offline.
Adapted from the Mürren film and lanting-art shot harnesses.
"""
import argparse
import json
import os
import time
import shutil
from pathlib import Path
from base64 import b64decode
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]


def launch(play,software=True,threads=4):
    options={}
    if software:
        options=dict(executable_path=shutil.which('chromium'),
            args=['--ignore-gpu-blocklist','--enable-gpu','--use-gl=angle',
                  '--use-angle=gl-egl','--ozone-platform=headless'],
            env=dict(os.environ,EGL_PLATFORM='surfaceless',LIBGL_ALWAYS_SOFTWARE='1',
                     GALLIUM_DRIVER='llvmpipe',LP_NUM_THREADS=str(threads)))
    return play.chromium.launch(**options)


def load(browser,path=ROOT/'index.html',w=1280,h=800,live=False):
    page=browser.new_page(viewport={'width':w,'height':h})
    page.context.set_offline(True)
    page.on('console',lambda msg:print(msg.type,msg.text[:3200],flush=True) if msg.type in ['warning','error'] else None)
    page.on('pageerror',lambda e:print('error',e,flush=True))
    if not live:page.evaluate('window.__STILL__=true')
    page.set_content(path.read_text(encoding='utf8'),timeout=120000)
    page.wait_for_function('window.garden!==undefined',timeout=30000)
    return page


def frame(page,view,t=3.25,w=768,h=480,**values):
    data=page.evaluate("""([view,t,w,h,settings])=>{
        const g=window.garden, c=g.renderer.domElement, gl=g.renderer.getContext();
        if(typeof view==='object')Object.assign(g.cameraState,view);
        else g.view(view,true);
        Object.assign(g.cfg,settings);
        if(c.width!==w||c.height!==h)g.setFrameSize(w,h);
        const ts=performance.now();
        g.draw(t);
        const submitted=performance.now();
        if(gl.isContextLost()||gl.getError())throw Error('WebGL failure');
        const raw=c.toDataURL().split(',')[1];
        return {raw,...g.stats,setup:Math.round(submitted-ts),ms:Math.round(performance.now()-ts)};
    }""",[view,t,w,h,values])
    return b64decode(data.pop('raw')),data


def run():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('views',nargs='*')
    p.add_argument('-o','--out',type=Path,required=True)
    p.add_argument('--size',default='768x480')
    p.add_argument('-t','--time',type=float,default=3.25)
    p.add_argument('--set',action='append',default=[])
    p.add_argument('--hardware',action='store_true')
    p.add_argument('--project',type=Path,default=ROOT/'index.html')
    p.add_argument('--script',type=Path)
    args=p.parse_args()
    w,h=map(int,args.size.split('x'))
    args.out.mkdir(parents=True,exist_ok=True)
    cfg={k:float(v) for k,v in (q.split('=') for q in args.set)}
    with sync_playwright() as play:
        browser=launch(play,not args.hardware)
        a=time.monotonic()
        page=load(browser,args.project)
        print('Scene loaded',round(time.monotonic()-a,2),flush=True)
        data=[]
        jobs=([{'view':json.loads(n) if n.startswith('{') else n} for n in args.views] if args.views else
              [{'view':n} for n in page.evaluate('Object.keys(garden.frames)')])
        if args.script:jobs=json.loads(args.script.read_text())
        initial=page.evaluate('window.garden.cfg')
        for i,job in enumerate(jobs):
            view=job['view']
            name=job.get('name',view if isinstance(view,str) else str(i))
            t=job.get('time',args.time)
            if job.get('before'):page.evaluate(job['before'])
            values={**initial,**cfg,**job.get('cfg',{})}
            raw,metrics=frame(page,view,t,*job.get('size',[w,h]),**values)
            (args.out/(name+'.png')).write_bytes(raw)
            data.append({'name':name,'view':view,'t':t,'cfg':values,'metrics':metrics})
            print(name,metrics,flush=True)
        browser.close()
        (args.out/'stats.json').write_text(json.dumps(data,indent=2,ensure_ascii=False))


if __name__=='__main__':run()
