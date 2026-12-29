"""Bind unmodified project captures into an offline art review.
The process proofs are archival. The control and release frames can be
redrawn with tools/references.py and tools/calibrate.py --all-views.
"""
from pathlib import Path
from base64 import b64encode
import json
import argparse
import sys
import struct
import re
import os

ROOT=Path(__file__).resolve().parents[1]
# (key, group, heading, left, credit, right, credit, watch, decision, view)
PAGES=[
    ('eyes','同一地点','先认出那只猫','ref/murren-eye','《米伦》路牌下','now/eye','《山谷来信》路牌下',
     '看长椅、旗杆、教堂和黄路标。把分界线拖过草尖，再抬到雪线。',
     '镇心沿用上一作的实物和取景。树更瘦，山坡多了岩层，孩子与猫现在共用一条路。以孩子为尺，猫缩小了一点。这个对照能检查换了渲染器后的连续性，单靠它还无法证明新场景也成立。','wipe'),
    ('street','同一地点','小径能否通向灯下','ref/murren-street','《米伦》村心','now/street','《山谷来信》村心',
     '先看两道屋脊与拐弯的小路，再看左下的树梢。数一数能说出位置的光源。',
     '这是上一作最有辨识度的俯视距离。屋顶保留大的暗面，灯色在地上画出转弯的方向。新镜头对比更重，门阶处比旧作清楚，山坡的细草让暗部稍碎。','wipe'),
    ('house','同一地点','把木屋放回原来的距离','ref/murren-shop','《米伦》木屋','now/shop','《山谷来信》木屋',
     '两扇窗、两只花箱。远处什么可以糊，近处什么还得分得开？',
     '先复用同一套木屋与瓦片，再把米伦的小尺度放回整条山谷。没有单独给它补一盏无来源的灯。现在门阶和花箱都能辨认，草色与远树仍有差异。','wipe'),
    ('roof','新的场景','从水边小店到林间车站','ref/niwa-shop','《岚汀》水边小店','now/loggia','《山谷来信》山林换乘站',
     '别看地名。试着只认屋顶下的一道暖色，檐口的粗细，以及那圈由清晰转虚的草木。',
     '木屋变成钢骨、玻璃、深瓦和小餐厅。车厢与吊厢在两头，低矮的长廊把它们接上。维持大片暗顶、薄亮边与少量可数的暖窗，缩小仍能读出功能。两图视距不同，不能拿边缘占比判定像不像。','pair'),
    ('square','新的场景','让招牌和门牌一样轻','ref/suimachi-shop','《穗町》茶屋','now/squareM','《山谷来信》米伦车站',
     '从窗格、檐下的投影看到能走过去的地面。红与黄占多大一片？',
     '茶屋的门帘、红牌和路灯在山上换成了站名、红白雨篷与邮箱。放弃复刻业态和字号，只继承深色屋檐、成簇的暖光、偏厚的柱子和少量高纯度路标。','pair'),
    ('bells','新的场景','钟楼要能从两边认出来','now/cover','东岸桥头','now/church','钟楼上方',
     '平视里钟楼是细长的竖线，俯视里是几何中心。转过去以后，河、路和树还在原地吗？',
     '第二个教堂有素色墙面、窄长的窗和更高的尖顶。只保留深瓦、成片的花、弯路与染黄一小圈地面的灯。桥头更像一张旅行插画，绕到上方才显出《岚汀》的微缩尺度。','pair'),
    ('cross','新的场景','让列车说明轨道','old/passing','换到上空，读双线','now/double','降到站台，读车窗',
     '这是同一座会车站的两个取景，时间与光线略有差异。沿车顶找另一条轨道，再找邮袋。',
     '车站本来有许多附房。为留出两列车之间的一条细缝，减去杂物，把露台往外展开。站台机位保留雪峰和花箱，玩家能点选自己要上的那一列。','pair'),
    ('bank','制作回看','从地形草稿到第一眼','old/terrain','初次试景','now/cover','开场构图',
     '顺着河往里走。向右的崖面决定瀑布的位置，向左的开口让出一小块雪。',
     '早期只留崖壁、河道、坡度和谷口。后来把视点降到栏杆后，错开钟尖与雪峰，合并碎屋顶。白墙和白瀑之间留出一块没有物件的崖面。两张图的机位与画幅都有变化。','pair'),
    ('shelter','制作回看','旅客走哪条路换车','old/turn','轨道与索道的试装','now/loggia','加入连廊的车站',
     '试装时能理解机械，找不到走的路。再看露台的门、连廊的转角和左边的站台。',
     '现实车站的设备只留能解释索道的部分。雨棚接住旅客的路线，亮窗下的长桌给等车的人一个去处。升高的露台让人从下方也看得懂坡度。','pair'),
    ('path','制作回看','让进村的小路变短','old/walk1','初排楼群','old/walk2','调整后的巷口',
     '哪一盏灯最先让你想往前走？远处白楼还会先于小路进入视线吗？',
     '压低并收远尽头的楼房，用树篱和木栅把路分成几小段，靠近车站留一口饮水槽。两幅都是途中试景，记录的是体量和视线取舍。','pair'),
    ('peak','制作回看','雪峰还要留多少细节','old/mist1','灰雾吃掉了山脊','old/mist2','分开受光与阴影',
     '对照右上角雪线。只看山脚时，还能辨认两层山体吗？',
     '逆光里保留蓝紫的背阴和一点粉金色的雪。山坡让大形先出现，再补断续的岩层。山体没有跟着镜头旋转，是玩家可以从另一边再看的地形。','wipe'),
    ('faces','制作回看','把眉毛和帽檐分开','old/cast1','人物试装','old/cast2','调整发际与嘴角',
     '把图缩小，看看抬手的人是在招呼你，还是在皱眉。',
     '原来的帽檐和深色额发连成了粗眉。打破中缝，露出一小截额头，眼睛缩成几点，嘴角抬一点。把人放回车窗边，先读出挥手的动作。','pair'),
    ('slot','制作回看','能看见信进邮筒吗','old/put1','平视试拍','old/put2','从肩上方重拍',
     '注意食指前面的一线白。试着只看一秒，再说出动作。',
     '平视里手臂遮住了信，像在碰一块黄墙。把镜头移到肩后上方，留出信封与投口的缝，并重新对齐手和封角。这是两个制作阶段的同一拍。','pair'),
    ('cow','制作回看','移开挡住牛犊的立柱','old/cow1','站在围栏外','old/cow2','低到花丛里',
     '给远处的山留位置，也给牛犊回头的方向留一点空。',
     '镜头中心刚好是一根木柱。移到草地里，换掉会遮脸的观察角度，让黄花、粉鼻尖和后面一头牛各占一层。只调焦距救不了原来的构图。','pair'),
    ('light','参数校验','把光留在门阶上','old/shadow','灯光与景深调整前','now/shop','调整后',
     '看屋檐、花箱和门阶。把这页与第三页对读。这里同时改了灯光与景深。',
     '第一次把全谷灯光套回木屋，窗子发亮，地面却失去了被灯照过的感觉。只对俯视镜头重调灯的作用范围与离焦，车窗里的暗部保留原样。统计只用来复查人眼发现的问题。','wipe'),
    ('grass','参数校验','只变草甸的高度','now/heifer','穗高 1.00','now/meadowHeight','试验 0.65',
     '把分界线拖过牛蹄和花心。对照同一只牛，同一秒，同一束光。哪些轮廓发生了变化？',
     '中景需要草尖掩住蹄子，又要让动物有地方落脚。右侧只降低穗高，作为可逆试验保留。作品继续用左侧的值。可以在校样台重新试一遍。','wipe'),
    ('dawn','重访山谷','一天的两头','sky/dawn','谷底 · 清晨','sky/night','谷底 · 夜幕',
     '先看白墙、瀑布、窗灯，再看天上那几只鸟。到了晚上，哪一个还在引路？',
     '这座钟楼的针尖很细，黄昏后会融进崖壁。让夜里的光从近处栏杆、门洞往上，停在一缕被照亮的水上。山保持整块的深蓝，给桥上的人留一点夜色。','wipe'),
    ('cloud','重访山谷','回头看，村子去哪儿了','sky/at-tower','吊厢 · 晴','sky/at-tower-fog','吊厢 · 云海',
     '从窗框望出去，先看站台和近处的杉树，再看支架、钢索，还有村子上方的云。',
     '从谷底抬头，山雾只是一条白边。从上面回望，云海正好拦在半山。先前一整片平直的雾像一道横线，现在沿视线分段计算厚度，让支架和远坡从云里冒出来。','wipe'),
    ('glass','重访山谷','在同一副道岔前遇雨','sky/dry','司机室 · 晴','sky/wipers','司机室 · 山雨',
     '拖到中间，对准铁轨，看两边的枕木和草。转到玻璃上的雨滴和远处的天线。',
     '把车钉在相同的里程。湿草暗了，钢轨反出天光，站厅的黄窗浮了出来。雨刷和水痕只在车里出现。切换到站外，雨要落到车顶和远山之间。','wipe'),
    ('snow','重访山谷','有雪以后，还找得到那条路吗','sky/summer','米伦 · 盛夏','sky/winter','米伦 · 初冬',
     '留意路边孩子的红帽子、栏杆和黄色的路标。再看屋顶积雪从哪一片开始变薄。',
     '最初的灯光让雪地连成了一片白。保住路面和屋顶的底色，让屋脊、树梢和草地各自接住雪。墙上的光可以很亮，回家的方向要看得见。','wipe'),
    ('home','重访山谷','把最后一盏灯留给谁','sky/grass-house','村心 · 夏夜','sky/snow-house','村心 · 飘雪',
     '把画面缩小。试着从左上角的旅馆出发，走到那扇带花箱的窗下。',
     '这里同时换了季节和天气。草坡从绿色变成蓝灰，屋檐下还留着一条暖带。让散落的黄光接上小路，回到和第一组相同的村子。','wipe')
]


def build(args):
    sys.path.insert(0,str(args.skill/'scripts'))
    import measure
    paths={'ref':args.control,'now':args.release,'old':ROOT/'docs/proofs','sky':args.seasons}
    if args.linked:args.linked.mkdir(exist_ok=True,parents=True)
    pictures={}
    for sheet in PAGES:
        for key in [sheet[3],sheet[5]]:
            if key in pictures:continue
            folder,name=key.split('/')
            path=paths[folder]/(name+'.png')
            raw=path.read_bytes()
            w,h=struct.unpack('>II',raw[16:24])
            stats=measure.analyze(path)['full']
            if args.linked:
                target=path if folder=='old' else args.linked/(folder+'-'+name+'.png')
                if target!=path:target.write_bytes(raw)
                src=Path(os.path.relpath(target.resolve(),args.output.parent.resolve())).as_posix()
            else:src='data:image/png;base64,'+b64encode(raw).decode()
            pictures[key]=dict(w=w,h=h,src=src,
                               stats={k:round(stats[k],2) for k in ('y50','chroma','bright_pct','edge_pct')})
    template=(ROOT/'tools/folio.html').read_text(encoding='utf8')
    svg=re.search(r'<svg viewBox="0 0 332 134".*?</svg>',(ROOT/'src/page.html').read_text(),re.S)[0]
    text=template.replace('<!--ALPS-->',svg).replace('/*PAGES*/',json.dumps(PAGES,ensure_ascii=False))
    text=text.replace('/*PHOTOS*/',json.dumps(pictures,separators=(',',':')))
    args.output.parent.mkdir(exist_ok=True,parents=True)
    args.output.write_text(text,encoding='utf8')
    print(len(PAGES),'pairs',len(pictures),'captures',args.output.stat().st_size,'bytes')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('control',type=Path,help='reference captures')
    ap.add_argument('release',type=Path,help='calibration --all-views folder')
    ap.add_argument('-o','--output',type=Path,required=True)
    ap.add_argument('--skill',type=Path,default=ROOT.parents[1]/'.agents/skills/lanting-art')
    ap.add_argument('--linked',type=Path,help='Save native captures here and link them instead of embedding')
    ap.add_argument('--seasons',type=Path,required=True,help='Player view captures from tools/season.py')
    build(ap.parse_args())
