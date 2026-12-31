"""Verify the public archive, without needing either game, the internet or third-party modules."""
from pathlib import Path
from collections import Counter
from hashlib import sha256
from math import prod
from argparse import ArgumentParser
import csv
import json
import zipfile
import re
import base64
import sys

sys.dont_write_bytecode = True
from fifth import verify as fifth

ROOT = Path(__file__).resolve().parent
WEB = 'Dice Everything'
DEMO = 'Dice A Million Demo'
USERS = {'甲':'alpha', '乙':'beta'}


def sheet(path):
    with (ROOT / path).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def number(s):
    return int(s.lstrip('约'))


def photos(supplement, output):
    images = {r['path']:r for r in sheet('photos.csv')}
    assert Counter(r['location'] for r in images.values()) == {'Git':163, 'Supplement':872}
    wanted = {p for p, item in images.items() if item['location']=='Supplement'}
    if supplement:
        with zipfile.ZipFile(supplement) as z:
            assert set(z.namelist()) == wanted and len(z.namelist()) == len(wanted)
            for path in wanted:
                data = z.read(path)
                assert len(data) == int(images[path]['bytes'])
                assert sha256(data).hexdigest() == images[path]['sha256'], path
    for f in ROOT.glob('*/notes/*.md'):
        for ref in re.findall(r'([a-zA-Z0-9_][a-zA-Z0-9_.-]*\.png)', f.read_text('utf-8')):
            assert any(f'{f.parents[1].name}/{d}/{ref}' in images for d in ('work/die','web')), ref
    doc = (ROOT/'index.html').read_text('utf-8')
    matches = re.findall(r'<img [^>]*?src="([a-zA-Z0-9_./-]+[.]png)"', doc)
    shots = sheet('screens.csv')
    assert len(shots)==len(matches)==77
    for item, path in zip(shots,matches):
        assert path == '/'.join([USERS[item['试玩者']], 'web' if item['游戏']==WEB else 'work/die', item['原始截图']])
        data=(ROOT/path).read_bytes()
        assert sha256(data).hexdigest()==item['原图 SHA-256']==images[path]['sha256']
        if output:
            doc = doc.replace(f'src="{path}"','src="data:image/png;base64,'+base64.b64encode(data).decode('ascii')+'"',1)
    if output:
        with output.open('x', encoding='utf-8', newline='') as f:
            f.write(doc)
    return doc


def validate_web(rows):
    supply=sheet('web-supply.csv')
    items={d['编号']: d['名称'] for d in sheet('web-items.csv')}
    assert len(supply)==52 and len(items)==61
    assert sum(s['决定']=='换货' for s in supply)==8
    for name, slug in USERS.items():
        export = next((ROOT / slug / 'web').glob('export-*.json'))
        d = json.loads(export.read_text('utf-8'))
        assert (d['seed'], d['version'], d['game'], d['phase']) == (31216,7,WEB,'won')
        events=[e for e in d['events'] if e[1]=='cast']
        assert len(events)==(38 if name=='甲' else 44)
        assert int(d['score'])==sum(int(e[3]) for e in events)
        assert int(d['peak'])==max(int(e[3]) for e in events)
        sales=[q for q in supply if q['试玩者']==name and q['决定']!='换货']
        assert len(sales)==22
        assert len(d['history'])==12
        for h in d['history']:
            n=h['n']
            balance=int(h['carry'])
            for t in h['turns']:
                e=events.pop(0)
                r=rows[name,WEB,n,t['turn']]
                assert e==[n,'cast',t['order'],t['score']]
                assert [x['u'] for x in t['table'] if not x['extra']]==t['order']
                assert sum(x['local'] for x in t['table'])+t['baseplus']==int(t['base'])
                assert sum(x[1] for x in t['flat'])==t['baseplus']
                assert prod(x[1] for x in t['mod'])==int(t['mult'])
                points=int(t['base'])*int(t['mult'])+int(t['prev'])
                assert points==int(t['score'])==int(r['得分']) and int(r['投前分数'])==balance
                balance+=points
            for x in h['rewards']:
                sale=sales.pop(0)
                assert int(sale['关'])==n
                assert [items[k] for k in x['options']]==[sale['候选'+str(i)] for i in range(1,4)]
                assert sale['决定']==(items[x['pick']] if x['pick'] else '跳过')
            assert balance==int(h['total'])==int(h['carry'])+int(h['earned'])
        assert not events and not sales
    context=sheet('web-context.csv')
    assert len(context)==82
    for x in context:
        r=rows[x['试玩者'],WEB,int(x['关']),int(x['投次'])]
        assert int(x['底分'])*int(x['整手倍率'])+int(x['额外历史分'])==int(x['得分'])==int(r['得分'])
        assert len(x['实投顺序'].split('、'))==int(x['手投件数'])<=int(x['可投上限'])
        assert len(x['出手前整手'].split('、'))==int(x['可见件数'])
        assert len(r['网页结算点数'].split('、'))==int(x['落桌件数'])
    assert sum(x['手投件数']==x['可投上限'] for x in context)==78


def validate_demo(rows):
    context=sheet('demo-context.csv')
    totals=Counter()
    assert len(context)==156
    seen=set()
    for x in context:
        user=x['试玩者']
        key=(user,DEMO,int(x['战']),int(x['投次']))
        assert key not in seen
        seen.add(key)
        r=rows[key]
        assert (r['投前分数'],r['得分'],r['投后分数'])==(x['投前余额'],x['本投增量'],x['支付前余额'])
        totals[user]+=int(x['本投增量'])+int(x['另计金箱'])
        assert totals[user]==int(x['累计含金箱'])
    assert {k for k in rows if k[1]==DEMO}-seen=={('甲',DEMO,13,6),('乙',DEMO,19,1)}
    assert rows['乙',DEMO,19,1]['得分']=='275'


def main():
    args=ArgumentParser()
    args.add_argument('--supplement', type=Path, help='optional 872 PNG zip')
    args.add_argument('--offline', type=Path, help='create a new HTML with all 77 images embedded')
    arg=args.parse_args()
    if not __debug__:
        raise SystemExit('Run without -O to enable the checks.')
    for r in sheet('manifest.csv'):
        b=(ROOT/r['path']).read_bytes()
        assert len(b)==int(r['bytes']) and sha256(b).hexdigest()==r['sha256'], r['path']
    doc=photos(arg.supplement,arg.offline)
    csvtext=json.JSONDecoder().raw_decode(doc.split(',csvData=',1)[1])[0]
    assert csvtext==(ROOT/'paired-throws.csv').read_bytes().decode('utf-8-sig')
    rows={}
    for row in sheet('paired-throws.csv'):
        battle=row['战或关']
        n=19 if battle=='百万挑战' else int(battle.split()[1])
        key=(row['试玩者'],row['游戏'],n,int(row['投次']))
        assert key not in rows
        rows[key]=row
        if key==('甲',DEMO,13,6):
            assert row['投后分数']=='约8060' and row['得分']=='约3460'
        else:
            assert int(row['投前分数'])+int(row['得分'])==int(row['投后分数'])
        assert (int(row['投前分数'])>=int(row['目标']))==(row['开投前已达标']=='是')
    assert Counter(k[:2] for k in rows)=={('甲',DEMO):69,('乙',DEMO):89,('甲',WEB):38,('乙',WEB):44}
    validate_demo(rows)
    validate_web(rows)
    for pair, slug in USERS.items():
        assert sheet(slug+'/demo-input.csv')[-1]['UTC'] < next(a['UTC'] for a in sheet(slug+'/web-input.csv') if a['操作段或截屏']=='操作段')
    fifth()
    print('PASS   240 throws / 82 web receipts / 156 demo snapshots / 52 reward screens / 77 gallery images')


if __name__=='__main__':
    main()
