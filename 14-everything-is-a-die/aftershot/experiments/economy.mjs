import {spawn} from 'node:child_process'
import fs from 'node:fs'
import zlib from 'node:zlib'
import {series,economy} from '../model/economy.mjs'
import {ready} from '../engine/table.mjs'
import {play,digest} from '../model/play.mjs'
await ready
const [dir='runs-private/economy',jobs='3',id]=process.argv.slice(2)
const file=i=>dir+'/worker'+i+'.json'
if(id!=null){
 const rows=series.map(()=>[])
 for(let i=+id;i<192;i+=+jobs){
  for(const [j,g] of series.entries()){
   rows[j].push(digest(play(963000+i,g.cfg,g.p),g.p))
  }
  if(!(i%12))console.log('seed',963000+i)
 }
 fs.writeFileSync(file(id),JSON.stringify(rows))
}else{
 fs.mkdirSync(dir,{recursive:true})
 await Promise.all(Array.from({length:+jobs},(_,i)=>new Promise((ok,no)=>{
  const proc=spawn(process.execPath,[process.argv[1],dir,jobs,String(i)],{stdio:'inherit'})
  proc.once('exit',code=>code?no(new Error('child '+i+' status '+code)):ok());proc.on('error',no)
 })))
 const a=Array.from({length:+jobs},(_,i)=>JSON.parse(fs.readFileSync(file(i))))
 const rows=series.map((_,i)=>a.flatMap(x=>x[i]).sort((u,v)=>u.seed-v.seed))
 const r=economy(rows)
 fs.writeFileSync('research/economy.json',JSON.stringify(r))
 fs.writeFileSync('research/economy-runs.json.gz',zlib.gzipSync(JSON.stringify(rows),{level:9}))
 console.log(r.groups.map(x=>[x.id,x.s.won,x.s.stages[3].passed,x.s.stages[7].passed,x.s.sums.timeout]))
}

