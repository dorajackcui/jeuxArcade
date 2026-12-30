import {index} from './catalogue.mjs'
// Baseline fixture is retained when the production preset changes.
// The card, play, simulation and analytics views consume validated JSON records.
export const VERSION='aftershot-7.1'
export const baseline={
 goals:[32,58,92,120,180,245,330,485,635,890,1280,1850],
 throws:[3,3,4,4,4,4,4,4,4,4,4,4],
 initial:[6,4],hand:8,limit:5,ringSlots:6,cardSlots:3,
 freeRings:[2,6,10],sellRings:[3,4,7,8,11],premium:[4,8],
 tables:['felt','felt','felt','rubber','felt','felt','felt','ice','felt','felt','felt','small'],
 diceWeights:[[49,43,8,0],[24,53,20,3],[16,43,33,8]],
 ringWeights:[[48,42,10,0],[25,53,19,3],[14,43,35,8]],
 bridge:4,match:'gap',entryCash:2,prize:5,surplusCap:2,bankRate:1,
 skip:2,ringSkip:3,costDie:[3,4,6,8],costRing:[5,7,9,11],costCard:2,refresh:2,prune:3,
 cues:1,strength:10,chain:2,shop:true,tune:{},doubleCard:true,solverLimit:1200
}
export const preset={...structuredClone(baseline),doubleCard:false,goals:[32,50,...baseline.goals.slice(2)]}
export const stageNames=['开球','长台','换位','弹力赛','加速','折线','底袋','冰面赛','交错','满台','抢分','短台决赛']
export const tableNames={felt:'标准台',rubber:'弹力边',ice:'冰面台',small:'短台'}
export const chapter=g=>Math.floor((g.round-1)/4)+1
export const table=g=>g.cfg.tables[g.round-1]
export const goal=g=>g.cfg.goals[g.round-1]
export const shots=g=>g.cfg.throws[g.round-1]
export const bound=(a,v,b)=>Math.max(a,Math.min(b,v))
export function ensure(ok,why){if(!ok)throw Error(why)}
const int=(a,i,j)=>Number.isInteger(a)&&a>=i&&a<=j
const vec=(a,n,i,j)=>Array.isArray(a)&&a.length===n&&a.every(x=>int(x,i,j))
export function tuningRange(id){
 const d=index[id]
 if(!d?.rule.includes('@'))return null
 if(id==='power')return [6,18]
 if(id==='spare'||id==='extra'||id==='copy'||id==='box'||id==='duet'||id==='pouch'||id==='slot'||id==='echo'||d.role==='追记')return [1,2]
 if(id==='glove'||id==='spool'||id==='draw')return [1,5]
 if(d.ops.some(x=>x.n==null&&['team','mul','nextMul','nextTeam'].includes(x.op)))return [1,6]
 if(['collect','fuel','cash','boost'].includes(d.ops[0]?.op))return [1,4]
 return [1,20]
}
export function settings(over={}){
 const c=structuredClone({...preset,...over})
 ensure(Object.keys(c).every(k=>Object.hasOwn(baseline,k)),'未知参数。请使用本版配置。')
 ensure(vec(c.goals,12,1,1000000)&&vec(c.throws,12,2,6),'目标须为 12 个正整数，投数范围 2–6。')
 ensure(vec(c.initial,2,1,14)&&c.initial[0]+c.initial[1]>=8,'初始袋至少 8 件。')
 for(const key of ['freeRings','sellRings','premium']){
  const a=c[key];ensure(Array.isArray(a)&&new Set(a).size===a.length&&a.every(i=>int(i,1,11)),'发放轮次须为不重复的 1–11。')
 }
 ensure(Array.isArray(c.tables)&&c.tables.length===12&&c.tables.every(k=>Object.hasOwn(tableNames,k)),'需要十二轮合法桌面。')
 for(const key of ['diceWeights','ringWeights']){
  const a=c[key];ensure(Array.isArray(a)&&a.length===3&&a.every(x=>vec(x,4,0,500)&&x[0]+x[1]>0),'每幕需要四个非负权重，普通或特别档至少一档为正。')
 }
 for(const [k,l,h] of [['limit',3,6],['hand',5,13],['cardSlots',1,4],['ringSlots',1,8],['cues',0,2],['strength',6,17],['chain',0,5],['bridge',1,12],['entryCash',0,20],['prize',0,15],['bankRate',0,4],['surplusCap',0,4],['skip',0,6],['ringSkip',0,6],['costCard',1,10],['refresh',1,9],['prune',1,15]])ensure(int(c[k],l,h),k+' 须为 '+l+'–'+h+' 的整数')
 ensure(c.limit<=c.hand&&typeof c.doubleCard==='boolean'&&typeof c.shop==='boolean'&&vec(c.costDie,4,1,24)&&vec(c.costRing,4,1,24),'出手位、商店或价格参数错误。')
 ensure([1200,1600].includes(c.solverLimit),'不支持的物理步数上限')
 ensure(['gap','none','all'].includes(c.match),'第三格规则错误')
 ensure(c.tune&&typeof c.tune==='object'&&!Array.isArray(c.tune),'物件参数错误')
 for(const [k,v] of Object.entries(c.tune)){
  const range=Object.hasOwn(index,k)&&tuningRange(k)
  ensure(range&&int(v,...range),'物件数值越界 '+k)
 }
 return c
}
export function signature(c){
 let a=2166136261
 const key=JSON.stringify([VERSION,...Object.keys(preset).filter(k=>k!=='solverLimit'||(c.solverLimit??1200)!==1200).map(k=>k==='tune'?Object.entries(c.tune).sort():c[k])])
 for(let i=0;i<key.length;i++)a=Math.imul(a^key.charCodeAt(i),16777619)
 return (a>>>0).toString(16).padStart(8,'0')
}
