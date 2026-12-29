"""Smoke-test the contact sheet and its embedded WebGL scene, offline."""
from pathlib import Path
import argparse
from study import launch,sync_playwright,ROOT


def check(b,src,out):
    page=b.new_page(viewport=dict(width=1380,height=880),reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:print(m.type,m.text[:160],flush=True) if m.type=='error' else None)
    page.context.set_offline(True)
    page.set_default_timeout(125000)
    book=src.read_text(encoding='utf8')
    # Split the local payload to avoid a single enormous DevTools string.
    page.evaluate("window.payload=''")
    for i in range(0,len(book),1024*1024):
        page.evaluate('s=>{window.payload+=s}',book[i:i+1024*1024])
    page.evaluate("()=>{const b=window.payload;document.open();document.write(b);document.close()}")
    print('loaded',errors,flush=True)
    page.wait_for_function("document.images.length===53&&[...document.images].every(x=>x.naturalWidth===480)")
    for w,h in [(1380,880),(390,844),(320,650),(1024,640)]:
        page.set_viewport_size(dict(width=w,height=h))
        assert page.evaluate('document.body.scrollWidth')<=w
        page.screenshot(path=out/f'list{w}.png')
    print('53 pictures, desktop and phone',flush=True)
    page.locator('.shot').nth(28).click()
    page.wait_for_function("game?.ui&&document.getElementById('wait').hidden&&frame.contentDocument.getElementById('loading').hidden")
    def ready():
        page.wait_for_function('game?.player?.state.paused && !game.player.state.dirty')
        assert not errors,errors
        print(page.evaluate("[chosen, game.player.state.shot.id, game.player.state.elapsed, game.player.state.paused]"),flush=True)
    ready()
    assert page.evaluate("game.player.state.shot.id==='meeting'")
    page.screenshot(path=out/'meeting.png')
    page.click('#next');ready()
    assert page.evaluate("game.player.state.shot.id==='fold'")
    page.fill('#number','72')
    page.press('#number','Enter');ready()
    assert page.evaluate("game.player.state.elapsed===3 && game.player.state.shot.id==='source'")
    page.click('#roll')
    page.wait_for_function('game.player.state.elapsed>3.05')
    page.click('#roll');ready()
    page.click('#back')
    page.set_viewport_size(dict(width=390,height=844))
    page.locator('.shot').nth(50).click();ready()
    assert page.evaluate("game.player.state.shot.id==='cat'")
    assert page.evaluate("document.querySelector('#bar').scrollWidth")<=390
    page.screenshot(path=out/'cat.png')
    page.mouse.move(171,501);page.mouse.down();page.mouse.move(221,511,steps=3);page.mouse.up()
    page.wait_for_function("game.player.state.mode!=='film'")
    page.click('#back')
    assert not errors,errors
    print('Timing, pause, resume, return and free camera OK')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--book',type=Path,default=ROOT/'shots.html')
    ap.add_argument('-o','--out',type=Path,required=True)
    ap.add_argument('--hardware',action='store_true')
    a=ap.parse_args()
    a.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        b=launch(pw,not a.hardware,3)
        try:check(b,a.book,a.out)
        finally:b.close()
