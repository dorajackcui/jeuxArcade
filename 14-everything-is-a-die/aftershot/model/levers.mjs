import {newRun,check} from '../engine/game.mjs'
import {current} from './current.mjs'
import {step} from './policy.mjs'
import {digest} from './play.mjs'
import {index} from './catalogue.mjs'
import {mean,percent,paired,sum} from './metrics.mjs'
import {signature,VERSION} from './rules.mjs'
export const masks=['奖励','购物','选件']
export const useBias=(phase,bits)=>!!(bits&(phase==='ready'?4:phase==='shop'?2:1))
const tagged=k=>index[k]?.links.some(t=>t.tag==='杆'||t.tag==='心')
export function trial(seed,mask){
 const s=newRun(seed,current)
 while(s.phase!=='won'&&s.phase!=='lost'){
  step(s,useBias(s.phase,mask)?'cue':'mixed');check(s)
  if(s.moves.length>650)throw Error('动作超出保护上限')
 }
 const d=digest(s,'mask'+mask),rows=s.logs.filter(r=>r.kind==='score'),buys=s.logs.filter(r=>r.kind==='buy')
 return {seed,mask,pass:d.pass,total:d.total,n:d.n,timeout:d.timeout,calls:d.calls,chain:d.chain3,shop:s.logs.filter(q=>q.kind==='take'&&q.shop).length,
  cuts:d.cuts,purchases:buys.length,dice:buys.filter(r=>index[r.k].type==='die').length,
  hands:d.pitched,tagged:sum(rows.map(r=>r.each.filter(([uid,k])=>uid>0&&tagged(k)).length)),
  bags:[4,8,12].map(n=>d.entered[n-1]?.[1]??null)}
}
export function review(records){
 const all=records.toSorted((a,b)=>a.mask-b.mask||a.seed-b.seed)
 const cohorts=Array.from({length:8},(_,m)=>all.filter(r=>r.mask===m))
 const n=cohorts[0].length,first=cohorts[0][0].seed
 if(n<2||cohorts.some(rows=>rows.length!==n||rows.some((r,i)=>r.seed!==first+i)))throw Error('不完整的配对')
 const groups=cohorts.map((a,mask)=>{
  const t=k=>sum(a.map(r=>r[k]))
  return {mask,n,won:a.filter(r=>r.pass===12).length,comparison:paired(a,cohorts[0]),
   rounds:t('shop'),shots:t('n'),dice:t('dice')/t('shop'),cuts:t('cuts')/t('shop'),buys:t('purchases')/t('shop'),
   tagged:t('tagged')/t('hands'),cues:t('calls')/t('n'),links:t('chain')/t('calls'),timeout:t('timeout'),
   bags:[0,1,2].map(j=>{const x=a.map(z=>z.bags[j]).filter(t=>t!=null);return {n:x.length,med:percent(x)}})}
 })
 const effects=masks.map((name,j)=>{
  const flag=1<<j,pairs=cohorts.flatMap((a,mask)=>mask&flag?[]:[[cohorts[mask+flag],a]])
  const win=r=>+(r.pass===12)
  const delta=cohorts[0].map((v,i)=>mean(pairs.map(([on,off])=>win(on[i])-win(off[i]))))
  const average=mean(delta),se=Math.sqrt(sum(delta.map(x=>(x-average)**2))/(n*(n-1)))
  return {name,flag,average,se,lo:Math.max(-1,average-se*1.96),hi:Math.min(1,average+se*1.96),per:pairs.map(([on,off])=>paired(on,off).diff)}
 })
 return {version:VERSION,signature:signature(current),n,first,groups,effects}
}

