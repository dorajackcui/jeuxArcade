// Same late-stop event repeated across four cells of the 2^3 study.
import {ready,place} from '../engine/table.mjs'
import {newRun,move} from '../engine/game.mjs'
import {score} from '../engine/score.mjs'
import {current} from '../model/current.mjs'
import {step,prepare,decide} from '../model/policy.mjs'
import {useBias} from '../model/levers.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
await ready
const study=(variant=false)=>{
const seed=variant?750059:951085,cases=[]
for(const mask of variant?[0,1,2,3]:[0,2,4,6]){
 const s=newRun(seed,variant?JSON.parse(fs.readFileSync('design/variants/B'+mask+'.json')):current)
 while(!['won','lost'].includes(s.phase)){
  const p=variant||useBias(s.phase,mask)?'cue':'mixed'
  if(s.phase!=='ready'){step(s,p);continue}
  prepare(s,p);move(s,['roll']);decide(s,p)
  if(!s.turn.board.settled){
   const t=s.turn,c=t.ctx,prev=t.strike&&!t.strike.protected?t.original.board:null
   const info={mask,round:s.round,t:s.t,seed:c.seed,keys:c.keys,previous:!!prev,tests:[]}
   for(const limit of variant?[1200,1600,2400,3200]:[1600,2400,3200,4800]){
    const b=place(c.keys,c.seed,{...c.physical,diagnosticSteps:limit},prev,prev?t.strike:null,true)
    const r=score(s,c,b)
    const dp=b.last.map((pos,i)=>Math.hypot(...pos.slice(0,3).map((v,j)=>v-b.frames.at(-9)[i][j])))
    info.tests.push({limit,steps:b.steps,settled:b.settled,point:r.points,pose:b.rows.map(x=>x.pose),per:r.rows.map(x=>x.score),shift:dp})
   }
   cases.push(info)
   break
  }
  move(s,['pay',false])
 }
}
assert.equal(cases.length,4)
if(variant)fs.writeFileSync('research/edge-pilot.json',JSON.stringify({seed,cases}))
else{
 for(const c of cases)assert.deepEqual(c.tests,cases[0].tests)
 fs.writeFileSync('research/edge.json',JSON.stringify({seed,masks:cases.map(q=>q.mask),run:cases[0]}))
}
console.log(seed,cases[0].round,cases[0].t,cases[0].keys,cases[0].tests.map(x=>[x.steps,x.point,x.settled,Math.max(...x.shift)]))

}
study()
study(true)

