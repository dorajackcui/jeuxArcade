"""Reproduce the keyword audit of the local Steam / author blog snapshots.

python3 authorbuilds.py [full.body] [designer/primary]
Outputs go alongside this script. Python 3.9+, standard library only.
"""
import csv
import datetime
import json
import re
import sys
from collections import Counter
from pathlib import Path

OUT = Path(__file__).resolve().parent
STEAM = Path(sys.argv[1]) if len(sys.argv)>1 else Path('full.body')
BLOG = Path(sys.argv[2]) if len(sys.argv)>2 else Path('designer/primary')
PAT = re.compile(r'\b(?:builds?|strateg(?:y|ies)|runs?|archetypes?)\b',re.I)
PUBLIC = 'https://steamcommunity.com/games/1404850/announcements/detail/'
# These are Steam announcement IDs resolved via the news redirect, not feed gids.
ids = {
    326:'3051721152650359038', 316:'3049471889098458558', 311:'3041591859999248110',
    288:'5652561542225446370', 242:'4271087968787433636', 231:'2976304885455876914',
    227:'3023596067387848672', 171:'3210512992268460828', 42:'5302478229888559720',
    41:'5302478229895828744', 140:'3396296624397986396', 8:'4208126261065721907',
    300:'3070868427009823093', 278:'2993187041053089704', 334:'2953765324053138769',
    335:'2953765324049670067', 333:'3055097584340741788', 306:'3016823329564341799',
    343:'2918854184876411980', 342:'3951311355465859079', 320:'3051721340903941552',
    318:'5824813360329132494', 302:'3111399556282858234', 296:'5756141710423974002',
    219:'4317258105096362326', 217:'4317258105096922972', 159:'5157201627304113496',
    147:'3396295355237749722', 120:'5657109443578379388', 111:'3397428864415420004',
    91:'6609626465460270666', 28:'3873723212314205573', 7:'4204749829166067442'
}
sources = {}
hits = {}
def register(key, date, title, url, lines):
    sources[key]=(date,title,url)
    for i, line in enumerate(lines,1):
        if PAT.search(line):
            hits[f'{key}-{i}']=line
feed=json.loads(STEAM.read_text(encoding='utf-8'))['appnews']
assert feed['appid']==1404850 and len(feed['newsitems'])==feed['count']==344
for i,item in reversed(list(enumerate(feed['newsitems']))):
    if item['author']!='TrampolineTales' or item['feedname']!='steam_community_announcements':
        continue
    date=datetime.datetime.fromtimestamp(item['date'],datetime.timezone.utc).date().isoformat()
    url=PUBLIC+ids[i] if i in ids else 'https://store.steampowered.com/news/externalpost/steam_community_announcements/'+item['gid']
    assert not PAT.search(item['title'])
    register('S'+str(i),date,item['title'],url,item['contents'].splitlines())
urls=(BLOG/'urls').read_text(encoding='utf-8').splitlines()
for post in sorted(BLOG.glob('*.txt')):
    key='B'+post.stem
    lines=post.read_text(encoding='utf-8').splitlines()
    raw=post.with_suffix('').read_text(encoding='utf-8')
    date=re.search(r'article:published_time" content="(.{10})',raw)[1]
    register(key,date,lines[0],urls[int(post.stem)],lines)
assert Counter(k[0] for k in sources)=={'S':340,'B':13}
assert Counter(k[0] for k in hits)=={'S':72,'B':26}

# Each entry contains one short verbatim phrase, a human interpretation and
# the corroborating matches. Two coordinated item names share a single phrase.
entries=[
    ('花色','独立点名','S326-62','Suits builds','四种扑克牌花色算一个方向。作者另称它是 symbol archetype。','S316-62 S42-39 S42-45 S41-59 S41-71 B49-17 B49-19 B43-45 B43-51'),
    ('种子／植物','独立点名','S326-71','Seed/Plant builds','按原文斜线保留一个名称。肥料可以强化其中的种子路线。',''),
    ('猫','独立点名','S316-68','Cat builds','作者借黑猫道具解释猫构筑的风险。',''),
    ('忍者和老鼠','独立点名','S316-80','Ninja and Mouse build','作者按同名道具称呼这套构筑，两个符号合计一项。','S41-53 B43-42'),
    ('邪教徒','独立点名','S311-50','Cultist build','作者也用它解释为什么不希望每局都能强凑同一套。','S41-51 S41-79 B43-41 B43-55 B13-5'),
    ('兔子','独立点名','S242-135','Rabbit build','更早的第 7 号补丁已出现 builds with Rabbits。','S288-60'),
    ('重仓赏金猎人','独立点名','S288-70','Bounty Hunter-heavy builds','这段也提及扎罗夫的合同。与扎罗夫存在交集。',''),
    ('X 光机','并列点名','S231-55','X-ray Machine and Fertilizer builds','同一句的第一件道具，作用于矿石开出的宝石。',''),
    ('肥料','并列点名','S231-55','X-ray Machine and Fertilizer builds','同一句的第二件道具，作用于种子长出的植物。',''),
    ('灵魂','独立点名','S171-108','Spirit builds','作者用流氓的改动说明为什么要加强灵魂。',''),
    ('扎罗夫','独立点名','S41-49','Zaroff builds','作者将扎罗夫将军和扎罗夫的合同放在同一段讨论。','B43-40'),
    ('喜剧演员','独立点名','S41-77','Comedian build','作者讨论香蕉和香蕉皮的加成何时能发挥作用。','B43-54'),
    ('熊与蜂巢','具体用例','S171-100','a build with Maxwell the Bear and Beehives','作者用道具 Maxwell the Bear 和蜂巢举例。蜂巢产蜜，熊吃蜜，道具增强熊。','')
]
covered={}
def note(key, label):
    assert key in hits,key
    covered.setdefault(key,[]).append(label)
def add_many(keys, label):
    for key in keys.split():
        note(key,label)
rows=[]
for name,category,anchor,phrase,remark,extra in entries:
    assert phrase in hits[anchor],(anchor,phrase)
    note(anchor,category+' · '+name)
    add_many(extra,'同一方向 · '+name)
    date,title,url=sources[anchor.split('-')[0]]
    more=[k for k in extra.split() if k.startswith('B') and k.split('-')[0] in ('B13','B43','B49')]
    blog='、'.join(dict.fromkeys(sources[k.split('-')[0]][2] for k in more))
    rows.append([name,category,phrase,remark,date,title,url,anchor,extra,blog])
assert len(set(r[0] for r in rows))==13
assert Counter(r[1] for r in rows)=={'独立点名':10,'并列点名':2,'具体用例':1}

# Explicit coding of every remaining hit, with no default catch-all.
add_many('S8-7 S8-9 S8-11 S8-13 S8-17','不计 · 速通竞赛的参赛规则或纪录')
add_many('S140-15 S140-16','不计 · 联动挑战只要求曾拿过老鼠并获胜')
add_many('S227-52','不计 · 切换冷冻披萨精华的操作策略')
add_many('S300-67 S278-50 S42-57 B49-23','不计 · 能开启构筑的符号或道具')
add_many('S171-98','不计 · 作者举浇水壶精华的实战经历，未给对局命名')
add_many('S171-72','不计 · 第 15 层对局与构筑计划')
add_many('S242-113','不计 · 泛指容易取胜的对局')
add_many('S343-8 S335-11 S334-11 S334-17 S242-81 B13-4 B13-8 B13-14','不计 · 泛论策略、组合或构筑')
add_many('S300-47 S300-51 S300-59 S306-36 S334-13 S171-84 S171-92 S41-65 S41-69 B43-48 B43-50','不计 · 一局中的效果或一般胜负条件')
add_many('S91-10 S91-11 S342-11 S42-9 B49-5','不计 · 泛指对局时长、多样性或胜负')
add_many('S7-5 S7-9 S91-7 S159-11 S171-104 S171-112 S219-13 B48-10 B48-13 B52-8 B52-9 B53-6 B53-7 B53-8 B53-11','不计 · 软件版本、开发或设备')
add_many('S28-8 S111-5 S120-5 S147-7 S147-9 S217-6 S302-7 S306-5 S318-26 S320-8 S333-13 B42-7','不计 · 读档、记录、界面或缺陷修复')
add_many('S296-11','不计 · in the long run 是一般习语')
assert hits.keys()==covered.keys(),hits.keys()-covered.keys()
assert [k for k,v in covered.items() if len(v)>1]==['S231-55']

def write_csv(file,headers,records):
    with (OUT/file).open('w',encoding='utf-8-sig',newline='') as fp:
        writer=csv.writer(fp)
        writer.writerow(headers)
        writer.writerows(records)
write_csv('authorbuilds.csv',['方向（本文译名）','措辞','英文短语','计数说明','日期 UTC','原文','原文链接','位置','相关位置','相关博客'],rows)
audit=[]
for key,line in hits.items():
    source,number=key.split('-')
    date,title,url=sources[source]
    audit.append([key,'、'.join(covered[key]),'、'.join(PAT.findall(line)),date,title,url,number])
write_csv('authorcheck.csv',['位置','核对结果','命中词','日期 UTC','原文','链接','正文行'],audit)
print(len(sources),'documents',len(hits),'matching lines',len(rows),'directions')
