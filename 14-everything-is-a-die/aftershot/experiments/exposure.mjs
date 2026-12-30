// Item reach beyond one bot's valuation weights. Count paid units, equipped
// throws, and consumed cards separately; never treat these as win contributions.
import fs from 'node:fs'
import {list} from '../model/catalogue.mjs'
const root=process.argv[2]||'runs-private'
const out={}
for(const g of ['main','hold','controls','merch','paths','none','all']){
 const dir=root+'/'+g+'/logs'
 if(!fs.existsSync(root+'/'+g+'/all.json')){console.log('skip',g);continue}
 for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.json'))){
  const name=['none','all'].includes(g)?g:f.split('-')[0]
  const s=JSON.parse(fs.readFileSync(dir+'/'+f))
  const data=out[name]??={runs:0,n:0,timeout:0,hits:Object.fromEntries(list.map(d=>[d.id,[0,0,0,0,0]]))}
  data.runs++
  for(const a of s.ledger){
   if(a.kind==='score'){
    data.n++
    if(!a.settled)data.timeout++
    for(const [uid,k] of a.each)if(uid>0&&data.hits[k])data.hits[k][0]++
    for(const k of [...a.rings,...a.used])data.hits[k][0]++
    for(const k of a.triggers)data.hits[k][1]++
    if(a.strike?.protected)data.hits.net[4]++
   }
   if(a.kind==='take'||a.kind==='buy'){
    if(a.k)data.hits[a.k][2]++
    if(a.kind==='take')for(const k of a.choices)data.hits[k][3]++
   }
   if(a.shop)for(const k of a.shop)data.hits[k][3]++
  }
 }
}
fs.writeFileSync('research/exposure.json',JSON.stringify(out))
console.log('plans',Object.keys(out).length,'missing',list.filter(d=>!Object.values(out).some(p=>p.hits[d.id][0])).map(x=>x.id))
console.log('net saves',Object.values(out).reduce((s,v)=>s+v.hits.net[4],0))

