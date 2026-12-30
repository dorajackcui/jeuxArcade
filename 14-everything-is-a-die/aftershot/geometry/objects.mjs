import {Vector3 as V,Quaternion as Q} from 'three'
export const X=4.49,Z=3.16
const pi=Math.PI,c= Math.cos,s=Math.sin
function ring(n,y,r,phase=0,rz=r){
 return Array.from({length:n},(_,i)=>[r*c(i*2*pi/n+phase),y,rz*s(i*2*pi/n+phase)])
}
function cross(x,y,h,z,n=10){return Array.from({length:n},(_,i)=>[x,y+h*c(2*pi*i/n),z*s(2*pi*i/n)])}
function hull(pts,rho=.02,density=1){return {pts,rho,density}}
function sector(n,R,r,y0,y1,rho=.02,density=1){
 return Array.from({length:n},(_,i)=>hull([y0,y1].flatMap(y=>[i,i+1].flatMap(k=>[R,r].map(v=>[v*c(2*pi*k/n),y,v*s(2*pi*k/n)]))),rho,density))
}
export const bananaPath=[[-1.20,.365,.075],[-1.00,.118,.188],[-.64,-.115,.258],[-.14,-.215,.284],[.38,-.166,.269],[.82,.04,.215],[1.08,.31,.122],[1.22,.595,.064]]
export const boomCells=[-1,1].map(d=>[[0,0,-.543],[d*.91,0,.245],[d*1.09,0,.415],[d*1.07,0,.56],[d*.90,0,.580],[d*.69,0,.47],[0,0,-.02]])
export const tubeRings=[[-.955,0,.059,.492],[-.50,.014,.112,.478],[.22,.005,.255,.402],[.672,0,.304,.331],[.836,0,.156,.151]]
const duckHull=[
 hull([...ring(12,-.465,.453,0,.543),...ring(12,-.31,.598,0,.704),...ring(12,-.114,.595,0,.707),...ring(10,.09,.408,0,.48),[0,.16,-.86]],.079,1.42),
 {ball:.477,pos:[0,.381,.242],density:.81},
 hull([...ring(10,.185,.238,0,.207),...ring(10,.263,.237,0,.215)].map(([x,y,z])=>[x,y,z+.70]),.046,.98),
 ...[-1,1].map(k=>hull([[-.35,-.163],[-.4,.022],[.139,-.114],[.042,-.26]].flatMap(([z,y])=>[[.51*k,y,z],[.589*k,y,z]]),.081,1.08))
]
const block=(x,y,z,rad)=>({box:[x-rad,y-rad,z-rad],rho:rad,density:1.05})
export const pieces=[
 {kind:'banana',name:'香蕉',color:'#efba27',ink:'#583e11',
  cols:bananaPath.slice(1).map(([x,y,r],i)=>{
   let [a,b,d]=bananaPath[i];return hull([...cross(x,y,r-.028,r*.91-.028,7),...cross(a,b,d-.028,d*.91-.028,7)],.034,1.11)
  }),
  names:['侧躺','两头翘','拱桥','竖起'],pts:[1,3,6,10],
  rule:'看香蕉的弯曲方向。像碗一样弯口朝上是两头翘，朝下是拱桥。长轴最接近竖直才算竖起，其余按侧躺计。',
  classify:(x,y,z,m)=>Math.abs(x)===m?3:Math.abs(y)===m?(y>0?1:2):0},
 {kind:'cap',name:'瓶盖',color:'#196bc7',ink:'#ffffff',
  cols:[hull([...ring(16,.162,.694),...ring(16,.23,.689)],.035,1.22),...sector(10,.706,.572,-.226,.15,.034,.79)],
  names:['盖面朝上','开口朝上','立边'],pts:[2,1,6],
  rule:'蓝色星标所在的是盖面。盖面的法线偏离竖直方向超过 45°，且开口也没有朝上，就算立边。',
  classify:(x,y)=>y>=Math.SQRT1_2?0:y<=-Math.SQRT1_2?1:2},
 {kind:'nut',name:'螺母',color:'#677c99',ink:'#fff',
  cols:sector(6,.765,.36,-.291,.291,.044,2.2),
  names:['平放','侧立'],pts:[1,4],
  rule:'螺母两端等价，孔的轴线离竖直不超过 45° 算平放，否则算侧立。相同姿势的六个侧面合在一起计。',
  classify:(x,y)=>Math.abs(y)>=Math.SQRT1_2?0:1},
 {kind:'block',name:'积木',color:'#de4738',ink:'#fff',
  cols:[block(.895,.385,.588,.09)],
  names:['大面','窄面','端面'],pts:[1,3,8],
  rule:'读最朝上的一面。一个白点是大面，两个是窄面，三个是端面。相对两面的面积和点数相同。',
  classify:(x,y,z,m)=>Math.abs(y)===m?0:Math.abs(z)===m?1:2},
 {kind:'duck',name:'小黄鸭',color:'#ff922b',ink:'#632501',
  cols:duckHull,names:['正坐','躺倒','倒栽'],pts:[3,1,8],
  rule:'沿鸭身底座的朝上方向判定。与竖直向上的夹角小于等于 45° 算正坐，大于等于 135° 算倒栽，其他角度算躺倒。',
  classify:(x,y)=>y>=Math.SQRT1_2?0:y<=-Math.SQRT1_2?2:1},
 {kind:'boom',name:'回旋镖',color:'#933cb6',ink:'#fff',
  cols:boomCells.map(pts=>hull(pts.flatMap(([x,y,z])=>[[x,-.069,z],[x,.069,z]]),.069,1.38)),
  names:['条纹面','圆点面','立边'],pts:[1,2,8],
  rule:'紫色双条纹或青色圆点朝上。两面离正上方都超过 45° 时，视作立边。',
  classify:(x,y)=>y>=Math.SQRT1_2?0:y<=-Math.SQRT1_2?1:2},
 {kind:'paste',name:'半截牙膏',color:'#058c80',ink:'#fff',
  cols:[hull(tubeRings.flatMap(t=>cross(...t)),.017,.89),hull([...cross(-1.016,0,.125,.497),...cross(-.865,0,.128,.5)],.022,1.07),hull([...cross(.802,0,.159,.159),...cross(1.198,0,.192,.192)],.026,1.23)],
  names:['正面','背面','侧立','竖起'],pts:[1,2,5,9],
  rule:'看挤扁的管身。正面有蓝色方块与白十字，背面有条形码。长轴最接近竖直算竖起，窄边最朝上算侧立。',
  classify:(x,y,z,m)=>Math.abs(x)===m?3:Math.abs(z)===m?2:y>0?0:1},
 {kind:'d6',name:'标准方骰',color:'#ffeec6',ink:'#392e16',cols:[block(.63,.63,.63,.1)],
  names:['1 点','2 点','3 点','4 点','5 点','6 点'],pts:[1,2,3,4,5,6],
  rule:'对照组为圆角正方体。取法线最接近正上方的面，点数是分数。',
  classify:(x,y,z,m)=>Math.abs(y)===m?(y>0?0:5):Math.abs(x)===m?(x>0?1:4):z>0?2:3}
]
for(let spec of pieces){
 spec.radius=Math.max(...spec.cols.map(p=>p.ball?Math.hypot(...p.pos)+p.ball:p.box?Math.hypot(...p.box)+p.rho:Math.max(...p.pts.map(pt=>Math.hypot(...pt)))+p.rho))
}
export function read(t,pose,stacked=false){
 const q=new Q(...pose.slice(3)).normalize().invert()
 const {x,y,z}=new V(0,1,0).applyQuaternion(q)
 const spec=pieces[t],i=spec.classify(x,y,z,Math.max(Math.abs(x),Math.abs(y),Math.abs(z)))
 return {i,value:spec.names[i],base:spec.pts[i],points:spec.pts[i]+(stacked?2:0),stacked}
}
export const all=[0,1,2,3,4,5,6]
export function rng(seed){
 return function(){let t=seed=(seed+0x6D2B79F5)>>>0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^t>>>14)>>>0)/4294967296}
}
