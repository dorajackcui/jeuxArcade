"""Render a gallery, inspection frames, or a live 3D journey through the same API.

Example: python tools/film.py -o proofs --board --size 640x360 --at .05,.5,.95
         python tools/film.py -o frames --fps 24 --size 960x540
A shot can be redrawn by name without replaying earlier shots.
"""
import argparse
import json
import time
from pathlib import Path
from base64 import b64decode
from study import ROOT, launch, load, sync_playwright


def capture(page, t):
    data = page.evaluate("""sec=>{
      const g=garden,gl=g.renderer.getContext(),c=g.renderer.domElement;
      const start=performance.now();
      const q=g.film.draw(sec);
      const ready=performance.now();
      if(gl.isContextLost()||gl.getError())throw new Error('WebGL failure in '+q.shot.id+' '+sec);
      const raw=c.toDataURL().split(',')[1];
      const after=performance.now();
      return {raw,setup:Math.round(ready-start),ms:Math.round(after-start),
        sec,phase:q.phase,clock:q.clock,view:q.view,calls:g.stats.calls,triangles:g.stats.triangles,
        geom:g.stats.geometries};
    }""",t)
    return b64decode(data.pop('raw')),data


def capture_set(browser, args):
    start = time.monotonic()
    page=load(browser,args.project)
    w,h=map(int,args.size.split('x'))
    album=page.evaluate("""([w,h,q])=>{
      const g=window.garden;
      g.setFrameSize(w,h);g.cfg.detail=q;
      return {duration:g.film.duration,chapters:g.film.chapters,track:g.film.track};
    }""",[w,h,args.detail])
    print(len(album['track']), 'shots',album['duration'],'s. Loaded',round(time.monotonic()-start,2),flush=True)
    album.update(size=[w,h],detail=args.detail,board=args.board,fps=args.fps,at=args.at if args.board else None)
    plan=args.out/'reel.json'
    if args.resume and plan.exists() and album!=json.loads(plan.read_text(encoding='utf8')):
        raise SystemExit('Cannot resume a different shot list, frame size or rate in this directory')
    plan.write_text(json.dumps(album,indent=2,ensure_ascii=False),encoding='utf8')
    total=count=0
    wanted=args.only.split(',') if args.only else []
    if set(wanted)-{key for s in album['track'] for key in [s['id'],str(s['n'])]}:
        raise SystemExit('Unrecognized shot in '+args.only)
    for s in album['track']:
        k,name=s['n'],s['id']
        if wanted and name not in wanted and str(k) not in wanted:continue
        if args.board:
            sequence=[(s['start']+s['length']*u,f'{k:02d}-{name}-{i}') for i,u in enumerate(map(float,args.at.split(',')))]
        else:
            a,b=[round(s[tag]*args.fps) for tag in ('start','end')]
            sequence=[(i/args.fps,f'{i:06d}') for i in range(a,b)]
        t0 = time.monotonic()
        records=[]
        metrics=args.out/f'cost-{k:02d}.json'
        for sec,file in sequence:
            item=args.out/(file+'.png')
            if args.resume and item.exists() and item.stat().st_size:continue
            blob,data=capture(page,sec)
            tmp=item.with_suffix('.temp')
            tmp.write_bytes(blob)
            tmp.replace(item)
            records.append(dict(data,name=file))
            total+=data['ms']
            count+=1
        elapsed=time.monotonic()-t0
        if records:
            print(f"{k:02d} {name:14} {len(records):3} in {elapsed:5.1f}s ({elapsed*1000/len(records):.0f} ms/f), {count} in {time.monotonic()-start:.1f}s",flush=True)
            if args.resume and metrics.exists():
                by_name={r['name']:r for r in json.loads(metrics.read_text())+records}
                records=sorted(by_name.values(),key=lambda r:r['sec'])
            metrics.write_text(json.dumps(records))
    page.close()
    print('Finished',count,'frames. Mean draw + readback',round(total/max(count,1)),'ms.',flush=True)


def arguments():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('-o','--out',type=Path,required=True)
    p.add_argument('--project',type=Path,default=ROOT/'index.html')
    p.add_argument('--board',action='store_true')
    p.add_argument('--fps',type=int,default=24)
    p.add_argument('--at',default='.5')
    p.add_argument('--size',default='960x540')
    p.add_argument('--detail',type=float,default=1.)
    p.add_argument('--only',help='Comma-separated shot names or indices')
    p.add_argument('--resume',action='store_true')
    p.add_argument('--hardware',action='store_true')
    p.add_argument('--threads',type=int,default=4)
    return p


if __name__=='__main__':
    args=arguments().parse_args()
    if not 1<=args.fps<=240:raise SystemExit('Frame rate must be 1 to 240')
    if args.board and not all(0<=float(u)<1 for u in args.at.split(',')):
        raise SystemExit('Sample times must be fractions of the shot, 0 <= u < 1')
    args.out.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as play:
        browser=launch(play,not args.hardware,args.threads)
        try:
            capture_set(browser,args)
        finally:
            browser.close()
