import fs from 'node:fs'
import zlib from 'node:zlib'
import {spawn} from 'node:child_process'
import {ready} from '../engine/table.mjs'
import {splitTrial,analyze} from '../model/reward-split.mjs'
await ready
const [dir='runs-private/split',jobs='3',id]=process.argv.slice(2)
const file=i=>dir+'/slice'+i+'.json'
if(id!=null){
 const rows=[]
 for(let i=+id;i<256;i+=+jobs){
  for(let m=0;m<4;m++)rows.push(splitTrial(961000+i,m))
  if(!(i%24))console.log('seed',961000+i)
 }
 fs.writeFileSync(file(id),JSON.stringify(rows))
}else{
 fs.mkdirSync(dir,{recursive:true})
 await Promise.all(Array.from({length:+jobs},(_,i)=>new Promise((ok,no)=>{
  const proc=spawn(process.execPath,[process.argv[1],dir,jobs,String(i)],{stdio:'inherit'})
  proc.once('exit',code=>code?no(new Error('child '+i+' status '+code)):ok());proc.on('error',no)
 })))
 const rows=Array.from({length:+jobs},(_,i)=>JSON.parse(fs.readFileSync(file(i)))).flat().sort((a,b)=>a.seed-b.seed||a.mask-b.mask)
 const r=analyze(rows)
 fs.writeFileSync('research/split.json',JSON.stringify(r))
 fs.writeFileSync('research/split-runs.json.gz',zlib.gzipSync(JSON.stringify(rows),{level:9}))
 console.log(r.groups.map(x=>[x.mask,x.won,x.timeout,x.bag]),r.effects)
}

