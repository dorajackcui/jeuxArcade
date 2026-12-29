"""Find the static-shadow history of a continuous 24 fps film without rasterising.
Camera and LOD logic are left intact. Only the renderer's submission step
is replaced, inside a disposable offline page. Never use this in the player.
"""
from pathlib import Path
import argparse
import json
import hashlib
from study import ROOT,launch,load,sync_playwright


def timeline(page,album):
    w,h=album['size']
    page.evaluate("""([w,h,q])=>{
        const g=garden;
        g.setFrameSize(w,h);g.cfg.detail=q;
        window.keyFrame=-1;
        // The shadow camera for static geometry is the only camera with layer 1 alone.
        g.renderer.render=(scene,cam)=>{
          if(scene===g.stage && cam.layers.mask===2)window.keyFrame=window.frame;
        };
    }""",[w,h,album['detail']])
    result=[]
    for shot in album['track']:
        a,b=[round(shot[k]*album['fps']) for k in ['start','end']]
        keys=page.evaluate("""([a,b,fps])=>{
            const items=[];
            for(let i=a;i<b;i++){
              window.frame=i;
              garden.film.draw(i/fps);
              items.push(window.keyFrame);
            }
            return items;
        }""",[a,b,album['fps']])
        assert a==len(result) and keys[0]>=0
        result.extend(keys)
        print(shot['id'],len(result),len(set(keys)),len(keys),flush=True)
    return result


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('reel',type=Path)
    ap.add_argument('-o','--out',type=Path,required=True)
    ap.add_argument('--project',type=Path,default=ROOT/'index.html')
    ap.add_argument('--hardware',action='store_true')
    args=ap.parse_args()
    plan=(args.reel/'reel.json').read_bytes()
    with sync_playwright() as pw:
        b=launch(pw,not args.hardware,2)
        try:keys=timeline(load(b,args.project),json.loads(plan))
        finally:b.close()
    meta={'reel':hashlib.sha256(plan).hexdigest(),
          'build':hashlib.sha256(args.project.read_bytes()).hexdigest(),'keys':keys}
    args.out.parent.mkdir(parents=True,exist_ok=True)
    args.out.write_text(json.dumps(meta,separators=(',',':'))+'\n')
    print(len(keys),'frames,',len(set(keys)),'unique shadow passes')
