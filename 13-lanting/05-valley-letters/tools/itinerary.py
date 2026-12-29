"""Walk the same presets players have in the menu. Flag camera blind spots
by looking at the resulting boards, on a phone as well as on desktop.
"""
import argparse
from base64 import b64decode
from pathlib import Path
import json
import time
from study import launch, load, sync_playwright, ROOT


def gallery(browser, target, sizes, routes=(), samples=()):
    start=time.monotonic()
    page=load(browser,ROOT/'index.html')
    stats=page.evaluate('''()=>{
      const g=garden;g.nav=g.controller();
      return g.duration;
    }''')
    print('Startup', round(time.monotonic()-start,2),'seconds',stats,flush=True)
    records=[]
    for w,h in sizes:
        page.evaluate('''([w,h])=>{
          const g=garden;
          g.setFrameSize(w,h);
          g.nav.resize(w/h);
        }''',[w,h])
        for index in routes:
            for j,phase in enumerate(samples):
                for i in range(5):
                    data=page.evaluate("""([index,i,phase])=>{
                      const g=garden,p=g.nav;
                      if(i===0){p.ride(index);p.scrub(phase);}
                      else p.seat();
                      const begin=performance.now(), r=p.state.ride;
                      g.draw(p.state.seconds);
                      const image=g.renderer.domElement.toDataURL().split(',')[1];
                      return {image,seat:r.seat,chain:r.body.chain,place:r.body.place,phase:p.state.phase,
                        ms:Math.round(performance.now()-begin),calls:g.stats.calls,faces:g.stats.triangles};
                    }""",[index,i,phase])
                    file=f"{w}-ride{index}-{i}-{j}.png"
                    (target/file).write_bytes(b64decode(data.pop('image')))
                    records.append(dict(data,route=index,file=file))
                print(w,h,index,phase,round(time.monotonic()-start,2),'seconds',flush=True)
        if routes:continue
        for stop in range(8):
            i=0
            while True:
                data=page.evaluate('''([stop,i])=>{
                  const g=garden,p=g.nav;
                  if(!i)p.visit(stop);else p.nextSpot();
                  if(!p.state.view&&i)return null;
                  const begin=performance.now();
                  g.draw(p.state.seconds);
                  const submitted=performance.now();
                  const image=g.renderer.domElement.toDataURL().split(',')[1];
                  return {image,id:p.state.mark,setup:Math.round(submitted-begin),
                     ms:Math.round(performance.now()-begin),calls:g.stats.calls,faces:g.stats.triangles};
                }''',[stop,i])
                if not data:break
                file=f"{w}-{stop}{i}-{data['id'].replace('/','_')}.png"
                (target/file).write_bytes(b64decode(data.pop('image')))
                records.append(dict(data,file=file))
                i+=1
            print(w,h,stop,i,'views',round(time.monotonic()-start,2),'seconds',flush=True)
    page.close()
    (target/'results.json').write_text(json.dumps(dict(init=stats,records=records),indent=2))


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('-o','--out',type=Path,required=True)
    p.add_argument('--sizes',default='624x390,270x585')
    p.add_argument('--routes',help='Check each seat instead, by ticket index. Example: 0,1,2,3')
    p.add_argument('--at',default='.012,.19,.37,.493,.729,.976',help='Fractions of the trip to inspect')
    p.add_argument('--threads',type=int,default=3)
    p.add_argument('--hardware',action='store_true')
    args=p.parse_args()
    args.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=launch(pw,not args.hardware,args.threads)
        gallery(browser,args.out,[tuple(map(int,s.split('x'))) for s in args.sizes.split(',')],
                [int(x) for x in args.routes.split(',')] if args.routes else [],
                [float(x) for x in args.at.split(',')])
        browser.close()
