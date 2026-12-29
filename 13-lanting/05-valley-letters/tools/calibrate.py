"""Exercise every art control in the existing lanting-art A/B harness.
The only inputs are the frozen, built project, real camera records and
the skill profile. No image files are used by the game.
"""
import argparse
from base64 import b64decode
from pathlib import Path
import sys
import time
from study import launch, load, sync_playwright, ROOT

# A useful test looks at a subject on which the parameter has leverage.
# The marks are fixed BEFORE taking the two photographs.
TRIALS={
    'street':dict(treeScale=.78,leafDetail=.15,roadValue=.75,aperture=.25),
    'shop':dict(eaveDepth=1.27,lampGain=1.5,bloomGain=.05),
    'eye':dict(chromaGain=.64,toneSteps=15),
    'cover':dict(crownScale=.72,sun=.82,grainGain=.15),
    'heifer':dict(meadowHeight=.65,foliageValue=.75),
    'base':dict(flow=.24),
    'swing':dict(wind=.17),
}


def develop(page,shot,side):
    data=page.evaluate('([r,v])=>window.take(window.garden,r,r[v])',[shot,side])
    return b64decode(data['url'].split(',')[1]),data['triangles']


def compare_all(browser,path,baseline=False):
    import art
    import measure
    marks=art.P['scenes']['valley']['views']
    assert set(art.params('valley'))=={name for a in TRIALS.values() for name in a}
    page=load(browser)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    page.evaluate(art.CAPTURE+'\nwindow.take=capture;void 0')
    summary={}
    start=time.monotonic()
    build=art.revision('valley')
    for view in (marks if baseline else TRIALS):
        shot=art.fresh('valley',view)
        before,faces=develop(page,shot,'baseline')
        first=path/(view+'.png')
        first.write_bytes(before)
        for name,value in TRIALS.get(view,{}).items():
            q={**shot,'candidate':{**shot['baseline'],name:value}}
            art.validate(q)
            art.save(path/(name+'.json'),q)
            after,other=develop(page,q,'candidate')
            second=path/(name+'.png')
            second.write_bytes(after)
            restored,count=develop(page,q,'baseline')
            refresh=restored==before
            if not refresh:(path/(name+'-restored.png')).write_bytes(restored)
            changed=before!=after
            print(view,name,'changed',changed,'restored',refresh,
                  round(time.monotonic()-start,2),flush=True)
            summary[name]=dict(view=view,changed=changed,resetVerified=refresh,
                               faces=[faces,other,count],values=[shot['baseline'][name],value],
                               **measure.compare(first,second,q['roi']))
        page.evaluate('()=>window.garden.renderer.getContext().finish()')
    body=dict(build=build,chromium=browser.version,
              matching=sum(v['resetVerified'] for v in summary.values()),
              effective=sum(v['changed'] for v in summary.values()),summary=summary,errors=errors)
    art.save(path/'report.json',body)
    page.close()
    assert not errors and body['matching']==body['effective']==len(summary),str(errors[:2])


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--skill',type=Path,default=ROOT.parents[1]/'.agents/skills/lanting-art')
    parser.add_argument('--hardware',action='store_true')
    parser.add_argument('--all-views',action='store_true',help='save a baseline for each marked stop')
    parser.add_argument('-o','--out',required=True,type=Path)
    args=parser.parse_args()
    sys.path.insert(0,str(args.skill/'scripts'))
    import art
    art.attach(ROOT)
    args.out.mkdir(parents=True,exist_ok=False)
    with sync_playwright() as pw:
        browser=launch(pw,not args.hardware,3)
        compare_all(browser,args.out,args.all_views)
        browser.close()
