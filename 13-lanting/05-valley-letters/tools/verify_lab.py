"""Check offline recipe import, export, scene switches and responsive layout."""
import argparse
import json
from base64 import b64decode
from pathlib import Path

from study import ROOT, launch, sync_playwright


def inspect(browser, src, recipe, out, proofs):
    errors=[]
    page=browser.new_page(viewport=dict(width=1440,height=900),accept_downloads=True)
    page.context.set_offline(True)
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.on('request',lambda req: errors.append(req.url[:180])
            if req.url.startswith(('http:', 'https:')) else None)
    page.set_default_timeout(120000)
    page.set_content(src.read_text(encoding='utf8'),timeout=180000)

    def ready(scene, view=None):
        page.wait_for_function("""([scene,view])=>r.scene===scene&&(!view||r.view===view)&&
          document.getElementById('load').hidden""",arg=[scene,view])
        assert not errors,errors
        print(scene,page.evaluate("r.view"),page.inner_text('#info'),flush=True)
        assert page.evaluate("A && B && A.url.length>1024 && B.url.length>1024")

    def check_pixels(a,b):
        if proofs is None:return
        for var,name in [('A',a),('B',b)]:
            ref=(proofs/(name+'.png')).read_bytes()
            data=b64decode(page.evaluate(var+".url.split(',')[1]"))
            assert data==ref,(var,name,'pixels do not match')

    ready('valley','street')
    assert page.evaluate("changed().join(',')")=='roadValue'
    check_pixels('street','roadValue')
    page.screenshot(path=out/'street.png')
    page.locator('#file').set_input_files(recipe)
    q=json.loads(recipe.read_text(encoding='utf8'))
    ready('valley',q['view'])
    assert page.evaluate('r')==q
    assert page.evaluate('A.url!==B.url')
    check_pixels(q['view'],page.evaluate('changed()[0]'))
    page.screenshot(path=out/'recipe.png')
    with page.expect_download() as download:
        page.click('#save')
    saved=out/'roundtrip.json'
    download.value.save_as(saved)
    assert json.loads(saved.read_text(encoding='utf8'))==q
    for w,h in [(390,844),(320,580),(760,360),(1440,900)]:
        page.set_viewport_size(dict(width=w,height=h))
        assert page.evaluate('document.documentElement.scrollWidth')<=w,(w,h)
        if w==390:page.screenshot(path=out/'phone.png')
    scenes=page.locator('#scene option').evaluate_all('options=>options.map(o=>o.value)')
    assert {'niwa','suimachi','valley'} <= set(scenes),scenes
    for s in [s for s in scenes if s!='valley']+['valley']:
        page.select_option('#scene',s)
        ready(s)
    assert page.evaluate('r')==q
    page.click('#revert')
    ready('valley',q['view'])
    assert page.evaluate('A.url===B.url && !changed().length')
    page.close()
    print('Offline art studio, recipe round trip and',len(scenes),'scene switches OK')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--lab',type=Path,default=ROOT/'lab.html')
    ap.add_argument('--recipe',type=Path,default=ROOT/'docs/checks/meadowHeight.json')
    ap.add_argument('--proofs',type=Path,help='Optional same-browser --all-views output')
    ap.add_argument('-o','--out',type=Path,required=True)
    ap.add_argument('--hardware',action='store_true')
    args=ap.parse_args()
    args.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        b=launch(pw,not args.hardware,2)
        try:inspect(b,args.lab,args.recipe,args.out,args.proofs)
        finally:b.close()
