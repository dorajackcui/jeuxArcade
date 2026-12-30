// Integrity checks for the published per-seed tables and the live probability model.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import zlib from 'node:zlib'
import {signature,VERSION,settings,preset} from '../model/rules.mjs'
import {current} from '../model/current.mjs'
import {list,dice,rings,cards,index} from '../model/catalogue.mjs'
import {stats,play,digest} from '../model/play.mjs'
import {paired,summarize,cueStats,compareForks,sum} from '../model/metrics.mjs'
import {review,trial} from '../model/levers.mjs'
import {ready} from '../engine/table.mjs'
import {newRun,addItem} from '../engine/game.mjs'
import {weighted,odds,focus,showRate,access,deal,storeList,offerTypes} from '../engine/supply.mjs'
import {offerChance,exactBoth} from '../model/chances.mjs'
await ready
const eq=(a,b,why)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b,why)
const read=k=>JSON.parse(fs.readFileSync('research/'+k+'.json'))
const arch=k=>JSON.parse(zlib.gunzipSync(fs.readFileSync('research/'+k+'.json.gz')))
const near=(a,b,e=2e-9)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<e,String(a)+' vs '+b)
const doc=read('report'),all=arch('results'),iter=read('iteration'),exper=arch('iteration-runs'),data=read('exposure')
eq(doc.version,VERSION);eq(all.version,VERSION);eq(doc.final,true)
eq(doc.signature,signature(preset));eq(read('defaults'),preset);eq(read('release'),current)
const ref=all.trials.find(t=>t.group==='main').rows,tune=all.trials.find(t=>t.plan==='T0').rows
const sums=(a,k)=>sum(a.map(r=>r[k]))
let n=0,rolls=0,cap=0
function valid(rows,c){
 const s=rows[0].seed
 for(const [i,r] of rows.entries()){
  eq(r.seed,s+i)
  assert.ok(r.pass>=0&&r.pass<=12&&r.n<=sum(c.throws))
  eq(r.gain.length,Math.min(12,r.pass+1))
  eq(r.gain.length,r.entered.length)
  eq(sum(r.gain),r.total)
  assert.ok(r.cardHands<=r.used&&r.calls<=r.n&&r.chain3<=r.calls&&r.physical>=r.pitched)
  assert.ok(r.best<=r.total&&r.best<=Math.max(...r.gain)&&r.tall<=r.best)
  for(const [j,p] of r.gain.entries())eq(p>=c.goals[j],j<r.pass)
 }
}
for(const t of all.trials){
 const {group:g,config:c,plan:id,rows}=t
 valid(rows,c)
 const main=g!=='tune',q=main?doc.plans[id]:doc.pilots[+id[1]]
 eq(signature(settings(c)),q.signature)
 eq(summarize(rows),q.s,id)
 eq(paired(main?ref:tune,rows),q.d)
 if(main){
  eq(paired(rows,ref).pts[1],q.medBA)
  n+=rows.length;rolls+=sums(rows,'n');cap+=sums(rows,'timeout')
  const a=data[id]
  eq(a.n,q.s.shots);eq(a.runs,q.s.n);eq(a.timeout,q.s.sums.timeout)
  eq(sum(cards.map(x=>a.hits[x.id][0])),q.s.sums.used)
  eq(sum(list.map(x=>a.hits[x.id][2])),q.s.sums.rewards-q.s.sums.skipped+q.s.sums.purchases)
 }
}
eq([n,rolls,cap],[8256,264975,2]);eq([doc.total,doc.shots],[n,rolls])
eq(Object.keys(doc.plans).length,25)
eq(read('measures'),doc.measure)
const m=doc.measure
eq(m.total.score.sum,sums(ref,'total'))
eq(m.total.hasCue.sum,sums(ref,'calls'))
eq(sum(m.byAct.map(t=>t.n)),doc.plans.mixed.s.shots)
for(const d of list){
 const a=m.items[d.id],hits=data.mixed.hits[d.id]
 assert.ok(Object.values(data).some(t=>t.hits[d.id][0]>0),d.id)
 eq(hits[0],d.type==='die'?a.paid:a.uses,d.id)
 eq([hits[2],hits[3]],[a.buy+a.free,a.offer+a.shop],d.id)
 eq(a.offer+a.shop,sum(a.offered))
}
const f=read('forks')
eq(compareForks(f),doc.fork)
eq(f.rows.length,ref.slice(0,192).filter(r=>r.pass>=2).length)
for(const r of f.rows){
 const t=ref.find(t=>t.seed===r.seed)
 eq([r.outcomes[r.choice].pts,r.outcomes[r.choice].pass],[t.total,t.pass])
 eq(r.outcomes.length,4)
}
const cue=read('cue')
eq(cue.length,1024);eq(cueStats(cue),doc.cue)
for(const [i,r] of cue.entries()){eq(r[0],90000+i);eq(r[6].slice(0,3),[0,1,0]) /* 1 = nominated source only */}
const {n:sn,shapes}=read('shapes')
eq(sn,256);eq(Object.keys(shapes).sort(),[...new Set(dice.map(d=>d.shape))].sort())
for(const d of Object.values(shapes))for(const k of ['solo','table']){
 const t=d[k]
 eq(sum(Object.values(t.points)),sn);eq(sum(Object.values(t.poses)),sn)
 eq(sum(Object.entries(t.points).map(([v,n])=>v*n)),t.sum)
 eq(sum(Object.entries(t.points).map(([v,n])=>v*v*n)),t.sq)
}
for(const r of ['moon','plate']){
 const rows=read(r)
 eq(rows[0].settled,false);eq(rows[1].settled,true)
 eq(new Set(rows.map(t=>t.total)).size,1)
}
for(const [j,d] of exper.entries()){
 const t=j===4?iter.release:iter.cases[j]
 eq([t.signature,signature(settings(t.config))],[d.signature,d.signature])
 for(const k of ['mixed','cue']){
  const rows=d.rows.filter(t=>t.p===k)
  valid(rows,d.config);eq(rows.length,j===4?768:144)
  eq(stats(rows),d.results[k])
  const q=summarize(rows)
  if(j!==4)q.difference=paired(exper[0].rows.filter(a=>a.p===k),rows)
  eq(q,t[k])
 }
}
eq(iter.cases.filter(t=>t.qualify),[])
eq(iter.release.signature,signature(current))
for(const p of ['mixed','cue']){
 for(const seed of [930000,930331,930767]){
  const d=exper[4].rows.find(t=>t.seed===seed&&t.p===p)
  eq(digest(play(seed,current,p),p),d,'release '+seed+' '+p)
 }
}
console.log('Validated 25 plans, 4 pilots, 4 rebalances, release and raw evidence.')
// Independent, explicit enumeration of all possible ordered triples. Check
// marginal probabilities and without-replacement shop pairs, including gates.
const calc=(pool,key)=>sum(pool.map(v=>v[key]))
function enumerate(s,type){
 const pool=weighted(s,type),a=odds(s,type),expected=Object.fromEntries(pool.map(r=>[r.k,[0,0,0]]))
 const F=calc(pool,'first'),W=calc(pool,'w'),L=calc(pool,'last')
 for(const r of pool)for(const q of pool)if(r!==q)for(const t of pool)if(t!==q&&t!==r){
  const p=r.first/F*q.w/(W-r.w)*t.last/(L-r.last-q.last)
  expected[r.k][0]+=p;expected[q.k][1]+=p;expected[t.k][2]+=p
 }
 for(const v of a){
  const row=expected[v.k]
  for(let j=0;j<3;j++)near(v['p'+(j+1)],row[j])
  near(v.p,sum(row));assert.ok(v.p<=1+1e-10)
 }
 for(const k of ['p1','p2','p3'])near(calc(a,k),1)
 near(calc(a,'p'),3)
}
for(const s of [newRun(6,current),...doc.snapshots.map(t=>({...t,cfg:current})),{...newRun(5,current),round:12}]){
 const a=Object.values(offerChance(s)),shop=s.round===12?[]:offerTypes(s)
 for(const type of ['die','ring','card']){
  const z=a.filter(r=>index[r.id].type===type)
  near(calc(z,'shop'),shop.filter(t=>t===type).length)
  near(calc(z,'free'),s.round<=11&&(type==='die'||type==='ring'&&s.cfg.freeRings.includes(s.round))?3:0)
  if(type!=='card'&&[1,2,4,8,11].includes(s.round))enumerate(s,type)
  const pool=weighted(s,type,false),W=calc(pool,'w')
  if(shop.filter(x=>x===type).length===2){
   const hits={}
   for(const r of pool)for(const q of pool)if(r!==q){
    const p=r.w/W*q.w/(W-r.w)
    for(const k of [r.k,q.k])hits[k]=(hits[k]||0)+p
   }
   for(const r of z)near(hits[r.id]||0,r.shop)
  }
 }
}
const s=newRun(3,current)
eq(focus(s),null);addItem(s,'cap');s.recent.push('cap')
assert.equal(access(s,'dynamo'),'袋内有充能件')
addItem(s,'cell');eq(access(s,'dynamo'),'')
assert.ok(focus(s).name);s.cfg.match='none';eq(focus(s),null)
s.cfg.match='all';assert.ok(focus(s).test(index.cell))
s.cfg.diceWeights=Array.from({length:3},()=>[1,0,0,0]);s.round=4
enumerate(s,'die')
assert.ok(deal(s,'die').every(id=>index[id].rank===1))
for(const n of [8,9,10,12,20,25,64,99]){
 near(showRate(n,1,8),8/n)
 near(exactBoth(n,1,1,8),56/n/(n-1))
 near(showRate(n,0,8),0)
}
console.log('Validated ordered offer, shop, pool and hand probabilities.')
{
 const traces=arch('levers-runs')
 eq(review(traces),read('levers'))
 for(const mask of [0,1,4,7])eq(trial(951001,mask),traces.find(r=>r.seed===951001&&r.mask===mask))
 console.log('Validated factorial data and four independent replays.')
}


import {analyze,splitTrial} from '../model/reward-split.mjs'
import {economy,series} from '../model/economy.mjs'
import {pattern,benchSummary,pairTurn} from '../model/bench.mjs'
{
 const a=arch('split-runs')
 eq(analyze(a),read('split'))
 for(const k of [0,1,2,3])eq(splitTrial(961000,k),a.find(d=>d.mask===k&&d.seed===961000))
 const rows=arch('economy-runs')
 eq(economy(rows),read('economy'))
 for(const [i,study] of series.entries()){
  valid(rows[i],study.cfg)
  eq(digest(play(963000,study.cfg,study.p),study.p),rows[i][0])
 }
 const summaries=arch('iteration-runs')[4].rows
 for(const [id,p] of [['release','mixed'],['cue','cue']]){
  const summary=read('measures-'+id),s=iter.release[p],r=summaries.filter(x=>x.p===p)
  eq(summary.signature,signature(current))
  eq(summary.n,s.n);eq(summary.total.n,s.shots);eq(summary.total.score.sum,sums(r,'total'))
  eq(summary.total.card.sum,s.sums.used);eq(summary.total.card.pos,s.sums.cardHands)
  eq(sum(summary.byAct.map(x=>x.n)),summary.total.n)
  eq(sum(summary.byStage.map(x=>x.n)),summary.total.n)
  eq(sum(summary.byAct.map(x=>x.four.sum)),summary.total.four.sum)
  eq(sum(['paidDie','card','paidRing','refresh','cut'].map(k=>summary.crop[k])),s.sums.spent)
  eq(summary.total.hasCue.sum,s.sums.calls)
 }
 const bench=read('bench')
 eq(bench.q,pattern())
 eq(benchSummary(bench.rows),bench.summary)
 eq(pairTurn(bench.q,current).map(t=>t.row),bench.rows[0])
 for(const {tests} of [read('edge').run,...read('edge-pilot').cases]){
  eq(tests[0].settled,false);eq(tests[1].settled,true)
  for(const t of tests.slice(1))eq(t.per,tests[0].per)
 }
 const plan=fs.readFileSync('research/manifest.csv','utf8').trim().split(/\r?\n/).slice(1).map(r=>r.slice(1,-1).split('","'))
 const totals=[5,7,8].map(k=>sum(plan.map(r=>Number(r[k]))))
 eq([plan.length,...totals],[58,15744,525791,10])
 console.log('Free reward split, timing, release measures, bench, edge cases and 58 campaign rows verified.')
}

