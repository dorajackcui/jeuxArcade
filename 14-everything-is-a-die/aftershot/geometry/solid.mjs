import * as T from 'three'
import {pieces,X,Z,rng} from './poly.mjs'
const V=T.Vector3,PI=Math.PI
export function skin(color,roughness=.4,metalness=.01,opts={}){return new T.MeshStandardMaterial({color,roughness,metalness,...opts})}
export function make(g,geo,mat,x=0,y=0,z=0,cast=true){
 const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);g.add(mesh)
 mesh.castShadow=cast;mesh.receiveShadow=true;return mesh
}
function texture(w,h,fn){
 const el=document.createElement('canvas');el.width=w;el.height=h;const ctx=el.getContext('2d')
 fn(ctx,w,h)
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
function softCircle(c,x,y,r){
 c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()
}
const vgeo=(p,n)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g}
function roundedPoly(s){
 let p=[],n=[],edges=new Map(),fan=s.vs.map(()=>[]),r=s.round
 function pt(ix,normal){p.push(...s.vs[ix].clone().addScaledVector(normal,r).toArray());n.push(...normal.toArray())}
 function triangle(a,na,b,nb,c,nc){
  const ac=s.vs[a].clone().addScaledVector(na,r),bc=s.vs[b].clone().addScaledVector(nb,r),cc=s.vs[c].clone().addScaledVector(nc,r)
  if(bc.sub(ac).cross(cc.sub(ac)).dot(na)<0){pt(c,nc);pt(b,nb);pt(a,na)}else{pt(a,na);pt(b,nb);pt(c,nc)}
 }
 for(let f of s.faces){
  const ids=f.ids,N=f.n
  for(let i=2;i<ids.length;i++)triangle(ids[0],N,ids[i-1],N,ids[i],N)
  for(let j=0;j<ids.length;j++){
   let a=ids[j],b=ids[(j+1)%ids.length],key=[a,b].sort().join(',')
   fan[a].push(N)
   if(!edges.has(key))edges.set(key,N)
   else{
    let start=edges.get(key),prev=start
    for(let k=1;k<=6;k++){
     let next=start.clone().lerp(N,k/6).normalize()
     triangle(a,prev,b,prev,b,next);triangle(a,prev,b,next,a,next)
     if(k<6){fan[a].push(next);fan[b].push(next)}
     prev=next
    }
   }
  }
 }
 for(let i=0;i<fan.length;i++){
  const list=fan[i],axis=list.reduce((a,b)=>a.add(b),new V()).normalize(),u=list[0].clone().projectOnPlane(axis).normalize(),v=axis.clone().cross(u)
  list.sort((a,b)=>Math.atan2(a.dot(v),a.dot(u))-Math.atan2(b.dot(v),b.dot(u)))
  for(let j=0;j<list.length;j++){
   let a=list[j],b=list[(j+1)%list.length],m=a.clone().lerp(axis,.52).normalize(),k=b.clone().lerp(axis,.52).normalize()
   triangle(i,a,i,b,i,k);triangle(i,a,i,k,i,m);triangle(i,m,i,k,i,axis)
  }
 }
 return vgeo(p,n)
}
function drawCoin(c,sun){
 c.fillStyle=c.strokeStyle='#fff5cd';c.lineWidth=2.15;c.lineCap='round'
 function ring(r,w){c.beginPath();c.arc(0,0,r,0,2*PI);c.lineWidth=w;c.stroke()}
 ring(46,1.35);ring(43,.55)
 for(let j=0;j<30;j++){
  c.rotate(PI/15);softCircle(c,0,39,.78)
 }
 if(sun){
  for(let j=0;j<12;j++){
   c.rotate(PI/6);c.beginPath();c.moveTo(-2,-23);c.lineTo(0,-34);c.lineTo(2,-23);c.closePath();c.fill()
  }
  softCircle(c,0,0,19.3);c.fillStyle='#c13c23'
  softCircle(c,-6,-2,1.85);softCircle(c,6,-2,1.85)
  c.strokeStyle=c.fillStyle;c.lineWidth=1.8;c.beginPath();c.arc(0,1,7,.2*PI,.8*PI);c.stroke()
 }else{
  softCircle(c,0,0,28);c.globalCompositeOperation='destination-out';softCircle(c,12,-8,24);c.globalCompositeOperation='source-over'
  for(let [x,y,r] of [[9,-9,9],[22,6,4],[-3,4,3.5]]){
   c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+1,y-1,x+r,y);c.quadraticCurveTo(x+1,y+1,x,y+r);c.quadraticCurveTo(x-1,y+1,x-r,y);c.quadraticCurveTo(x-1,y-1,x,y-r);c.fill()
  }
 }
}
function decal(g,s,f){
 const kind=s.kind,d=f.dist*(kind==='d4'?4.1:2.05),l=f.label
 if(!l)return
 const map=texture(256,256,(c,w,h)=>{
  c.translate(w/2,h/2);c.scale(w/100,h/100)
  c.fillStyle=c.strokeStyle=s.ink
  if(kind==='d6'){
   const dots=[[],[[0,0]],[[-1,1],[1,-1]],[[-1,1],[0,0],[1,-1]],[[-1,1],[1,1],[-1,-1],[1,-1]],[[-1,1],[1,1],[-1,-1],[1,-1],[0,0]],[[-1,1],[1,1],[-1,-1],[1,-1],[-1,0],[1,0]]][l]
   if(l===1)c.fillStyle='#e94629'
   for(let [x,y] of dots){
    c.shadowColor='#ffffff';c.shadowOffsetY=3;c.shadowBlur=1;softCircle(c,x*30,y*30,l===1?15:10.1)
   }
  }else if(kind==='d4'){
   // Print the same number next to a vertex on each of its three faces.
   // Its top points toward that vertex, independent of the face's UV frame.
   c.font='900 27px Arial,sans-serif'
   c.textAlign='center';c.textBaseline='middle'
   c.shadowColor='#841b14';c.shadowOffsetY=-1.7;c.shadowBlur=1.2
   for(const id of f.ids){
    const a=s.vs[id].clone().sub(f.center)
    c.save()
    c.rotate(Math.atan2(-a.dot(f.v),a.dot(f.u))+PI/2)
    c.fillText(String(id+1),0,-21)
    c.restore()
   }
  }else if(kind==='d10'||kind==='d12'||kind==='d20'){
   // The labels fit inside the face's inscribed disc, with larger
   // single digits and a baseline mark to distinguish 6 from 9.
   c.textAlign='center';c.textBaseline='middle'
   c.font='900 '+(l<10?78:62)+'px Arial,sans-serif'
   c.shadowColor='#331629';c.shadowOffsetY=2.5;c.shadowBlur=1.5
   c.fillText(String(l),0,kind==='d20'?10:5,74)
   if(l===6||l===9)c.fillRect(-14,kind==='d20'?40:35,28,4)
  }else if(kind==='coin')drawCoin(c,l==='日')
  else{
   if(kind==='d8'){
    const a=s.vs[f.ids[0]].clone().sub(f.center)
    c.rotate(Math.atan2(-a.dot(f.v),a.dot(f.u))+PI/2)
   }
   c.textAlign='center';c.textBaseline='middle'
   if(kind==='wedge'){
    c.lineWidth=1.8;c.beginPath();c.arc(0,0,40,0,2*PI);c.stroke()
   }
   c.font='900 '+(kind==='wedge'?63:kind==='d8'?78:82)+'px Arial,sans-serif'
   c.fillText(String(l),0,kind==='d8'?5:4)
   if(l===6)c.fillRect(-12,kind==='wedge'?28:34,24,3)
  }
 })
 let mat=skin(0xffffff,.43,0,{map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 let label=make(g,new T.PlaneGeometry(d,d),mat,0,0,0,false)
 label.position.copy(f.center).addScaledVector(f.n,s.round+.0025)
 label.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.u,f.v,f.n))
 label.renderOrder=2
}
export function buildPiece(spec){
 const g=new T.Group()
 const poly=make(g,roundedPoly(spec),skin(spec.color,.31,.01))
 for(const f of spec.faces)decal(g,spec,f)
 if(spec.kind==='pencil'){
  function ring(start,end,ra,rb,mat,N=32){
   const m=make(g,new T.CylinderGeometry(rb,ra,end-start,N),mat,(start+end)/2,0,0)
   m.rotation.z=-PI/2;return m
  }
  let pink=skin(0xfa8b77,.69),silver=skin(0xb6c6cd,.25,.36),slate=skin(0x172125),cedar=skin(0xffce89,.72)
  ring(-1.482,-1.228,.483,.495,pink)
  ring(-1.24,-.92,.487,.487,silver)
  for(let x of [-1.2,-1.15,-.99,-.94])ring(x,x+.013,.492,.492,skin(0x526d78,.4,.32))
  ring(1.008,1.491,.505,.136,cedar,36);ring(1.478,1.646,.151,.027,slate)
  ring(.88,.94,.493,.493,slate)
 }
 if(spec.kind==='coin'){
  for(let j=0;j<40;j++){
   let t=PI*j/20
   const m=make(g,new T.BoxGeometry(.038,.158,.028),skin(0xffaa68,.55),1.021*Math.sin(t),0,1.021*Math.cos(t),false);m.rotation.y=t
  }
 }
 return g
}
