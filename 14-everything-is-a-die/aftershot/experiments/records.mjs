// Archive actual inputs and ledgers of all 1,536 release runs, including
// losing runs. Short file names and inspection are available without the UI.
import fs from 'node:fs'
import zlib from 'node:zlib'
import assert from 'node:assert/strict'
import {ready} from '../engine/table.mjs'
import {replay} from '../engine/game.mjs'
import {current} from '../model/current.mjs'
import {signature} from '../model/rules.mjs'
import {digest} from '../model/play.mjs'
const [method='audit',root='runs-private/full/release/logs',id='930000']=process.argv.slice(2)
const file='research/release-records.json.gz'
const gz=name=>JSON.parse(zlib.gunzipSync(fs.readFileSync(name)))
const archive=gz('research/iteration-runs.json.gz')[4]
const records=method==='pack'?{}:gz(file)
if(method==='pack'){
 for(const row of archive.rows){
  const k=row.p+'-'+row.seed
  const doc=JSON.parse(fs.readFileSync(root+'/'+k+'.json'))
  assert.equal(doc.signature,signature(current))
  assert.equal(doc.total,row.total)
  records[k]=doc
 }
 fs.writeFileSync(file,zlib.gzipSync(JSON.stringify(records),{level:9}))
 console.log('Archive',Object.keys(records).length,fs.statSync(file).size)
}else if(method==='get'){
 await ready
 const k=root+'-'+id,doc=records[k]
 if(!doc)throw Error('Use get mixed|cue 930000..930767')
 const r=replay(doc)
 const dst='runs-private/'+k+'.json'
 fs.mkdirSync('runs-private',{recursive:true})
 fs.writeFileSync(dst,JSON.stringify(doc))
 console.log(dst,r.phase,r.throws,r.total)
}else if(method==='extract'){
 fs.mkdirSync(root,{recursive:true})
 for(const [k,d] of Object.entries(records)){
  assert.match(k,/^(cue|mixed)-930[0-7][0-9][0-9]$/)
  fs.writeFileSync(root+'/'+k+'.json',JSON.stringify(d))
 }
 console.log('Extracted',Object.keys(records).length,root)
}else{
 await ready
 let throws=0
 assert.equal(Object.keys(records).length,archive.rows.length)
 for(const row of archive.rows){
  const d=records[row.p+'-'+row.seed]
  assert.deepEqual(d.config,current)
  assert.equal(row.total,d.total)
  const a=d.ledger.filter(t=>t.kind==='score'),close=d.ledger.filter(t=>t.kind==='close')
  assert.deepEqual(close.map(t=>t.earned),row.gain)
  assert.equal(a.reduce((n,r)=>n+r.points,0),row.total);assert.equal(a.length,row.n)
  assert.ok(a.every(t=>d.decisions[t.move][0]==='pay'))
  assert.equal(a.filter(t=>!t.settled).length,row.timeout)
  assert.equal(a.reduce((n,r)=>n+r.used.length,0),row.used)
  assert.equal(a.filter(t=>t.strike).length,row.calls)
  throws+=a.length
  if(method==='replay'||row.seed%192===0)assert.deepEqual(digest(replay(d),row.p),row)
 }
 console.log('Release records verified',archive.rows.length,throws,'throws')
}

