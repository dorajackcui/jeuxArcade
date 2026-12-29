"""Package unedited frame samples and the 75-frame measurements as one viewer."""
import base64, json, sys
from pathlib import Path

data=json.loads(Path('result.json').read_text())
area=json.loads(Path('composition.json').read_text())
assert data['used_time_indices']==[0,1,2]
groups=['ref','dusk','old','fit','new']
names=['岚汀','风驿 · 原版黄昏','风驿 · 原版同天光','风驿 · 保留旧楼群','风驿 · 新版']
def uri(path):
    return 'data:image/png;base64,'+base64.b64encode(Path(path).read_bytes()).decode('ascii')
frames={g+str(i):uri(f'{g}{i}_0.png') for g in groups for i in range(5)}
rows=''
for g,name in zip(groups,names):
    group=data['groups'][g]
    t=group['texture']
    a=group['by_distance']['middle']['subject']
    cells=[name,f"{a['y50']:.1f}",f"{a['chroma']:.1f}",f"{t['tile_y50']:.1f}",
           f"{t['high_mid']:.3f}",f"{t['mid_rel90']:.3f}"]
    rows+='<tr>'+''.join('<td>'+v+'</td>' for v in cells)+'</tr>'
for g in ('ref','new'):
    frames[g+'Mask']=uri(g+'-mask.png')
note='岚汀和风驿的投影面积分别占全幅 {:.1%} 和 {:.1%}。'.format(area['ref']['fraction'],area['new']['fraction'])
page=Path(__file__).with_name('view.html').read_text()
page=page.replace('<!--ROWS-->',rows).replace('<!--AREA-->',note)
page=page.replace('/*FRAMES*/{}',json.dumps(frames,separators=(',',':')))
Path(sys.argv[1] if len(sys.argv)>1 else 'validation.html').write_text(page,encoding='utf8')
