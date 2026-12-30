import fs from 'node:fs'
import {stats} from '../model/play.mjs'
import assert from 'node:assert/strict'
const [out,...files]=process.argv.slice(2)
const a=files.map(f=>JSON.parse(fs.readFileSync(f)))
const rows=a.flatMap(b=>b.rows).sort((x,y)=>x.p.localeCompare(y.p)||x.seed-y.seed)
const {signature,config}=a[0]
for(const r of a)assert.deepEqual(r.config,config)
const plans=[...new Set(rows.map(x=>x.p))]
const results={}
for(const p of plans){
 const x=rows.filter(v=>v.p===p),s=stats(x)
 assert.equal(new Set(x.map(r=>r.seed)).size,x.length)
 results[p]=s
 console.log(p,s.n,s.won,'|',s.stages.map(t=>t.passed).join(' '),'|',s.stages.map(t=>t.med||'–').join(' '),'| uses',s.uses,'| peak',s.peak)
}
fs.writeFileSync(out,JSON.stringify({signature,config,rows,results}))
