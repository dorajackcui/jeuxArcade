"""Encode an easy-to-share full copy or a 50-second standalone cut.

Input is the finished 24 fps MP4. The short uses handles from that same
soundtrack at each cut. Reel data is used only to locate the shots.
"""
import argparse
import json
from pathlib import Path
import subprocess

# Shot, in-point in frames, length in frames. End on the last twilight
# roofs, with five seconds of credits from the original.
ORDER=[
    ('source',0,138),('stamp',5,60),('cabin',20,78),
    ('station',19,66),('freight',18,54),('out',31,60),
    ('trestle',29,78),('drizzle',43,60),('fold',21,54),
    ('together',14,54),('stairs',24,60),('handover',26,78),
    ('village',41,78),('cat',26,66),('windows',64,96)
]
COLOR=['-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
SIZE='scale=960:540:flags=area:in_color_matrix=bt709:out_color_matrix=bt709,setsar=1'

def metadata(path):
    return json.loads(subprocess.check_output([
        'ffprobe','-v','error','-show_format','-show_chapters','-show_streams',
        '-of','json',path]))

def optional_captions(path):
    """Leave both subtitles selectable but disabled on first playback.

    The ISO BMFF muxer in FFmpeg 7 enables the first track of each type,
    even with explicit -disposition:s:0 0. Clear the track_enabled bit
    on our two sbtl headers only, keeping in_movie and all data intact.
    """
    with path.open('r+b') as f:
        def boxes(begin,end):
            while begin+8<=end:
                f.seek(begin)
                size=int.from_bytes(f.read(4),'big')
                tag=f.read(4)
                header=8
                if size==1:
                    size=int.from_bytes(f.read(8),'big')
                    header=16
                if size==0:size=end-begin
                if size<header or begin+size>end:raise ValueError('Unexpected MP4 box')
                yield tag,begin+header,begin+size
                begin+=size
        def child(bounds,name):
            return next((p,q) for tag,p,q in boxes(*bounds) if tag==name)
        movie=child((0,path.stat().st_size),b'moov')
        flags=[]
        for tag,p,q in boxes(*movie):
            if tag!=b'trak':continue
            handler=child(child((p,q),b'mdia'),b'hdlr')
            f.seek(handler[0]+8)
            if f.read(4)==b'sbtl':
                pos=child((p,q),b'tkhd')[0]+3
                f.seek(pos)
                flags.append((pos,f.read(1)[0]))
        if len(flags)!=2:raise ValueError('Expected two letter tracks')
        for pos,value in flags:
            f.seek(pos)
            f.write(bytes([value&~1]))


def validate(path,short=False):
    info=metadata(path)
    video,audio=info['streams'][:2]
    caption=[v for v in info['streams'] if v['codec_type']=='subtitle']
    duration=50 if short else 246
    assert int(video['nb_frames'])==duration*24 and video['avg_frame_rate']=='24/1',video
    assert audio['channels']==2 and audio['sample_rate']=='44100',audio
    assert abs(float(audio['duration'])-duration)<.04
    if not short:
        assert [s['tags']['language'] for s in caption]==['zho','eng']
        assert not any(s['disposition']['default'] for s in caption)
        assert len(info['chapters'])==9
    print(path,duration,'s,',video['width'],'x',video['height'],round(path.stat().st_size/1e6,1),'MB',flush=True)

def trailer(reel):
    shots={s['id']:s for s in reel['track']}
    pieces=[]
    for key,offset,frames in ORDER:
        shot=shots[key]
        f=round(shot['start']*24)+offset
        assert f+frames<=round(shot['end']*24)
        pieces.append((f,f+frames))
    assert sum(b-a for a,b in pieces)==45*24
    pieces.append((238*24,243*24))
    # One pass through the master avoids buffering 16 long video streams.
    cuts='+'.join(f'between(n,{a},{b-1})' for a,b in pieces)
    # Apply a fade to the outgoing picture only. The credits have their
    # own fade-in and need to remain legible after the cut.
    graph=[f"[0:v]select='{cuts}',setpts=N/(24*TB),{SIZE},split[story][tail]",
           "[story]trim=end_frame=1080,fade=out:st=44.16:d=0.79:c=0x122928[first]",
           "[tail]trim=start_frame=1080,setpts=PTS-STARTPTS,fade=out:st=4.36:d=0.6:c=0x122928[last]",
           "[first][last]concat=n=2:v=1:a=0[screen]"]
    # A 1/8 second handle on each side of every sound edit.
    n=len(pieces)-1
    graph.append('[0:a]asplit='+str(n)+''.join(f'[a{i}]' for i in range(n)))
    for i,(a,b) in enumerate(pieces[:-1]):
        first=a/24-(.125 if i else 0)
        last=b/24+(.125 if i<n-1 else 0)
        graph.append(f'[a{i}]atrim=start={first}:end={last},asetpts=PTS-STARTPTS[u{i}]')
    source='[u0]'
    for i in range(1,n):
        dest=f'[m{i}]'
        graph.append(f'{source}[u{i}]acrossfade=d=0.25:c1=qsin:c2=qsin{dest}')
        source=dest
    graph.append(source+'afade=t=out:st=43:d=2,apad,atrim=duration=50[track]')
    return ['-filter_complex',';'.join(graph),'-map','[screen]','-map','[track]',
            '-map_metadata','-1','-map_chapters','-1','-metadata','title=岚汀 · 山谷来信　/　沿途',
            '-c:a','aac','-b:a','192k','-r','24','-crf','19']

def compact():
    return ['-map','0:v:0','-map','0:a:0','-map','0:s','-map_metadata','0',
            '-map_chapters','0','-c:a','copy','-c:s','copy','-disposition:s:0','0',
            '-disposition:s:1','0','-vf',SIZE,'-crf','22']

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('master',type=Path)
    p.add_argument('-o','--output',type=Path,required=True)
    p.add_argument('--teaser',type=Path,help='Path to reel.json for a short preview')
    p.add_argument('--threads',type=int,default=3)
    p.add_argument('--preset',default='fast')
    args=p.parse_args()
    validate(args.master)
    opts=trailer(json.loads(args.teaser.read_text())) if args.teaser else compact()
    args.output.parent.mkdir(exist_ok=True,parents=True)
    tmp=args.output.with_suffix('.encoding.mp4')
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-xerror','-y','-filter_threads','1',
        '-filter_complex_threads','1','-threads','2','-i',args.master,*opts,
        '-c:v','libx264','-preset',args.preset,'-threads',str(args.threads),'-pix_fmt','yuv420p',
        *COLOR,'-movflags','+faststart',tmp],check=True)
    if not args.teaser:optional_captions(tmp)
    validate(tmp,bool(args.teaser))
    tmp.replace(args.output)
