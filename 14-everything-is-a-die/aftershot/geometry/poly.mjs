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
  faces.push({n,u,v,ids,center,dist,label:marks(n,faces.length,ids)})
 }
 return {kind,name,color,ink,vs,faces,round,mass,pts:new Float32Array(pts.flat())}
}
const signs=[-1,1],ring=(N,axis,r,h)=>Array.from({length:N},(_,i)=>{const t=(i+.5)*2*pi/N;return axis==='x'?[h,r*Math.cos(t),r*Math.sin(t)]:[r*Math.cos(t),h,r*Math.sin(t)]})
function cuboid(w,h,d,s=0){return signs.flatMap(i=>signs.flatMap(j=>signs.map(k=>[i*w,j*h+(j>0?s*i:0),k*d])))}
const pip=n=>n.y>.8?5:n.y<-.8?2:n.z>.8?6:n.z<-.8?1:n.x>.8?4:3
const rodNum=n=>Math.abs(n.x)>.2?null:([1,3,5,6,4,2][(Math.round(Math.atan2(n.z,n.y)/(pi/3))+6)%6])
// Regular tetrahedron centered on the origin, inradius h, circumradius 3h.
// Number each vertex 1–4. A face is identified by its opposite vertex.
const h=.335,tetra=[[0,3*h,0],...ring(3,'y',2*Math.SQRT2*h,-h)]
// The pentagonal trapezohedron has ten congruent kites. The stagger of
// the equator follows from coplanarity of one pole and three ring vertices.
const pole=1.035,cos36=Math.cos(pi/5),stagger=pole*(1-cos36)/(1+cos36)
const trapezohedron=[[0,pole,0],[0,-pole,0],...ring(10,'y',.865,0).map(([x,,z],i)=>[x,i%2?stagger:-stagger,z])]
const phi=(1+Math.sqrt(5))/2
const cycles=(x,y)=>signs.flatMap(a=>signs.flatMap(b=>[[0,x*a,y*b],[y*b,0,x*a],[x*a,y*b,0]]))
const scaled=(vs,radius)=>vs.map(p=>new V(...p).setLength(radius).toArray())
const dodecahedron=scaled([...cuboid(1,1,1),...cycles(1/phi,phi)],.886)
const icosahedron=scaled(cycles(1,phi),.922)
function numbered(kind,name,color,ink,points,round,mass){
 const s=solid(kind,name,color,ink,points,round,()=>0,mass)
 let pair=0
 for(const f of s.faces){
  // Opposite faces sum to N+1. Alternate high and low values as we
  // visit pairs so adjacent faces do not all belong to the same half.
  if(!f.label){
   const opposite=s.faces.find(g=>g.n.dot(f.n)<-1+EPS)
   f.label=pair%2?pair+1:s.faces.length-pair
   opposite.label=s.faces.length+1-f.label
   pair++
  }
  // Keep the apex upright. On a kite this is the pole end.
  const tip=kind==='d10'?f.ids.find(i=>i<2):f.ids[0]
  f.v=s.vs[tip].clone().sub(f.center).normalize()
  f.u=f.v.clone().cross(f.n).normalize()
 }
 // The resting preview and physics use the same face-up local basis.
 const {u,n,v}=s.faces[0]
 const align=p=>new V(p.dot(u),p.dot(n),-p.dot(v))
 s.vs=s.vs.map(align)
 s.pts=new Float32Array(s.vs.flatMap(p=>p.toArray()))
 for(const f of s.faces)for(const key of ['n','u','v','center'])f[key]=align(f[key])
 return s
}
export const pieces=[
 solid('d6','方骰','#fff3d6','#282733',cuboid(.575,.575,.575),.124,pip,1.55),
 solid('d8','八面骰','#119670','#fffcdf',[[.988,0,0],[-.988,0,0],[0,.988,0],[0,-.988,0],[0,0,.988],[0,0,-.988]],.064,n=>{const v=1+(n.x*n.y<0?2:0)+(n.z*n.y<0?1:0);return n.y>0?v:9-v},1.37),
 solid('wedge','斜骰','#ffae25','#4c281b',cuboid(1.05,.48,.74,.427),.092,n=>n.y>.8?6:n.y<-.8?2:n.z>.8?5:n.z<-.8?3:n.x>.8?4:1,2.25),
 solid('coin','日月币','#e84c34','#fff4d5',[...ring(20,'y',.971,-.139),...ring(20,'y',.971,.139)],.064,n=>n.y>.85?'日':n.y<-.85?'月':null,1.19),
 solid('pencil','铅笔','#79dfbd','#083a37',[...ring(6,'x',.449,-1.422),...ring(6,'x',.449,1.006),[1.598,0,0]],.045,rodNum,1.01),
 solid('d4','四面骰','#ed5635','#fff4dc',tetra,.079,(_,i,ids)=>1+tetra.findIndex((v,j)=>!ids.includes(j)),1.2),
 numbered('d10','十面骰','#167aca','#fff7d2',trapezohedron,.061,1.48),
 numbered('d12','十二面骰','#c63369','#fff4dc',dodecahedron,.056,1.73),
 numbered('d20','二十面骰','#6742bf','#ffeaa2',icosahedron,.046,1.87)
]
export const getType=i=>i%5
export function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function rot(rand){
 let a=2*pi*rand(),b=2*pi*rand(),s=rand(),u=Math.sqrt(s),v=Math.sqrt(1-s)
 return new Q(v*Math.sin(a),v*Math.cos(a),u*Math.sin(b),u*Math.cos(b))
}
export function read(type,pose) {
 const q=new Q(...pose.slice(3)).normalize(),sign=pieces[type].kind==='d4'?-1:1
 const ranked=pieces[type].faces.map(f=>({face:f,y:sign*f.n.clone().applyQuaternion(q).y})).sort((a,b)=>b.y-a.y)
 const val=ranked[0].face.label,angle=Math.acos(Math.min(1,ranked[0].y))*180/pi,ambig=ranked[0].y-ranked[1].y<.049
 return {label:val,value:!val?(type===3?'立边':'笔端'):(ambig?'待定':val),degree:Math.round(angle),tilted:!!(val&&(angle>26||ambig))}
}
