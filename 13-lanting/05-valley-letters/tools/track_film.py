"""Render the uninterrupted camera in small, independently verifiable batches.

Timeline is in global frames, including across file boundaries. Every video
sample is one fresh GL draw. No frame interpolation, crossfades or edits.
"""
from pathlib import Path
from study import ROOT, load, launch, sync_playwright
from film import capture
import hashlib, subprocess as sp, argparse, json, time


def count(p):
    return int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0',
        '-show_entries','stream=nb_frames','-of','csv=p=0',p]))


def run(browser,opt):
    out=opt.out
    out.mkdir(exist_ok=True,parents=True)
    shots=out/'stills'
    shots.mkdir(exist_ok=True)
    w,h=map(int,opt.size.split('x'))
    fps=opt.fps
    p=load(browser,opt.project)
    story=p.evaluate("""([w,h])=>{
      const g=garden;g.setFrameSize(w,h);
      if (!g.film.continuous)throw Error('Please build with --traverse');
      return {duration:g.film.duration,track:g.film.track,lens:g.frames.twin}
    }""",[w,h])
    story.update(width=w,height=h,fps=fps,seconds=opt.seconds,
                 build=hashlib.sha256(opt.project.read_bytes()).hexdigest())
    meta=out/'plan.json'
    if meta.exists() and json.loads(meta.read_text())!=story:
        raise ValueError('Different project or encoding settings in destination')
    meta.write_text(json.dumps(story,indent=2,ensure_ascii=False))
    first=time.monotonic()
    done=0
    length=round(story['duration']*fps)
    step=opt.seconds*fps
    print('Frame count',length,'in',story['duration'],'seconds.',flush=True)
    for k,i in enumerate(range(0,length,step)):
        if k<opt.begin or k>=opt.end:continue
        stop=min(length,i+step)
        video=out/f'p{k:03d}.mp4'
        info=video.with_suffix('.json')
        if video.exists() and info.exists() and count(video)==stop-i:continue
        tmp=video.with_suffix('.writing.mp4')
        cmd=['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y',
            '-filter_threads','1','-threads','1','-f','image2pipe','-framerate',str(fps),
            '-c:v','png','-i','pipe:0','-an','-vf','scale=iw:ih:out_color_matrix=bt709,format=yuv420p,setsar=1',
            '-c:v','libx264','-threads','2','-preset','veryfast','-crf','14','-g',str(fps*2),
            '-video_track_timescale',str(fps*1000),'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp]
        records=[]
        with sp.Popen(cmd,stdin=sp.PIPE) as enc:
            for frame in range(i,stop):
                data,log=capture(p,frame/fps)
                if any(log['view'][field]!=story['lens'][field] for field in ('span','yaw','alt','lens')):
                    raise RuntimeError('Camera changed at '+str(frame))
                log['frame']=frame
                log['sha256']=hashlib.sha256(data).hexdigest()
                records.append(log)
                if frame%fps==0 or frame==length-1:(shots/f'{frame:05d}.png').write_bytes(data)
                enc.stdin.write(data)
                done+=1
                if done%48==0 or done in (1,6,16):
                    sec=time.monotonic()-first
                    print('frame',frame+1,round((frame+1)/fps,2),'s',
                          round(sec/done,3),'s/frame',log['triangles'],'triangles',log['ms'],'ms',flush=True)
        if enc.returncode or count(tmp)!=stop-i:raise RuntimeError('Batch error at '+str(i))
        tmp.replace(video)
        info.write_text(json.dumps(records))
    p.close()


if __name__=='__main__':
    arg=argparse.ArgumentParser(description=__doc__)
    arg.add_argument('--out','-o',type=Path,required=True)
    arg.add_argument('--project',type=Path,default=ROOT/'traverse.html')
    arg.add_argument('--threads',type=int,default=4)
    arg.add_argument('--size',default='960x540')
    arg.add_argument('--seconds',type=int,default=4)
    arg.add_argument('--fps',type=int,default=24)
    arg.add_argument('--begin',type=int,default=0)
    arg.add_argument('--end',type=int,default=99999)
    opt=arg.parse_args()
    with sync_playwright() as pw:
        browser=launch(pw,True,opt.threads)
        try:run(browser,opt)
        finally:browser.close()
