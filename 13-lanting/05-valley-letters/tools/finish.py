"""Finish the real-time 3D film as a chaptered MP4 with two optional letter tracks.
Uses existing rendered frames, a Web Audio bounce and two original title cards.
"""
import argparse
import json
from pathlib import Path
import re
import subprocess
import time
from study import ROOT,launch,sync_playwright

VIDEO='岚汀 · 山谷来信  /  Letters from the Valley'
NAMES=['谷底的钟','离地以后','林间换车','沿着水声','一场短雨','山影靠岸','收信的人','灯火之间','回信']
EXTRA=8


def cmd(*args):
    subprocess.run(['ffmpeg','-hide_banner','-nostdin','-nostats','-loglevel','error',
                    '-y','-filter_threads','1','-filter_complex_threads','1',*map(str,args)],check=True)


def cards(out):
    template=(ROOT/'tools/film/cards.html').read_text(encoding='utf8')
    svg=re.search(r'<svg viewBox="0 0 332 134".*?</svg>',(ROOT/'src/page.html').read_text(),re.S)[0]
    with sync_playwright() as pw:
        browser=launch(pw,threads=1)
        page=browser.new_page(viewport=dict(width=1920,height=1080))
        page.context.set_offline(True)
        page.set_content(template.replace('<!--ALPS-->',svg))
        page.evaluate('document.fonts.ready')
        page.screenshot(path=str(out/'opening.png'),omit_background=True)
        page.evaluate('opening.hidden=true;ending.style.display="block"')
        page.evaluate('document.fonts.ready')
        page.screenshot(path=str(out/'ending.png'))
        browser.close()


def test(out,picture):
    cmd('-i',picture,'-i',out/'opening.png','-filter_complex',
        '[0:v]scale=1920:1080:flags=neighbor[v];[v][1:v]overlay=format=rgb,scale=960:540:flags=area',
        '-frames:v',1,out/'mock.png')
    cmd('-i',out/'ending.png','-vf','scale=1080:-2:flags=area','-frames:v',1,out/'end.png')


def encode(src,out,reel,k,args):
    clock=[*reel['chapters'],reel['duration'],reel['duration']+EXTRA]
    fps=reel['fps']
    a,b=[round(t*fps) for t in clock[k:k+2]]
    n=b-a
    file=out/f'part{k:02d}.mp4'
    if args.resume and file.is_file():
        print('Keeping',file.name,flush=True)
        return
    begin=time.monotonic()
    if k==len(clock)-2:
        opt=['-loop','1','-framerate',fps,'-i',out/'ending.png']
        graph='[0:v]format=rgb24,fade=t=in:st=0:d=0.8:c=0x122928,fade=t=out:st=7:d=0.95:c=0x122928'
    else:
        for i in range(a,b):
            frame=src/f'{i:06d}.png'
            if not frame.is_file():raise FileNotFoundError(frame)
        opt=['-threads','2','-framerate',fps,'-start_number',a,'-i',src/'%06d.png']
        graph='[0:v]scale=1920:1080:flags=neighbor,format=rgb24'
        if not k:
            opt+=['-loop','1','-framerate',fps,'-t','6','-i',out/'opening.png']
            graph+=('[base];[1:v]format=rgba,fade=t=in:st=0.42:d=1:alpha=1,'
                    'fade=t=out:st=4.55:d=0.8:alpha=1[logo];'
                    '[base][logo]overlay=format=rgb:eof_action=pass:repeatlast=0')
        if k==len(clock)-3:
            graph+=f',fade=t=out:st={n/fps-1.5:.4f}:d=1.44:c=0x122928'
    graph+=',scale=iw:ih:out_color_matrix=bt709,format=yuv420p,setsar=1[image]'
    tmp=out/f'part{k:02d}.pending.mp4'
    cmd(*opt,'-filter_complex',graph,'-map','[image]','-frames:v',n,'-an','-c:v','libx264',
        '-preset',args.preset,'-crf',args.crf,'-pix_fmt','yuv420p','-threads',args.threads,
        '-g',3*fps,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
        '-video_track_timescale',fps*1000,tmp)
    info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',tmp]))
    if int(info['streams'][0]['nb_frames'])!=n:raise ValueError(f'Truncated encode {k}')
    tmp.replace(file)
    print(k,NAMES[k],n,'frames,',round(file.stat().st_size/1e6,1),'MB,',
          round(time.monotonic()-begin,1),'s',flush=True)


# Adapted excerpts from src/app/letters.js. Optional text tracks, no voiceover.
POST=[
    (6.25,10.8, '外婆，我找到你画的那座桥了。','Grandma, I found the bridge you drew.'),
    (12.8,17.3, '今天钟敲了六下。我数到第四下就跑了。','The bell rang six times today.\nI started running at four.'),
    (21.4,24.5, '你在山上听得见吗？　　莉娜','Can you hear it up there?   Lina'),
    (29.3,33.65, '靠门的木箱里，装的是花。','There are flowers in the crate by the door.'),
    (37.3,42.15, '收花的姑娘说，半路上看一次山谷，花就开得久一点。','The girl says they’ll bloom longer\nif they get a look at the valley.'),
    (43,46.85, '我把箱子挪到了外边。　　早班索道员','I moved the crate to the outside.\nMorning shift, cable car'),
    (66.2,70.85, '你上次坐过的那张桌子，今天又空着。','That table by the window,\nthe one you sat at, was free again.'),
    (73.55,78.0, '索道一到，咖啡就起一圈涟漪。　　列车长','Each time a cable car came in,\nmy coffee rippled.   The conductor'),
    (91.5,95.8, '爸爸，早上你让我猜瀑布从哪儿来。','Dad, this morning you asked me\nto guess where the waterfall begins.'),
    (96.45,101.5, '车过铁桥，我往下看，是一条很窄很窄的小溪。','I looked down from the iron bridge.\nIt’s just a tiny stream!'),
    (102.3,107.65, '要是我放一只纸船，你在山下帮我接住它吧。','If I put a paper boat in,\nwill you catch it down in the valley?'),
    (119.25,124.85, '你猜，往米伦的车，往山林的车，还是雨，谁先到？','Guess what came first. The train to Mürren,\nthe train to the woods, or the rain?'),
    (128.55,133.05, '第一把伞收起来的时候，两辆车都在窗下。','By the time I folded the first parasol,\nboth trains were under my window.'),
    (137.0,140.6, '下次来，还是给你留这张桌子。　　阿诺','I’ll save you the same table next time.   Arno'),
    (193.2,197.9, '莉娜，这里听不到山下的钟。','Lina, I can’t hear the bell from here.'),
    (198.7,203.75, '起风时，露台的两只花盆会轻轻碰在一起。','When the wind blows, the two pots\non the balcony gently tap together.'),
    (204.8,209.05, '今天早上，也正好响了六下。　　外婆','This morning I counted six taps, too.\nGrandma'),
    (215.5,219.9, '最后一封回信还放在口袋里。','I still have the last reply in my pocket.'),
    (224.95,229.5, '明早的第一班车，麻烦等一等。','Will you hold the first train for me tomorrow?'),
    (231.75,236.1, '我想在桥头站一会儿，听完六声钟。　　邮递员','I’d like to stand on the bridge awhile\nand hear all six chimes.   The postman')
]


def stamp(s):
    m,ms=divmod(round(s*1000),60000)
    return f'{m//60:02d}:{m%60:02d}:{ms//1000:02d},{ms%1000:03d}'


def join(out, reel, audio, dest):
    import wave
    with wave.open(str(audio),'rb') as tape:
        if abs(tape.getnframes()/tape.getframerate()-reel['duration'])>.01:
            raise ValueError('Sound and picture duration mismatch')
    clock=[*reel['chapters'],reel['duration'],reel['duration']+EXTRA]
    meta=[';FFMETADATA1','title='+VIDEO,'artist=岚汀  /  LANTING',
          'comment=Seven letters from Lauterbrunnen to Mürren  ·  3D  /  WebGL2']
    if len(NAMES)!=len(clock)-1:raise ValueError('Check the chapter names')
    parts=[]
    for k,title in enumerate(NAMES):
        a,b=[round(t*1000) for t in clock[k:k+2]]
        meta+=['[CHAPTER]','TIMEBASE=1/1000',f'START={a}',f'END={b}',f'title={title}']
        parts.append(f"file 'part{k:02d}.mp4'")
    for fn,lines in [('chapters.txt',meta),('parts.txt',parts)]:
        (out/fn).write_text('\n'.join(lines)+'\n',encoding='utf8')
    for lang,col in [('zh',2),('en',3)]:
        text='\n'.join(f'{i+1}\n{stamp(row[0])} --> {stamp(row[1])}\n{row[col]}\n'
                       for i,row in enumerate(POST))
        (out/(lang+'.srt')).write_text(text,encoding='utf8')
    dest.parent.mkdir(parents=True,exist_ok=True)
    cmd('-f','concat','-safe','1','-i',out/'parts.txt','-i',audio,
        '-f','ffmetadata','-i',out/'chapters.txt','-i',out/'zh.srt','-i',out/'en.srt',
        '-map','0:v','-map','1:a','-map','3:s','-map','4:s','-map_metadata',2,'-map_chapters',2,
        '-metadata:s:s:0','language=zho','-metadata:s:s:1','language=eng',
        '-metadata:s:s:0','handler_name=沿途信笺','-metadata:s:s:1','handler_name=The letters',
        '-metadata:s:a:0','handler_name=山谷的声音','-disposition:s:0','0','-disposition:s:1','0',
        '-c:v','copy','-af',f'volume=7.2dB,apad=pad_dur={EXTRA}',
        '-c:a','aac','-b:a','224k','-c:s','mov_text','-movflags','+faststart',dest)
    from share import optional_captions,validate
    optional_captions(dest)
    validate(dest)


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('frames',type=Path)
    p.add_argument('audio',type=Path)
    p.add_argument('-o','--output',type=Path,required=True)
    p.add_argument('--work',type=Path)
    p.add_argument('--resume',action='store_true',help='Reuse already encoded chapter files')
    p.add_argument('--threads',type=int,default=4)
    p.add_argument('--preset',default='veryfast')
    p.add_argument('--crf',type=int,default=19)
    args=p.parse_args()
    out=args.work or args.output.with_suffix('.parts')
    out.mkdir(parents=True,exist_ok=True)
    reel=json.loads((args.frames/'reel.json').read_text(encoding='utf8'))
    if reel['board'] or reel['size'][0]*9!=reel['size'][1]*16:
        raise SystemExit('Need a 16:9 film reel')
    if not (args.resume and all((out/f).exists() for f in ['opening.png','ending.png'])):
        cards(out)
    for k in range(len(NAMES)):
        encode(args.frames,out,reel,k,args)
    join(out,reel,args.audio,args.output)
