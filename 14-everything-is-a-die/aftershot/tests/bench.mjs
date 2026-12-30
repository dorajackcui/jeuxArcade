import assert from 'node:assert/strict'
import {ready} from '../engine/table.mjs'
import {newRun,move,replay,record,check} from '../engine/game.mjs'
import {lookback} from '../engine/lookback.mjs'
import {pattern,pairTurn,presets,benchSummary,fixtureTurn} from '../model/bench.mjs'
import {current} from '../model/current.mjs'
import {list,rings} from '../model/catalogue.mjs'
import {contextHint} from '../app/description.mjs'
import {step} from '../model/policy.mjs'
await ready
const expected=[[278,188],[147,87],[856,134],[162,199],[1005,37],[904,648],[3060,1020]]
for(let i=0;i<presets.length;i++){
 const q=pattern(i),x=pairTurn(q,current)
 assert.deepEqual(x.map(t=>t.row.score),expected[i])
 for(const u of x){
  assert.equal(u.row.timeout,0)
  check(u.s)
 }
 if(q.omit==='card'&&['power','net'].includes(q.card))assert.deepEqual(x[0].s.turn.original.board,x[1].s.turn.original.board)
}
for(const d of list){
 const q=pattern()
 if(d.type==='die')q.dice[0]=d.id
 if(d.type==='ring')q.rings[0]=d.id
 if(d.type==='card'){
  q.card=d.id
  if(d.id==='battery')q.dice[4]='comet'
  if(d.id==='slot')q.dice[5]='six'
 }
 const r=fixtureTurn(q,current,31000+list.indexOf(d))
 if(d.type==='card')assert.ok(r.s.used.includes(d.id),d.id)
 assert.ok(r.row.units>=5&&r.row.score>=0)
 check(r.s)
}
const a=pattern(),before=structuredClone(a)
const rows=Array.from({length:64},(_,i)=>pairTurn(a,current,a.seed+i).map(v=>v.row))
const m=benchSummary(rows)
assert.deepEqual([m.plus,m.minus,m.same,m.median],[33,8,23,2])
assert.deepEqual(a,before)
assert.equal(m.a.long,.625)
assert.equal(m.b.long,19/64)
const s=newRun(830000,current)
while(s.phase!=='ring')step(s)
const snapshot=record(s),orig=structuredClone(s)
const again=replay(snapshot)
const count=s.logs.filter(x=>x.round===2&&x.kind==='score')
for(const d of rings){
 const t=lookback(s,d.id)
 assert.equal(t.n,count.length)
 assert.deepEqual(t,lookback(again,d.id))
 assert.ok(contextHint(s,d.id).length>0)
}
assert.equal(lookback(s,'stage').hits,1)
assert.equal(lookback(s,'last').hits,1)
assert.equal(lookback(s,'felt').hits,count.filter(x=>x.strike).length)
assert.equal(lookback(s,'breakRing').hits,count.filter(x=>x.chain>=3).length)
assert.deepEqual(s,orig)
assert.deepEqual(record(s),snapshot)
console.log('All fixed-hand candidates, 7 worked examples, paired physical sample, and 45 contextual ring previews verified.')

