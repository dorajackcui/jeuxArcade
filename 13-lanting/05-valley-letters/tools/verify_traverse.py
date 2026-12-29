"""Offline camera and hand-off tests for the travelling edition."""
from pathlib import Path
import argparse
from study import launch, ROOT, sync_playwright


def verify(browser, path, out):
    errors=[]
    pg=browser.new_page(viewport=dict(width=1280,height=720),reduced_motion='reduce',has_touch=True)
    pg.on('pageerror',lambda ex:errors.append(str(ex)))
    pg.on('request',lambda r:errors.append(r.url[:160]) if r.url.startswith(('http:','https:')) else None)
    pg.context.set_offline(True)
    pg.set_default_timeout(145000)
    pg.set_content(path.read_text(encoding='utf8'))
    js=pg.evaluate
    wait=pg.wait_for_function
    wait("window.garden?.ui && document.getElementById('loading').hidden&&!garden.player.state.dirty")
    js('window.G=garden;window.P=G.player;window.S=P.state;window.C=P.camera;window.U=G.ui')
    def shot(name,in_film=True):
        wait('!S.dirty&&!U.busy')
        print(name,js('[S.mode,S.elapsed,S.chapter,S.paused,S.place,C.x,C.y,C.z,C.span,C.alt,C.yaw]'),flush=True)
        if in_film:
            assert js("S.mode==='film'&&C.span===161&&C.alt===31&&C.yaw===43&&C.lens===0")
        assert js("!G.renderer.getContext().isContextLost()&&document.body.scrollWidth<=innerWidth")
        if out:pg.screenshot(path=out/(name+'.png'))
        assert not errors,errors
    key=pg.keyboard.press
    shot('start')
    assert js("S.elapsed===0 && S.paused")
    key('Space')
    wait('S.elapsed>.15')
    key('Space')
    wait('S.paused')
    shot('paused')
    def jump(sec):
        js("""sec=>{const slider=document.getElementById('scrub');
            slider.value=Math.round(10000*sec/G.film.duration);
            slider.dispatchEvent(new Event('input',{bubbles:true}));}""",sec)
        wait('!S.dirty')
        assert abs(js('S.elapsed')-sec)<.012
    jump(42)
    shot('rope')
    pg.locator('#speed').click()
    pg.locator('button[data-act=rate][data-id="0.5"]').click()
    assert js('S.rate===.5')
    if js('!!U.panel'):key('Escape')
    pg.locator('#announce').click()
    assert pg.locator('button[data-act=chapter]').count()==8
    shot('menu')
    pg.locator('button[data-act=chapter][data-id="4"]').click()
    js('P.pause(true)')
    shot('crossing')
    assert js('S.chapter===4&&S.rate===.5')
    jump(131.5)
    key('h')
    shot('meeting')
    p=js("S.elapsed")
    key('h')
    pg.mouse.move(600,350)
    pg.mouse.down(button='right')
    pg.mouse.move(682,366)
    pg.mouse.up(button='right')
    wait('S.mode==="free"')
    assert js('!C.lens&&C.span===161&&C.alt===31&&C.yaw===43')
    shot('manual',False)
    key('f')
    wait('S.mode==="film"')
    js('P.pause(true)')
    assert p<=js('S.elapsed')<p+3 and js('S.rate===.5')
    shot('resume')
    pg.set_viewport_size(dict(width=390,height=844))
    wait('S.aspect<.5')
    jump(193)
    shot('portrait')
    pg.set_viewport_size(dict(width=1280,height=720))
    wait('S.aspect>1')
    jump(215.92)
    key('Space')
    wait('S.mode==="free"')
    js('P.pause(true)')
    assert js("S.place===7&&Object.keys(G.frames.twin).every(k=>Math.abs(G.frames.twin[k]-C[k])<1e-7)")
    shot('end',False)
    key('f')
    wait('S.mode==="film"')
    assert js('S.elapsed<5')
    print('Lock, scrubbing, navigation, speed, hand-off, resize, arrival and replay OK',flush=True)
    pg.close()


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--project',type=Path,default=ROOT/'traverse.html')
    ap.add_argument('-o','--out',type=Path)
    a=ap.parse_args()
    if a.out:a.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as play:
        br=launch(play,True,2)
        try:verify(br,a.project,a.out)
        finally:br.close()
