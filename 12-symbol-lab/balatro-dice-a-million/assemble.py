from pathlib import Path
import csv,re,json
def text(s):return Path(s).read_text()
def d(k):return json.loads(text('evidence/'+k+'.json'))
def table(k):return list(csv.reader(open('evidence/'+k+'.csv',encoding='utf-8-sig')))[1:]
def timeline(k):
 out={}
 for ln in text('evidence/'+k+'.md').splitlines():
  if ln.startswith('## '):head=ln[3:]
  if ln.startswith('| [') and not head.startswith('终局四手'):
   a,b=ln.split('|')[1:3]
   out.setdefault(head,[]).append([re.findall(r'\[([0-9:]+)\]\((https://[^)]+)\)',a),b.strip()])
 return out
def tempo(name,count):
 runs=d(name)
 return [[sum(row["jokers_current"]==n for row in runs[i::count]) for n in range(6)] for i in range(count)]
s=[]
for ln in text('readings.tsv').splitlines():
 g,k,t,q,body,n=ln.split('\t')
 s.append([g,t,q,body,n,text('raw/'+k+'.url').strip() if Path('raw/'+k+'.url').exists() else json.loads(text('evidence/articles.json'))[len(s)][-1]])
Path('evidence/articles.json').write_text(json.dumps(s,ensure_ascii=False,indent=1))
obj=dict(tempo={'short':tempo('tempo',8),'long':tempo('tempo18',17)},articles=s,cat=d('catalog'),ids=d('idmap'),shops=d('first800'),open=d('pack498'),a=d('2537409124_1'),b=d('2459594873_19'),screens=table('DiceAMillion-runs'),patch=table('DiceAMillion-changes'),vb=timeline('Balatro'),vd=timeline('Dice'))
print({k:len(v) for k,v in obj.items()})
payload=json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
Path('index.html').write_text(text('book.html').replace('<!--TIMING-->',text('tempo.html')).replace('<!--MORE-->',text('more.html')).replace('/*STYLE*/',text('style.css')).replace('/*CODE*/',text('interact.js')).replace('/*DATA*/',payload))
