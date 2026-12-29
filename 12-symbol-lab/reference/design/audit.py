"""Python 3.9+，离线复算本文的数学实验。可选传入本版本已提取的资源目录核对原值。"""
import hashlib,json,sys,math,csv
from pathlib import Path
from itertools import permutations
from fractions import Fraction as F
root=Path(__file__).resolve().parent
if len(sys.argv)>1:
    src=Path(sys.argv[1])
    stamps=json.loads((root/'inputs.json').read_text())
    for k,fp in stamps['selected_reference_files'].items():
        f=src/k
        assert hashlib.sha256(f.read_bytes()).hexdigest()==fp['sha256'],k
    def data(k):
        return json.loads((src/'JSON'/(k+' - JSON.json')).read_text())
    s,i,e=map(data,['Symbols','Items','Essences'])
    commons=[k for k,v in s.items() if v['rarity']=='common']
    people=[k for k in commons if 'doglikes' in s[k]['groups']]
    assert len(commons)==43 and people==['bounty_hunter','cultist','dwarf','gambler','miner','toddler']
    assert all(s[k]['value']=='1' for k in ['coin','flower','cat','pearl','cherry','dog'])
    for k,x in {'dog':[2],'cultist':[1,1,3],'d5':[1,5],'hearts':[1,1,3],'clubs':[1,1,3],'diamonds':[1,1,3],'spades':[1,1,3]}.items():
        assert s[k]['values']==x
    assert [int(s[k]['value']) for k in ['wolf','cultist','card_shark']]==[2,0,3]
    for k,x in {'red_suits':[7],'flush':[12],'lockpick':[35],'ritual_candle':[1],'quigley_the_wolf':[1],'oil_can':[5,2]}.items():
        assert i[k]['values']==x
    assert e['lunchbox_essence']['values']==[7,33] and e['adoption_papers_essence']['values']==[7,77]
    assert s['monkey']['values']==[6] and s['coconut']['values']==[2] and s['mrs_fruit']['values'][0]==1
    assert [int(s[k]['value']) for k in ['coconut','coconut_half']]==[1,2]
    assert 'food' not in s['coconut']['groups'] and 'food' in s['coconut_half']['groups']
    with (root/'symbols30.csv').open(encoding='utf-8-sig') as f:
        records=list(csv.reader(f))[1:]
        assert len({row[1] for row in records})==30
        for _,key,tier,base,_,groups,_,_ in records:
            assert [tier,base,groups.split()]==[s[key]['rarity'],s[key]['value'],s[key]['groups']]
    print('已核对源文件摘要和文中用到的关键数据。',file=sys.stderr)
def lab():
    rents=[25,50,100,150,225,300,350,425,575,625,675,777]
    spins=[5+k//2 for k in range(12)]
    rates=[0,0,1,1]+[2]*8  # 每槽 Rare 及以上，百分数
    floors=[0,0,0,0,0,1,1,1,2,3,3]
    ordinary=[F(3*(x-1)*y,100) for x,y in zip(spins,rates)]
    bonus=[m+F((3-m)*r,100) for m,r in zip(floors,rates[1:])]
    assert sum(spins)==90 and sum(ordinary)==F(39,10) and sum(bonus)==F(283,25)
    coins=1
    start=0
    cash=[]
    for need,N in zip(rents[:4],spins):
        gross=sum(min(20,5+start+k) for k in range(N))
        coins+=gross-N-need
        cash.append([gross,coins])
        start+=N
    assert cash==[[35,6],[60,11],[105,10],[120,-26]]
    def adjacent(a,b):
        return max(abs(a//5-b//5),abs(a%5-b%5))==1
    def q(k):
        return 1-sum(F(w*math.comb(n,k),20*math.comb(19,k)) for w,n in [(4,16),(10,14),(6,11)])
    assert q(1)==F(sum(adjacent(a,b) for a,b in permutations(range(20),2)),20*19)==F(11,38)
    def suits(r,b):
        t=r+b
        return t*(1+(t>=3))+(r*(r-1)+b*(b-1))*q(1)
    # 枚举全部三枚花色排布，独立核算公式。
    for red in range(4):
        vals=[6+2*sum(adjacent(p[a],p[b]) for a in range(3) for b in range(a) if (a<red)==(b<red)) for p in permutations(range(20),3)]
        assert F(sum(vals),len(vals))==suits(red,3-red)
    def find(n,k):
        return 1-F(math.comb(n-k,3),math.comb(n,3))**3
    def two(n):
        x=F(3,n)
        return 3*x*x-2*x**3
    def curve(base,goal):
        return [n*(n-1+base+(n>=goal)) for n in range(1,5)]
    return {
     '各期转数':spins,'各期租金':rents,'每次加一的本期毛收入与交租后差额':cash,
     '各期普通选择期望Rare以上':[float(x) for x in ordinary],
     '各次租后选择期望Rare以上':[float(x) for x in bonus],
     '租后贡献份额':float(sum(bonus)/(sum(bonus)+sum(ordinary))),
     '邻接概率k从0到19':[float(q(k)) for k in range(20)],
     '三转至少一次相邻仅一对象':float(1-(1-q(1))**3),
     '三红总期望':float(suits(3,0)),'二红一黑总期望':float(suits(2,1)),
     '邪教徒三版': [curve(1,999),curve(0,4),curve(0,3)],
     '三轮看到任一目标':{str((n,k)):float(find(n,k)) for n,k in [(43,6),(53,6),(53,8),(43,1),(53,1)]},
     '三轮至少两轮见到指定符号':{n:float(two(n)) for n in [43,53]},
     '猴子吃整颗后水果夫人分0至2枚半颗时的猴子奖励与永久增加':[[6*(1+(2-m)*2),m] for m in range(3)],
     '已转化狼与五面骰至少给3的概率':[1,3/5],
     '调酒师六次上盘至少触发一次':[1-(1-p)**6 for p in [.05,.1]],
     '新增第21枚给0到5币的整盘差额':[20*(w-2)/21 for w in range(6)],
     '开锁五转未开':[(1-x)**5 for x in [.20,.30,.35]],
     '额外留下一至七枚每转期望损失':[20*r/(20+r) for r in range(1,8)]}
if __name__=='__main__': print(json.dumps(lab(),ensure_ascii=False,indent=2))
