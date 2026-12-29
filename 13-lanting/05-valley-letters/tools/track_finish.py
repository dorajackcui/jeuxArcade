"""Join the 3D travelling shot, its uninterrupted stereo field and chapter marks."""
import argparse
import json
import math
from pathlib import Path
import subprocess as sp
import wave
from track_film import count


def chapters(take, duration):
    lines=[';FFMETADATA1','title=岚汀 · 山谷来信 ｜ 一镜上山','artist=岚汀',
           'comment=© swisstopo · © OpenStreetMap contributors · Copernicus DEM']
    marks=[row for row in take['track'] if row['start']<duration]
    for row in marks:
        title=row['title']+'  ·  '+row['local']
        lines+=['[CHAPTER]','TIMEBASE=1/1000','START='+str(round(row['start']*1000)),
                'END='+str(round(min(duration,row['end'])*1000)),'title='+title]
    return '\n'.join(lines)+'\n'


def join(base, audio, output, compact, limit, preset, threads):
    take=json.loads((base/'plan.json').read_text())
    fps=take['fps']
    duration=take['duration']
    step=take['seconds']
    units=math.ceil(duration/step)
    if limit is not None:
        units=min(units,limit)
    total=min(duration,units*step)
    with wave.open(str(audio),'rb') as w:
        assert w.getnchannels()==2 and abs(w.getnframes()/w.getframerate()-duration)<1e-5
    for k in range(units):
        video=base/f'p{k:03d}.mp4'
        a=round(k*step*fps)
        b=round(min((k+1)*step,total)*fps)
        data=json.loads(video.with_suffix('.json').read_text())
        assert [r['frame'] for r in data]==list(range(a,b)) and count(video)==b-a
    meta=base/f'journey-{units}.txt'
    meta.write_text(chapters(take,total),encoding='utf8')
    lst=base/f'journey-{units}.ffconcat'
    lst.write_text(''.join(f"file \'p{k:03d}.mp4\'\n" for k in range(units)))
    enc=['-c:v','copy']
    if compact:
        marks=','.join(str(row['start']) for row in take['track'] if row['start']<total)
        enc=['-c:v','libx264','-threads',str(threads),'-preset',preset,
             '-crf','21','-pix_fmt','yuv420p','-g',str(3*fps),'-force_key_frames',marks,
             '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
    out=output.with_suffix('.writing.mp4')
    args=['ffmpeg','-loglevel','error','-y','-nostdin','-filter_threads','1','-threads','1',
          '-f','concat','-safe','1','-i',lst,'-i',audio,'-f','ffmetadata','-i',meta,
          '-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2',
          *enc,'-c:a','aac','-b:a','224k','-movflags','+faststart','-t',str(total),out]
    sp.run(args,check=True)
    info=json.loads(sp.check_output(['ffprobe','-v','error','-of','json','-show_streams','-show_chapters',out]))
    picture,sound=info['streams'][:2]
    assert int(picture['nb_frames'])==total*fps
    assert (picture['width'],picture['height'])==(take['width'],take['height'])
    assert sound['codec_name']=='aac' and sound['channels']==2
    assert all(abs(float(s['duration'])-total)<.001 for s in [picture,sound])
    assert [float(c['start_time']) for c in info['chapters']]==[r['start'] for r in take['track'] if r['start']<total]
    out.replace(output)
    print(output,total,'seconds,',int(picture['nb_frames']),'frames,',
          len(info['chapters']),'chapters,',round(output.stat().st_size/1e6,1),'MB',flush=True)


if __name__=='__main__':
    arg=argparse.ArgumentParser(description=__doc__)
    arg.add_argument('movie',type=Path)
    arg.add_argument('audio',type=Path)
    arg.add_argument('-o',type=Path,required=True)
    arg.add_argument('--compact',action='store_true')
    arg.add_argument('--preset',default='fast')
    arg.add_argument('--threads',type=int,default=3)
    arg.add_argument('--limit',type=int)
    opt=arg.parse_args()
    join(opt.movie,opt.audio,opt.o,opt.compact,opt.limit,opt.preset,opt.threads)
