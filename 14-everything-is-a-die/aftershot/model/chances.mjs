import {list,label,lookup} from './catalogue.mjs'
import {weighted,odds,focus,access,offerTypes,showRate} from '../engine/supply.mjs'
import {capacity} from '../engine/game.mjs'
// A snapshot freezes the bag before the offer. Shop probabilities assume no
// intervening free reward. Two slots of a type draw without replacement.
export function offerChance(s){
 const a=Object.fromEntries(list.map(d=>[d.id,{id:d.id,free:0,p1:0,p2:0,p3:0,shop:0,linked:false,block:access(s,d.id)}]))
 for(const type of ['die','ring','card']){
  const actual=s.round<=11,count=s.cfg.shop&&actual?offerTypes(s).filter(x=>x===type).length:0
  const free=actual&&(type==='die'||type==='ring'&&s.cfg.freeRings.includes(s.round))
  const base=weighted(s,type,false)
  const w=base.reduce((t,x)=>t+x.w,0)
  for(const r of base){
   if(!count)continue
   const p=r.w/w
   a[r.k].shop=p
   if(count===2)for(const other of base)if(other!==r)a[r.k].shop+=other.w/w*r.w/(w-other.w)
  }
  if(type==='card')continue
  const pool=odds(s,type)
  for(const v of pool){
   Object.assign(a[v.k],{free:free?v.p:0,p1:v.p1,p2:v.p2,p3:v.p3,linked:v.linked,p:v.p})
  }
 }
 for(const d of list){
  const q=a[d.id]
  if(d.type!=='die')continue
  const n=s.bag.length,h=s.bag.filter(x=>x.k===d.id).length
  q.before=showRate(n,h,capacity(s));q.after=showRate(n+1,h+1,capacity(s))
 }
 return a
}
export function exactBoth(n,a,b,m){
 const miss=k=>1-showRate(n,k,m)
 return 1-miss(a)-miss(b)+miss(a+b)
}

