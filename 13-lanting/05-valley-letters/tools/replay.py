"""Rephotograph marked frames, using the same clock as tools/film.py.
Compare to uncompressed PNGs, before titles, credits or video encoding.
The shipped docs/film folder has frame fingerprints and timing but no
image data. Pass --frames 72,1446 --proofs out to re-draw specific frames.
"""
import argparse
import hashlib
from io import BytesIO
import json
from pathlib import Path
from PIL import Image
import numpy as np
from study import ROOT,load,launch,sync_playwright
from film import capture


def audit(page,folder,album,marks,proofs,keys=None,frames=None):
    if album['board']:raise ValueError('Use a full reel, not a shot list')
    w,h=album['size']
    fps=album['fps']
    page.evaluate('([w,h,q])=>{garden.cfg.detail=q;garden.setFrameSize(w,h)}',[w,h,album['detail']])
    records=[]
    sums=folder/'frames.sha256'
    known={}
    if sums.exists():
        for line in sums.read_text(encoding='utf8').splitlines():
            digest,name=line.split()
            known[name]=digest
    for shot in album['track']:
        a,b=[round(shot[k]*fps) for k in ['start','end']]
        selected=[v for v in frames if a<=v<b] if frames else [
            max(a,min(b-1,round(a+(b-a)*t))) for t in marks]
        if not selected:continue
        for frame in selected:
            name=f'{frame:06d}.png'
            source=folder/name
            if keys is not None:
                # Regenerate the last actual shadow pass, instead of using
                # the unrelated cache left by the previous inspection stop.
                key=keys[frame]
                if not (0<=key<=frame):raise ValueError('Invalid shadow key')
                page.evaluate("""([key,frame,fps])=>{
                    const g=garden;
                    g.invalidateShadow();
                    if(key!==frame)g.film.draw(key/fps);
                }""",[key,frame,fps])
            blob,cost=capture(page,frame/fps)
            if source.exists():
                exact=blob==source.read_bytes()
            elif name in known:
                exact=hashlib.sha256(blob).hexdigest()==known[name]
            else:
                raise FileNotFoundError(f'No reference PNG or fingerprint for {name}')
            if frames and proofs:(proofs/name).write_bytes(blob)
            diff=0
            error=0
            peak=0
            if not exact and not source.exists():
                # A checksum mismatch alone says nothing about visible differences.
                diff=error=peak=None
                if proofs:(proofs/name).write_bytes(blob)
            elif not exact:
                with Image.open(source) as x, Image.open(BytesIO(blob)) as y:
                    delta=np.abs(np.asarray(x.convert('RGB'),dtype=np.int16)-
                                 np.asarray(y.convert('RGB'),dtype=np.int16))
                diff=int(np.count_nonzero(delta.max(axis=-1)))
                error=float(delta.mean())
                peak=int(delta.max())
                if proofs and diff:(proofs/name).write_bytes(blob)
            records.append(dict(shot=shot['id'],frame=frame,exact=exact,pixels=diff,
                                meanAbs=error,peak=peak,shadowFrame=None if keys is None else key,loadedGeometries=cost['geom']))
        print(shot['n'],shot['id'],[r['pixels'] for r in records[-len(selected):]],flush=True)
    return dict(shots=len(set(q['shot'] for q in records)),size=[w,h],frames=len(records),marks=None if frames else marks,
                byteEqual=sum(q['exact'] for q in records),
                pixelEqual=sum(q['pixels']==0 for q in records),
                unknownPixels=sum(q['pixels'] is None for q in records),records=records)


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('reel',type=Path)
    ap.add_argument('--project',type=Path,default=ROOT/'index.html')
    ap.add_argument('--frames',help='Comma-separated absolute frame numbers, zero-based. Saves all selected images under --proofs.')
    ap.add_argument('--at',default='.06,.5,.94')
    ap.add_argument('--proofs',type=Path)
    ap.add_argument('--keys',type=Path,help='Replay the shadow timeline from tools/shadow_keys.py')
    ap.add_argument('--hardware',action='store_true')
    ap.add_argument('-o','--out',type=Path,required=True)
    args=ap.parse_args()
    if args.proofs:args.proofs.mkdir(parents=True,exist_ok=True)
    marks=[float(q) for q in args.at.split(',')]
    assert marks and all(0<=q<=1 for q in marks)
    plan=(args.reel/'reel.json').read_bytes()
    album=json.loads(plan)
    total=round(album['duration']*album['fps'])
    frames=sorted(set(map(int,args.frames.split(',')))) if args.frames else None
    if frames and (frames[0]<0 or frames[-1]>=total):ap.error(f'Choose frame indices 0–{total-1}')
    keys=None
    if args.keys:
        index=json.loads(args.keys.read_text())
        if (index['reel']!=hashlib.sha256(plan).hexdigest() or
            index['build']!=hashlib.sha256(args.project.read_bytes()).hexdigest()):
            raise ValueError('Shadow keys require the same reel and build')
        keys=index['keys']
        if len(keys)!=round(album['duration']*album['fps']):raise ValueError('Incomplete shadow keys')
    with sync_playwright() as pw:
        b=launch(pw,not args.hardware,3)
        try:
            report=audit(load(b,args.project),args.reel,album,marks,args.proofs,keys,frames)
            report['chromium']=b.version
        finally:b.close()
    args.out.parent.mkdir(parents=True,exist_ok=True)
    args.out.write_text(json.dumps(report,indent=2)+'\n')
    print({k:v for k,v in report.items() if k!='records'})
