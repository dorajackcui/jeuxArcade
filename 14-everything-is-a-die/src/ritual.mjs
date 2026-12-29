import * as T from 'three'
import {pieces,X,Z,rng} from './cups.mjs'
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
import {arc} from './cups.mjs'
function stamp(parent,txt,fg,bg,w,h,x,y,z,sgn=1){
 const map=texture(256,256,(c,a,b)=>{
  if(bg){c.fillStyle=bg;c.fillRect(0,0,a,b)}
  c.textAlign='center';c.textBaseline='middle';c.font='bold 178px "Noto Serif CJK SC",serif';c.fillStyle=fg;c.fillText(txt,128,135)
 })
 let m=make(parent,new T.PlaneGeometry(w,h),skin(0xffffff,.52,0,{map,transparent:true,depthWrite:false}),x,y,z,false)
 m.rotation.x=-sgn*PI/2
}
export function buildPiece(spec){
 const g=new T.Group()
 if(spec.kind==='cash'){
  const gold=skin(0xffbd3c,.37,.32),dull=skin(0xce821a,.38,.26)
  make(g,new T.CylinderGeometry(.646,.646,.181,56),gold)
  for(let k of [-1,1]){
   let rim=make(g,new T.TorusGeometry(.571,.026,8,54),dull,0,.091*k)
   rim.rotation.x=-PI/2
   stamp(g,k===1?'吉':'❖','#723619',null,.918,.918,0,.095*k,0,k)
  }
  return g
 }
 const face=skin(spec.flat,.48,.04,{side:T.DoubleSide})
 const red=skin(spec.color,.315,.05,{side:T.DoubleSide})
 const edge=skin(0xf3b35d,.34,.2)
 function sheet(flat){
  let p=[],idx=[]
  const N=56,M=flat?1:24
  for(let i=0;i<=N;i++){
   let t=-1+2*i/N
   for(let j=0;j<=M;j++){
    let [x,y,z]=arc(t,j*PI/M)
    if(flat)y=.176
    else {y-=.018*Math.sin(j*PI/M);z+=.016*Math.cos(j*PI/M)}
    p.push(x,y,z)
    if(i*j){let x=i*(M+1)+j
     if(flat)idx.push(x-M-2,x-1,x,x,x-M-1,x-M-2)
     else idx.push(x-M-2,x,x-1,x,x-M-2,x-M-1)
    }
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals()
  make(g,geo,flat?face:red)
 }
 sheet(true);sheet(false)
 const pts=[]
 for(let k of [0,1])for(let i=0;i<64;i++)pts.push(new V(...arc((k?-1:1)*(2*i/64-1),k*PI)).setY(.149))
 make(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),128,.036,9,true),red)
 let cir=make(g,new T.TorusGeometry(.255,.012,6,42),skin(0xfff1c0,.46),0,.181,-.16)
 cir.rotation.x=PI/2
 stamp(g,'平',spec.color,null,.435,.435,0,.186,-.16)
 for(let k of [-1,1]){
  const line=new T.CatmullRomCurve3(Array.from({length:20},(_,j)=>{let x=.34+j*.033;return new V(k*x,.18,-.174+.387*x*x)}))
  make(g,new T.TubeGeometry(line,22,.012,5,false),skin(0xffefba,.5))
 }
 const rim=new T.CatmullRomCurve3(Array.from({length:25},(_,i)=>{let t=(i-12)/15;let v=arc(t,PI/2);return new V(v[0],v[1]-.018,v[2])}))
 make(g,new T.TubeGeometry(rim,48,.009,6,false),edge)
 return g
}
