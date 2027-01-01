"""Optionally refresh the checked-in self-hosted font subsets after changing copy."""
import os
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset
root=Path(__file__).resolve().parents[1]
brush=os.environ.get('BRUSH_PATH','MaShanZheng-Regular.ttf')
song=os.environ.get('SONG_PATH','/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc')
corpus=''.join(p.read_text() for p in [root/'public/index.html',*sorted((root/'src').glob('*.js'))])
extra='…　，。！？「」“”‘’《》（）一二三四五六七八九十零至：；、·／｜×÷±←→— –+-%=0123456789'
glyphs=set(corpus+extra)
for name,path,num in [('brush',brush,0),('song',song,int(os.getenv('SONG_INDEX','2')))]:
    font=TTFont(path,fontNumber=num)
    cmap=font.getBestCmap()
    print(name,len(glyphs),'missing CJK:',[c for c in glyphs if ord(c)>=0x4e00 and ord(c)<0x9fff and ord(c) not in cmap])
    opts=subset.Options()
    opts.layout_features=[]
    opts.hinting=False
    opts.recalc_timestamp=False
    sub=subset.Subsetter(options=opts)
    sub.populate(text=''.join(sorted(glyphs)))
    sub.subset(font)
    font.flavor='woff2'
    font.save(root/'public/assets/font'/(name+'.woff2'))
