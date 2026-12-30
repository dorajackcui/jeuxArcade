// Revisit the capped two-saucer result with a longer stopping horizon, without
// editing the rated build or the original observation.
import {ready,place} from '../engine/table.mjs'
import {record,move,newRun} from '../engine/game.mjs'
import {score} from '../engine/score.mjs'
import {step,prepare,decide} from '../model/policy.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
await ready
for(const [seed,round,p,expected,out] of [[830354,6,'draft0',34,'plate'],[830051,10,'nodice',212,'moon']]){
const s=newRun(seed)
while(s.round<round||s.t<2)step(s,p)
prepare(s,p);move(s,['roll']);decide(s,p)
const tr=s.turn,first=tr.original.board
assert.equal(tr.result.points,expected)
const tests=[]
for(const diagnosticSteps of [1200,1600,2400,3200]){
 const b=place(tr.ctx.keys,tr.ctx.seed,{...tr.ctx.physical,diagnosticSteps},first,tr.strike,true)
 const q=score(s,tr.ctx,b)
 const last=b.frames.at(-9)
 const shift=b.last.map((pos,i)=>Math.hypot(...pos.slice(0,3).map((v,j)=>v-last[i][j])))
 tests.push({diagnosticSteps,actual:b.steps,settled:b.settled,total:q.points,poses:q.rows.map(t=>t.pose),per:q.rows.map(t=>t.score),near:q.rows.map(t=>t.near),shift})
}
fs.writeFileSync('research/'+out+'.json',JSON.stringify(tests));console.table(tests.map(({diagnosticSteps,actual,settled,total,shift,poses})=>({diagnosticSteps,actual,settled,total,labels:poses.join('/'),shift:Math.max(...shift)})))
}

