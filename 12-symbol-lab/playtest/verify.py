"""Python 3.9+ / standard library. Audit published facts, without either game."""
import csv
import json
import math
from collections import Counter, defaultdict
from fractions import Fraction
from pathlib import Path
from decimal import Decimal, ROUND_CEILING

HERE=Path(__file__).resolve().parent
DATA=HERE/'data'
BOOK=HERE.parent/'dice-a-million'

def rows(file):
    with file.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))

def read(file):
    return json.loads(file.read_text(encoding='utf-8'))

def require(ok, label):
    if not ok:
        raise ValueError(label)

def name(uid):
    return uid.split('#')[0]

def landlord():
    spins=read(DATA/'landlord.json')
    table=rows(DATA/'spins.csv')
    offers=rows(DATA/'offers.csv')
    rents={r['id']:r for r in rows(DATA/'rents.csv')}
    byturn=defaultdict(list)
    for choice in offers:
        group=byturn[choice['id']]
        group.append(choice)
        ids=choice['choices'].split()
        require(len(ids)==int(choice['n']) and int(choice['offer'])==len(group),choice)
        decision=choice['decision']
        require((choice['pos'] and decision==ids[int(choice['pos'])-1])
                or decision in ('skip','reroll'),choice)
    totals=rows(DATA/'landlord-runs.csv')
    require(len(table)==len(spins)==801 and len(offers)==1096,'landlord length')
    require(len(rents)==108 and sum(r['result']=='paid' for r in rents.values())==106,'rents')
    require(len(totals)==10 and sum(int(q['won']) for q in totals)==8,'games')
    require(sum(int(q['winFlags']) for q in totals)==9,'victory flags')
    selection=Counter(('reroll' if c['decision']=='reroll' else 'skip' if c['decision']=='skip' else 'take')
                      for c in offers if c['kind']=='symbol')
    require(selection==Counter(take=567,skip=325,reroll=81),'symbols')
    for a,t in zip(spins,table):
        key=a['id']
        require(all((str(a[k]) if a[k]!=None else '')==v for k,v in t.items()),key)
        require(len(a['values'])==len(a['initial'])==len(a['final'])==20,key)
        require(len(a['gear'])==len(a['gearValue']),key)
        require(sum(a['values'])==a['symbols'] and sum(a['gearValue'])==a['items'],key)
        require(a['symbols']+a['items']==a['gross'] and a['open']-1+a['gross']==a['close'],key)
        require(len(byturn[key])==a['offers'],key)
    for summary in totals:
        rid=summary['id']
        group=[a for a in spins if a['id'][:3]==rid]
        money=1
        start=1
        for j,a in enumerate(group,1):
            key=a['id']
            require(key==f'{rid}-{j:03}' and money+a['between']==a['open'],key)
            money=a['close']
            if a['due']:
                bill=rents[key]
                require(int(bill['start'])==start and a['due']==int(bill['due']),key)
                money+=int(bill['nonspin'])
                require(money==a['paidAt'] and money-a['due']==int(bill['margin']),key)
                if bill['result']=='paid':
                    money-=a['due']
                    start=money
                else:
                    require(money<a['due'] and j==len(group),key)
        require(money==int(summary['end']) and sum(x['gross'] for x in group)==int(summary['gross']),rid)
        require(len(group)==int(summary['spins']),rid)
    ledger={s['id']:s for s in spins}
    require(ledger['L02-046']['values'][16]==(1+24+12+18+36+18)*2==218,'monkey')
    require(ledger['L07-032']['values'][17:19]==[39*4*2,(1+25)*2],'arrows')
    require(ledger['L10-075']['values'][7:9]==[21,3] and ledger['L10-075']['values'][14]==63,'mouse')
    f=rows(DATA/'fruit.csv')
    events=[(s['id'],pos,obj,direct) for s in spins for pos,obj,direct in s.get('fruit',[])]
    require(events==[(q['spin'],5*(int(q['row'])-1)+int(q['column'])-1,q['fruit'],int(q['sameSpinSeed'])) for q in f],'fruit data')
    require(len(f)==62 and sum(int(q['eventAtCell'])>1 for q in f)==16,'fruit overlap')
    require(Counter(q['fruit'] for q in f)==dict(orange=21,peach=15,coconut_half=15,coconut=7,cherry=4),'fruit')
    require(ledger['L10-092']['paidAt']+sum(s['gross']-1 for s in spins[-8:])-777==2755,'boss')
    print('Landlord    10 runs / 801 spins / 1,096 choices / 108 bills / 62 fruit events OK')
    return set(ledger)

def dice():
    book=read(DATA/'dice.json')
    flat={r['turn']:r for r in rows(DATA/'throws.csv')}
    battles={r['battle']:r for r in rows(DATA/'battles.csv')}
    finales={r['run']:r for r in rows(DATA/'finales.csv')}
    ledger={}
    census=Counter()
    for run in book:
        total=peak=0
        for j,b in enumerate(run['stages'],1):
            row=battles[b['key']]
            money=b['open']
            h=(j-1)//6+1
            require(b['battle']==j and len(b['turns'])==min(5,j+2),b['key'])
            for obj in b['rings']:
                census[run['run'],h,'戒指',obj]+=1
            for i,t in enumerate(b['turns'],1):
                key=t['key']
                ledger[key]=t
                w=flat[key]
                require(all(int(w[k])==t[k] for k in ('open','main','extra','gain','close','cumulative')),key)
                require(w['tray'].split()==t['tray'] and w['cast'].split()==t['cast'],key)
                require(list(map(int,w['selected_slots'].split()))==t['pick'],key)
                cast=Counter(t['tray'][n-1] for n in t['pick'])
                require(cast==Counter(t['cast']) and len(set(t['pick']))==len(t['cast']),key)
                require(cast+Counter(t['left'])==Counter(t['tray']),key)
                require(t['tray'][:len(t['carry'])]==t['carry'],key)
                if i<len(b['turns']):
                    require(Counter(t['left']+t['extraHands'])==Counter(b['turns'][i]['carry']),key)
                require(t['main']+t['extra']==t['gain'] and money==t['open'],key)
                money+=t['gain']
                total+=t['gain']
                peak=max(peak,t['gain'])
                require(t['cumulative']==total and money==t['close'],key)
                for s in t['cast']:
                    census[run['run'],h,'骰子',name(s)]+=1
                for s in t['spent']:
                    census[run['run'],h,'卡片',s]+=1
            total+=b['chest']
            require(b['afterPay']==money-b['goal']>=0 and b['gain']==money-b['open'],b['key'])
            require(int(row['target'])==b['goal'] and int(row['gain'])==b['gain'],b['key'])
            require(len(b['entry'])==int(row['entry_stock']),b['key'])
        z=finales[run['run']]
        require(int(z['total'])==total==run['total'] and peak==run['peak'],run['run'])
        require(int(z['final'])==run['final']<int(z['doorGoal']),run['run'])
    require(len(battles)==36 and len(ledger)==len(flat)==174,'throws')
    require(Counter(len(t['cast']) for t in ledger.values())=={3:1,4:5,5:135,6:29,7:4},'distribution')
    require(sum(t['extra']>0 for t in ledger.values())==71,'extra dice')
    require(sum(len(t['spent']) for t in ledger.values())==32,'cards')
    require(sum(t['source']=='states' for t in ledger.values())==171,'state coverage')
    require(sum(b['first']==0 for r in book for b in r['stages'])==18,'savings')
    # Consistency of arithmetic. A fitted partition alone does not prove the execution order.
    calc={
        'D01.04.2':195*4+7*12,
        'D01.06.1':4*(62+15+14+16+19)+6*14,
        'D01.12.1':6*9*6400+17*64,
        'D01.12.4':4*8**5*(4*4+100),
        'D01.13.1':(3*10+10+1+1)*(8*120*2*8*8*4*4*3),
        'D01.13.4':5*6*8+3*3+9,
        'D02.01.1':3*math.ceil(2*1.2)+2,
        'D02.02.1':13+10+6+9+1,
        'D02.03.2':35*5+3+3+1,
        'D02.03.3':11*2+2*8*2+2*9*6,
        'D02.03.5':84+10+9+54+78,
        'D02.05.3':1399+5*math.ceil(5*12.5)+2,
        'D02.06.2':(11+7+7+6)*140+9*420+8*168+6*980+2*70,
        'D02.06.5':580+2*2*2,
        'D02.13.1':math.ceil(150*5/4)+3*42+21+10,
        'D02.13.2':2*384000+128000+2*80640+150*3200+6*80640+2*18*3200,
        'D02.15.5':4*101+353+3780+404,
        'D02.18.4':2*59+2*207+5900+118,
    }
    common=5*4*45*2*45*4*5
    main=(7*3*14+5*3*11+10*3*11+8*10+12*16*2)*common*84//100
    extra=(6*12*16*(84+10)+3*12*16*10+2*2*42*10+15*11*10)*common//100
    require([main,extra]==[ledger['D02.12.2'][v] for v in ('main','extra')],'D02.12.2 fit')
    factor=Decimal('11.19')*4**8
    calc['D02.18.1']=int(factor*1000)+int((24*Decimal('26.4')*factor).to_integral_value(rounding=ROUND_CEILING))
    for k,v in calc.items():
        require(ledger[k]['gain']==v,k)
    print('Dice        2 runs / 36 battles / 174 rolls / 2 finales / 20 worked examples OK')
    return set(ledger),census

def chances(pool,unit,draws):
    """One slot or three distinct eligible offers. Weight of each eligible ID stays fixed."""
    result=[Fraction() for _ in pool]
    def visit(n, mass, left):
        total=sum(x*y for x,y in zip(n,unit))
        for i,weight in enumerate(unit):
            if weight*n[i]==0:
                continue
            p=mass*n[i]*weight/total
            result[i]+=p
            if left>1:
                m=list(n)
                m[i]-=1
                visit(m,p,left-1)
    visit(pool,Fraction(1),draws)
    return [p/c if c else Fraction() for p,c in zip(result,pool)]

def audit_items(census):
    entries=rows(BOOK/'items.csv')
    require(Counter(q['类型'] for q in entries)==dict(骰子=69,戒指=45,卡片=13),'roster')
    require(len({q['编号'] for q in entries})==len(rows(BOOK/'matrix.csv'))==127,'IDs')
    for x in entries:
        for r in ['D01','D02']:
            count=0
            for h in (1,2,3):
                n=census.pop((r,h,x['类型'],x['识别名']),0)
                require(int(x[f'{r}_幕{h}'])==n,x['编号'])
                count+=n
            require(int(x[r+'_合计'])==count,x['编号'])
    require(all(k[3]=='hollow' for k in census) and sum(census.values())==128,'hidden ID')
    for r in rows(BOOK/'rates.csv'):
        group=['普通','罕见','稀有','传奇']
        k=group.index(r['稀有度'])
        n=[14,31,18,6]
        u=n if r['范围']=='全开' else [12,21,7,1]
        w={'普通骰奖励':[400,550,45,6],'常规骰子包':[0,950,45,6],'高阶骰奖励':[0,0,970,31]}[r['来源']]
        for d,col in ((1,'指定已开单件首格'),(3,'指定已开单件三选一出现')):
            if not r[col]:
                continue
            p=chances(u,[Fraction(a,b) for a,b in zip(w,n)],d)[k]
            require(f'{float(p)*100:.6f}%'==r[col],r)
    print('Catalogue   127 entries / 6 exposure columns / 24 supply rows OK')

if __name__=='__main__':
    lkeys=landlord()
    dkeys,census=dice()
    audit_items(census)
    cases=rows(DATA/'cases.csv')
    for case in cases:
        require(case['id'] in lkeys|dkeys and None not in case,case)
    print(f'Replay      {len(cases)} annotated positions OK')
