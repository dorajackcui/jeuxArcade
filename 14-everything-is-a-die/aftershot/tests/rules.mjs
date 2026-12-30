import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fixture} from './contracts.mjs'
import {ready,place,highest,keep} from '../engine/table.mjs'
import {newRun,select,draw,move,record,replay,check,prize,die,limit,capacity,bagCount} from '../engine/game.mjs'
import {score,context} from '../engine/score.mjs'
import {deal,access,storeList,random,key,prunePrice,refreshPrice} from '../engine/supply.mjs'
import {dice,index,text,value,rings,cards,list} from '../model/catalogue.mjs'
import {settings,preset,signature,tuningRange,shots} from '../model/rules.mjs'
import {current} from '../model/current.mjs'
import {play,digest} from '../model/play.mjs'
import {step} from '../model/policy.mjs'
import {copies} from '../geometry/cards.mjs'
await ready
const clone=structuredClone
const all=(n,v)=>Array(n).fill(v)
const rejects=(s,arr)=>{const before=clone(s);assert.throws(()=>move(s,arr));assert.deepEqual(s,before)}
const eq=assert.deepEqual
const sig=signature(current)
assert.equal(sig,'47c41891')
assert.equal(signature(preset),'cedf12ea')
for(const change of [
 {throws:all(12,1)},{goals:[1,2]},{initial:[3,2]},{goals:all(12,NaN)},{hand:5,limit:6},{freeRings:[2,2]},{tables:all(12,'other')},
 {diceWeights:all(3,[0,0,3,1])},{sellRings:[12]},{tune:{four:100}},{tune:{ball:100}},{fake:0},{tune:{unknown:1}},{solverLimit:1}
])assert.throws(()=>settings(change))
for(const n of [-1,4.5,4294967296,Infinity])assert.throws(()=>newRun(n))
assert.doesNotThrow(()=>newRun(4294967295))
for(const r of list){
 const range=tuningRange(r.id)
 if(range){
  assert.ok(range[0]<=r.n&&range[1]>=r.n,r.id)
  for(const x of range){
   const cfg=settings({tune:{[r.id]:x}})
   assert.equal(value(cfg,r.id),x);assert.ok(text(cfg,r.id).includes(String(x)))
  }
 }
 assert.ok(!text(current,r.id).includes('@'))
}
eq(signature(settings({tune:{felt:7,rail:3}})),signature(settings({tune:{rail:3,felt:7}})))
const distinct=new Set()
for(let r=1;r<=12;r++)for(let seed=830000;seed<830384;seed++){
 const k=key(seed,r,100,0)
 assert.ok(!distinct.has(k));distinct.add(k)
}
assert.notEqual(key(1,1,111,1),key(0,0,111,1))
{
 const s=newRun(17,current),h=s.hand.slice(),drawPile=s.draw.slice()
 eq([s.bag.length,h.length,s.selected.length,drawPile.length],[10,8,5,2])
 eq(s.bag.map(d=>d.k),[...all(6,'four'),...all(4,'six')])
 for(const a of [['pay'],['cue',0,0],['roll',[]],['roll',[h[0],h[0]]],['roll',[-1]],['roll',h],['next'],['take',0],['card',3],['refresh'],['buy',0]])rejects(s,a)
 move(s,['roll',h.slice(0,5)],true)
 rejects(s,['pay',true]);rejects(s,['roll']);rejects(s,['cue',100,0]);rejects(s,['cue',0,NaN])
 const before=record(s)
 eq(s.total,0);eq(s.throws,0)
 const x=replay(before)
 eq(x.turn.result,s.turn.result);eq(x.turn.board,s.turn.board)
 move(s,['cue',0,1]);rejects(s,['cue',0,1])
 eq(s.cues,0)
 const r=move(s,['pay',false]).row
 rejects(s,['pay'])
 assert.equal(s.throws,1);eq(s.total,r.points)
 eq(s.hand.slice(0,3),h.slice(5))
 eq(r.draw.slice(0,2),drawPile)
 assert.equal(s.cycle,1)
 for(const i of s.hand.slice(0,3))assert.equal(die(s,i).age,1)
 for(const i of h.slice(0,5))assert.equal(die(s,i).times,1)
 eq(s.selected,[])
 select(s,s.hand.slice(1,4));check(s)
 eq(replay(record(s)).selected,s.selected)
 const d=record(s)
 for(const corrupt of [o=>o.total++,o=>o.phase='won',o=>o.ledger[1].points++,o=>o.decisions.push(['mod']),o=>o.version='test',o=>o.config.chain++,o=>o.picks=[-1]]){
  const c=clone(d);corrupt(c);assert.throws(()=>replay(c))
 }
}
{
 // Early bank and a skipped die cannot grant twice. All 12 victories generate
 // exactly 11 free dice, 3 free rings and 11 open shops, no store after round 12.
 const s=newRun(10,{...current,goals:all(12,1)})
 eq(prize(s,0),{base:0,fast:0,extra:0})
 eq(prize(s,1),{base:5,fast:2,extra:0})
 eq(prize(s,65),{base:5,fast:2,extra:2})
 for(let j=1;j<=12;j++){
  eq(s.round,j);eq(s.t,1);eq(s.earned,0)
  eq(s.cues,1);eq(s.hand.length,8)
  const cash=s.coins
  move(s,['roll']);move(s,['pay',true]);check(s)
  eq(s.total,s.logs.filter(r=>r.kind==='score').reduce((a,t)=>a+t.points,0))
  eq(s.coins,cash+7+shots(s)-1)
  if(j===12)break
  eq(s.phase,'gift')
  if([4,8].includes(j))assert.ok(index[s.offers[0]].rank>=3)
  eq(new Set(s.offers).size,3)
  const m=s.coins
  move(s,['take',-1])
  if([2,6,10].includes(j)){eq(s.phase,'ring');move(s,['take',-1]);eq(s.coins,m+5)}
  else eq(s.coins,m+2)
  rejects(s,['take',-1]);eq(s.phase,'shop')
  eq(s.shop.map(v=>index[v.k].type),['die','card',[3,4,7,8,11].includes(j)?'ring':'die'])
  move(s,['next']);check(s)
 }
 eq(s.phase,'won');eq(s.logs.filter(x=>x.kind==='take').length,14)
 rejects(s,['next']);rejects(s,['take',0]);rejects(s,['pay']);eq(replay(record(s)).total,s.total)
}
{
 const s=newRun(5,{goals:all(12,1e6)})
 while(s.phase!=='lost')step(s)
 assert.equal(s.throws,3);eq(s.coins,2)
 rejects(s,['roll',[1]]);rejects(s,['take',0]);rejects(s,['next'])
}
{
 const s=newRun(4,{...current,goals:all(12,1),entryCash:20,cardSlots:1,ringSlots:1})
 move(s,['roll']);move(s,['pay',true])
 const first=s.offers[0],coins=s.coins
 move(s,['take',0]);eq(s.bag.at(-1).k,first);eq(s.coins,coins)
 eq(prunePrice(s),3);move(s,['cut',1]);eq(prunePrice(s),4);rejects(s,['cut',2]);eq(s.bag.length,10)
 let a=move(s,['buy',1]);eq(s.cards,[a.k]);rejects(s,['buy',1])
 eq(refreshPrice(s),2);move(s,['refresh']);eq(refreshPrice(s),4)
 rejects(s,['buy',1]);let b=move(s,['buy',1,0]);eq(s.cards,[b.k]);eq(b.out,a.k)
 move(s,['refresh']);rejects(s,['refresh'])
 move(s,['next']);eq(s.bag.length,10);check(s)
 move(s,['roll']);move(s,['pay',true]);move(s,['take',-1])
 move(s,['take',1]);eq(s.rings.length,1);eq(access(s,s.rings[0]),'已装备')
 eq(replay(record(s)).cards,s.cards)
}
{
 const s=fixture(['old','cell','pocket','cap','box'],{rings:['mint','seed','dynamo','wood','duet','zeroRing'],cards:['copy','copy','copy']})
 for(let i=0;i<3;i++)move(s,['card',0])
 const ctx=context(s)
 eq(ctx.active.length,10);eq(ctx.real,5)
 const frozen=clone(s.bag)
 const a=move(s,['roll'])
 eq(s.bag,frozen);eq(a.result.rows[0].gain,3)
 const once=clone(s)
 const b=move(s,['cue',0,0]);eq(s.bag,frozen)
 const q=b.result
 eq(score(s,ctx,b.sim),q)
 const cash=s.coins
 const row=move(s,['pay']).row
 eq(s.bag[0].plus,3);eq(s.bag[0].times,1);eq(s.bag[1].q,0)
 eq(s.coins,cash+row.cash);eq(s.bag.length,12)
 assert.ok(s.bag.every(x=>x.uid>0))
 assert.equal(row.all,10);eq(row.real,5)
 const st=fixture(['box','box','box'],{rings:['duet']})
 eq(context(st).keys.length,7)
}
{
 const s=fixture(all(8,'sticks'),{cards:['slot','copy','copy'],cfg:{limit:6,tune:{slot:2}}})
 for(let i=0;i<3;i++)move(s,['card',0])
 select(s,s.hand)
 const a=move(s,['roll'])
 eq(a.sim.ids.length,40);eq(a.result.rows.length,10)
 assert.ok(a.sim.last.flat().every(Number.isFinite))
 eq(new Set(move(s,['cue',0,.05]).sim.chain).size,s.turn.result.chain)
 move(s,['pay']);check(s)
}
{
 const s=fixture(['sprout','cell','top'],{s:{t:3}})
 const r=move(s,['roll']);eq(r.result.post.length,0)
 move(s,['pay']);eq(s.prep,[])
}
{
 const s=fixture(['tube','tube','tube','tube','tube'])
 const q=move(s,['roll'])
 move(s,['pay'])
 eq(s.hand.slice(3).map(id=>die(s,id).k),all(5,'shell'))
 eq(bagCount(s),12)
 eq(s.bag.length,22)
 move(s,['roll',s.hand.slice(3)]);move(s,['pay']);check(s)
 eq(s.bag.length,17)
}
const shapes=[...new Set(dice.map(x=>x.shape))]
eq(shapes.length,32)
for(const [i,k] of shapes.entries()){
 const keys=[k,'d6','d4','d6','d4'],opt={diagnosticSteps:1600}
 const solo=place([k],334+i,opt),b=place(keys,780+i,opt,null,null,true)
 eq(b.ids.length,copies(k)+4);eq(solo.ids.length,copies(k))
 assert.ok(solo.settled&&b.settled,k)
 for(const o of b.rows){
  assert.ok(o.raw>=0&&o.raw<=highest(o.k),k)
  for(const j of o.near)assert.ok(b.rows[j].near.includes(b.rows.indexOf(o)))
  for(const j of o.contact)assert.ok(b.rows[j].contact.includes(b.rows.indexOf(o)))
 }
 eq(keep(b),keep(place(keys,780+i,opt)))
 const c=place(keys,780+i,opt,keep(b),{body:0,angle:i*.01,speed:10,lift:1.85})
 for(const [j,row] of b.rows.entries()){
  assert.ok(!row.wall||c.rows[j].wall)
  for(const p of row.contact)assert.ok(c.rows[j].contact.includes(p))
 }
 assert.ok(c.chain.includes(0));eq(new Set(c.chain).size,c.chain.length)
}
let n=0
for(const doc of Object.values(JSON.parse(fs.readFileSync('research/examples.json')))){
 const rec=replay(doc);eq(rec.total,doc.total);n+=rec.throws
 const other=play(doc.seed,preset)
 eq(other.logs,doc.ledger)
}
console.log('State, replay, resource, shape and transaction checks passed.',n,'recorded throws replayed twice.')

