// Rebuild the tables from the compact per-seed evidence without claiming
// that this executes the experiment again. Never overwrite a user's live run.
import fs from 'node:fs'
import zlib from 'node:zlib'
import assert from 'node:assert/strict'
import {signature,settings,VERSION} from '../model/rules.mjs'
import {stats} from '../model/play.mjs'
const read=name=>JSON.parse(zlib.gunzipSync(fs.readFileSync('research/'+name+'.json.gz')))
const write=(name,o)=>{
 const dir='runs-private/archive/'+name
 fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+'/all.json',JSON.stringify(o))
}
const {trials,version}=read('results')
assert.equal(version,VERSION)
const data={}
for(const trial of trials){
 const k=trial.group==='tune'?'new'+trial.plan.slice(1):trial.group
 const a=data[k]??={config:trial.config,signature:signature(settings(trial.config)),rows:[],results:{}}
 assert.deepEqual(a.config,trial.config)
 a.results[trial.rows[0].p]=stats(trial.rows)
 a.rows.push(...trial.rows)
}
for(const [k,a] of Object.entries(data))write(k,a)
for(const [i,a] of read('iteration-runs').entries())write(i===4?'release':'B'+i,a)
console.log('Unpacked archived digests for report rebuild')

