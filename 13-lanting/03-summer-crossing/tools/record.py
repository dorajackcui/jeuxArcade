"""Record a deterministic camera move with the offline WebGL build.
Uses Playwright+Chromium, ffmpeg and optionally Mesa software rendering.
Each frame is a new draw from the same 3D scene, with no source media.
"""
import argparse
from base64 import b64decode
import os
from pathlib import Path
import shutil
import subprocess
import time
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VIEWS = ('home', 'eye', 'street', 'crop', 'mill', 'shop', 'stop')


def load(browser):
    page = browser.new_page(viewport={'width':1280, 'height':720})
    page.context.set_offline(True)
    page.evaluate('window.__STILL__=true')
    page.set_content((ROOT/'index.html').read_text(encoding='utf8'))
    return page


def frame(page, state, clock, width, sun):
    raw = page.evaluate('''([state,t,width,sun])=>{
      const g=window.garden, c=g.renderer.domElement;
      if(typeof state==='number')g.view(state,true);
      else Object.assign(g.cameraState,state);
      g.cfg.sun=sun;
      if(c.width!==width){g.cfg.density*=width/c.width;g.resize()}
      g.draw(t);
      if(g.renderer.getContext().getError())throw Error("WebGL draw failed");
      return c.toDataURL().split(',')[1];
    }''',[state,clock,width,sun])
    return b64decode(raw)


def stills(page):
    page.set_viewport_size(dict(width=1280,height=800))
    for i,name in enumerate(VIEWS):
        Path(f'final-{name}.png').write_bytes(frame(page,i,3.25,768,.51))
    (ROOT/'preview.png').write_bytes(frame(page,2,3.25,960,.51))
    page.set_viewport_size(dict(width=1440,height=810))
    for name,sun in [('summer',.93),('land',.51)]:
        Path(f'final-{name}.png').write_bytes(frame(page,1,3.25,960,sun))


def ease(x):
    x=min(1,max(0,x))
    return x*x*(3-2*x)


def move(a,b,p):
    return {k:v+(b[k]-v)*ease(p) for k,v in a.items()}


def record(page, fps):
    views=page.evaluate('''()=>Array.from({length:7},(_,i)=>{
       garden.view(i,true); return {...garden.cameraState};
    })''')
    cmd=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),
         '-i','pipe:0','-vf','scale=1280:720:flags=neighbor,format=yuv420p',
         '-an','-c:v','libx264','-preset','veryfast','-threads','2','-crf','17',
         '-movflags','+faststart',str(ROOT/'summer.mp4')]
    start=time.time()
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as movie:
        for i in range(18*fps):
            t=i/fps
            sun=.93-.42*ease((t-1.6)/2.8)
            if t<9.5:
                pose=move(views[1],views[2],(t-4)/4.35)
            elif t<11.5:
                pose=move(views[5],dict(views[5],yaw=29,span=7.22),(t-9.5)/2)
            elif t<13.5:
                pose=move(views[4],dict(views[4],yaw=91,span=6.95),(t-11.5)/2)
            else:
                pose=move(views[2],views[0],(t-13.5)/3.6)
            movie.stdin.write(frame(page,pose,3.25+t,640,sun))
            if i%fps==0:print(f'{t:.0f}s rendered in {time.time()-start:.1f}s',flush=True)
        movie.stdin.close()
        if movie.wait():raise RuntimeError('ffmpeg failed')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--stills',action='store_true')
    parser.add_argument('--fps',type=int,default=20)
    parser.add_argument('--software',action='store_true')
    args=parser.parse_args()
    options={}
    if args.software:
        options=dict(executable_path=shutil.which('chromium'),
            args=['--ignore-gpu-blocklist','--enable-gpu','--use-gl=angle',
                  '--use-angle=gl-egl','--ozone-platform=headless'],
            env=dict(os.environ,EGL_PLATFORM='surfaceless',LIBGL_ALWAYS_SOFTWARE='1',
                     GALLIUM_DRIVER='llvmpipe',LP_NUM_THREADS='4'))
    with sync_playwright() as play:
        browser=play.chromium.launch(**options)
        page=load(browser)
        if args.stills:stills(page)
        else:record(page,args.fps)
        browser.close()
