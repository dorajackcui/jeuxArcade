import {current} from './current.mjs'
import {signature,settings} from './rules.mjs'
import {paired,summarize} from './metrics.mjs'
const six=[2,4,6,8,10,11]
export const series=[
 ['发布参照','mixed',current.freeRings],
 ['第一枚提前至 1','mixed',[1,6,10]],
 ['第一枚延后至 5','mixed',[5,6,10]],
 ['三次免费，不买戒指','norings',current.freeRings],
 ['六次免费，不买戒指','norings',six],
 ['六次免费，不进店','free',six],
 ['三次免费，不进店','free',current.freeRings]
].map(([name,p,freeRings],j)=>{
 const cfg=settings({...current,freeRings})
 return {name,p,cfg,signature:signature(cfg),id:'Y'+j}
})
export function economy(rows){
 const n=rows[0].length,first=rows[0][0].seed
 if(rows.length!==series.length||rows.some((s,j)=>s.length!==n||s.some((r,i)=>r.seed!==first+i||r.p!==series[j].p)))throw Error('试验不完整')
 const groups=series.map((t,j)=>({...t,s:summarize(rows[j]),d:paired(rows[j],rows[0])}))
 const vs=[[4,3],[4,5],[5,6],[1,2]].map(([a,b])=>({a,b,d:paired(rows[a],rows[b])}))
 return {first,n,groups,vs}
}

