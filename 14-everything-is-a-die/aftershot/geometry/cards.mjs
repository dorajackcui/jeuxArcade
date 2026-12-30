import {custom} from './arcade.mjs'
import {extraRitual} from './ritual-extras.mjs'
import {pieces as objects,read as objectRead} from './objects.mjs'
import {pieces as cups,read as cupRead} from './cups.mjs'
import {pieces as poly,read as polyRead} from './poly.mjs'
import {extraSpec} from './additions.mjs'
import {Quaternion,Vector3} from 'three'
export const metals=['coin','nut','moon','cap','cell','star']
export const objIndex=Object.fromEntries(objects.map((o,i)=>[o.kind,i]))
export const polyIndex={d8:1,skew:2,moon:3,pencil:4,d4:5,d10:6,d12:7,d20:8}
export const spec={...custom,...extraRitual,...extraSpec,...Object.fromEntries(objects.map(o=>[o.kind,o])),cup:cups[0],coin:cups[3]}
for(let [k,i] of Object.entries(polyIndex)){
 const p=poly[i]
 spec[k]={...p,cols:[{pts:p.vs.map(v=>v.toArray()),rho:p.round,mass:p.mass}]}
}
export const name={cup:'杯筊',lot:'三面签',coin:'铜钱',d6:'方骰',d4:'四面骰',d8:'八面骰',d10:'十面骰',d12:'十二面骰',d20:'二十面骰',skew:'斜骰',moon:'日月币',pencil:'六棱铅笔',stick:'掷柶木棒',bone:'羊拐骨',pig:'双生小猪',top:'陀螺',banana:'香蕉',cap:'瓶盖',nut:'螺母',paste:'半截牙膏',boom:'回旋镖',duck:'小黄鸭',block:'积木',tray:'小盘子',magnet:'磁铁',ball:'橡胶球',sponge:'大海绵',wedge:'木楔'}
export const copies=k=>k==='stick'?4:k==='cup'||k==='pig'?2:k==='tray'||k==='lot'?0:1
export function bodiesFor(bag){
 let ids=[],shade=0
 bag.forEach((k,owner)=>{
  for(let j=0;j<copies(k);j++)ids.push({k,owner,shade:k==='cup'?shade:0})
  if(k==='cup')shade++
 })
 return ids
}
export function face(k,p){
 if(k==='cup'||k==='coin'){
  const i=cupRead(0,p)
  return {i,value:k==='cup'?(i===1?'平':i===-1?'凸':'立'):(i===1?'吉':i===-1?'背面':'立边'),base:k==='coin'&&i===1?4:0}
 }
 if(k in objIndex)return objectRead(objIndex[k],p)
 if(k in polyIndex){
  const {label}=polyRead(polyIndex[k],p)
  if(k==='moon')return {value:label||'立边',base:label==='日'?2:label==='月'?3:7}
  return {i:label,base:label||6,value:label?label+' 点':'笔端'}
 }
 const {x,y,z}=new Vector3(0,1,0).applyQuaternion(new Quaternion(...p.slice(3)).normalize().invert())
 const o=spec[k],i=o.classify(x,y,z,Math.max(Math.abs(x),Math.abs(y),Math.abs(z)))
 return {i,value:o.names[i],base:o.pts[i]}
}
