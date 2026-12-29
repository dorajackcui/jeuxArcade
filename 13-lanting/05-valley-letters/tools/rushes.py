"""Find likely one-frame jumps, dropped frames or exposure flashes in a reel.
Offline review aid, no frame transformations. Within-shot comparisons only.
"""
from pathlib import Path
from statistics import median
import argparse
import json
import numpy as np
from PIL import Image


def inspect(path,shot,fps,size):
    start,end=[round(shot[k]*fps) for k in ('start','end')]
    prev=None
    diff=[]
    for i in range(start,end):
        with Image.open(path/f'{i:06d}.png') as p:
            if p.size!=tuple(size):raise ValueError(f'{i} image size changed')
            a=np.asarray(p)
            if a.shape[2]>3 and a[:,:,3].min()<255:raise ValueError(f'{i} transparency in render')
            y=a[::4,::4,:3].astype('int16')
            y=(y[:,:,0]*22+y[:,:,1]*71+y[:,:,2]*7)//100
        if prev is not None:
            d=np.abs(y-prev)
            diff.append([i,float(np.mean(d)),float(d.mean(axis=0).max()),float((d>=32).mean()),
                          float(abs(y.mean()-prev.mean()))])
        prev=y
    middle=median(x[1] for x in diff)
    worst=max(diff,key=lambda x:x[1])
    flags=[]
    for i,row in enumerate(diff):
        frame,change,column,jump,flash=row
        local=median(x[1] for x in diff[max(0,i-5):i+6])
        if change==0 or change>local*1.78+1 or flash>2.35 or jump>.275:
            flags.append(row)
    return dict(frames=end-start,meanDelta=middle,peak=worst,events=flags)


def check(args):
    reel=json.loads((args.reel/'reel.json').read_text())
    summary={}
    for shot in reel['track']:
        if shot['n']<args.start:continue
        if args.stop is not None and shot['n']>=args.stop:break
        stats=inspect(args.reel,shot,reel['fps'],reel['size'])
        summary[shot['id']]=stats
        print(shot['n'],shot['id'],round(stats['meanDelta'],2),stats['peak'][0],round(stats['peak'][1],2),
              len(stats['events']),'inspect',flush=True)
    args.out.write_text(json.dumps(summary,indent=2))


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('reel',type=Path)
    ap.add_argument('-o','--out',type=Path,required=True)
    ap.add_argument('--start',type=int,default=0)
    ap.add_argument('--stop',type=int)
    check(ap.parse_args())
