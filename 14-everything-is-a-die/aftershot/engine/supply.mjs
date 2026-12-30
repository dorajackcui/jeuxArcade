import {chapter,ensure} from '../model/rules.mjs'
import {index,lookup,value,dice,rings,cards,paths} from '../model/catalogue.mjs'
import {rng} from '../geometry/objects.mjs'
export function key(seed,...parts){
 // Mix the run ID first. Raw seed XOR round would alias neighbouring runs.
 let n=Math.imul(seed^(seed>>>16),0x45d9f3b)
 n=Math.imul(n^(n>>>16),0x45d9f3b)
 n=(n^(n>>>16))>>>0
 for(const p of parts){
  n=Math.imul((n^p)>>>0,0x7feb352d)
  n=Math.imul(n^(n>>>15),0x846ca68b)
  n=(n^(n>>>16))>>>0
 }
 return n
}
export const random=(s,stream,n=0)=>rng(key(s.seed,s.round,stream,n))
export function shuffle(a,r){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
export const owned=s=>[...s.bag.map(x=>x.k),...s.rings].filter(k=>lookup(k).rank>0)
export const equipped=(s,k)=>s.rings.includes(k)?value(s.cfg,k):0
export function access(s,id){
 const d=index[id]
 if(!d?.rank)return '初始件'
 if(s.rings.includes(id))return '已装备'
 if(d.type==='card')return ''
 const hasCharge=()=>s.bag.some(x=>lookup(x.k).ops.some(a=>a.op==='charge'))
 if(['dynamo','light','coil'].includes(id)&&!hasCharge())return '袋内有充能件'
 if(['feast','cache'].includes(id)&&s.bag.length<13)return '袋内至少 13 件'
 if(id==='tailor'&&!s.removed)return '移除过物件'
 if(id==='wood'&&!s.bag.some(x=>x.plus>0))return '袋内已有永久加分'
 if(id==='unison'&&!s.marks.triple)return '本局出过三个同点'
 if(id==='crown'&&!s.marks.chain)return '本局连碰过三件'
 if(id==='loop'&&!s.marks.both)return '本局连碰成员碰过边'
 if(id==='prize'&&!s.marks.rich)return '单轮分数达到目标两倍'
 if(id==='duet'&&!s.marks.extra)return '本局投过临时件'
 return ''
}
export function focus(s){
 const pool=owned(s),own=new Set()
 if(!pool.length||s.cfg.match==='none')return null
 const stats={}
 for(const id of pool)for(const l of index[id].links){
  own.add(l.tag)
  const x=stats[l.tag]??={out:0,in:0}
  x.in+=+l.in;x.out+=+l.out
 }
 if(s.cfg.match==='all')return {name:'全部已有标签',test:d=>d.links.some(x=>own.has(x.tag))}
 // At most one missing side on one route is promoted. Most recent gain breaks ties.
 const newest=[...(s.recent||[])].reverse().filter(k=>pool.includes(k))
 const a=[]
 for(const [tag,x] of Object.entries(stats)){
  const need=x.in>x.out?'out':'in'
  const seen=newest.findIndex(id=>index[id].links.some(l=>l.tag===tag))
  const power=Math.min(5,Math.abs(x.in-x.out))*2+Math.min(4,x.in+x.out)*.1+(seen<0?0:1/(1+seen))
  a.push({tag,need,power})
 }
 const {tag,need}=a.sort((x,y)=>y.power-x.power)[0]
 return {tag,need,name:paths[tag]+' · '+(need==='in'?'找收益':'找条件'),test:d=>d.links.some(l=>l.tag===tag&&l[need])}
}
function weightList(s,type){
 const c=s.cfg,a=type==='die'?dice:type==='ring'?rings:cards
 const f=focus(s)
 const pool=a.filter(d=>!access(s,d.id))
 const weights=type==='card'?[1,0,0,0]:c[type==='die'?'diceWeights':'ringWeights'][chapter(s)-1]
 const counts=[0,0,0,0,0]
 for(const x of pool)counts[x.rank]++
 const rows=pool.map(d=>{
  const w=weights[d.rank-1]/counts[d.rank]
  return {k:d.id,w,rank:d.rank,linked:!!f?.test(d)}
 })
 return rows
}
export function prices(s,k){
 const d=index[k],c=s.cfg
 return d.type==='die'?c.costDie[d.rank-1]:d.type==='ring'?c.costRing[d.rank-1]:c.costCard
}
export const refreshPrice=s=>Math.max(0,s.cfg.refresh*(s.refresh+1)-(s.refresh===0?equipped(s,'aisle'):0))
export const prunePrice=s=>s.cfg.prune+Math.min(6,s.removed)
export const offerTypes=s=>['die','card',s.cfg.sellRings.includes(s.round)?'ring':s.cfg.doubleCard?'card':'die']
export function weighted(s,type,reward=true){
 const a=weightList(s,type)
 const gold=reward&&type==='die'&&s.cfg.premium.includes(s.round)
 for(const x of a){
  x.first=gold?(x.rank>=3?x.w:0):x.w
  x.last=x.w*(reward&&x.linked?s.cfg.bridge:1)
 }
 if(a.every(x=>x.first===0))for(const x of a)x.first=x.w
 return a.filter(x=>x.w>0)
}
export function choose(pool,key,rand){
 const w=pool.reduce((a,x)=>a+x[key],0)
 ensure(w>0,'候选池为空')
 let n=rand()*w
 for(const x of pool)if((n-=x[key])<0)return x
 return pool.filter(x=>x[key]>0).at(-1)
}
export function deal(s,type){
 const a=weighted(s,type),rand=random(s,type==='ring'?241:207)
 return ['first','w','last'].map(col=>{
  const x=choose(a,col,rand)
  a.splice(a.indexOf(x),1)
  return x.k
 })
}
export function storeList(s){
 const seen=new Set()
 return offerTypes(s).map((type,i)=>{
  const rand=random(s,300+i,s.refresh),a=weighted(s,type,false).filter(x=>!seen.has(x.k))
  const k=choose(a,'w',rand).k;seen.add(k)
  return {k,cost:prices(s,k),sold:false}
 })
}
// Exact ordered, weighted, without replacement. Aggregate all earlier pairs,
// avoiding upper-bound approximations or a constant last-slot denominator.
export function odds(s,type){
 const pool=weighted(s,type)
 const sum=k=>pool.reduce((t,x)=>t+x[k],0),W=sum('w'),F=sum('first'),L=sum('last')
 let mass=0
 const missing=new Map(pool.map(x=>[x,0]))
 for(const a of pool){a.p1=a.first/F;a.p2=0}
 for(const a of pool)for(const b of pool)if(a!==b){
  const p=a.p1*b.w/(W-a.w)
  b.p2+=p
  const term=p/(L-a.last-b.last)
  mass+=term;missing.set(a,missing.get(a)+term);missing.set(b,missing.get(b)+term)
 }
 for(const a of pool){
  a.p3=Math.max(0,a.last*(mass-missing.get(a)))
  a.p=a.p1+a.p2+a.p3
 }
 return pool
}
export function showRate(size,hits,draws){
 if(!hits||!size)return 0
 let miss=1
 for(let j=0;j<Math.min(size,draws);j++)miss*=Math.max(0,size-hits-j)/(size-j)
 return 1-miss
}
