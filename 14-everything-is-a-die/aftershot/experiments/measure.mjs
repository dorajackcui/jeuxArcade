// Audit every retained mixed-policy input, measuring intermediate ledgers that
// aren't needed for game saves. No outcome or physical pose is fed into move().
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {ready} from '../engine/table.mjs'
import {list,dice,index,paths,lookup,label} from '../model/catalogue.mjs'
import {newRun,move,record,replay,check} from '../engine/game.mjs'
import {current} from '../model/current.mjs'
import {signature,preset,chapter,VERSION} from '../model/rules.mjs'
import {focus,odds,access} from '../engine/supply.mjs'
import {quart,sum,mean} from '../model/metrics.mjs'
await ready
const [dir='runs-private/main/logs',out='research/measures.json',version='base',filter='mixed']=process.argv.slice(2)
const expected=version==='release'?current:preset
const items=Object.fromEntries(list.map(d=>[d.id,{offer:0,free:0,shop:0,buy:0,uses:0,appear:0,paid:0,live:0,write:0,fire:0,copies:0,seenRuns:0,takeRuns:0,useRuns:0,drops:0,offered:[0,0,0],active:[0,0,0]}]))
const runs=[],all=[],examples={},tagRuns=[]
const sourcesByType=type=>new Set(list.filter(d=>d.type===type).map(d=>d.id))
const isring=sourcesByType('ring'),isdie=sourcesByType('die'),iscard=sourcesByType('card')
const awards={trials:0,slot3:0,slot2:0,slot1:0,weight:0,deficit:0,picks:0}
const crop={free:0,market:0,card:0,refresh:0,cut:0,paidDie:0,paidRing:0,skip:0}
const firstFree={}
for(const file of fs.readdirSync(dir).filter(k=>k.endsWith('.json')&&k.startsWith(filter+'-')).sort()){
 const raw=JSON.parse(fs.readFileSync(dir+'/'+file)),s=newRun(raw.seed,raw.config)
 assert.equal(signature(s.cfg),signature(expected))
 const seen=new Set(),taken=new Set(),used=new Set()
 const flags=Object.fromEntries(Object.keys(paths).map(t=>[t,{own:0,loaded:false,both:false,shots:0}]))
 let spending=0
 const offer=(k,from)=>{
  if(!items[k])return
  items[k][from]++;seen.add(k);items[k].offered[chapter(s)-1]++
 }
 for(const act of raw.decisions){
  const [cmd,arg]=act
  const a=chapter(s)-1
  if(cmd==='take'){
   const f=focus(s)
   s.offers.forEach(k=>offer(k,'offer'))
   if(s.phase==='ring'&&s.round===2)for(const k of s.offers)firstFree[k]=(firstFree[k]||0)+1
   if(f){
    awards.trials++
    s.offers.forEach((k,i)=>awards['slot'+(i+1)]+=+f.test(index[k]))
    if(arg>=0)awards.picks+=+f.test(index[s.offers[arg]])
    const pool=odds(s,s.phase==='gift'?'die':'ring')
    awards.weight+=sum(pool.map(r=>r.linked?r.p3:0))
    awards.deficit+=+pool.some(r=>r.linked)
   }
  }
  if(cmd==='pay'){
   const tr=s.turn,r=tr.result,t=r.rows
   const additive=sum(t.map(d=>d.base)),local=sum(t.map(d=>d.local)),collect=sum(t.map(d=>d.mult*(d.extra+d.base))),team=collect*r.global
   const src=new Set(r.triggered)
   for(const k of src)items[k].write++
   if(!examples.ledger&&r.points>=1000&&r.points<5000&&s.used.length&&tr.strike&&t.some(x=>x.shared.length))examples.ledger={seed:s.seed,m:s.moves.length}
   if(!examples.small&&s.selected.length<5&&s.t<4&&s.prep.some(e=>e.op==='nextTeam'))examples.small={seed:s.seed,m:s.moves.length}
   if(!examples.miss&&tr.strike&&r.points<tr.first-40)examples.miss={seed:s.seed,m:s.moves.length}
   if(!examples.prime&&s.bag.some(x=>x.plus>13)&&s.prep.length&&tr.strike&&r.points>800)examples.prime={seed:s.seed,m:s.moves.length}
   const scored=new Set(t.map(x=>x.id).concat(s.rings))
   for(const k of scored)if(items[k])items[k].live++
   for(const d of t){
    const x=items[d.id]
    if(!x)continue
    x.appear++;x.active[a]++
    if(d.d.temp)x.copies++
    else x.paid++
    if(d.fired)x.fire++
    used.add(d.id)
   }
   for(const k of s.rings){items[k].uses++;items[k].active[a]++;used.add(k)}
   for(const k of s.used){items[k].uses++;items[k].active[a]++;used.add(k)}
   const unique=[...scored,...s.used].filter(k=>index[k]?.rank)
   for(const [tag,reg] of Object.entries(flags)){
    const ports=unique.map(k=>[k,index[k].links.find(x=>x.tag===tag)]).filter(x=>x[1])
    reg.loaded||=!!ports.length
    if(ports.some(([k,x])=>x.out&&ports.some(([l,y])=>k!==l&&y.in))){reg.both=true;reg.shots++}
   }
   const ntrig=type=>[...src].filter(k=>type.has(k)).length
   all.push({seed:s.seed,round:s.round,act:a,t:s.t,score:r.points,base:sum(t.map(x=>x.point)),additive,local,collect,team,
    real:tr.ctx.real,pieces:t.length,hand:s.hand.length,die:ntrig(isdie),ring:ntrig(isring),src:src.size,three:+!!(ntrig(isdie)&&ntrig(isring)&&s.used.length),
    four:+!!(ntrig(isdie)&&ntrig(isring)&&s.used.length&&tr.strike),
    globals:r.global,engraved:sum(t.map(d=>d.d.plus)),best:Math.max(...t.map(x=>x.score)),charge:+t.some(x=>x.fired),
    layer:[additive>sum(t.map(x=>x.point)),local>additive,collect>local,team>collect,r.points>team].map(Number),hasCue:+!!tr.strike,
    delta:r.points-tr.first,chain:r.chain,refund:s.earned>=s.cfg.goals[s.round-1],card:s.used.length})
  }
  const r=move(s,act)
  if(cmd==='buy'||cmd==='take'){
   if(r.k){
    const d=index[r.k],v=items[r.k]
    v[cmd==='take'?'free':'buy']++
    if(cmd==='take')crop.free++
    else{
     crop.market++
     crop[d.type==='ring'?'paidRing':d.type==='die'?'paidDie':'card']+=r.cost
    }
    taken.add(r.k)
   }else crop.skip++
   if(r.out)items[r.out].drops++
  }
  if(r?.shop)r.shop.forEach(k=>offer(k,'shop'))
  if(cmd==='cut'||cmd==='refresh')crop[cmd]+=r.cost
  if(r?.cost)spending+=r.cost
  check(s)
 }
 const orig=record(s)
 assert.equal(orig.total,raw.total)
 assert.deepEqual(orig.ledger,raw.ledger)
 for(const k of seen)items[k].seenRuns++
 for(const k of taken)items[k].takeRuns++
 for(const k of used)if(items[k])items[k].useRuns++
 const info={seed:s.seed,won:s.phase==='won',reached:s.round,throws:s.throws,total:s.total,spent:spending,cash:s.coins}
 for(const [t,rg] of Object.entries(flags)){
  rg.own=[...taken].filter(k=>index[k].links.some(x=>x.tag===t)).length
 }
 tagRuns.push(flags);runs.push(info)
 if(runs.length%32===0)console.log('verified',runs.length)
}
function metric(arr){
 const fields='score base additive local collect team real pieces hand die ring src globals engraved best charge hasCue delta chain card three four'.split(' ')
 const props=Object.fromEntries(fields.map(k=>[k,{q:quart(arr.map(o=>o[k])),sum:sum(arr.map(o=>o[k])),pos:arr.filter(o=>o[k]>0).length}]))
 return {n:arr.length,...props,depth:quart(arr.map(o=>sum(o.layer))),layers:Array.from({length:5},(_,j)=>sum(arr.map(o=>o.layer[j]))),share:quart(arr.filter(x=>x.score).map(x=>x.best/x.score))}
}
const byAct=[0,1,2].map(i=>metric(all.filter(o=>o.act===i)))
const byStage=Array.from({length:12},(_,i)=>metric(all.filter(o=>o.round===i+1)))
const route=Object.fromEntries(Object.keys(paths).map(tag=>{
 const rows=tagRuns.map(r=>r[tag])
 const flags=['loaded','both'].map(k=>sum(rows.map(v=>+v[k])))
 return [tag,{names:sum(rows.map(r=>r.own)),shots:sum(rows.map(r=>r.shots)),seen:flags[0],paired:flags[1],won:sum(rows.map((v,i)=>+(v.both&&runs[i].won)))}]
}))
console.log('measure',all.length,examples,awards)
const stats={version:VERSION,signature:signature(expected),n:runs.length,total:metric(all),byAct,byStage,items,route,crop,awards,examples,firstFree}
fs.writeFileSync(out,JSON.stringify(stats))

