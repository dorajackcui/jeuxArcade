"""python3 verify.py [luck-be-a-landlord-linux.zip]
核算标注、关系和数据表的一致性。人工分类的合理性仍需阅读定义和案例。
"""
from collections import Counter,defaultdict
from pathlib import Path
import csv,sys,json,zipfile,hashlib,struct
root=Path(__file__).resolve().parent
def rows(fn):
    with (root/(fn+'.csv')).open(encoding='utf-8-sig') as f:return list(csv.reader(f))[1:]
def split(x):return set(x.split())
syms={r[0]:r for r in rows('symbols')}
groups={r[0]:split(r[4]) for r in rows('groups')}
roles={r[0]:split(r[4]) for r in rows('roles')}
assert len(syms)==145 and len(groups)==55 and len(roles)==9
assert Counter(x[2] for x in syms.values())==dict(普通=43,非普通=55,稀有=38,非常稀有=9)
assert sum(map(len,groups.values()))==440 and sum(map(len,roles.values()))==270
assert Counter(len(x[6].split(' / ')) for x in syms.values())=={1:39,2:88,3:17,4:1}
assert len({frozenset(x[4].split()) for x in syms.values()})==87
for r in rows('roles'):assert len(roles[r[0]])==int(r[3])
for r in rows('groups'):assert len(groups[r[0]])==int(r[3])
out=defaultdict(set)
inc=defaultdict(set)
test=defaultdict(set)
for k,y,q,a,l in rows('matches'):
    assert k in syms and y in syms
    test[k,q,a,l].add(y)
    out[k].add(y)
    inc[y].add(k)
assert len(test)==67
for (k,q,a,l),t in test.items():assert t==(groups[q[1:]] if q.startswith('@') else {q})
assert len(out)==54 and len(inc)==117 and sum(map(len,out.values()))==282
b=defaultdict(set)
for k,s in out.items():b[frozenset(s)].add(k)
assert len(b)==len(rows('lists'))==43
for ind,cat,actor,target,n,x,y in rows('lists'):
    ts=frozenset(split(y)); assert len(ts)==int(n) and split(x)==b[ts]
    assert cat==('多种对象' if len(ts)>1 else '同名' if ts&split(x) else '单一异名')
assert len({r[-1] for r in rows('lists')})==43
assert Counter(r[1] for r in rows('lists'))=={'多种对象':27,'同名':8,'单一异名':8}
for k,r in syms.items():
    assert len(split(r[4]))==int(r[5]) and split(r[4])=={g for g,z in groups.items() if k in z}
    assert set(r[6].split(' / '))=={g for g,z in roles.items() if k in z}
    assert int(r[7])==len(r[6].split(' / '))
    assert split(r[8])==out[k] and split(r[9])==inc[k]
    assert int(r[10])==sum(k in t for t in b)
assert inc['milk']=={'cat','farmer','chef','omelette'} and len(inc['banana'])==5
assert out['diver']&out['archaeologist']=={'pearl'}
assert Counter(r[1] for r in rows('authorbuilds'))=={'独立点名':10,'并列点名':2,'具体用例':1}
assert len(rows('authorcheck'))==98
sp=rows('trace/spins')
assert len(sp)==7926 and len(set(r[0] for r in sp))==100
assert len({r[0] for r in sp if int(r[2])>=2})==32
assert len({r[0] for r in sp if int(r[2])>=3})==7
assert sum(int(r[3])>0 for r in rows('trace/counts'))==10
print('145 种、55 组、9 项、43 张名单、作者用语和日志摘要一致。')
if len(sys.argv)<2:sys.exit()
src=Path(sys.argv[1]);meta=json.loads((root/'inputs.json').read_text())
digest=lambda b:hashlib.sha256(b).hexdigest()
assert digest(src.read_bytes())==meta['zip']['sha256']
with zipfile.ZipFile(src) as z:data=z.read('Luck be a Landlord.pck')
assert digest(data)==meta['pck']['sha256']
assert struct.unpack_from('<4sIIII',data)==(b'GDPC',1,3,4,4)
pos=88
for _ in range(struct.unpack_from('<I',data,84)[0]):
    size=struct.unpack_from('<I',data,pos)[0];pos+=4
    key=data[pos:pos+size].rstrip(bytes([0])).decode().removeprefix('res://');pos+=size
    off,ln=struct.unpack_from('<QQ',data,pos);pos+=32
    if key=='JSON/Symbols - JSON.json':text=data[off:off+ln].decode()
    if key=='Slot Icon.tscn':lines=data[off:off+ln].decode().replace(chr(92),'').splitlines()
raw=json.loads(text)
assert len(raw)==168 and {k for k,d in raw.items() if d['rarity']}==set(syms)
special={'dud',*('matryoshka_doll_'+str(i) for i in range(2,6))}
assert all(raw[k]['rarity']==None for k in special)
for k,r in syms.items():
    d=raw[k]
    assert d['groups']==r[4].split() and d['value']==r[3]
    assert d['rarity']=={'普通':'common','非普通':'uncommon','稀有':'rare','非常稀有':'very_rare'}[r[2]]
    assert '"'+k+'":' in text.splitlines()[int(r[-1])-1]
for k,q,a,l in test:
    if l.isdecimal(): assert '"b": "'+q.lstrip('@')+'"' in lines[int(l)-1]
print('原包指纹、145 种符号的基础数据与精确到单行的类型条件一致。')
