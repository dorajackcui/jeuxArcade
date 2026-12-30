import fs from 'node:fs'
import {play,digest,stats} from '../model/play.mjs'
import {ready} from '../engine/table.mjs'
import {settings,baseline,signature} from '../model/rules.mjs'
import {names} from '../model/policy.mjs'
import {record} from '../engine/game.mjs'
await ready
const [policies='mixed',n='1',start='730000',out,step='1',prefix='default',dest]=process.argv.slice(2)
const loadConfig=f=>{const value=JSON.parse(fs.readFileSync(f));return settings(value.config||value)}
const config=prefix==='default'?settings():prefix==='initial'?settings(baseline):loadConfig(prefix)
const res=[]
for(const p of policies.split(',')){
 if(!names[p])throw Error('Bad strategy')
 for(let i=0;i<+n;i++){
  const seed=+start+i*Number(step)
  const s=play(seed,config,p)
  res.push(digest(s,p))
  if(dest)fs.writeFileSync(dest+'/'+p+'-'+seed+'.json',JSON.stringify(record(s)))
  if(i%8===0)console.error('progress',p,i,seed,s.phase,s.round,s.total)
 }
 const summary=stats(res.filter(r=>r.p===p))
 console.log(p,summary.won,'/',summary.n,summary.stages.map(r=>r.passed).join(','),summary.stages.map(r=>r.med).join(','),summary.shots,summary.uses)
}
if(out)fs.writeFileSync(out,JSON.stringify({signature:signature(config),config,rows:res}))
else console.log(JSON.stringify(res))
