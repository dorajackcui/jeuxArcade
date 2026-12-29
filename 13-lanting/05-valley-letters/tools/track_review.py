"""Check every decoded cut-free frame against the orthographic camera log.

In orthographic projection fixed geometry at any depth moves by the same
screen displacement. Compare the previous frame at that displacement to
flag discontinuities. This analysis never rewrites a picture.
"""
from pathlib import Path
import argparse
import json
import math
import subprocess
import numpy as np


def shifts(a,b,height):
    x,y,z=[b[k]-a[k] for k in 'xyz']
    h=height/b['span']
    t=math.radians(b['yaw'])
    e=math.radians(b['alt'])
    u=x*math.cos(t)-z*math.sin(t)
    v=y*math.cos(e)-(x*math.sin(t)+z*math.cos(t))*math.sin(e)
    return h*u,-h*v


def check(folder,path,first,last):
    plan=json.loads((folder/'plan.json').read_text())
    w,h=plan['width'],plan['height']
    fps=plan['fps']
    n=round(fps*plan['duration'])
    step=plan['seconds']*fps
    lo,hi=first*step,min(last*step,n)
    k0=first
    end=math.ceil(hi/step)
    if lo<0 or hi-lo<2:raise ValueError('invalid batch range')
    times=[]
    for k in range(k0,end):
        rows=json.loads((folder/f'p{k:03d}.json').read_text())
        assert len(rows)==min(step,n-step*k)
        times.extend(rows)
    assert [r['frame'] for r in times]==list(range(lo,hi))
    for row in times:
        assert abs(row['sec']*fps-row['frame'])<1e-5
        assert all(row['view'][key]==plan['lens'][key] for key in ['span','alt','yaw','lens','focus'])
    assert len(set(r['sha256'] for r in times))==len(times)
    if path:
        probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0',
            '-show_entries','stream=width,height,nb_frames,duration,r_frame_rate:packet=pts_time',
            '-of','json',path]))
        stream=probe['streams'][0]
        assert (stream['width'],stream['height'],int(stream['nb_frames']))==(w,h,n)
        # H.264 B-frames arrive in decode order. Each video sample here
        # contains one image. Check its presentation time before decoding.
        pts=sorted(float(row['pts_time']) for row in probe['packets'])
        assert len(pts)==n
        assert max(abs(t-i/fps) for i,t in enumerate(pts))<.00001
        source=['-i',path]
        if lo or hi<n:source+=['-ss',str(lo/fps),'-frames:v',str(hi-lo)]
    else:
        lst=folder/f'inspect-{first}-{last}.txt'
        lst.write_text(''.join(f"file 'p{k:03d}.mp4'\n" for k in range(k0,end)))
        source=['-f','concat','-safe','0','-i',lst]
    cmd=['ffmpeg','-hide_banner','-v','error','-xerror','-threads','2','-filter_threads','1','-nostdin',*source,
         '-map','0:v:0','-vf','extractplanes=y','-pix_fmt','gray','-fps_mode','passthrough','-f','rawvideo','-']
    if path:cmd+=['-map','0:a:0','-f','null','-']
    previous=None
    metrics=[]
    with subprocess.Popen(cmd,stdout=subprocess.PIPE) as child:
        for i,row in enumerate(times):
            buf=child.stdout.read(w*h)
            assert len(buf)==w*h
            image=np.frombuffer(buf,dtype='uint8').reshape((h,w))
            if previous is not None:
                dx,dy=shifts(times[i-1]['view'],row['view'],h)
                mag=math.hypot(dx,dy)
                assert mag<7.1*h/540
                assert row['phase']>times[i-1]['phase']
                offx,offy=round(dx),round(dy)
                # Crop the exposed margin and measure corresponding points
                # on a regular sampling grid. Pixel ties round to nearest.
                a=image[12:h-12:3,12:w-12:3]
                old=previous[12+offy:h-12+offy:3,12+offx:w-12+offx:3]
                delta=np.abs(a.astype('int16')-old)
                base=previous[12:h-12:3,12:w-12:3]
                raw=np.abs(a.astype('int16')-base)
                metrics.append([row['frame'],mag,abs(float(a.mean())-float(base.mean())),
                        float(delta.mean()),float((delta>=32).mean()),float(raw.mean())])
            previous=image
        assert not child.stdout.read(1)
    assert child.returncode==0
    numbers=np.array(metrics)
    events=[]
    for j,(frame,mag,light,mean,change,raw) in enumerate(metrics):
        window=numbers[max(0,j-6):j+7]
        if light>2 or change>.045 or mean>1.85*np.median(window[:,3])+1.1 or raw==0:
            events.append({'frame':frame,'time':frame/fps,'compensated':mean,'fraction':change,
                           'luminance':light,'raw':raw})
    peak=lambda i:{'frame':int(numbers[numbers[:,i].argmax(),0]),'value':float(numbers[:,i].max())}
    return {'samples':len(times),'frames':[lo,hi-1],'fps':fps,
        'view':{key:plan['lens'][key] for key in ['span','alt','yaw','lens','focus']},
        'distinct':True,'maxMotionPixels':peak(1),'maxBrightnessChange':peak(2),
        'maxDifferenceAfterMotion':peak(3),'maxFractionAbove32':peak(4),
        'strongestChanges':sorted(metrics,key=lambda m:m[4],reverse=True)[:12],
        'toInspect':events}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('frames',type=Path)
    p.add_argument('--video',type=Path)
    p.add_argument('-o',type=Path,required=True)
    p.add_argument('--begin',type=int,default=0)
    p.add_argument('--end',type=int,default=99999)
    opts=p.parse_args()
    q=check(opts.frames,opts.video,opts.begin,opts.end)
    opts.o.write_text(json.dumps(q,indent=2))
    print({k:v for k,v in q.items() if k not in ['toInspect','strongestChanges']})
    print(len(q['toInspect']),'flags',q['toInspect'][:3])
