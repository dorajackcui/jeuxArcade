// node experiments/report.mjs runs-private
// The game reads the generated report on the "reference" screens. Changing a
// slider never mutates stored empirical observations.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import zlib from 'node:zlib'
import {ready} from '../engine/table.mjs'
import {newRun,move,check,record,replay} from '../engine/game.mjs'
import {list,dice,rings,cards,tiers,paths,lookup,index,titles,label,text,moments} from '../model/catalogue.mjs'
import {signature,VERSION,preset,settings,tuningRange} from '../model/rules.mjs'
import {access,odds} from '../engine/supply.mjs'
import {summarize,paired,cueStats,compareForks} from '../model/metrics.mjs'
import {names} from '../model/policy.mjs'
import {play} from '../model/play.mjs'
import {offerChance} from '../model/chances.mjs'
await ready
const dev=process.argv.includes('--partial')
const root=process.argv[2]||'runs-private'
const read=f=>JSON.parse(fs.readFileSync(f))
const cases=read('research/cue.json'),shapes=read('research/shapes.json')
function csv(file,rows){
 const safe=v=>'"'+String(v??'').replaceAll('"','""')+'"'
 fs.writeFileSync('research/'+file+'.csv','\uFEFF'+rows.map(r=>r.map(safe).join(',')).join('\r\n'))
}
function takeGroup(g){
 const file=root+'/'+g+'/all.json'
 if(!fs.existsSync(file)&&dev)return null
 const rec=read(file)
 assert.equal(rec.signature,signature(settings(rec.config)))
 return rec
}
const base=takeGroup('main'),ref=base.rows
assert.equal(base.signature,signature(preset))
fs.mkdirSync('research/samples',{recursive:true})
const trials=[],groups=['main','hold','controls','merch','paths','none','all']
const report={version:VERSION,signature:base.signature,plans:{},pilots:[],cue:cueStats(cases)}
const summaries=[]
for(const g of groups){
 const data=takeGroup(g)
 if(!data)continue
 for(const p of Object.keys(data.results)){
  const id=['none','all'].includes(g)?g:p,title=({none:'第三格无加权',all:'第三格全标签'})[id]||names[p]
  const rows=data.rows.filter(r=>r.p===p)
  const s=summarize(rows)
  report.plans[id]={id,title,first:rows[0].seed,signature:data.signature,s,d:paired(ref,rows),medBA:paired(rows,ref).pts[1]}
  trials.push({group:g,plan:id,config:data.config,rows})
  console.log(g,id,s.won,s.n,s.uses,s.sums.timeout)
  summaries.push(...rows.map(v=>[id,v.seed,v.pass,v.n,v.total,v.best,v.used,v.cardHands,v.calls,v.chain3,v.cueDelta,v.spent,v.cuts,v.skipped,v.rack.join(' ')]))
 }
}
const pc=['双卡货架 · 2 币','双卡货架 · 3 币','单卡货架 · 2 币','单卡 · 第二轮 50 分']
const pilots=['new0','new1','new2','new3'].map(takeGroup)
pilots.forEach((d,i)=>{
 trials.push({group:'tune',plan:'T'+i,config:d.config,rows:d.rows})
 report.pilots.push({id:'T'+i,title:pc[i],config:d.config,signature:d.signature,first:d.rows[0].seed,s:summarize(d.rows),d:paired(pilots[0].rows,d.rows)})
})
const path='research/forks.json'
if(fs.existsSync(path)){
 const forks=read(path)
 for(const row of forks.rows){
  const ref0=ref.find(x=>x.seed===row.seed)
  assert.equal(row.outcomes[row.choice].pts,ref0.total)
 }
 report.fork=compareForks(forks)
 report.first=forks.rows[0]
}else if(!dev)throw Error('缺分支数据')
const metrics='research/measures.json'
let measure=null
if(fs.existsSync(metrics)){
 measure=read(metrics)
 assert.equal(measure.signature,base.signature);assert.equal(measure.total.n,report.plans.mixed.s.shots)
 report.measure=measure
}else if(!dev)throw Error('缺落地观测')
const samples=[830000,830005]
for(const ex of Object.values(measure?.examples||{}))samples.push(ex.seed)
const books={}
for(const seed of new Set(samples)){
 const f=root+'/main/logs/mixed-'+seed+'.json'
 const sample='research/samples/'+seed+'.json'
 const log=fs.existsSync(f)?read(f):fs.existsSync(sample)?read(sample):record(play(seed))
 const v=ref.find(r=>r.seed===seed)
 assert.equal(log.total,v.total)
 const s=replay(log)
 assert.equal(s.phase==='won',v.pass===12)
 books[seed]=log;fs.writeFileSync('research/samples/'+seed+'.json',JSON.stringify(log))
}
const snapshots=[]
const s=newRun(830005)
for(const [i,act] of books[830005].decisions.entries()){
 if(act[0]==='take'){
  const {round,seed,marks,removed,rings,recent,bag,phase}=s
  snapshots.push(structuredClone({round,seed,marks,removed,rings,recent,bag,phase,i,offers:s.offers}))
 }
 move(s,act)
}
report.snapshots=snapshots
report.total=trials.filter(x=>x.group!=='tune').reduce((a,x)=>a+x.rows.length,0)
report.shots=trials.filter(x=>x.group!=='tune').reduce((a,x)=>a+x.rows.reduce((t,r)=>t+r.n,0),0)
report.final=!dev
fs.writeFileSync('research/report.json',JSON.stringify(report))
fs.writeFileSync('research/examples.json',JSON.stringify(books))
fs.writeFileSync('research/defaults.json',JSON.stringify(preset,null,2)+'\n')
fs.writeFileSync('research/library.json',JSON.stringify(list.map(d=>({...d,range:tuningRange(d.id),description:text(preset,d.id)})),null,2))
fs.writeFileSync('research/results.json.gz',zlib.gzipSync(JSON.stringify({version:VERSION,trials}),{level:9}))
csv('runs',[['策略','种子','通过轮数','投数','总分','单投峰值','用卡','用卡投数','出杆次数','至少三连','补杆即时净增','花费','移除','放弃奖励','结束戒指'],...summaries])
csv('rounds',[['程序','样本数','轮次','本轮到达','通过人数','目标','P10','P50','P90','袋量P50','戒指P50','开局余额P50'],...Object.values(report.plans).flatMap(t=>t.s.stages.map(r=>[t.id,t.s.n,r.j,r.seen,r.passed,preset.goals[r.j-1],r.low,r.med,r.high,r.stock,r.gear,r.cash]))])
csv('shapes',[['形状','类型','场景','次数','平均面值','面值频数','姿态频数','出现碰边','停在中圈','重叠或承托','平均接触件数','平均近邻数','步数上限'],...Object.entries(shapes.shapes).flatMap(([k,v])=>Object.entries(v).map(([name,x])=>[k,dice.find(d=>d.shape===k).title,name,shapes.n,x.sum/shapes.n,JSON.stringify(x.points),JSON.stringify(x.poses),x.wall,x.center,x.pile,x.contacts/shapes.n,x.near/shapes.n,x.timed]))])
const firstState=newRun(1),early=offerChance(firstState),late=snapshots.find(q=>q.round===8),after=offerChance({...late,cfg:preset})
const hdr=['代码','ID','类别','名称','形状或纹章','稀有度','职责','提供条件','利用条件','数值','可调范围','效果','开局准入缺项','第1轮任一免费格概率','第1轮商店概率','830005第8轮补给概率','830005第8轮商店概率','免费展示数','免费拿取','商店展示数','购买数','使用或出手数','装备或出现投数','署名事件投数','放电数','见过的局数','拿取的局数','使用的局数']
csv('catalogue',[hdr,...list.map(d=>{
 const k=d.id,x=measure?.items[k]
 return [d.code,k,titles[d.type],d.title,d.shape,tiers[d.rank],d.role,...['out','in'].map(p=>d.links.filter(l=>l[p]).map(l=>paths[l.tag]).join('/')),d.n,tuningRange(k)?.join('–'),text(preset,k),access(firstState,k),
  early[k].free,early[k].shop,after[k].free,after[k].shop,x?.offer,x?.free,x?.shop,x?.buy,d.type==='die'?x?.paid:x?.uses,x?.live,x?.write,x?.fire,x?.seenRuns,x?.takeRuns,x?.useRuns]
})])
console.log('group totals',report.total,report.shots)

