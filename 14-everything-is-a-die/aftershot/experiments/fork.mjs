// Change just one reward decision, then run the same policy forward in each branch.
import fs from 'node:fs'
import {step,shopAction} from '../model/policy.mjs'
import {newRun,move,record} from '../engine/game.mjs'
import {ready} from '../engine/table.mjs'
import {signature,preset} from '../model/rules.mjs'
import {finish,digest} from '../model/play.mjs'
import assert from 'node:assert/strict'
await ready
const [out='research/forks.json',n='192',first='830000',branch='2',docOut]=process.argv.slice(2)
const s0={first:+first,n:+n,version:newRun(0).version,signature:signature(preset),stage:+branch,policy:'mixed',rows:[]}
for(let i=0;i<+n;i++){
 const seed=+first+i,s=newRun(seed)
 while(!(s.phase==='ring'&&s.round===+branch)&&!['won','lost'].includes(s.phase))step(s)
 if(s.phase!=='ring')continue
 const decision=shopAction(s,'mixed'),offer=s.offers.slice()
 const row={seed,choice:decision[1],offer,m:s.moves.length,bag:s.bag.map(t=>t.k),outcomes:[]}
 for(let j=0;j<4;j++){
  const alt=structuredClone(s)
  move(alt,['take',j===3?-1:j,decision[2]])
  const r=digest(finish(alt),'mixed')
  row.outcomes.push({pass:r.pass,pts:r.total,gain:r.gain.slice(+branch,+branch+2),die:r.entered.at(-1)[1],rack:r.rack})
  if(docOut&&+n===1)fs.writeFileSync(docOut+'/case-'+seed+'-'+j+'.json',JSON.stringify(record(alt)))
 }
 s0.rows.push(row)
 if(i%12===0)console.log(i,seed,row.offer,row.outcomes.map(a=>a.pass))
}
fs.writeFileSync(out,JSON.stringify(s0))
const win=v=>v.pass===12
const pairs=s0.rows.filter(r=>new Set(r.outcomes.slice(0,3).map(win)).size>1)
console.log(s0.rows.length,'reached,',pairs.length,'diverged;',s0.rows.filter(r=>win(r.outcomes[r.choice])).length,'preferred won')

