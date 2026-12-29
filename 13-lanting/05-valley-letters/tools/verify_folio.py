"""Compare the linked and embedded art books. Exercise both compact and wide layouts."""
from base64 import b64decode
import json
from pathlib import Path
import argparse
import struct
from study import ROOT, launch, sync_playwright

SIZES=[(1280,800,0),(390,844,3),(1280,730,4),(320,580,2),(760,360,1),(1680,1050,12)]


def contents(s):
    pages,rest=s.split('const sheets=',1)[1].split(', library=',1)
    # The embedded table ends before the other JavaScript variables.
    photos=rest.split(';\nconst $=',1)[0]
    return json.loads(pages),json.loads(photos)


def compare(linked,standalone):
    order,offline=contents(standalone)
    ref,links=contents(linked.read_text(encoding='utf8'))
    assert ref==order and links.keys()==offline.keys()
    for key,photo in links.items():
        source=photo.pop('src')
        data=offline[key].pop('src')
        assert data.startswith('data:image/png;base64,')
        raw=(linked.parent/source).read_bytes()
        assert raw==b64decode(data.partition(',')[2]),key
        assert struct.unpack('>II',raw[16:24])==(photo['w'],photo['h']),key
        assert photo==offline[key],key
    print('Matching sheets',len(order),'original frames',len(links),flush=True)


def verify(browser,book,out):
    errors=[]
    page=browser.new_page(viewport=dict(width=1280,height=800))
    page.context.set_offline(True)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(book,timeout=210000)
    def step(n):
        page.evaluate('n=>go(n)',n)
        page.wait_for_function("""['earlier','later'].every(k=>{
          const node=document.getElementById(k);
          return node.complete && node.naturalWidth===+node.getAttribute('width')
            && node.naturalHeight===+node.getAttribute('height')
        })""")
    count=page.evaluate('sheets.length')
    for i,(width,height,n) in enumerate(SIZES):
        page.set_viewport_size(dict(width=width,height=height))
        step(n)
        if i==0:
            box=page.locator('#pos').bounding_box()
            page.mouse.click(box['x']+box['width']*.63,box['y']+box['height']*.4)
            assert 605<int(page.input_value('#pos'))<650
        print(width,height,page.inner_text('#title'),flush=True)
        if out:page.screenshot(path=out/f'folio-{i}.png')
        for k in range(count):
            step(k)
            assert page.evaluate('document.body.scrollWidth')<=width,(width,k)
            for mode,expected in [('A',[True,False]),('B',[False,True]),('pair',[True,True])]:
                page.evaluate('mode=>show(mode)',mode)
                assert [page.locator(x).is_visible() for x in ('#earlier','#later')]==expected
            can_slide=page.evaluate('compatible')
            page.evaluate("show('wipe')")
            assert page.locator('#pos').is_visible()==can_slide
    page.close()
    assert not errors,errors
    print(len(SIZES)*count,'page and viewport combinations checked')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('book',type=Path,help='Self-contained output from folio.py')
    ap.add_argument('--linked',type=Path,default=ROOT/'compare.html')
    ap.add_argument('-o','--out',type=Path)
    ap.add_argument('--hardware',action='store_true')
    args=ap.parse_args()
    text=args.book.read_text(encoding='utf8')
    compare(args.linked,text)
    if args.out:args.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        b=launch(pw,not args.hardware,2)
        try:verify(b,text,args.out)
        finally:b.close()
