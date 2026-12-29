import {pieces as objects,read as objectRead} from './objects.mjs'
import {pieces as cups,read as cupRead,pair} from './cups.mjs'
import {pieces as poly,read as polyRead} from './poly.mjs'
import {extraSpec} from './additions.mjs'
import {Quaternion,Vector3} from 'three'
export const turns=8,goal=86
export const simple=['cup','coin','lot','d6','d8','skew','moon','pencil','stick','bone','pig','top']
export const toys=['banana','cap','duck','boom','nut','paste','block']
export const tools=['tray','magnet','ball','sponge','wedge']
export const keys=[...simple,...toys,...tools],metals=['coin','nut','moon','cap']
export const group=k=>tools.includes(k)?'道具':toys.includes(k)?'奇物':'骰具'
export const objIndex=Object.fromEntries(objects.map((o,i)=>[o.kind,i]))
export const polyIndex={d8:1,skew:2,moon:3,pencil:4}
export const spec={...extraSpec,...Object.fromEntries(objects.map(o=>[o.kind,o])),cup:cups[0],coin:cups[3]}
for(let [k,i] of Object.entries(polyIndex)){
 const p=poly[i]
 spec[k]={...p,cols:[{pts:p.vs.map(v=>v.toArray()),rho:p.round,mass:p.mass}]}
}
export const name={cup:'杯筊',lot:'签筒',coin:'铜钱',d6:'方骰',d8:'八面骰',skew:'斜骰',moon:'日月币',pencil:'六棱铅笔',stick:'掷柶木棒',bone:'羊拐骨',pig:'双生小猪',top:'陀螺',banana:'香蕉',cap:'瓶盖',nut:'螺母',paste:'半截牙膏',boom:'回旋镖',duck:'小黄鸭',block:'积木',tray:'小盘子',magnet:'磁铁',ball:'橡胶球',sponge:'大海绵',wedge:'木楔'}
export const copies=k=>k==='stick'?4:k==='cup'||k==='pig'?2:k==='tray'||k==='lot'?0:1
export const maxCopy=k=>({cup:3,lot:3,coin:3,nut:2,cap:2,duck:2,banana:2,block:2,d6:2,moon:2}[k]||1)
export const count=(a,k)=>a.filter(x=>x===k).length
export const canAdd=(a,k)=>a.length<turns&&count(a,k)<maxCopy(k)
export const drawLot=(rand=Math.random)=>[1,4,9][Math.floor(rand()*3)]
export const describe={
 cup:'一平一凸得 3 分，两平得 1 分。圣筊兑现所有签。',
 lot:'每掷抽 1、4 或 9 分。至少一对圣筊才能收下。',
 coin:'「吉」朝上得 4 分，其他 0 分。',
 d6:'朝上的点数就是得分，1 到 6 分。',d8:'朝上的数字得 1 到 8 分。',skew:'厚薄不一的六面骰，朝上数字得分。',moon:'太阳得 2 分，月亮 3 分，立边 7 分。',pencil:'朝上点数得分。和任意骰子同点再加 2 分。',
 stick:'一起掷四根。每个平面得 1 分，全弧面得 5 分。',
 bone:'按朝上的纹样得 1 到 4 分，端立得 7 分。',
 pig:'两只按姿势得分。同姿加 2 分，互碰停住则本组 0 分。',
 top:'柄朝上得 4 分，横倒 1 分，倒立 6 分。',
 banana:'侧躺 1，两头翘 3，拱桥 6，竖起 10 分。',
 cap:'盖面 2，开口朝上 1，立边 6 分。可被磁铁吸引。',
 nut:'平放 1 分，侧立 4 分。可被磁铁吸引。',
 block:'大面 1 分，窄面 3 分，端面 8 分。',
 duck:'正坐 3 分，躺倒 1 分，倒栽 8 分。',
 boom:'条纹面 1 分，圆点面 2 分，立边 8 分。',
 paste:'正面 1，背面 2，侧立 5，竖起 9 分。',
 tray:'缩小盘面。每掷 1 分，叠放奖励从 2 变 4 分。',
 magnet:'吸引金属。平放 1，立边 3，每贴住一件金属再加 2 分。',
 ball:'高弹反跳。基础 1 分，每撞到一件物品再加 1 分，最多加 5 分。',
 sponge:'占位缓冲。落姿得 1 到 3 分，每贴住一件再加 1 分。',
 wedge:'斜面托起物件。落姿得 1 到 5 分，托住物件再加 4 分。'
}
export function detail(k){
 let msg={cup:'每对同色筊单独判定。一平一凸叫圣筊。两凸或斜立得 0 分。多对圣筊只兑现一次签分。',lot:'选物时亮出首签。选中后仅锁定下一掷，之后每掷等概率重抽。签筒留在盘外。',coin:'不需要圣筊。铜钱、瓶盖、螺母和日月币可被磁铁吸引。',magnet:'开始投掷后吸引铜钱、瓶盖、螺母和日月币，结算时按仍接触的金属件数计分。',tray:'盘的长和宽各缩小 24%。小盘子本身不参与碰撞。',ball:'同一物件多次碰撞也只算一次。撞击投盘不计分。',pig:'先把两只的姿势分相加。只看停下时的接触。叠放按通用规则另计。',pencil:'能匹配方骰、斜骰、八面骰，最多加 2 分。笔端朝上得 6 分。',d8:'取最朝上的三角面。',skew:'按最朝上的数字结算，斜面使每个数字的出现机会不同。',moon:'日月币可被磁铁吸引。',stick:'木棒同盘碰撞。只看每根木棒的平面是否向上。'}[k]||spec[k]?.rule||''
 const item=spec[k]
 if(extraSpec[k]&&!['ball','stick','magnet'].includes(k))msg+=' '+item.names.map((s,i)=>s+' '+item.pts[i]+' 分').join('，')+'。'
 return msg.trim()
}
export function deal(bag,old=[],rand=Math.random,first=bag.length===1){
 const drawn=[]
 const take=pool=>{
  const valid=pool.filter(k=>canAdd(bag,k)&&!drawn.includes(k)&&!old.includes(k))
  if(valid.length>0)drawn.push(valid[Math.floor(rand()*valid.length)])
 }
 if(first&&!old.length){
  take(['lot']);take(['coin','d6','cup']);take(['block','duck','banana','cap','nut'])
 }else{
  take(first?['d6','cup','coin','moon','bone','top','stick']:simple)
  take(toys)
  take(first?[...toys,'coin','cup','lot']:tools)
 }
 while(drawn.length<3){const n=drawn.length;take(keys);if(n===drawn.length)throw Error('没有可用的候选物件')}
 return drawn.map(k=>({k,sign:k==='lot'?drawLot(rand):null}))
}
export function nextLots(bag,pick,rand=Math.random){
 return Array.from({length:count(bag,'lot')},(_,i)=>pick?.k==='lot'&&i===count(bag,'lot')-1?pick.sign:drawLot(rand))
}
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
  const o=poly[polyIndex[k]],q=new Quaternion(...p.slice(3)).normalize()
  let best=-2,label
  for(const f of o.faces){const y=f.n.clone().applyQuaternion(q).y;if(y>best){label=f.label;best=y}}
  if(k==='moon')return {value:label||'立边',base:label==='日'?2:label==='月'?3:7}
  return {i:label,base:label||6,value:label?label+' 点':'笔端'}
 }
 const {x,y,z}=new Vector3(0,1,0).applyQuaternion(new Quaternion(...p.slice(3)).normalize().invert())
 const o=spec[k],i=o.classify(x,y,z,Math.max(Math.abs(x),Math.abs(y),Math.abs(z)))
 return {i,value:o.names[i],base:o.pts[i]}
}
export function settle(bag,signs,sim){
 const {ids,last,supports,touches,hits}=sim
 const reads=ids.map((it,i)=>face(it.k,last[i]))
 const pos=bag.map((k,o)=>ids.flatMap((it,i)=>it.owner===o?[i]:[]))
 const pairs=pos.map((a,o)=>bag[o]==='cup'?pair(...a.map(i=>reads[i].i)):null)
 const holy=pairs.some(a=>a?.name==='圣筊')
 const stacked=new Set(supports.map(p=>p[0]))
 let lot=0
 const rows=bag.map((k,o)=>{
  const a=pos[o],idx=a[0],r=reads[idx],s=reads[a[1]]
  const neighbors=touches.flatMap(([u,v])=>u===idx?[v]:v===idx?[u]:[])
  let number=r?.base||0,msg=r?.value||'',bonus=0,extra=''
  switch(k){
   case 'cup':number=pairs[o].pts;msg=pairs[o].name+' · '+r.value+s.value;break
   case 'lot':{let v=signs[lot++]||0;number=holy?v:0;msg=v+' 分签 · '+(holy?'已兑现':'未中圣筊');break}
   case 'tray':number=1;msg='盘面缩小';break
   case 'pig':if(neighbors.includes(a[1])){number=0;msg='两只相贴'}else{number+=s.base;msg+=' / '+s.value;if(s.i===r.i){bonus=2;extra='同姿'}}break
   case 'stick':{let n=a.filter(i=>reads[i].i===0).length;number=n||5;msg=n?n+' 平 '+(4-n)+' 弧':'全弧面';break}
   case 'pencil':if(r.i&&ids.some(({k},j)=>['d6','skew','d8'].includes(k)&&reads[j].base===r.i)){bonus=2;extra='同点'}break
   case 'magnet':bonus=2*neighbors.filter(j=>metals.includes(ids[j].k)).length;extra='磁吸';break
   case 'ball':number=1;bonus=Math.min(5,hits);msg='撞到 '+hits+' 件';extra='碰撞';break
   case 'sponge':bonus=neighbors.length;extra='相贴';break
   case 'wedge':bonus=supports.some(([u,v])=>v===idx)?4:0;extra='托起';break
  }
  const stack=a.filter(i=>stacked.has(i)).length*(bag.includes('tray')?4:2)
  if(bonus)msg+=' · '+extra+' +'+bonus
  if(stack)msg+=' · 叠放 +'+stack
  return {k,owner:o,msg,score:number+bonus+stack,bonus,stack}
 })
 return {rows,holy,points:rows.reduce((x,r)=>x+r.score,0)}
}
