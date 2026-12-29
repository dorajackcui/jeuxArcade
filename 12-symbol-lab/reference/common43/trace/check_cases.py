"""第20层AI五局个案。用法 python3 check_cases.py trajectories_100.jsonl.gz > cases.csv"""
import csv
import gzip
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path

SHA = '79c9d79dffa68f14dc29150de811eb25565af13942d0245b477314abd3452388'
# 每个关键转记录上盘给钱者、转后永久值（钻石改为同屏数）、目标的离场明细。
CASES = {
    61: ('archaeologist miner ore shiny_pebble pearl sapphire',
         {2:'miner',4:'shiny_pebble',6:'ore',23:'ore',36:'archaeologist',38:'pearl',44:'sapphire'},
         {7:(None,'ore'),24:(None,'ore'),37:(1,'shiny_pebble'),38:(4,'shiny_pebble pearl pearl'),
          40:(5,'pearl'),53:(6,'sapphire')}),
    94: ('diver pearl anchor jellyfish sand_dollar oyster snail turtle crab',
         {9:'anchor',12:'diver',17:'oyster',19:'pearl',21:'snail',23:'turtle',27:'crab',31:'oyster',33:'oyster',37:'snail'},
         {13:(2,'pearl jellyfish'),15:(3,'sand_dollar'),19:(6,'anchor oyster pearl'),28:(8,'snail turtle'),
          31:(9,'pearl'),33:(11,'oyster pearl'),37:(12,'crab'),39:(13,'snail'),41:(14,'oyster'),42:(15,'pearl')}),
    64: ('mrs_fruit cherry coconut_half coconut', {6:'mrs_fruit',7:'coconut_half',16:'coconut',29:'coconut'},
         {7:(0,''),8:(1,'cherry'),11:(2,'coconut_half'),17:(4,'coconut coconut_half'),20:(5,'coconut_half'),
          33:(7,'coconut coconut_half'),35:(8,'coconut_half')}),
    83: ('amethyst light_bulb pearl dame golden_arrow', {9:'light_bulb',61:'amethyst',77:'golden_arrow',78:'dame'},
         {52:(None,''),62:(1,''),63:(1,''),64:(1,''),65:(1,''),66:(2,''),73:(3,''),74:(4,'light_bulb'),
          75:(4,''),83:(7,'')}),
    7: ('diamond coal', {14:'coal',32:'coal',51:'coal',67:'coal',77:'diamond'},
        {34:(1,''),55:(2,''),75:(3,''),76:(3,'')}),
}

def deck(s,key):
    return [x for x in s['deck'] if x['name']==key]

def fields(s,key,col):
    return sorted(int(x[col]) for x in deck(s,key))

def positions(s,key):
    return [j for j,k in enumerate(s['board'],1) if k==key]

def paid(a,b,key,n=1):
    assert len(deck(a,key))==len(deck(b,key))==len(positions(b,key))==n
    assert all(a[f].count(key)==b[f].count(key) for f in ['removed','destroyed'])
    for col in ['times_displayed','times_coins_given']:
        assert [v+1 for v in fields(a,key,col)]==fields(b,key,col)

def count(s,keys):
    return ' '.join(f'{key}×{len(deck(s,key))}' for key in keys if deck(s,key))

def check(i,g):
    names,takes,spins=CASES[i]
    keys=names.split()
    core=keys[0]
    a=g['init']
    seen=[]
    for j,e in enumerate(g['events'],1):
        b=e['after']
        op=e['op']
        act=op['op']
        t=b['spins']
        name=op.get('name','')
        if t>max(*takes,*spins):
            break
        gone=[Counter(b[f])-Counter(a[f]) for f in ('destroyed','removed')]
        focus=core
        if act=='take' and name in takes.values():
            assert takes[t]==name and name in op['offer'] and len(deck(b,name))==len(deck(a,name))+1
            seen.append(('take',t))
            focus=name
        elif i==61 and t==44 and act=='remove' and name=='miner':
            assert not deck(b,name) and gone[1][name]==1
            focus=name
            seen.append(('remove',t))
        elif act=='spin' and t in spins:
            seen.append(('spin',t))
            assert not a['boss'] and not b['boss'] and t==a['spins']+1
            assert a['cphase']=='spin' and b['cphase']==('add_item' if (i,t)==(83,52) else 'add_tile')
            result,loss=spins[t]
            if i==7:
                assert len(positions(b,core))==len(deck(b,core))==result
                if t==76:
                    paid(a,b,core,3)
                else:
                    assert 19 in fields(a,'coal','times_displayed') and len(deck(a,'coal'))==len(deck(b,'coal'))+1
                    assert not any(z['name'].startswith('time_machine') for z in a['items'])
                    assert len(deck(a,core))+1==result and fields(b,core,'times_coins_given')[0]==1
            else:
                if result is None:
                    focus='miner' if i==61 else 'light_bulb'
                else:
                    assert fields(b,core,'bonus')==[result]
                paid(a,b,focus)
                for k in set(loss.split()):
                    assert gone[i==94][k]==loss.split().count(k)
            if i==83 and t<=73:
                k='light_bulb'
                target='pearl' if t==52 else core
                x,y=[divmod(positions(b,z)[0]-1,5) for z in (k,target)]
                assert (max(abs(m-n) for m,n in zip(x,y))==1)==(t in (52,62,66,73))
                assert fields(b,k,'saved')==[{52:1,62:2,63:2,64:2,65:2,66:3,73:5}[t]]
                paid(a,b,k)
        else:
            a=b
            continue
        def change(key,col):
            return '→'.join(','.join(map(str,fields(s,key,col))) or '无' for s in (a,b))
        yield [i,g['seed_text'],j,t,act,name,' '.join(op.get('offer',[])),b.get('cphase'),
               count(a,keys),count(b,keys),*(' '.join(sorted(c.elements())) for c in gone),
               focus,change(focus,'times_displayed'),change(focus,'times_coins_given'),change(core,'bonus'),
               change('light_bulb','saved') if i==83 else '',change('coal','times_displayed') if i==7 else '',
               ' '.join(f'{k}@{p}' for p,k in enumerate(b['board'],1) if k in keys)]
        a=b
    assert sorted(seen)==sorted([('take',t) for t in takes]+[('spin',t) for t in spins]+([('remove',44)] if i==61 else []))

def main():
    path=Path(sys.argv[1])
    if not __debug__ or hashlib.sha256(path.read_bytes()).hexdigest()!=SHA:
        raise ValueError('请使用本批次文件，勿用 -O 跳过断言')
    with gzip.open(path,'rt',encoding='utf8') as f:
        data={i:json.loads(line) for i,line in enumerate(f,1) if i in CASES}
    rows=[row for i in CASES for row in check(i,data[i])]
    writer=csv.writer(sys.stdout,lineterminator='\n')
    writer.writerow('局号 种子 事件序号 转数 动作 选择或移除 候选 动作后阶段 相关库存前 相关库存后 新增摧毁 新增移除 计数对象 上盘次数 给钱次数 核心永久加值 灯泡命中计数 煤上盘次数 动作后相关格号'.split())
    writer.writerows(rows)

if __name__=='__main__':
    main()
