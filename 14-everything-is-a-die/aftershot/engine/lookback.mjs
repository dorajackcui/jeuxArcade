// Remember only this round's accepted boards. Not serialized. Recreated by
// ordinary replay and held weakly so closed runs can be garbage-collected.
// A look-back describes past trigger opportunities, never a forecast or a
// counterfactual whole run. We never write the candidate into a player's rack.
import {index} from '../model/catalogue.mjs'
import {score,effectSet} from './score.mjs'
const memory=new WeakMap()
export function remember(s){
 let a=memory.get(s)
 if(!a||a.round!==s.round){a={round:s.round,turns:[]};memory.set(s,a)}
 const {cfg,t,round,coins,earned,removed,prep,buff,turn}=s
 const state={cfg,t,round,coins,earned,removed,prep,buff,bag:{length:s.bag.length}}
 a.turns.push({state,ctx:turn.ctx,board:turn.board,chain:turn.result.chain,real:turn.ctx.real})
}
export function lookback(s,k){
 const a=memory.get(s)
 if(!a||s.round!==a.round||s.rings.includes(k)||index[k]?.type!=='ring')return null
 const {turns}=a,n=turns.length,ops=effectSet(s,k,-1)
 const counted=op=>ops.some(x=>x.op===op)
 if(k==='spare')return {n,custom:'刚才 '+n+' 投用过 '+turns.filter(t=>t.chain).length+' 杆。额外的杆仍须分投使用。'}
 if(k==='glove')return {n,hand:true}
 if(k==='aisle')return {n,custom:'只在刷新时省钱。每店第二次刷新恢复原价。'}
 if(counted('spawn'))return {n,custom:'增加临时件会改变整台落点。可在设计台做定向试投。'}
 const hits=turns.filter(({state,ctx,board})=>{
  const r=score(state,{...ctx,ops:ctx.ops.concat(ops)},board)
  return r.triggered.includes(k)
 }).length
 const what=counted('fuel')?'有充能目标':counted('nextTeam')?'可蓄势':counted('bounce')||counted('field')?'符合得分条件':'触发效果'
 return {hits,n,custom:'固定刚才的落点，'+n+' 投中有 '+hits+' 投'+what+'。不追算后续变化。'}
}

