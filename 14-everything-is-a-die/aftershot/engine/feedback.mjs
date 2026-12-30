import {ensure} from '../model/rules.mjs'
// An annotation identifies the boundary before the next irreversible action.
// Free text never enters the simulation, policy, DOM as markup, or config.
export const topics=['没看懂','选择困难','没有可选的','太强','太弱','操作不顺','很有趣','其他']
export const where={ready:'选件',landed:'落地',gift:'选投掷物',ring:'选戒指',shop:'商店',won:'通关',lost:'失败'}
export const at=t=>'第 '+t.round+' 轮 · 第 '+t.t+' 投 · '+where[t.phase]
export function annotate(s,topic,body,ids=s.selected){
 ensure(topics.includes(topic)&&typeof body==='string'&&body.length<=240,'标记内容不合法')
 ensure((s.notes?.length||0)<100,'一局最多保留 100 条标记')
 const selected=Array.isArray(ids)&&ids.length<=10&&new Set(ids).size===ids.length&&ids.every(i=>Number.isInteger(i)&&s.hand.includes(i))?ids.slice():[]
 const note={round:s.round,t:s.t,phase:s.phase,step:s.moves.length,topic,body:body.trim(),selected}
 ;(s.notes??=[]).push(note)
 return note
}
export function noteMap(doc){
 const a=doc.notes||[]
 ensure(Array.isArray(a)&&a.length<=100,'标记过多')
 const m=new Map()
 for(const n of a){
  ensure(n&&Number.isInteger(n.step)&&n.step>=0&&n.step<=doc.decisions.length,'标记位置错误')
  if(!m.has(n.step))m.set(n.step,[])
  m.get(n.step).push(n)
 }
 return m
}

