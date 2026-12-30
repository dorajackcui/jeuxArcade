import {step} from './policy.mjs'
import {newRun,check,record} from '../engine/game.mjs'
import {signature} from './rules.mjs'
export function play(seed,cfg={},policy='mixed',inspect=null){
 const s=newRun(seed,cfg)
 return finish(s,policy,inspect)
}
export function finish(s,p='mixed',inspect=null){
 let cycle=0
 while(!['won','lost'].includes(s.phase)){
  if(++cycle>360)throw Error('超出单局动作数')
  if(inspect)inspect(s,p)
  step(s,p);check(s)
 }
 return s
}
export function digest(s,p){
 const arr=t=>s.logs.filter(x=>x.kind===t)
 const shot=arr('score'),end=arr('close'),shop=[...arr('buy'),...arr('cut'),...arr('refresh')]
 const field=(a,key)=>a.reduce((n,r)=>n+r[key],0)
 const sticks=shot.filter(x=>x.strike)
 return {seed:s.seed,p,pass:s.round-+(s.phase==='lost'),n:s.throws,total:s.total,best:s.best,coins:s.coins,
  gain:end.map(x=>x.earned),entered:arr('open').map(x=>[x.money,x.bag,x.rings.length,x.cards.length]),
  used:shot.reduce((v,x)=>v+x.used.length,0),cardHands:shot.filter(x=>x.used.length).length,
  pitched:field(shot,'real'),physical:field(shot,'all'),calls:sticks.length,cueLoss:sticks.filter(x=>x.strike.trial<x.before).length,
  chain3:sticks.filter(x=>x.chain>=3).length,cueDelta:sticks.reduce((n,x)=>n+x.points-x.before,0),
  timeout:shot.filter(x=>!x.settled).length,rewards:arr('take').length,skipped:arr('take').filter(x=>!x.k).length,
  purchases:arr('buy').length,cuts:arr('cut').length,refresh:arr('refresh').length,spent:field(shop,'cost'),
  rack:s.rings.slice(),profit:field(shot,'cash'),tall:shot.reduce((mx,x)=>Math.max(mx,...x.each.map(v=>v[3])),0)}
}
const q=(a,t=.5)=>a.length?a.toSorted((x,y)=>x-y)[Math.floor((a.length-1)*t)]:null
export function stats(rows){
 const n=rows.length
 const sum=k=>rows.reduce((v,x)=>v+x[k],0)
 const final=rows.filter(x=>x.pass===12)
 const stages=Array.from({length:12},(_,i)=>{
  const entered=rows.filter(r=>r.gain.length>i),a=entered.map(r=>r.gain[i])
  const passes=entered.filter(r=>r.pass>i).length
  return {j:i+1,seen:a.length,passed:passes,med:q(a),low:q(a,.1),high:q(a,.9),stock:q(entered.map(r=>r.entered[i][1])),gear:q(entered.map(r=>r.entered[i][2])),cash:q(entered.map(r=>r.entered[i][0]))}
 })
 return {n,won:final.length,stages,total:q(rows.map(v=>v.total)),peak:q(rows.map(v=>v.best)),max:Math.max(...rows.map(x=>x.best)),uses:q(final.map(v=>v.used)),shots:sum('n'),
  sums:Object.fromEntries('used cardHands pitched physical calls chain3 cueLoss cueDelta spent timeout purchases cuts refresh skipped rewards'.split(' ').map(k=>[k,sum(k)]))}
}
