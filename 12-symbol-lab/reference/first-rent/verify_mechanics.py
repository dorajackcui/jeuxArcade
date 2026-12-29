"""只读复核用户的 Linux v1.2.24 ZIP 和社区 100 局轨迹。无需运行游戏，只用 Python 3.9+ 标准库。
python3 verify_mechanics.py luck-be-a-landlord-linux.zip trajectories_100.jsonl.gz [--csv opening.csv] [--old symbols.csv]
轨迹与版本信息 https://github.com/ziybkyle/lbal-rl/tree/8f229dd71937f17f4f49ce1decbfac06386724a0/alignment
本程序从给定版本的未加密 Godot 容器中只读数值表，用结算后盘面和转前库存核账。
只处理该批记录开局出现的规则，无法从种子预测或重放整局。行号见配套报告。
"""
from collections import Counter
import argparse, csv, gzip, hashlib, json, struct, zipfile
from pathlib import Path

ZIP_SHA='38e8e5d8f3cb286b7a6709efe6373e1cbf3bfdee327b46a59971828aec3d267b'
PACK_SHA='006db078ebc968fd6f08c43743fb13ba3adfbafc08d7fe3d52385c8520bd6fd4'
TRACE_SHA='79c9d79dffa68f14dc29150de811eb25565af13942d0245b477314abd3452388'
def require(condition, message):
    if not condition:
        raise ValueError(message)
def read_table(path):
    require(hashlib.sha256(path.read_bytes()).hexdigest()==ZIP_SHA,'ZIP 与报告版本不同')
    with zipfile.ZipFile(path) as z:
        require(z.testzip() is None,'ZIP CRC 校验失败')
        data=z.read('Luck be a Landlord.pck')
    require(hashlib.sha256(data).hexdigest()==PACK_SHA,'PCK 与报告版本不同')
    require(struct.unpack_from('<4sIIII',data)==(b'GDPC',1,3,4,4),'PCK 头不符')
    n,=struct.unpack_from('<I',data,84)
    pos=88
    print('Godot 3.4.4 ·',n,'files')
    for _ in range(n):
        size,=struct.unpack_from('<I',data,pos)
        pos+=4
        name=data[pos:pos+size].rstrip(b'\x00')
        pos+=size
        offset,length=struct.unpack_from('<QQ',data,pos)
        pos+=32
        if name==b'res://JSON/Symbols - JSON.json':
            return json.loads(data[offset:offset+length])
    raise ValueError('缺少符号数值表')

def counts(state):
    return Counter((e['name'],e['times_displayed'],e['times_coins_given']) for e in state['deck'])

def money(before,after,sym):
    """仅对给定样本条件核账。已知转后盘面，消失格的位置和骰子点数通常缺失。
    使用转前所有实例的基础值，转后才有的新形态也要记账。排除道具与超过 20 枚的局面。
    """
    assert not before['items'] and len(before['deck'])<=20
    board=after['board']
    prev=Counter(e['name'] for e in before['deck'])
    curr=Counter(v for v in board if v!='empty')
    assert curr==Counter(e['name'] for e in after['deck'])
    gone, added=prev-curr, curr-prev
    # 所有这一时段观察到的消失、变形或生成，按有向变化分类。
    assert (tuple(sorted(gone.elements())),tuple(sorted(added.elements()))) in {
        ((),()),(('egg',),('chick',)),(('chick',),('chicken',)),(('ore',),('shiny_pebble',)),
        (('milk',),()),(('candy',),()),(('present',),()),(('gambler',),())}
    value=lambda name,j=0: sym[name]['values'][j]
    base=sum(int(sym[k]['value'])*n for k,n in (prev+added).items())
    extra=0
    def adjacent(i):
        return [x for j,x in enumerate(board) if j!=i and abs(i%5-j%5)<=1 and abs(i//5-j//5)<=1 and x!='empty']
    for i,name in enumerate(board):
        if name=='anchor' and i in (0,4,15,19):
            extra+=value(name)
        if name=='dog' and any('doglikes' in sym[j]['groups'] for j in adjacent(i)):
            extra+=value(name)
        if name=='crab':
            extra+=value(name)*(board[i//5*5:i//5*5+5].count(name)-1)
        if name=='bee':
            extra+=value(name,1)*sum('beelikes' in sym[j]['groups'] for j in adjacent(i))
        if name!='empty':
            for source,group in [('bee','beelikes'),('light_bulb','gem')]:
                if group in sym[name]['groups']:
                    extra+=int(sym[name]['value'])*(value(source)**adjacent(i).count(source)-1)
    for e in before['deck']:
        if e['name'] in ('owl','crow','turtle') and e['times_displayed']+1>=value(e['name'],1):
            extra+=value(e['name'])
    extra+=gone['ore']*value('miner')
    extra+=gone['milk']*value('cat')
    extra+=(gone['present']+gone['candy'])*value('toddler')+gone['present']*value('present',1)
    if gone['gambler']:
        extra+=sum((e['times_displayed']+1)*value('gambler',1) for e in before['deck'] if e['name']=='gambler')
    # 不从余额倒推骰子、被摧毁者坐标或隐藏相邻关系。对缺失量只给范围。
    lo=hi=base+extra
    why=[]
    if curr['d3']:
        lo+=curr['d3']*value('d3')
        hi+=curr['d3']*value('d3',1)
        why.append('骰子点数未记录')
    if gone['gambler'] and curr['dog']:
        hi+=value('dog')*curr['dog']
        why.append('赌徒消失前与狗的距离未知')
    if gone['milk'] and curr['cat']>1:
        hi+=value('cat')*(curr['cat']-1)
        why.append('牛奶消失前邻猫数未知')
    return base,extra,lo,hi,'、'.join(why)

def audit(path,sym,output=None):
    require(hashlib.sha256(path.read_bytes()).hexdigest()==TRACE_SHA,'轨迹与报告使用的批次不同')
    rarity={k:{'common':'C','uncommon':'U','rare':'R','very_rare':'V',None:'-'}[v['rarity']] for k,v in sym.items()}
    print('base catalogue',dict(Counter(rarity.values())))
    hit=Counter()
    actual,bycol,bycell=Counter(),Counter(),Counter()
    rows=[]; kinds=set(); seeds=set()
    tiers={t:Counter() for t in [1,2,3,4,5,6,10,16]}
    with gzip.open(path,'rt',encoding='utf8') as f:
        for serial,line in enumerate(f,1):
            g=json.loads(line)
            seed=g['seed_text']; ev=g['events']
            require(seed not in seeds,seed)
            seeds.add(seed)
            choices={}
            for e in ev:
                s=e['after']
                if s.get('cphase')=='add_tile':
                    choices.setdefault(s['spins'],s)
                    kinds.update(s['offer'])
            for turn in tiers:
                if turn in choices:
                    s=choices[turn]
                    tiers[turn].update(rarity[v] for v in s['offer'])
                    hit['groups'+str(turn)]+=1
            for n in range(6,10):
                if n not in choices: continue
                a=choices[n]
                if 'R' in [rarity[x] for x in a['offer']]:
                    hit['rare6_9']+=1
                    previous=next(ev[k-1]['after'] for k,e in enumerate(ev) if e['op']['op']=='spin' and e['after']['spins']==n)
                    hit['capsule6_9']+=(Counter(a['destroyed'])-Counter(previous['destroyed']))['rarity_capsule']>0
            hit['repeat']+=sum(bool(set(choices[n]['offer'])&set(choices[n+1]['offer'])) for n in range(1,4))
            hit['milk_4']+=any('milk' in choices[n]['offer'] for n in range(1,5))
            hit['milk_taken']+=any(e['op'].get('phase')=='add_tile' and e['op'].get('name')=='milk' and e['op']['op']=='take' and e['after']['spins']<=4 for e in ev)
            hit['milk_destroyed']+='milk' in choices[5]['destroyed']
            ids=[i for i,e in enumerate(ev) if e['op']['op']=='spin'][:6]
            require(len(ids)==6,seed)
            for n,i in enumerate(ids,1):
                a=ev[i]['after']; offer=a['offer']
                require(len(offer)==3 and a['cphase']=='add_tile' and a['spins']==n,seed)
                hit['duplicate']+=len(set(offer))!=3
                if n==6: continue
                before=g['init'] if not i else ev[i-1]['after']
                b=ev[i+1]['after']; op=ev[i+1]['op']
                require(op['phase']=='add_tile' and a['coins']==b['coins'] and a['rents']==int(n==5),seed)
                diff=[p for p in range(20) if a['board'][p]!=b['board'][p]]
                colsize=''
                if op['op']=='take':
                    name=op['name']
                    require(name in offer and len(diff)==1 and a['board'][diff[0]]=='empty' and b['board'][diff[0]]==name,seed)
                    require(counts(a)+Counter({(name,0,0):1})==counts(b),seed)
                    c=Counter(k%5 for k,v in enumerate(a['board']) if v=='empty')
                    colsize=c[diff[0]%5]
                    actual[colsize]+=1
                    for v in c.values():
                        bycol[v]+=1/len(c)
                        bycell[v]+=v/sum(c.values())
                    hit['take']+=1
                else:
                    require(op['op']=='skip' and not diff and counts(a)==counts(b),seed)
                    hit['skip']+=1
                base,extra,lo,hi,why=money(before,a,sym)
                gross=a['coins']-before['coins']+1+25*a['rents']
                hit['interval' if lo!=hi else 'exact']+=1
                hit['mismatches']+=not lo<=gross<=hi
                rows.append([serial,seed,n,before['coins'],base,extra,lo,hi,gross,why,25*a['rents'],a['coins'],' '.join(offer),op.get('name','skip'),b['coins'],colsize])
    print('runs',len(seeds),'unique offer IDs across all add_tile states',len(kinds),'all ranked IDs match',kinds=={k for k in sym if rarity[k]!='-'})
    print('base tiers of first offers', {k:dict(v) for k,v in tiers.items()})
    print(dict(hit))
    print('empty cells per selected column / observed / equal columns / equal cells')
    for k in range(1,5):print(k,actual[k],round(bycol[k],2),round(bycell[k],2))
    if output:
        with output.open('x',encoding='utf-8-sig',newline='') as dst:
            w=csv.writer(dst)
            w.writerow('序号 种子 第几转 转前余额 旧形态及新增基础值 可确定加成 毛收入下界 毛收入上界 实际毛收入 区间原因 已扣租金 选前余额 三个候选 决定 选后余额 所选列原有空位数'.split())
            w.writerows(rows)
    require(hit['mismatches']==0,'有转数无法解释，请看核账 CSV')
    return hit
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('zip',type=Path)
    p.add_argument('logs',type=Path)
    p.add_argument('--old',type=Path)
    p.add_argument('--csv',type=Path)
    args=p.parse_args()
    s=read_table(args.zip)
    if args.old:
        with args.old.open(encoding='utf-8-sig') as src:
            rows=list(csv.reader(src))[1:]
        for k,cn,en,r,v,tags,*rest in rows:
            require([{'common':'普通','uncommon':'非普通','rare':'稀有','very_rare':'非常稀有'}[s[k]['rarity']],s[k]['value'],' | '.join(s[k]['groups'])]==[r,v,tags],k)
        print(len(rows),'symbol IDs, base tiers, values and groups matched. Effect text requires manual review.')
    audit(args.logs,s,args.csv)
if __name__=='__main__':main()
