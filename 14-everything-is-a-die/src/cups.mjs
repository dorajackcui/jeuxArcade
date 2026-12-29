import {Quaternion as Q,Vector3 as V} from 'three'
export const X=3.78,Z=2.46,all=[0,0]
const pi=Math.PI
export function rng(seed){return function(){let t=seed=(seed+0x6D2B79F5)>>>0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^t>>>14)>>>0)/4294967296}}
export function arc(t,a){
 const m=Math.pow(Math.max(.0001,1-t*t),.69)
 return [1.18*t,.146-.424*m*Math.sin(a),.51*t*t-.181+.475*m*Math.cos(a)]
}
function slice(t){
 return Array.from({length:11},(_,i)=>arc(t,i*pi/10))
}
const parts=Array.from({length:8},(_,i)=>({pts:[...slice(-.994+1.988*i/8),...slice(-.994+1.988*(i+1)/8)],rho:.032,density:1.1}))
const coin={pts:[-.067,.067].flatMap(y=>Array.from({length:24},(_,i)=>[.624*Math.cos(i*pi/12),y,.624*Math.sin(i*pi/12)])),rho:.033,density:2.05}
export const pieces=[
 {color:'#c83225',flat:'#ffbe77',name:'朱红',cols:parts},
 {color:'#127d70',flat:'#99e9b6',name:'青绿',cols:parts},
 {color:'#374896',flat:'#abc7ff',name:'靛蓝',cols:parts},
 {kind:'cash',color:'#d6a039',name:'铜钱',cols:[coin]}
]
export function read(type,p){
 const y=new V(0,1,0).applyQuaternion(new Q(...p.slice(3)).normalize()).y
 return y>.32?1:y<-.32?-1:0
}
export function pair(a,b){
 if(a*b===-1)return {name:'圣筊',pts:3}
 if(!a||!b)return {name:'斜立',pts:0}
 if(a===1)return {name:'笑筊',pts:1}
 return {name:'阴筊',pts:0}
}
export function count(types,reads,lots=[]){
 let ps=[],money=0,coinCount=0
 for(let i=0;i<types.length;i++){
  if(types[i]===3){if(reads[i]===1)money+=4;coinCount++;continue}
  const a=reads[i],b=reads[i+1]
  ps.push({...pair(a,b),type:types[i],a,b});i++
 }
 const yes=ps.some(p=>p.name==='圣筊'),cpts=ps.reduce((a,p)=>a+p.pts,0)
 const lpts=yes?lots.reduce((a,b)=>a+b,0):0
 return {ps,money,coinCount,cpts,yes,lpts,points:money+cpts+lpts}
}
export function setOf(n,m){return [...Array.from({length:n},(_,i)=>[i,i]).flat(),...Array(m).fill(3)]}
export const values=[1,4,9]

