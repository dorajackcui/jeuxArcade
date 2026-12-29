"""Python 3.9+，不带参数复算抽取模型，加原始轨迹路径则复算 100 局统计。"""
from pathlib import Path
from collections import defaultdict,Counter
from math import comb
from functools import lru_cache
import csv,json,gzip,hashlib,sys
root=Path(__file__).resolve().parent
with (root/'symbols.csv').open(encoding='utf-8-sig') as f:
    db={r[0]:{'rarity':r[2]} for r in list(csv.reader(f))[1:]}
pool={k for k,v in db.items() if v['rarity']=='common'}
starter={'cat','coin','pearl','flower','cherry'}
with (root/'pairs.csv').open(encoding='utf-8-sig') as f:
    edges=[(r[0],r[1])for r in list(csv.reader(f))[1:]]
assert len(pool)==43 and len(set(edges))==22
N=len(pool)
def sim(pop,edges,starter,D=4):
    adj=defaultdict(set)
    for i,j in edges:adj[i].add(j);adj[j].add(i)
    @lru_cache(None)
    def solve(s,k):
        if not k:return 0.0
        if k==1:return 1-comb(len(pop)-len(s),3)/comb(len(pop),3)
        # 每个候选可获得的未来成功率，从低到高排序。三选一选取最高，排位 n 的候选会赢过 C(n,2) 种二元组。
        vs=sorted(1.0 if i in s else solve(s|adj[i],k-1) for i in sorted(pop))
        return sum(comb(n,2)*v for n,v in enumerate(vs))/comb(len(pop),3)
    return [solve(frozenset().union(*(adj[i] for i in starter)),k) for k in range(1,D+1)]

def model(n):
    assert n>=43
    pop=pool|set(map(str,range(n-N)))
    return [sim(pop,ed,starter) for ed in [[('mouse','cheese')],[('cat','milk')],[('cat','milk'),('bee','flower'),('light_bulb','pearl')],edges]]
def fits(e,slots):
 a,b=e
 return any(a in x and b in y and (i!=j or i==0 and a!=b) for i,x in enumerate(slots) for j,y in enumerate(slots))

def run(path):
    assert hashlib.sha256(Path(path).read_bytes()).hexdigest()=="79c9d79dffa68f14dc29150de811eb25565af13942d0245b477314abd3452388"
    rows=[]
    with gzip.open(path,'rt') as f:
     for num,line in enumerate(f,1):
        g=json.loads(line); t=[];pick=[];q=[];dest=[]
        assert set(g['init']['board'])-{'empty','dud'}==starter
        for e in g['events']:
            a=e['after'];op=e['op']
            if op['op']=='spin' and a['spins']<=5:
                assert a['rents']==int(a['spins']==5);t.append(a['offer']);q.append(a['coins']);dest.append(a['destroyed'])
            if op.get('phase')=='add_tile' and op['op'] in ('take','skip') and a['spins']<=4:
                pick.append([op.get('name','skip')])
        assert len(t)==5 and len(pick)==4
        assert all(len(set(l))==3 and set(l)<=pool for l in t[:4])
        assert all(db[l]['rarity']=='uncommon' for l in t[-1])
        offers=[starter]+t[:4];ch=[starter]+pick
        matches=[e for e in edges if fits(e,offers)]
        got=[e for e in edges if fits(e,ch)]
        scored=lambda a:any(set(l)&{a} for l in t[:4])
        rows.append([num,g['seed_text'],*[' '.join(l) for l in t], ' '.join(l[0] for l in pick),int(scored('milk')),int(any(scored(k) for k in ['milk','light_bulb','bee'])),int(fits(('mouse','cheese'),offers)),int(bool(matches)),int(bool(got)),q[-1],' '.join('+'.join(x) for x in matches),' '.join('+'.join(x) for x in got),' '.join(dest[-1])])
    assert len(rows)==100
    return rows

if __name__=='__main__':
    for n in [43,53,150]:
        print('池大小',n,'依次为老鼠奶酪、猫奶、开局三种搭配、全部22种，组内从一到四轮')
        for r in model(n):print([round(x*100,4) for x in r])
    if len(sys.argv)>1:
        rows=run(sys.argv[1])
        assert [sum(r[k]for r in rows)for k in range(8,13)]==[23,57,2,82,55]
        with (root/'openings.csv').open(encoding='utf-8-sig') as f:
            assert list(csv.reader(f))[1:]==[list(map(str,r)) for r in rows]
        print('100 局开局逐行复算一致。')
