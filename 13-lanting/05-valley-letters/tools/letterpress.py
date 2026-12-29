"""Reprint eight A5 pages from the live film and the seven in-game letters.

Use --work to retain the unaltered 1116 x 720 stills. For a typography
pass on the same build use --reuse with the same working directory.
"""
from pathlib import Path
from base64 import b64encode
import argparse
import json
import subprocess
from tempfile import TemporaryDirectory

from study import ROOT,launch,load,sync_playwright
from film import capture

SHOTS=['source','valley','station','trestle','fold','read','cat','close']
COPY="""
import {notes} from './src/app/letters.js';
import {outline} from './src/app/icons.js';
const reply={title:'写给山谷的回信',date:'7 月 17 日　第一班车',location:'Lauterbrunnen',
    icon:'pencil',color:'#5e7361'};
console.log(JSON.stringify([...notes,reply].map(n=>({...n,path:outline(n.icon)}))));
"""


def press(browser,out,work,reuse):
    notes=json.loads(subprocess.check_output(['node','--input-type=module','-e',COPY],cwd=ROOT))
    if len(notes)!=len(SHOTS):raise ValueError('Check shot list')
    if not reuse:
        game=load(browser)
        game.evaluate('garden.setFrameSize(1116,720)')
        shots=game.evaluate('garden.film.track')
        for key in SHOTS:
            shot=next(s for s in shots if s['id']==key)
            data,_=capture(game,shot['start']+shot['length']*.5)
            (work/(key+'.png')).write_bytes(data)
        game.close()
    page=browser.new_page()
    page.context.set_offline(True)
    page.emulate_media(media='print')
    page.set_content((ROOT/'tools/film/letterpress.html').read_text(encoding='utf8'))
    for i,(key,note) in enumerate(zip(SHOTS,notes),1):
        src=work/(key+'.png')
        if not src.exists():src=next(work.glob('??-'+key+'-0.png'))
        img='data:image/png;base64,'+b64encode(src.read_bytes()).decode()
        page.evaluate('args=>place(args)',[note,i,img])
    spacing=page.evaluate('check()')
    print('Page gaps',spacing)
    out.parent.mkdir(parents=True,exist_ok=True)
    page.pdf(path=out,print_background=True,prefer_css_page_size=True,tagged=True,outline=True)
    page.close()
    assert len(spacing)==8 and all(a>=0 and b>3 and c==0 for a,b,c in spacing), 'Check letterpress margins'
    print(out.name,out.stat().st_size,'bytes')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('-o','--out',type=Path,required=True)
    ap.add_argument('--work',type=Path)
    ap.add_argument('--reuse',action='store_true')
    ap.add_argument('--hardware',action='store_true')
    args=ap.parse_args()
    if args.reuse and not args.work:ap.error('--reuse needs --work')
    with TemporaryDirectory() as tmp, sync_playwright() as pw:
        b=launch(pw,not args.hardware,2)
        work=args.work or Path(tmp)
        work.mkdir(parents=True,exist_ok=True)
        try:press(b,args.out,work,args.reuse)
        finally:b.close()
