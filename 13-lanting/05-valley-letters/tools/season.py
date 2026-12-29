"""Stress-test the palette and the deep links from actual player cameras.
All images are drawn at their final resolution. No post-processing.
"""
import argparse
from base64 import b64decode
import json
from study import launch, load, ROOT, sync_playwright
from pathlib import Path

VIEWS={
    'dawn':'view=cover',
    'night':'view=cover&hour=21.74',
    'morning':'view=lowerLift&hour=8.2',
    'morning-fog':'view=lowerLift&hour=8.2&weather=fog',
    'aloft':'ride=aerial&seat=platformHorizon&at=.798&hour=8.15',
    'aloft-fog':'ride=aerial&seat=platformHorizon&at=.798&hour=8.15&weather=fog',
    'at-tower':'ride=aerial&seat=platformHorizon&at=.967&hour=8.15',
    'at-tower-fog':'ride=aerial&seat=platformHorizon&at=.967&hour=8.15&weather=fog',
    'pasture':'view=heifer&hour=15.25',
    'early-snow':'view=eye&hour=17.4&season=winter&weather=flurry',
    'mail':'view=loggia',
    'summer':'view=eye&hour=17.4',
    'autumn':'view=eye&hour=17.4&season=leaves',
    'winter':'view=eye&hour=17.4&season=winter',
    'meeting':'view=double&hour=17.45&weather=bright',
    'meeting-high':'view=parallel&hour=18.56&weather=bright',
    'blossom':'view=church&hour=17.85',
    'chapel':'view=street&hour=19.2',
    'snow-house':'view=street&hour=19.2&season=winter&weather=flurry',
    'grass-house':'view=street&hour=19.2&season=grass',
    'dry':'ride=mail&seat=drive&at=.407&hour=11.5',
    'wipers':'ride=mail&seat=drive&at=.407&hour=11.5&weather=rain',
    'forest':'ride=down&seat=platformHorizon&at=.49&hour=18.15&season=leaves',
    'lamp':'view=squareM&hour=18.82',
    'cats':'view=alongside&hour=19.29'
}

def take(browser,args):
    w,h=map(int,args.size.split('x'))
    page=load(browser,args.project,w,h)
    page.evaluate('([w,h])=>garden.setFrameSize(w,h)',[w,h])
    report={}
    for key in args.keys or VIEWS:
        query=VIEWS[key]+'&pause=1'
        item=page.evaluate("""([q,a])=>{
          const p=garden.controller('?'+q),s=p.state;
          p.resize(a);p.prepare();
          garden.draw(s.seconds);
          if(!s.paused)throw Error('Entry was not applied: '+q);
          const gl=garden.renderer.getContext();
          if(gl.isContextLost()||gl.getError())throw Error('WebGL failed');
          return {raw:garden.renderer.domElement.toDataURL().split(',')[1],
            state:p.bookmark(),size:[gl.drawingBufferWidth,gl.drawingBufferHeight],
            triangles:garden.stats.triangles,calls:garden.stats.calls};
        }""",[query,w/h])
        (args.out/(key+'.png')).write_bytes(b64decode(item.pop('raw')))
        report[key]=dict(url='index.html?'+query,**item)
        print(key,item['size'],item['triangles'],flush=True)
    page.close()
    (args.out/'season.json').write_text(json.dumps(report,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('-o','--out',type=Path,required=True)
    p.add_argument('--project',type=Path,default=ROOT/'index.html')
    p.add_argument('--size',default='960x540')
    p.add_argument('--hardware',action='store_true')
    p.add_argument('keys',nargs='*')
    args=p.parse_args()
    args.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        b=launch(pw,not args.hardware,2)
        take(b,args)
        b.close()
