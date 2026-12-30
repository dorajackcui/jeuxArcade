// Same release game for all cells. Factor effects are clustered by common seed.
import fs from 'node:fs'
import zlib from 'node:zlib'
import {spawn} from 'node:child_process'
import {trial,review} from '../model/levers.mjs'
import {ready} from '../engine/table.mjs'
import {play} from '../model/play.mjs'
import {current} from '../model/current.mjs'
import assert from 'node:assert/strict'
await ready
const [dir='runs-private/levers',jobs='3',id,first='951000',n='256']=process.argv.slice(2)
const file=i=>dir+'/slice'+i+'.json'
if(id!=null){
 const a=[]
 for(let i=+id;i<+n;i+=+jobs){
  const seed=+first+i
  for(let mask=0;mask<8;mask++){
   const r=trial(seed,mask)
   if(i<1&&[0,7].includes(mask))assert.equal(r.total,play(seed,current,mask?'cue':'mixed').total)
   a.push(r)
  }
  if(!(i%12))console.log('seed',seed,'of',+first+(+n)-1)
 }
 fs.writeFileSync(file(id),JSON.stringify(a))
}else{
 fs.mkdirSync(dir,{recursive:true})
 await Promise.all(Array.from({length:+jobs},(_,i)=>new Promise((ok,no)=>{
  const proc=spawn(process.execPath,[process.argv[1],dir,jobs,String(i),first,n],{stdio:'inherit'})
  proc.once('exit',code=>code?no(new Error('child '+i+' status '+code)):ok());proc.on('error',no)
 })))
 const rows=Array.from({length:+jobs},(_,i)=>JSON.parse(fs.readFileSync(file(i)))).flat().sort((a,b)=>a.seed-b.seed||a.mask-b.mask)
 const r=review(rows)
 fs.writeFileSync('research/levers.json',JSON.stringify(r))
 fs.writeFileSync('research/levers-runs.json.gz',zlib.gzipSync(JSON.stringify(rows),{level:9}))
 console.table(r.groups.map(({mask,won,dice,cuts,bags})=>({mask,won,dice,cuts,bag:bags[2].med})))
 console.table(r.effects)
}

