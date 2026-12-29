"""Create an offline contact sheet which opens each shot in the live game.
Use the 480 x 270 midpoint board from film.py --board --at .5.
"""
import argparse
from base64 import b64encode
import json
import subprocess
from pathlib import Path
import re
from study import ROOT

TITLES=[
    '桥上的清晨 投信 落印 崖壁上的水 站前街 装车',
    '一家人 关门以前 一号塔 回望 山风起了 车厢里的帽子 绿色山谷 靠站',
    '林中的车站 木廊 两只手 客人的位置 从车头看',
    '第一座桥 风吹牛铃 红帽子 溪流 铁桥 牧场掠过 黑鼻小羊 牧道',
    '雨刷 两列车 收伞 窗外的雨 双线 露台外 乘上秋千',
    '石拱桥 一线天光 穿过杉林 进村前的桥 到站 下车 卸车',
    '取信 沿着小路 最后几级台阶 车站广场 旅馆门口 递给外婆 拆信',
    '从屋顶飞过 黄路标 猫的脚步 第一盏灯 桥的另一头'
]


def bind(board,out,project):
    reel=json.loads((board/'reel.json').read_text())
    if not reel['board'] or float(reel['at'])!=.5 or reel['fps']!=24:
        raise ValueError('Expected --board --fps 24 --at .5')
    chapters=json.loads(subprocess.check_output(['node','--input-type=module','-e',
        "import {chapters} from './src/view/sequence.js'; console.log(JSON.stringify(chapters))"],cwd=ROOT))
    items=[]
    for k,labels in enumerate(TITLES):
        shots=[s for s in reel['track'] if s['chapter']==k]
        for label,s in zip(labels.split(),shots,strict=True):
            path=board/f"{s['n']:02}-{s['id']}-0.png"
            raw=b64encode(path.read_bytes()).decode()
            frame=round((s['start']+s['end'])*.5*reel['fps'])
            items.append(dict(id=s['id'],title=label,k=k,frame=frame,
                              image='data:image/png;base64,'+raw))
    assert len(items)==len(reel['track'])
    source=project.read_bytes()
    svg=re.search(r'<svg viewBox="0 0 332 134".*?</svg>',(ROOT/'src/page.html').read_text(),re.S)[0]
    template=(ROOT/'tools/film/shots.html').read_text(encoding='utf8')
    page=(template.replace('<!--VALLEY-->',svg).replace('/*CHAPTERS*/',json.dumps(chapters,ensure_ascii=False))
          .replace('/*SHOTS*/',json.dumps(items,ensure_ascii=False,separators=(',',':')))
          .replace('/*LENGTH*/',str(round(reel['duration']*reel['fps'])))
          .replace('/*BUILD*/',b64encode(source).decode()))
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(page,encoding='utf8')
    print(len(items),'shots',out.stat().st_size,'bytes')


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('board',type=Path)
    ap.add_argument('-o','--out',type=Path,required=True)
    ap.add_argument('--project',type=Path,default=ROOT/'index.html')
    args=ap.parse_args()
    bind(**vars(args))
