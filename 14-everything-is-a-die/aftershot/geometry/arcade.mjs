// The visible models and collision descriptions share the same axes in metres.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const tau=2*Math.PI
const ring=(y,r)=>Array.from({length:14},(_,i)=>[r*Math.cos(tau*i/14),y,r*Math.sin(tau*i/14)])
const profile=[[-1,.29],[-.82,.385],[-.48,.425],[-.185,.36],[.12,.205],[.4,.17],[.63,.235],[.775,.26],[.94,.186],[1,.045]]
const hull=(pts,rho,density)=>({pts,rho,density})
const revolved=(a,r=.022,d=1)=>hull(a.flatMap(p=>ring(...p)),r,d)
const ray=i=>{const r=i%2?.45:.898;return [Math.sin(tau*i/10)*r,Math.cos(tau*i/10)*r]}
const starParts=Array.from({length:5},(_,j)=>hull([-.152,.152].flatMap(y=>[[0,0],ray(j*2-1),ray(j*2),ray(j*2+1)].map(([x,z])=>[x,y,z])),.045,.85))
const vertical=(_,y)=>y>.72?1:y<-.72?2:0
export const custom={
 pin:{kind:'pin',cols:[revolved(profile.slice(0,5),.026,1.45),revolved(profile.slice(4),.026,.75)],
   names:['倒下','站立','倒栽'],pts:[2,8,12],classify:vertical},
 cell:{kind:'cell',cols:[revolved([[-.82,.396],[.785,.396]],.03,1.5),revolved([[.78,.17],[.92,.17]],.024,1.6)],
   names:['横躺','正极朝上','负极朝上'],pts:[3,7,5],classify:vertical},
 domino:{kind:'domino',cols:[{box:[.415,.169,.846],rho:.056,density:1.38}],
   names:['点面','背面','侧边','端立'],pts:[7,0,3,12],classify:(x,y,z,m)=>Math.abs(y)===m?(y>0?0:1):Math.abs(z)===m?3:2},
 star:{kind:'star',cols:starParts,names:['星芒','暗面','立边'],pts:[5,1,9],classify:(_,y)=>y>.707?0:y<-.707?1:2}
}
export function arcadePiece(k){
 const g=new T.Group()
 const mat=(color,r=.33,m=.04)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m})
 const make=(geo,material,x=0,y=0,z=0)=>{const b=new T.Mesh(geo,material);b.position.set(x,y,z);g.add(b);b.castShadow=b.receiveShadow=true;return b}
 const red=mat('#f54938'),ivory=mat('#fff3c9'),ink=mat('#182545'),gold=mat('#ffb733',.29,.34),steel=mat('#d3e0ef',.23,.55)
 const cyl=(m,r,h,y,x=0,z=0)=>make(new T.CylinderGeometry(r,r,h,32),m,x,y,z)
 if(k==='pin'){
  const turn=(a,m)=>make(new T.LatheGeometry(a.map(([y,r])=>new T.Vector2(r,y)),30),m)
  turn([[-1,0],...profile,[1.01,0]],ivory)
  turn([[.22,.205],[.32,.191]],red);turn([[.395,.178],[.49,.206]],red)
 }else if(k==='cell'){
  cyl(ink,.426,1.6,0);cyl(gold,.429,.56,.52);cyl(steel,.415,.07,.8);cyl(steel,.169,.11,.89)
  cyl(steel,.415,.07,-.82);cyl(ivory,.429,.047,.185)
  for(let i=0;i<4;i++){
   const a=i*tau/4
   for(let v=0;v<2;v++)make(new T.BoxGeometry(v?.07:.3,v?.3:.07,.023),ink,.424*Math.sin(a),.51,.424*Math.cos(a)).rotation.y=a
   make(new T.BoxGeometry(.27,.067,.023),ivory,.424*Math.sin(a),-.45,.424*Math.cos(a)).rotation.y=a
  }
 }else if(k==='domino'){
  make(new RoundedBoxGeometry(.942,.45,1.804,4,.062),ivory)
  make(new T.BoxGeometry(.856,.02,.03),ink,0,.228)
  for(const [x,z] of [[0,-.42],[-.22,-.65],[.22,-.19],[-.22,.25],[.22,.25],[-.22,.64],[.22,.64]])cyl(z>0?red:ink,.089,.018,.227,x,z)
  make(new RoundedBoxGeometry(.8,.042,1.66,2,.02),ink,0,-.215)
  for(let i=-2;i<=2;i++)make(new T.BoxGeometry(.07,.015,.22),gold,i*.105,-.24).rotation.y=-.56
 }else if(k==='star'){
  const path=new T.Shape()
  for(let i=0;i<10;i++){const [x,z]=ray(i);path[i?'lineTo':'moveTo'](x,z)}
  path.closePath()
  make(new T.ExtrudeGeometry(path,{depth:.3,bevelEnabled:true,bevelSegments:3,bevelSize:.05,bevelThickness:.046}),gold,0,-.15).rotation.x=-Math.PI/2
  cyl(ivory,.341,.03,.19);cyl(red,.211,.033,.21);cyl(ink,.31,.029,-.194)
 }
 return g
}
