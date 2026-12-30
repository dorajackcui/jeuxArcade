// Fixed opening shape mix. Pick the source and angle using ONLY observed drop data.
// The result is an isolated mechanics test, not a simulated run.
import fs from 'node:fs'
import {place,ready,pointAt} from '../engine/table.mjs'
import {rng} from '../geometry/objects.mjs'
await ready
export function direct(b,policy='near'){
 const a=b.rows,source=a.reduce((m,r,i)=>r.raw<a[m].raw?i:m,0),body=a[source].bodies[0]
 const v=t=>Math.hypot(t.x-a[source].x,t.z-a[source].z)
 const j=a.map((_,i)=>i).filter(i=>source!==i).sort((x,y)=>v(a[x])-v(a[y]))[0]
 return {body,angle:j===undefined?0:pointAt(b,body,[a[j].x,a[j].z])}
}
const [dest='research/cue.json',start='90000',count='512',every='1']=process.argv.slice(2)
const rows=[]
const raw=b=>b.rows.reduce((s,r)=>s+r.raw,0)
const test=(b,k,seed,act)=>{
 const p=place(k,seed,{},b,act)
 return [raw(p)-raw(b),p.chain.length,p.rows.filter((r,i)=>r.raw!==b.rows[i].raw).length,p.steps,+!p.settled]
}
for(let j=0;j<+count;j++){
 const seed=+start+j*Number(every),k=['d4','d6','d6','d4','d6']
 const b=place(k,seed)
 const rnd=rng(seed+8344)
 const aim=direct(b)
 rows.push([seed,raw(b),+!b.settled,test(b,k,seed,aim),test(b,k,seed,{body:aim.body,angle:rnd()*Math.PI*2}),test(b,k,seed,{body:aim.body,angle:aim.angle,speed:15,lift:4.0}),test(b,k,seed,{body:0,angle:0,speed:0})])
}
fs.writeFileSync(dest,JSON.stringify(rows))
console.log(rows.length,rows[0][0])

