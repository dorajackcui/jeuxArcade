"""在资料包中运行 python3 audit.py。传入从用户包提取的 Symbols - JSON.json 可复核原始档位和底值。"""
from pathlib import Path
import csv,sys,json
from math import comb
from collections import Counter
root=Path(__file__).resolve().parent
def rows(n):
 with open(root/(n+'.csv'),encoding='utf-8-sig')as f:return list(csv.reader(f))[1:]
c=rows('common43'); roster=rows('roster'); pairs=rows('pairs')
tier={r[0]:r[2] for r in roster}
base={k for k,t in tier.items() if t=='普通'}
assert len(c)==len(base)==43 and base=={r[2] for r in c}
assert Counter(r[3] for r in c)=={'0':6,'1':34,'2':2,'-1':1}
if len(sys.argv)>1:
 d=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8-sig'))
 assert base=={k for k,v in d.items() if v['rarity']=='common'}
 assert all(int(d[r[2]]['value'])==int(r[3]) for r in c)
for name in ['永久加值','提高他人收益']:
 print(name,Counter(r[2] for r in roster if name in r[4]))
e={(r[0],r[1])for r in pairs}
assert len(pairs)==134 and len(e)==133
start={r[2]for r in c if r[4]=='是'}
assert len(start)==5
r={(i,j) for i,j in e if tier[i]=='稀有' and j in base}
assert (len(r),len(set(i for i,j in r)),len(set(j for i,j in r)),len(set(i for i,j in r if j in start)))==(64,15,36,10)
print('有向关系',Counter((tier[i],tier[j]) for i,j in e))
print('无跨档指定关系',base-{i for i,j in e if j not in base}-{j for i,j in e if i not in base})
for n in [43,44,53]:
 p=3/n;q=1-comb(n-2,3)/comb(n,3)
 for a,b,pay in [(0,1,9),(1,0,20)]:
  complete=hit=0
  for turn in range(4):
   a,b,complete=a*(1-q),a*q+b*(1-p),complete+b*p
   hit+=(complete-hit)*11/38
  print('普通池、奖金、拿齐、碰面、首次奖金期望',n,pay,complete,hit,hit*pay)
x=rows('openings')
assert len(x)==100 and all(len(set(r[i].split()))==3 and set(r[i].split())<=base for r in x for i in range(2,6))
assert [sum(any('milk' in t.split()for t in r[2:6])for r in x),sum('milk' in r[7].split()for r in x),sum('milk' in r[-1].split()for r in x)]==[23,13,6]
print('100 局开局核对通过')
