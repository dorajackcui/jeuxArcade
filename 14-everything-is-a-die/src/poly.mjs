import { Vector3 as V,Quaternion as Q } from 'three'
const pi=Math.PI, EPS=1e-5
export const X=4.26,Z=3.02
function solid(kind,name,color,ink,pts,round,marks,mass){
 const vs=pts.map(p=>new V(...p)), faces=[],seen=new Set()
 for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++)for(let k=j+1;k<vs.length;k++){
  const n=vs[j].clone().sub(vs[i]).cross(vs[k].clone().sub(vs[i]))
  if(n.length()<EPS)continue
  n.normalize()
  if(n.dot(vs[i])<0)n.negate()
  const d=n.dot(vs[i])
  if(vs.some(v=>n.dot(v)>d+EPS))continue
  const ids=vs.map((v,m)=>Math.abs(n.dot(v)-d)<EPS?m:-1).filter(m=>m>=0)
  if(seen.has(ids.join(',')))continue
  seen.add(ids.join(','))
  const center=ids.reduce((s,id)=>s.add(vs[id]),new V()).multiplyScalar(1/ids.length)
  const u=(Math.abs(n.x)<.95?new V(1,0,0):new V(0,0,-1)).projectOnPlane(n).normalize(),v=n.clone().cross(u)
  const ang=id=>{const a=vs[id].clone().sub(center);return Math.atan2(v.dot(a),u.dot(a))}
  ids.sort((a,b)=>ang(a)-ang(b))
  const dist=Math.min(...ids.map((id,t)=>{const a=vs[id],b=vs[ids[(t+1)%ids.length]];return a.clone().sub(center).cross(b.clone().sub(center)).length()/a.distanceTo(b)}))
  faces.push({n,u,v,ids,center,dist,label:marks(n,faces.length)})
 }
 return {kind,name,color,ink,vs,faces,round,mass,pts:new Float32Array(pts.flat())}
}
const signs=[-1,1],ring=(N,axis,r,h)=>Array.from({length:N},(_,i)=>{const t=(i+.5)*2*pi/N;return axis==='x'?[h,r*Math.cos(t),r*Math.sin(t)]:[r*Math.cos(t),h,r*Math.sin(t)]})
function cuboid(w,h,d,s=0){return signs.flatMap(i=>signs.flatMap(j=>signs.map(k=>[i*w,j*h+(j>0?s*i:0),k*d])))}
const pip=n=>n.y>.8?5:n.y<-.8?2:n.z>.8?6:n.z<-.8?1:n.x>.8?4:3
const rodNum=n=>Math.abs(n.x)>.2?null:([1,3,5,6,4,2][(Math.round(Math.atan2(n.z,n.y)/(pi/3))+6)%6])
export const pieces=[
 solid('d6','方骰','#fff3d6','#282733',cuboid(.575,.575,.575),.124,pip,1.55),
 solid('d8','八面骰','#119670','#fffcdf',[[.988,0,0],[-.988,0,0],[0,.988,0],[0,-.988,0],[0,0,.988],[0,0,-.988]],.064,n=>{const v=1+(n.x*n.y<0?2:0)+(n.z*n.y<0?1:0);return n.y>0?v:9-v},1.37),
 solid('wedge','斜骰','#ffae25','#4c281b',cuboid(1.05,.48,.74,.427),.092,n=>n.y>.8?6:n.y<-.8?2:n.z>.8?5:n.z<-.8?3:n.x>.8?4:1,2.25),
 solid('coin','日月币','#e84c34','#fff4d5',[...ring(20,'y',.971,-.139),...ring(20,'y',.971,.139)],.064,n=>n.y>.85?'日':n.y<-.85?'月':null,1.19),
 solid('pencil','铅笔','#79dfbd','#083a37',[...ring(6,'x',.449,-1.422),...ring(6,'x',.449,1.006),[1.598,0,0]],.045,rodNum,1.01)
]
export const getType=i=>i%5
export function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function rot(rand){
 let a=2*pi*rand(),b=2*pi*rand(),s=rand(),u=Math.sqrt(s),v=Math.sqrt(1-s)
 return new Q(v*Math.sin(a),v*Math.cos(a),u*Math.sin(b),u*Math.cos(b))
}
export function read(type,pose) {
 const q=new Q(...pose.slice(3))
 const ranked=pieces[type].faces.map(f=>({face:f,y:f.n.clone().applyQuaternion(q).y})).sort((a,b)=>b.y-a.y)
 const val=ranked[0].face.label,angle=Math.acos(Math.min(1,ranked[0].y))*180/pi,ambig=ranked[0].y-ranked[1].y<.049
 return {value:!val?(type===3?'立边':'笔端'):(ambig?'待定':val),degree:Math.round(angle),tilted:!!(val&&(angle>26||ambig))}
}
