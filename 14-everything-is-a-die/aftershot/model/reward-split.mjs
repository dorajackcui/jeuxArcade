import {newRun,check} from '../engine/game.mjs'
import {step} from './policy.mjs'
import {digest} from './play.mjs'
import {current} from './current.mjs'
import {index} from './catalogue.mjs'
import {sum,mean,paired,percent} from './metrics.mjs'
import {signature} from './rules.mjs'
export function splitTrial(seed,mask){
 const s=newRun(seed,current)
 while(!['won','lost'].includes(s.phase)){
  const bias=s.phase==='gift'&&(mask&1)||s.phase==='ring'&&(mask&2)
  step(s,bias?'cue':'mixed');check(s)
  if(s.moves.length>650)throw Error('超限')
 }
 const d=digest(s,'split'+mask)
 const free=s.logs.filter(r=>r.kind==='take')
 return {seed,mask,n:d.n,pass:d.pass,total:d.total,timeout:d.timeout,bag:d.entered[11]?.[1]||0,
  dice:free.filter(x=>!x.ring).map(t=>t.k),rings:free.filter(x=>x.ring).map(t=>t.k)}
}
export function analyze(rows){
 const sets=[0,1,2,3].map(i=>rows.filter(r=>r.mask===i).sort((a,b)=>a.seed-b.seed))
 const n=sets[0].length,first=sets[0][0].seed
 if(n<2||sets.some(a=>a.length!==n||a.some((r,i)=>r.seed!==i+first)))throw Error('配对不完整')
 const effects=[1,2].map(flag=>{
  const other=3-flag,w=(m,i)=>+(sets[m][i].pass===12)
  const vals=sets[0].map((r,i)=>(w(flag,i)-w(0,i)+w(3,i)-w(other,i))/2)
  const average=mean(vals),se=Math.sqrt(sum(vals.map(x=>(x-average)**2))/(n*(n-1)))
  return {flag,average,se,lo:average-se*1.96,hi:average+se*1.96}
 })
 const summary=a=>{
  const take=a.filter(Boolean),items={}
  for(const k of take)items[k]=(items[k]||0)+1
  return {seen:a.length,skip:a.length-take.length,tag:take.filter(k=>index[k].links.some(t=>'杆心'.includes(t.tag))).length,items}
 }
 const groups=sets.map((a,mask)=>({mask,n,won:a.filter(x=>x.pass===12).length,comparison:paired(a,sets[0]),
  dice:summary(a.flatMap(t=>t.dice)),rings:summary(a.flatMap(t=>t.rings)),firstRing:summary(a.flatMap(t=>t.rings.slice(0,1))),
  timeout:sum(a.map(x=>x.timeout)),shots:sum(a.map(x=>x.n)),bag:percent(a.map(t=>t.bag).filter(Boolean))}))
 return {signature:signature(current),n,first,effects,groups}
}

