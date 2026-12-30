import {face,spec,metals} from '../geometry/cards.mjs'
import {pair} from '../geometry/cups.mjs'
import {simulate} from '../geometry/sim.mjs'
import {Quaternion,Vector3} from 'three'
export {ready,HZ} from '../geometry/sim.mjs'
const max={d4:4,d6:6,d8:8,d10:10,d12:12,d20:20,skew:6,moon:7,pencil:6,cup:3,coin:4,stick:5,pig:16}
export const highest=k=>max[k]??Math.max(...spec[k].pts)
export const isMetal=k=>metals.includes(k)
export const lead=(board,i)=>board.ids.findIndex(v=>v.owner===i)
function read(k,list){
 const [a,b]=list
 if(k==='cup'){const v=pair(a.i,b.i);return {pose:v.name,raw:v.pts}}
 if(k==='stick'){const x=list.filter(t=>t.i===0).length;return {pose:x+' 平',raw:x===4?5:x}}
 if(k==='pig')return {pose:a.value+' / '+b.value,raw:a.base+b.base,samePose:a.i===b.i}
 return {pose:a.value,raw:a.base}
}
export function place(keys,seed,opts={},prev=null,action=null,animate=false){
 const cue=action?{...action,poses:prev.last}:null
 const sim=simulate(keys,seed,animate,{...opts,cue})
 const {ids,last,impacts,wallHits,supports,chain}=sim
 // Untouched sleeping stacks do not emit a fresh contact manifold.
 if(prev){
  const same=i=>last[i].every((x,j)=>Math.abs(x-prev.last[i][j])<.0001)
  for(const [a,b] of prev.supports)if(same(a)&&same(b)&&!supports.some(([i,j])=>i===a&&j===b))supports.push([a,b])
 }
 const owner=i=>ids[i].owner
 const contact=keys.map((k,i)=>new Set(prev?.rows[i].contact||[]))
 for(const [,a,b] of impacts){
  const i=owner(a),j=owner(b)
  if(i===j)continue
  contact[i].add(j);contact[j].add(i)
 }
 const walls=wallHits.map(([,i])=>owner(i))
 sim.rows=keys.map((k,i)=>{
  const bodies=ids.flatMap((x,j)=>x.owner===i?[j]:[])
  const r=read(k,bodies.map(b=>face(k,last[b])))
  const [x,y,z]=last[bodies[0]]
  return {k,...r,point:r.raw,x,z,bodies,hit:chain.includes(i),start:chain[0]===i,
    contact:[...contact[i]].sort((x,y)=>x-y),wall:walls.includes(i)||!!prev?.rows[i].wall,
    stack:supports.some(([a,b])=>owner(a)===i&&owner(b)!==i),
    holds:supports.some(([a,b])=>owner(b)===i&&owner(a)!==i),
    center:x*x+z*z<=1.86**2,near:[],front:[]}
 })
 for(const [i,r] of sim.rows.entries()){
  for(const [j,t] of sim.rows.entries())if(i!==j){
   let d=Infinity
   for(const a of r.bodies)for(const b of t.bodies)d=Math.min(d,Math.hypot(last[a][0]-last[b][0],last[a][2]-last[b][2]))
   if(d<=2.12)r.near.push(j)
   if(r.k==='pencil'){
    const p=last[r.bodies[0]],v=new Vector3(1,0,0).applyQuaternion(new Quaternion(...p.slice(3)).normalize())
    if((t.x-r.x)*v.x+(t.z-r.z)*v.z>0)r.front.push(j)
   }
  }
 }
 return sim
}
export const keep=b=>{const {frames,...rest}=b;return rest}
export function pointAt(board,body,to){
 const p=board.last[body]
 return Math.atan2(to[1]-p[2],to[0]-p[0])
}
