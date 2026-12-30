// Same initial stream in each shape test. Position 0 alone and co-thrown with
// four starters. Record raw face values before any upgrade or post-shot action.
import fs from 'node:fs'
import {place,ready,highest} from '../engine/table.mjs'
import {dice} from '../model/catalogue.mjs'
await ready
const [dest='research/shapes.json',num='256',first='610000',part='0',parts='1']=process.argv.slice(2)
const a={start:+first,n:+num,shapes:{}}
const report=(keys)=>{
 const points={},poses={}
 let sum=0,sq=0,wall=0,center=0,pile=0,contacts=0,near=0,timed=0,low=0,max=0,same=0
 for(let i=0;i<a.n;i++){
  const b=place(keys,i+a.start)
  const r=b.rows[0],v=r.raw
  if(!Number.isInteger(v)||v<0||v>highest(keys[0]))throw Error(keys[0]+' '+r.pose+' '+v)
  points[v]=(points[v]||0)+1
  poses[r.pose]=(poses[r.pose]||0)+1
  sum+=v;sq+=v*v;wall+=+r.wall;center+=+r.center;pile+=+(r.stack||r.holds);contacts+=r.contact.length;near+=r.near.length;timed+=+!b.settled;low+=+(v<=2);max+=+(v===highest(keys[0]));same+=+(r.samePose||false)
 }
 return {points,poses,sum,sq,wall,center,pile,contacts,near,timed,low,max,same}
}
const ks=[...new Set(dice.map(d=>d.shape))]
for(let j=+part;j<ks.length;j+=+parts){
 const k=ks[j]
 console.log('testing',k)
 a.shapes[k]={solo:report([k]),table:report([k,'d4','d6','d4','d6'])}
}
fs.writeFileSync(dest,JSON.stringify(a))

