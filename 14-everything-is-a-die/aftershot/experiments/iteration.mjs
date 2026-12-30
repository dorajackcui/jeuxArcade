// Attach the isolated frequency-vs-reward pilot and an independent release run.
import fs from 'node:fs'
import zlib from 'node:zlib'
import assert from 'node:assert/strict'
import {summarize,paired} from '../model/metrics.mjs'
import {current} from '../model/current.mjs'
import {preset,signature} from '../model/rules.mjs'
const root=process.argv[2]||'runs-private',out={cases:[],release:null}
const read=f=>JSON.parse(fs.readFileSync(root+'/'+f+'/all.json'))
const all=['B0','B1','B2','B3'].map(read)
for(let i=0;i<all.length;i++){
 const r=all[i],t={id:'B'+i,config:r.config,signature:r.signature}
 for(const p of ['mixed','cue']){
  const a=all[0].rows.filter(v=>v.p===p),b=r.rows.filter(v=>v.p===p)
  assert.equal(a[0].seed,750000);assert.equal(b.length,144)
  t[p]=summarize(b);t[p].difference=paired(a,b)
 }
 const dm=(t.mixed.won-all[0].results.mixed.won)/144,dc=(t.cue.won-all[0].results.cue.won)/144
 t.qualify=dc>=.05&&Math.abs(dm)<=.05&&t.mixed.won/144>=.2&&t.mixed.won/144<=.5
 out.cases.push(t)
}
if(fs.existsSync(root+'/release/all.json')){
 const r=read('release')
 assert.equal(r.signature,signature(current))
 out.release={signature:r.signature,config:r.config,first:r.rows[0].seed}
 for(const p of ['mixed','cue'])out.release[p]=summarize(r.rows.filter(t=>t.p===p))
 all.push(r)
}
fs.writeFileSync('research/iteration.json',JSON.stringify(out))
fs.writeFileSync('research/iteration-runs.json.gz',zlib.gzipSync(JSON.stringify(all),{level:9}))
console.log('eligible',out.cases.filter(x=>x.qualify).map(v=>v.id),'published',out.release?.signature)

