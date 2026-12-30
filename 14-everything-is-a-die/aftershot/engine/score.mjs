import {lookup,label,value,index} from '../model/catalogue.mjs'
import {highest,isMetal} from './table.mjs'
import {table,shots,goal,ensure} from '../model/rules.mjs'
import {key} from './supply.mjs'
export const CEILING=1_000_000_000_000
export const die=(s,uid)=>s.bag.find(u=>u.uid===uid)
export const hand=s=>s.hand.map(i=>die(s,i))
export const chargeMax=k=>lookup(k).ops.find(x=>x.op==='charge')?.n||0
export const copyDie=(d,uid,source)=>({k:d.k,uid,age:0,plus:d.plus||0,q:0,times:0,temp:source})
export const plus=(s,id)=>value(s.cfg,id)
const early=e=>['spawn','bounce','charge','fuel','pull','field','stockCue','stockHand','discount'].includes(e.op)
const has=(ctx,op)=>ctx.ops.some(x=>x.op===op)
const sum=a=>a.reduce((s,x)=>s+x.v,0)
const product=a=>a.reduce((s,x)=>s*x.v,1)
export const effectSet=(s,k,i)=>lookup(k).ops.map(op=>({...op,v:op.n??value(s.cfg,k),id:k,i}))
export function context(s){
 const active=s.selected.map(uid=>({...die(s,uid)})),real=active.length
 const env=table(s),flags=s.buff
 const effects=active.flatMap((d,i)=>effectSet(s,d.k,i)).concat(s.rings.flatMap(k=>effectSet(s,k,-1)))
 // Only paid slots and rings create additional objects. Generated objects cannot
 // expand or recursively generate again. A group of sticks counts as one.
 const push=(obj,source)=>{
  if(active.length<10)active.push(copyDie(obj,-active.length-1,source))
 }
 for(const d of flags.copy||[])push(d,'copy')
 for(const a of effects)if(a.op==='spawn'&&(a.when==='yes'||a.when==='first'&&s.t===1)){
  for(let j=0;j<a.v;j++)push(a.to==='first'?active[0]:{k:a.to},a.id)
 }
 for(let i=real;i<active.length;i++)effects.push(...effectSet(s,active[i].k,i).filter(v=>v.op!=='spawn'))
 const keys=active.map(d=>lookup(d.k).shape)
 const physical={diagnosticSteps:s.cfg.solverLimit,spring:env==='rubber'||effects.some(x=>x.op==='bounce'),slick:env==='ice'||!!flags.wax,
  factor:env==='small'?.84:1,pulse:!!flags.flip,field:effects.some(x=>x.op==='field')?2:1}
 return {seed:key(s.seed,s.round,111,s.t),active,real,keys,physical,ops:effects}
}
export function score(s,ctx,sim){
 const {real,active,ops}=ctx,b=s.buff,before=s.prep
 const chain=sim.chain.length,events=[],triggered=new Set()
 const rows=sim.rows.map((o,i)=>{
  const d=active[i],point=d.k==='shell'?0:b.max===d.uid?highest(o.k):o.raw
  return {...o,point,i,d,id:d.k,held:d.age>0,metal:isMetal(o.k),max:d.k!=='shell'&&point===highest(o.k),low:point<=2,
   add:[],factor:[],copies:[],gain:0,charge:d.q,fired:false,stored:false,back:false,broken:false,shared:[]}
 })
 const which=xs=>xs.map(i=>rows[i])
 const peak=rows.reduce((a,x)=>a.point<x.point?x:a)
 for(const r of rows){
  r.partners=rows.filter(t=>t!==r&&t.point===r.point).map(q=>q.i)
  r.paired=!!r.partners.length
 }
 const cond=(key,r)=>{
  switch(key){
   case 'yes':return true
   case 'held':return r.held
   case 'max':return r.max
   case 'wall':return r.wall
   case 'double':return r.point>=10
   case 'even':return r.point%2===0
   case 'zero':return r.point===0
   case 'both':return r.wall&&r.contact.length>0
   case 'piled':return r.stack||r.holds
   case 'paired':return r.paired
   case 'fired':return r.fired
   case 'fallen':return r.hit&&r.raw===2
   case 'diverse':return new Set(rows.map(x=>x.id)).size>=5
   case 'holy':return r.raw===3
   case 'twins':return r.samePose
   case 'shooter':return r.start
   case 'bankedHit':return r.hit&&r.wall
   case 'hit':return r.hit
   case 'standing':return r.raw===8
   case 'usedCue':return !!chain
   case 'chain4':return chain>=4
   case 'chain3':return chain>=3
   case 'alone':return !r.near.length
   case 'low':return r.low
   case 'below6':return r.point<6
   case 'again':return r.d.times>0
   case 'first':return s.t===1
   case 'fat':return s.bag.length>=18
   case 'bigBag':return s.bag.length>=17
   case 'stacked':return rows.some(t=>t.stack)
   case 'metals3':return rows.filter(t=>t.metal).length>=3
   case 'triplet':return rows.some(t=>t.partners.length>=2)
   case 'distinct':return rows.length>=4&&rows.every(t=>!t.paired)
   case 'discharge':return rows.some(t=>t.fired)
   case 'last':return s.t===shots(s)
   case 'short':return real<=3
   case 'six':return rows.length>=6
   case 'over':return s.earned>=goal(s)
   default:throw Error('未知条件 '+key)
  }
 }
 const matches=(kind,r,t)=>{
  switch(kind){
   case 'self':return r===t
   case 'all':return true
   case 'other':return r!==t
   case 'even':return t.point%2===0
   case 'odd':return t.point%2===1
   case 'parity':return r!==t&&r.point%2===t.point%2
   case 'near':return r.near.includes(t.i)
   case 'metalTouch':return t.metal&&r.contact.includes(t.i)
   case 'group':return t.point===r.point
   case 'struck':return t.hit
   case 'lead':return t.i===0
   case 'tail':return t.i===real-1
   case 'forward':return r.front.includes(t.i)
   case 'touch':return r.contact.includes(t.i)
   case 'ones':return t.point===1
   case 'low':return t.low
   case 'struckOther':return t.hit&&r!==t
   case 'shooter':return t.start
   case 'bank':return t.wall
   case 'bankOther':return t.wall&&r!==t
   case 'metalBank':return t.wall&&t.metal
   case 'middle':return t.center
   case 'nearbyLow':return t.low&&r.near.includes(t.i)
   case 'paired':return t.paired
   case 'matches':return r.partners.includes(t.i)
   case 'peak':return t===peak
   case 'agedOther':return t.held&&r!==t
   case 'metal':return t.metal
   case 'chainBank':return t.wall&&t.hit
   case 'noBank':return !t.wall
   case 'crowded':return t.near.length>=2
   case 'alloy':return t.metal&&which(t.contact).some(x=>x.metal)
   case 'impactMetal':return t.metal&&t.contact.length>0
   case 'zero':return t.point===0
   case 'big':return t.point>=6
   case 'max':return t.max
   case 'engraved':return t.d.plus+t.gain>=4
   case 'returned':return t.d.times>0
   case 'aged':return t.held
   case 'conductive':return t.metal||chargeMax(t.id)>0
   case 'spare':return t.d.temp||t.id==='shell'
   default:throw Error('未知接收者 '+kind)
  }
 }
 const scale=(key,r,t)=>{
  switch(key){
   case 'one':return 1
   case 'contacts':return r.contact.length
   case 'face':return r.point
   case 'targetContacts':return t.contact.length
   case 'banks':return rows.filter(x=>x.wall).length
   case 'lowNear':return which(r.near).filter(x=>x.low).length
   case 'matches':return r.partners.length
   case 'ghosts':return rows.filter(x=>x.id==='shell'||x.d.temp).length
   case 'wallet':return Math.min(12,s.coins)
   case 'age':return Math.min(3,t.d.age)
   case 'triples':return Math.min(5,Math.floor(s.coins/3))
   case 'cuts':return Math.min(6,s.removed)
   default:throw Error('未知计数器 '+key)
  }
 }
 const common=[],post=[],transfer=[]
 const emit=(src,op,i,v,from=-1,note='')=>{
  const e={src,op,i,v,from,note}
  if(index[src])triggered.add(src)
  events.push(e)
  return e
 }
 const write=(t,src,op,v,from=-1,note='')=>{
  if(!v||op==='mul'&&v===1)return
  const e=emit(src,op,t.i,v,from,note)
  if(op==='add'||op==='grow'){
   t.add.push(e)
   if(op==='grow'&&!t.d.temp&&t.id!=='shell')t.gain+=v
  }else if(op==='mul')t.factor.push(e)
  else if(op==='repeat')t.copies.push(e)
  else throw Error(op)
 }
 // A. Determine all discharges before consulting any of their beneficiaries.
 for(const a of ops)if(a.op==='charge'){
  const t=rows[a.i]
  const fuel=ops.filter(x=>x.op==='fuel'&&x.i!==t.i)
  let q=t.d.q+1+(b.battery||0)+sum(fuel)
  if(q>=a.v){q=0;t.fired=true}
  t.charge=q
  for(const x of fuel)emit(x.id,'fuel',t.i,x.v,x.i)
  emit(a.id,t.fired?'fire':'charge',t.i,q,t.i)
 }
 for(const t of rows){
  if(t.d.temp)emit(t.d.temp,'spawn',t.i,1)
  if(b.max===t.d.uid)emit('mark','top',t.i,t.point)
  if(t.d.plus)write(t,'ink','add',t.d.plus)
  if(t.hit){
   write(t,'cue','add',s.cfg.chain*(chain-1))
   write(t,'echo','repeat',b.echo||0)
  }
  write(t,'paint','add',b.paints?.[t.d.uid]||0)
  if(t.wall){
   write(t,'wax','add',b.wax||0)
   write(t,'flip','add',b.flip||0)
  }
 }
 for(const a of before){
  if(a.op==='nextAdd')write(rows[0],a.src,'add',a.v,-1,'上投')
  if(a.op==='nextEach')for(const t of rows)write(t,a.src,'add',a.v,-1,'上投')
  if(a.op==='nextMul')write(rows[0],a.src,'mul',a.v,-1,'上投')
  if(a.op==='nextTeam')common.push(emit(a.src,'team',-1,a.v,-1,'上投'))
 }
 // B. Permanent writes first, then all additive and multiplicative readers.
 // Deferred effects are queued rather than mutating the game while aiming.
 for(const phase of [0,1])for(const a of ops){
  if(early(a)||Number(a.op!=='grow')!==phase)continue
  const r=rows[a.i]
  if(!cond(a.when,r))continue
  if(['add','grow','mul','repeat'].includes(a.op)){
   for(const t of rows)if(matches(a.to,r,t))write(t,a.id,a.op,a.v*scale(a.scale,r,t),a.i)
  }else if(a.op==='collect'){
   transfer.push([r,a,rows.filter(t=>matches(a.to,r,t))])
  }else if(a.op==='team'){
   if(a.v!==1)common.push(emit(a.id,'team',-1,a.v,a.i))
  }else if(a.op==='break'||a.op==='return'){
   if(r.d.temp)continue
   if(a.op==='return')r.back=true
   else r.broken=true
   emit(a.id,a.op,a.i,1,a.i)
  }else if(['debt','cash','nextAdd','nextMul','nextTeam','nextEach','nextDraw'].includes(a.op)){
   const n=a.v*scale(a.scale,r,null)
   if(n&&(s.t!==shots(s)||!a.op.startsWith('next')))post.push(emit(a.id,a.op,a.i,n,a.i))
  }else throw Error('未处理的规则 '+a.op)
 }
 // C. Snapshot the local ledgers. Receivers may apply their own multipliers.
 // A transfer cannot read any transfer, common multipliers, or repeats.
 for(const t of rows){
  t.base=t.point+sum(t.add)
  t.mult=product(t.factor)
  t.local=Math.min(CEILING,t.base*t.mult)
 }
 for(const [r,a,sources] of transfer)for(const t of sources)if(t.local>0)r.shared.push(emit(a.id,'collect',r.i,t.local*a.v,t.i))
 const global=product(common)
 let points=0
 for(const t of rows){
  t.extra=sum(t.shared);t.times=1+sum(t.copies)
  const total=(t.base+t.extra)*t.mult*global*t.times
  t.score=Math.min(CEILING,total);t.capped=total>CEILING
  points+=t.score
 }
 ensure(Number.isSafeInteger(points)&&points>=0,'分数不是合法整数')
 return {points,rows,raw:rows.reduce((n,r)=>n+r.raw,0),post,global,common,chain,events,triggered:[...triggered]}
}
export function equation(t,result,fmt=String){
 const xs=[t.point,sum(t.add),t.extra].filter((x,i)=>x||!i)
 const factors=[t.mult,result.global,t.times].filter(x=>x!==1)
 return (xs.length===1?fmt(xs[0]):'('+xs.map(fmt).join(' + ')+')')+
  (factors.length?' × '+factors.map(fmt).join(' × '):'')+' = '+fmt(t.score)+(t.capped?'（封顶）':'')
}
export const sourceName=e=>({ink:'已有刻分',cue:'连碰',shell:'空壳'})[e.src]||label(e.src)
