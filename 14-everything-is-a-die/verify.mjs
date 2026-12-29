import assert from 'node:assert/strict'
import {keys,deal,nextLots,settle,canAdd,bodiesFor,turns,spec,polyIndex,goal} from './src/cards.mjs'
import {simulate,ready} from './src/sim.mjs'
import {rng} from './src/objects.mjs'
import {icon} from './src/icons.mjs'
import {extraPiece,extraSpec} from './src/additions.mjs'
import {buildPiece as shape} from './src/tray.mjs'
import {buildPiece as ritual} from './src/ritual.mjs'
import {pieces as cups} from './src/cups.mjs'
import {buildPiece as solid} from './src/solid.mjs'
import {pieces as poly} from './src/poly.mjs'
import {Box3} from 'three'
import {readFileSync} from 'node:fs'
await ready
const r=rng(1991),seen=new Set()
for(let i=0;i<1000;i++){
 let bag=['cup']
 for(let j=1;j<turns;j++){
  const first=deal(bag,[],r),replacement=deal(bag,first.map(x=>x.k),r)
  assert.equal(new Set([...first,...replacement].map(x=>x.k)).size,6)
  for(let {k} of first){assert(canAdd(bag,k));seen.add(k)}
  const pick=first[Math.floor(r()*3)]
  bag.push(pick.k)
  if(pick.k==='lot')assert.equal(nextLots(bag,pick,r).at(-1),pick.sign)
 }
}
assert.equal(seen.size,24)
assert.equal(new Set(keys.map(icon)).size,24)
const mock=new Proxy({},{get:(t,k)=>t[k]||(()=>mock)})
globalThis.document={createElement:()=>({getContext:()=>mock})}
for(const k of keys){
 const b=['cup',k],sim=simulate(b,74)
 const out=settle(b,[9],sim)
 assert.equal(out.rows.length,2)
 assert(Number.isInteger(out.points))
 if(k==='tray')assert.equal(sim.factor,.76)
 if(k==='lot')assert.equal(out.rows[1].score,out.holy?9:0)
 if(['tray','lot'].includes(k))continue
 const m=k==='cup'?ritual(cups[0]):k==='coin'?ritual(cups[3]):k in extraSpec?extraPiece(k):k in polyIndex?solid(poly[polyIndex[k]]):shape(spec[k])
 const box=new Box3().setFromObject(m)
 assert(!box.isEmpty()&&box.min.toArray().every(Number.isFinite)&&box.max.toArray().every(Number.isFinite),k)
}
const bags=[['cup','stick','cup','cup','tray','pig','cap','sponge'],['cup','ball','magnet','coin','nut','moon','cap','wedge'],['d6','d8','skew','pencil','duck','banana','block','top']]
for(let b of bags){
 for(let i=0;i<6;i++){
  const sim=simulate(b,100+i)
  assert.equal(sim.last.length,bodiesFor(b).length)
  assert(sim.frames.length<=385&&sim.frames.length>10)
  assert.equal(settle(b,[],sim).rows.length,8)
  assert(Number.isFinite(settle(b,[],sim).points))
  if(i===0)assert.deepEqual(sim.last,simulate(b,100).last)
 }
}
let txt=readFileSync('dist/index.html','utf8')
for(let m of readFileSync('src/main.mjs','utf8').matchAll(/\$\('([\w-]+)'\)/g))assert(txt.includes('id="'+m[1]+'"')||['editrow','catalog','filters'].includes(m[1]),m[1])
console.log('Verified 24 distinct icons, 22 throwable meshes, 7000 drafts and redraws, scoring, extreme trays and replay seeds.')
