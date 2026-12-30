import * as T from 'three'
import {skin,make} from './tray.mjs'
const tau=Math.PI*2
const band=(n,r,y)=>Array.from({length:n},(_,i)=>[r*Math.sin(tau*i/n),y,r*Math.cos(tau*i/n)])
const prism=[-.98,.98].flatMap(x=>[0,1,2].map(i=>[x,-.29*Math.cos(i*tau/3),-.29*Math.sin(i*tau/3)]))
export const extraRitual={
 plate:{kind:'plate',cols:[{pts:[...band(20,.55,-.12),...band(20,.84,.1)],rho:.04,mass:1.1}],pts:[3,1,6],names:['盘面','盘底','立边'],classify:(_,y)=>y>.65?0:y<-.65?1:2},
 slip:{kind:'slip',cols:[{pts:prism,rho:.045,mass:.8}],pts:[1,4,9],names:['小吉','中吉','上吉'],classify:(_,y,z)=>(Math.round(Math.atan2(z,y)*3/tau)+3)%3}
}
function stamp(g,txt,ink,w,h,pos,q){
 const c=document.createElement('canvas');c.width=384;c.height=Math.round(384*h/w)
 const ctx=c.getContext('2d')
 ctx.font='900 '+c.height*.78+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink;ctx.fillText(txt,192,c.height*.55)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 make(g,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,transparent:true,depthWrite:false}),...pos,false).quaternion.copy(q)
}
export function ritualMesh(k){
 const g=new T.Group()
 if(k==='plate'){
  const blue=skin('#2376b8'),cream=skin('#fff2d6'),gold=skin('#ffb729')
  make(g,new T.CylinderGeometry(.85,.57,.23,48),blue)
  make(g,new T.CylinderGeometry(.77,.77,.025,48),cream,0,.116)
  for(const r of [.83,.58,.5])make(g,new T.TorusGeometry(r,r===.83?.035:.012,8,48),r===.58?blue:gold,0,.13).rotation.x=Math.PI/2
  for(const d of [-1,1])stamp(g,d>0?'3':'1',d>0?'#18548e':'#fff1a8',.78,.78,[0,d*.14,0],new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-d*Math.PI/2))
 }else{
  const shape=new T.Shape()
  prism.slice(0,3).forEach(([,y,z],i)=>shape[i?'lineTo':'moveTo'](-z,y));shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth:1.96,bevelSegments:3,bevelThickness:.035,bevelSize:.03})
  geo.translate(0,0,-.98);geo.rotateY(Math.PI/2);make(g,geo,skin('#ffce69'))
  for(let i=0;i<3;i++){
   const a=i*tau/3
   stamp(g,['◆  小吉  1','◆  中吉  4','◆  上吉  9'][i],i===2?'#b61c16':'#6d3814',1.52,.36,[0,.181*Math.cos(a),.181*Math.sin(a)],new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),a-Math.PI/2))
  }
 }
 return g
}
