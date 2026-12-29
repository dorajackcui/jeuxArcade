"""Check the shipped scene in a fully offline browser. Write renders to cwd."""
import argparse
import base64
import json
import os
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--software', action='store_true', help='Use Linux Mesa and system Chromium')
args = parser.parse_args()
options = {}
if args.software:
    options = dict(executable_path=shutil.which('chromium'), args=[
        '--no-sandbox', '--ignore-gpu-blocklist', '--enable-gpu', '--use-gl=angle',
        '--use-angle=gl-egl', '--ozone-platform=headless'],
        env=dict(os.environ, EGL_PLATFORM='surfaceless', LIBGL_ALWAYS_SOFTWARE='1',
                 GALLIUM_DRIVER='llvmpipe', LP_NUM_THREADS='4'))

# Sample a marker vertex and a distant peak of the real meshes.
sample = """([t,width])=>{
    const g=window.post, c=g.renderer.domElement;
    if(c.width!==width){g.cfg.density*=width/c.width; g.resize()}
    g.draw(t,1.98*t);
    const get=(name,findPeak)=>{
        const obj=g.valley.root.getObjectByName(name),p=obj.geometry.attributes.position;
        let i=0;
        if(findPeak) for(let j=1;j<p.count;j++)if(p.getY(j)>p.getY(i))i=j;
        return obj.localToWorld(g.offset.clone().fromBufferAttribute(p,i));
    };
    const xPos=point=>width*(1+point.clone().project(g.camera).x)/2;
    const marker=get('stones0',false),peak=get('ridge-1:-1',true);
    return {
        t, eye:g.camera.position.toArray(), inn:g.convoy.position.x,
        marker:marker.toArray(),peak:peak.toArray(),
        signPX:xPos(marker),peakPX:xPos(peak),innPX:xPos(g.cabin.getWorldPosition(g.offset.clone())),
        gl:g.renderer.getContext().getError(),png:c.toDataURL().split(',')[1]
    }
}"""
with sync_playwright() as p:
    browser = p.chromium.launch(**options)
    page = browser.new_page(viewport=dict(width=1280,height=800))
    page.context.set_offline(True)
    failures = []
    page.on('pageerror', lambda error: failures.append(str(error)))
    page.on('request', lambda request: failures.append(request.url))
    page.on('console', lambda m: failures.append(m.text) if m.type == 'error' else None)
    page.evaluate('window.__STILL__=true')
    page.set_content((root/'index.html').read_text(encoding='utf8'))
    data = {}
    for label,view in [('fixed',5),('follow',0)]:
        page.evaluate('i=>post.view(i,true)', view)
        results = []
        for sec in (0,4,8):
            row = page.evaluate(sample, [1.34+sec,768])
            Path(f'{label}-{sec}.png').write_bytes(base64.b64decode(row.pop('png')))
            results.append(row)
        first,mid,end = results
        assert not any(r['gl'] for r in results)
        assert all(r['marker']==first['marker'] and r['peak']==first['peak'] for r in results)
        assert abs(end['inn']-first['inn']-15.84)<1e-7
        if label=='fixed':
            assert all(r['eye']==first['eye'] and r['signPX']==first['signPX'] and
                       r['peakPX']==first['peakPX'] for r in results)
            assert first['innPX'] < mid['innPX'] < first['signPX'] < end['innPX']
        else:
            assert abs(end['eye'][0]-first['eye'][0]-15.84)<1e-7
            assert first['signPX']-end['signPX'] > 5*(first['peakPX']-end['peakPX']) > 0
        data[label] = results
    hero = page.evaluate(sample, [1.34,960])
    Path('grassland.png').write_bytes(base64.b64decode(hero.pop('png')))
    assert page.evaluate("""()=>{
        const g=post;
        g.draw(240,467);
        const left=!g.valley.root.getObjectByName('stones0');
        g.draw(1.34,2.6532);
        return left && !!g.valley.root.getObjectByName('stones0');
    }""")
    again = page.evaluate(sample, [1.34,960])
    assert again['marker']==hero['marker'] and again['peak']==hero['peak']
    assert not failures,failures
    # Both rows show the same gait phases. The small ticks under each
    # image are the projections of the same vertex in the signpost.
    board = browser.new_page(viewport=dict(width=1464,height=900))
    layout = Path(__file__).with_name('prairie.html').read_text(encoding='utf8')
    for name,rows in data.items():
        cards = []
        for sec,row in zip((0,4,8),rows):
            b64 = base64.b64encode(Path(f'{name}-{sec}.png').read_bytes()).decode()
            pos = row['signPX']*100/768
            cards.append(f'<figure><img src="data:image/png;base64,{b64}">'
                         f'<i style="left:{pos:.3f}%"></i></figure>')
        layout = layout.replace('<!--'+name+'-->', ''.join(cards))
    board.set_content(layout)
    board.locator('main').screenshot(path='passage.png')
    browser.close()
    Path('prairie.json').write_text(json.dumps(data,indent=2))
    for name,rows in data.items():
        print(name,[[round(r[key],2) for key in ['inn','innPX','signPX','peakPX']] for r in rows])
