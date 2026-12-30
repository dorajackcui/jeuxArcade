// Controlled throw comparison. Never inserted into ranked game saves. We
// force the hand and expose the choices that would otherwise be mixed with
// shop access. All score-bearing actions use the ordinary game transaction.
import {index,dice,rings,cards,moments,label} from './catalogue.mjs'
import {newRun,canAim,cardReason,select,move,capacity,limit,check,shots,goal} from '../engine/game.mjs'
import {chargeMax} from '../engine/score.mjs'
import {aimAt} from './policy.mjs'
import {settings,ensure,tableNames} from './rules.mjs'
import {current} from './current.mjs'
import {key} from '../engine/supply.mjs'
import {rng} from '../geometry/objects.mjs'
import {mean,sum,quart} from './metrics.mjs'
export const presets=[
 ['一杆与连乘',['cueball','bowling','chalk','old','six'],['felt','breakRing'],'power','card','fresh','auto','felt'],
 ['把小点做大',['four','four','brick','duck','cash'],['coal','match'],'copy','ring0','fresh','none','felt'],
 ['磁铁与弹边',['mag','nut','cap','band','twelve'],['rail','weld','magnetRing'],'flip','card','hold','auto','felt'],
 ['雪球与复制',['snow','bone','tile','old','box'],['seed','wood','match'],'etch','dice0','late','auto','small'],
 ['最后一格电',['cell','capacitor','comet','four','six'],['arc','light'],'battery','card','fresh','none','felt'],
 ['冲高与保底',['twenty','summit','sun','cup','star'],['peak','peakRing','last'],'net','card','late','first','ice'],
 ['大袋与空壳',['tube','feast','pouch','wheel','star'],['zeroRing','gem','swarm'],'wax','ring2','late','auto','rubber']
]
export const states={fresh:'开局首投',hold:'留手一投',charged:'蓄满前一格',late:'决赛末投',over:'已过线再冲分'}
export const cues={auto:'综合瞄准',none:'不出杆',first:'首件打最近',random:'同首击随机角度'}
export function pattern(i=0){
 const [,a,b,card,omit,state,cue,table]=presets[i]
 return {dice:[...a,''],rings:[...b,...Array(6-b.length).fill('')],card,omit,state,cue,table,replacement:'six',seed:4825,n:64}
}
export const scenarioDesc={
 fresh:'第 1 轮第 1 投，10 件袋，2 币。物件无历史。',
 hold:'第 5 轮第 2 投，14 件袋，6 币。每件都留过一投。',
 charged:'第 6 轮第 2 投，15 件袋，8 币。每件充能物距放电差一格。',
 late:'第 12 轮末投，20 件袋，9 币。已移除 3 件。首件有 6 刻分并在本轮投过一次，其余各留一投。',
 over:'第 9 轮第 2 投，18 件袋，15 币。当前已达标，已移除 2 件。'
}
export function alter(input,config){
 const a=structuredClone(input),op=a.omit
 if(op==='cue')a.cue='none'
 else if(op==='card')a.card=''
 else if(op==='felt')a.table='felt'
 else if(op==='rings')a.rings.fill('')
 else if(op==='release')config=current
 else if(op.startsWith('ring'))a.rings[+op.slice(4)]=''
 else if(op.startsWith('dice'))a.dice[+op.slice(4)]=a.replacement
 return [a,config]
}
function control(s,way,seed){
 const b=s.turn.board
 let [i,a]=aimAt({rows:s.turn.result.rows,ids:b.ids,framesList:b.last})
 if(way==='random')a=rng(key(seed,1910))()*2*Math.PI
 if(way==='first'){
  i=0;a=0
  let best=Infinity
  for(const [j,p] of b.last.entries())if(b.ids[j].owner!==0){
   const dx=p[0]-b.last[0][0],dz=p[2]-b.last[0][2],d=Math.hypot(dx,dz)
   if(d<best){a=Math.atan2(dz,dx);best=d}
  }
 }
 move(s,['cue',i,a])
}
export function fixtureTurn(q,c,seed){
 const forced=q.dice.filter(Boolean),chosen=q.rings.filter(Boolean)
 ensure(forced.length>=1&&forced.length<=6&&forced.every(id=>index[id]?.type==='die'),'试投至少要有一件投掷物')
 ensure(chosen.every(id=>index[id]?.type==='ring'),'所选戒指无效')
 ensure(!q.card||index[q.card]?.type==='card','所选卡片无效')
 ensure(Object.hasOwn(states,q.state)&&Object.hasOwn(cues,q.cue)&&Object.hasOwn(tableNames,q.table),'场景无效')
 const [round,count,coins,cuts]=({fresh:[1,10,2,0],hold:[5,14,6,0],charged:[6,15,8,1],late:[12,20,9,3],over:[9,18,15,2]})[q.state]
 const cfg={...c,tables:Array(12).fill(q.table)}
 const notes=[]
 const loadout=[...new Set(chosen)].slice(0,c.ringSlots)
 if(chosen.length!==loadout.length)notes.push('重复或超槽戒指只保留靠前的')
 const bag=[...forced,...Array(count-forced.length).fill('four')]
 const s=newRun(seed,cfg,{bag,rings:loadout,cards:q.card?[q.card]:[],round,coins})
 s.removed=cuts
 if(q.state==='over')s.earned=goal(s)
 s.t=q.state==='fresh'?1:q.state==='late'?shots(s):2
 const stack=s.bag.map(x=>x.uid)
 s.hand=stack.slice(0,capacity(s));s.draw=stack.slice(s.hand.length)
 for(const [i,d] of s.bag.slice(0,forced.length).entries()){
  if(q.state==='hold'||(q.state==='late'&&i))d.age=1
  if(q.state==='late'&&!i){d.plus=6;d.times=1}
  if(q.state==='charged')d.q=Math.max(0,chargeMax(d.k)-1)
 }
 const choose=()=>select(s,s.hand.slice(0,Math.min(forced.length,limit(s))))
 choose()
 const use=()=>{
  const err=cardReason(s,q.card)
  if(err)notes.push(label(q.card)+'未用。'+err)
  else move(s,['card',0])
 }
 if(q.card&&moments[q.card]!=='landed')use()
 if(q.card==='slot'||q.card==='draw')choose()
 if(forced.length>s.selected.length)notes.push('受限于本投容量，仅出前 '+s.selected.length+' 件')
 move(s,['roll'])
 if(q.cue!=='none'){
  if(q.card&&moments[q.card]==='landed')use()
  if(canAim(s))control(s,q.cue,seed)
  else notes.push('没有可用的球杆')
 }else if(q.card&&moments[q.card]==='landed')notes.push('未出杆，保留'+label(q.card))
 check(s)
 const {board,result:r,first,original,strike,rejected}=s.turn
 const after=rejected?.result||r
 const flips=original?after.rows.filter((v,i)=>v.raw!==original.result.rows[i].raw).length:0
 const row={seed,score:r.points,initial:first,chain:strike?.chain.length||0,flips,
  changed:+(flips>0),long:+(strike?.chain.length>=3),protected:+!!strike?.protected,
  wall:after.rows.filter(x=>x.wall).length,raw:r.raw,global:r.global,units:r.rows.length,
  earn:sum(r.post.filter(x=>x.op==='cash').map(x=>x.v)),growth:sum(r.rows.map(x=>x.gain)),
  timeout:+(!board.settled||original&&!original.board.settled||!!rejected&&!rejected.board.settled),
  hit:+(r.points+s.earned>=goal(s)),used:s.used.length}
 return {s,row,notes}
}
export function pairTurn(q,c,seed=q.seed){
 const [other,cfg]=alter(q,c)
 return [fixtureTurn(q,c,seed),fixtureTurn(other,cfg,seed)]
}
export function benchSummary(rows){
 const shape=a=>{
  const values=k=>a.map(r=>r[k])
  return {scores:quart(values('score')),...Object.fromEntries(['score','initial','long','changed','flips','wall','raw','protected','earn','growth','hit','used'].map(k=>[k,mean(values(k))])),timeout:sum(values('timeout'))}
 }
 const diff=rows.map(([a,b])=>a.score-b.score),gains=diff.filter(v=>v>0).length,n=rows.length
 return {a:shape(rows.map(v=>v[0])),b:shape(rows.map(v=>v[1])),average:mean(diff),median:quart(diff)[1],
  plus:gains,same:diff.filter(v=>!v).length,minus:diff.filter(v=>v<0).length,n}
}

