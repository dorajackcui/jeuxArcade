"""Repeat native control views of previous Lanting entries for a visual comparison."""
import argparse
from base64 import b64decode
from pathlib import Path
import sys
from study import launch,load,sync_playwright,ROOT

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('-o','--out',type=Path,required=True)
parser.add_argument('--hardware',action='store_true')
parser.add_argument('--skill',type=Path,default=ROOT.parents[1]/'.agents/skills/lanting-art')
args=parser.parse_args()
sys.path.insert(0,str(args.skill/'scripts'))
import art
import measure
art.attach(ROOT.parent/'04-murren')
args.out.mkdir(parents=True,exist_ok=True)
report={}
with sync_playwright() as pw:
    browser=launch(pw,not args.hardware,2)
    for scene,views in [('niwa',['home','shop','hill']),('suimachi',['street','shop']),
                        ('murren',['street','shop','eye','church'])]:
        file=art.ROOT/art.P['scenes'][scene]['folder']/'index.html'
        frozen=art.ASSETS/'frozen'/(scene+'.html')
        if scene in art.BUILTIN and frozen.is_file():file=frozen
        page=load(browser,file)
        page.evaluate(art.CAPTURE+'\nwindow.take=capture;void 0')
        for view in views:
            q=art.fresh(scene,view)
            page.set_viewport_size(dict(zip(('width','height'),q['size'])))
            data=page.evaluate('(q)=>window.take(garden,q,q.baseline)',q)
            name=scene+'-'+view
            out=args.out/(name+'.png')
            out.write_bytes(b64decode(data['url'].split(',')[1]))
            report[name]=dict(art=q,metrics=measure.analyze(out,q['roi']))
            print(name,q['size'],round(report[name]['metrics']['full']['y50'],2),flush=True)
        page.close()
    browser.close()
art.save(args.out/'sources.json',report)
