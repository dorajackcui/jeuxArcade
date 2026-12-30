import {ready} from '../engine/table.mjs'
import {play,digest} from '../model/play.mjs'
import {record} from '../engine/game.mjs'
import {settings} from '../model/rules.mjs'
import {pairTurn} from '../model/bench.mjs'
import {names} from '../model/policy.mjs'
// Isolated worker. Same Rapier WASM, input streams and decision functions as play.
self.onmessage=async({data})=>{
 try{
  await ready
  const {a,b,first,n}=data
  if(data.type==='bench'){
   const cfg=settings(data.cfg)
   for(let i=0;i<n;i++)self.postMessage({type:'hand',pair:pairTurn(data.q,cfg,first+i).map(x=>x.row)})
   self.postMessage({type:'finish'})
   return
  }
  for(const ctx of [a,b]){
   ctx.cfg=settings(ctx.cfg)
   if(!Object.hasOwn(names,ctx.p))throw Error('策略名称错误')
  }
  for(let i=0;i<n;i++){
   const seed=first+i
   const u=play(seed,a.cfg,a.p),v=play(seed,b.cfg,b.p)
   self.postMessage({type:'pair',a:digest(u,a.p),b:digest(v,b.p),sample:i===0?record(v):null,n:i+1})
  }
  self.postMessage({type:'finish'})
 }catch(e){self.postMessage({type:'error',text:e.message})}
}
