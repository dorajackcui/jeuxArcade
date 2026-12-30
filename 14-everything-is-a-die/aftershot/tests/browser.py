"""Local browser integration test. Re-enter a complete run through the actual controls.
No application globals, no state injection. Playwright Python with a Chromium binary.
"""
import json, os, contextlib, functools, shutil, http.server, threading, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
class FileHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

@contextlib.contextmanager
def launch(gl, size=(1280,800)):
    with sync_playwright() as pw:
        from urllib.parse import quote
        path=Path(os.environ.get('DE_HTML') or (ROOT/'index.html')).resolve()
        server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(FileHandler,directory=str(path.parent)))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        args=['--disable-dev-shm-usage']
        args+=['--enable-unsafe-swiftshader','--use-angle=swiftshader'] if gl else ['--disable-webgl']
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=args)
        page=browser.new_page(viewport={'width':size[0],'height':size[1]},locale='zh-CN')
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('console',lambda m: errors.append(m.text[:350]) if m.type=='error' else None)
        page.set_default_timeout(30000)
        page.goto(f'http://127.0.0.1:{server.server_port}/'+quote(path.name))
        try:
            page.wait_for_selector('[data-a=roll]',state='attached'); page.evaluate('document.fonts.ready'); page.context.set_offline(True)
            yield page
        finally:
            if errors: print('App errors',errors,flush=True)
            browser.close()
            server.shutdown()
        assert not errors

def click(page,k):
    scope=page.locator('dialog') if page.locator('dialog[open]').count() else page
    b=scope.locator('[data-a="'+k+'"]').first
    assert b.count(), (k,'button missing',scope.locator('body').count())
    assert b.is_enabled(), ('disabled',k)
    b.click(timeout=16000)
    page.wait_for_function("!document.body.classList.contains('busy')")

def lab(page,k):
    page.locator('[data-lab="'+k+'"]').first.click(timeout=16000)
def settled(page):
    page.wait_for_function("!document.querySelector('.busy')")
def layout(page):
    r=page.evaluate("""()=>{
     const inside=(el)=>el.getBoundingClientRect()
     const t=document.querySelector('.match').getBoundingClientRect().bottom
     let bad=[]
     for (const k of ['.rack','.card-rack']) if(inside(document.querySelector(k)).bottom>t+1)bad.push(k)
     for (const k of ['.control','.offer','.control .push-bottom','.rack','.right','.left','.scorebox','#table-foot']){
       for(const el of document.querySelectorAll(k)) if(el.scrollHeight>el.clientHeight+3||el.scrollWidth>el.clientWidth+3)bad.push([k,el.scrollHeight-el.clientHeight,el.scrollWidth-el.clientWidth])
     }
     for (const el of document.querySelectorAll('#game .primary,#market .offer,.cslot:not(.empty),.hand-card')){
      const {x,y,width:w,height:h}=inside(el)
      if(x<0||y<0||x+w>innerWidth+1||y+h>innerHeight+2)bad.push([el.dataset.a,x,y,w,h])
     }
     return bad
    }""")
    assert not r, r

def start(page,seed):
    click(page,'options')
    page.locator('#newseed').fill(str(seed))
    click(page,'manual')
    if page.locator('[data-a=yes]').count(): click(page,'yes')

def skip(page):
    for _ in range(4):
        if '瞬时' in page.locator('[data-a=speed]').inner_text():return
        click(page,'speed')
    raise AssertionError('speed')

def download(page,k='save'):
    with page.expect_download() as info:
        click(page,k)
    return json.loads(info.value.path().read_text())

def selections(page,ids):
    actual=page.locator('.handbar .hand-card.chosen').evaluate_all("""a=>a.sort((x,y)=>+x.querySelector('.index').textContent-y.querySelector('.index').textContent).map(x=>+x.dataset.uid)""")
    if actual==ids:return
    if actual:click(page,'clear')
    for i in ids:click(page,'pick-'+str(i))
def act(page,a):
    kind=a[0]
    if kind=='roll':
        selections(page,a[1]); click(page,'roll')
    elif kind=='card':
        if len(a)>2:selections(page,a[2])
        click(page,'card-'+str(a[1]))
        click(page,'use-'+str(a[1]))
    elif kind=='cue':
        click(page,'aim')
        layout(page)
        click(page,'cue')
    elif kind=='pay':
        click(page,'bank' if a[1] else 'pay')
    elif kind in ('buy','take'):
        if a[1]<0:click(page,'skip')
        else:
            click(page,kind+'-'+str(a[1]))
            if page.locator('dialog[open]').count():
                click(page,'swap-'+kind+'-'+str(a[1])+'-'+str(a[2]))
    elif kind=='cut':
        click(page,'cut');click(page,'cut-'+str(a[1])); click(page,'yes')
    else:click(page,kind)

def cap(p,name):
    root=os.environ.get('SNAP')
    if not root:return
    p.mouse.move(2,2);p.wait_for_timeout(230)
    p.screenshot(path=str(Path(root)/(name+'.png')))

def check_run(seed=830005,size=(1280,720),gl=False):
    data=json.loads((ROOT/'research/samples'/f'{seed}.json').read_text())
    with launch(gl,size) as p:
        start(p,seed);skip(p)
        assert p.locator('#board.flat').count()==int(not gl)
        layout(p)
        try:
            for i,a in enumerate(data['decisions']):
                act(p,a)
                if a[0] in ('pay','roll','buy','take','cue','next'):layout(p)
                if i in (2,23,65,100,133,134,135):cap(p,'game-'+str(i))
                if i%25==0:print('UI',seed,i,a[0],flush=True)
                if a[0]=='pay':
                    expected=next(x for x in data['ledger'] if x.get('move')==i)
                    assert int(p.locator('#score .smallfig').inner_text().replace(',',''))==sum(x['points'] for x in data['ledger'] if x['kind']=='score' and x['move']<=i),(i,expected['points'])
            cap(p,'finish')
            r=download(p)
            assert (r['phase'],r['total'])==(data['phase'],data['total'])
            for i,(a,b) in enumerate(zip(r['ledger'],data['ledger'])):
                # The browser independently re-aims using its own atan2. Limit
                # tolerance to the numeric input angle, not to physics or scores.
                if a.get("strike") and b.get("strike"):
                    assert abs(a["strike"]["angle"]-b["strike"]["angle"])<1e-12
                    b["strike"]["angle"]=a["strike"]["angle"]
                assert a==b,(i,a,b)
            assert len(r['ledger'])==len(data['ledger'])
            click(p,'history')
            past='past-135' if seed==830005 else 'past-'+str(next(x for x in data['ledger'] if x['kind']=='score')['move'])
            row=p.locator(f'dialog [data-a="{past}"]')
            if not row.is_visible(): row.locator('xpath=ancestor::details[1]').locator('summary').click()
            click(p,past)
            assert p.locator('.receipt').count()
            click(p,'close')
            click(p,'fresh')
            p.locator('#file').set_input_files(dict(name='ui.json',buffer=json.dumps(r).encode(),mimeType='application/json'))
            p.wait_for_selector('.gameover')
            assert int(p.locator('#score .smallfig').inner_text().replace(',',''))==data['total']
            print('export verified and imported',seed,r['phase'],r['total'],len(r['ledger']),flush=True)
        except Exception:
            print('failed action',i,a,flush=True)
            cap(p,'browser-fail')
            raise
if __name__=='__main__':
    check_run(int(sys.argv[1]) if len(sys.argv)>1 else 830005,tuple(map(int,sys.argv[2].split('x'))) if len(sys.argv)>2 else (1280,720),'gl' in sys.argv)

