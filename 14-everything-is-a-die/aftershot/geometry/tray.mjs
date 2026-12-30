import * as T from 'three'
import {pieces,X,Z,rng} from './objects.mjs'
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
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {bananaPath,tubeRings} from './objects.mjs'
function oval(g,m,x,y,z,w,h=w,d=w){
 const mesh=make(g,new T.SphereGeometry(1,28,20),m,x,y,z)
 mesh.scale.set(w,h,d)
 return mesh
}
function ring(g,m,r,t,y,sides=64){
 let a=make(g,new T.TorusGeometry(r,t,8,sides),m,0,y)
 a.rotation.x=PI/2
 return a
}
function cylinder(g,m,r,h,y=0,segments=40){
 return make(g,new T.CylinderGeometry(r,r,h,segments),m,0,y)
}
function round(g,m,x,y,z,w,h,d,r=.03){
 return make(g,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z)
}
function tube(g,m,pts,r){
 const path=new T.CatmullRomCurve3(pts.map(v=>new V(...v)))
 return make(g,new T.TubeGeometry(path,24,r,8,false),m)
}
function block(g,d6){
 const [w,h,d]=d6?[.63,.63,.63]:[.895,.385,.588]
 const m=skin(d6?0xfff2d4:0xe84129,.37)
 round(g,m,0,0,0,w*2,h*2,d*2,.097)
 const pip=skin(d6?0x252637:0xffeabd,.44),red=skin(0xeb3a29,.4)
 const dots=[[],[[0,0]],[[-1,1],[1,-1]],[[-1,1],[0,0],[1,-1]],[[-1,1],[1,1],[-1,-1],[1,-1]],[[-1,1],[1,1],[-1,-1],[1,-1],[0,0]],[[-1,1],[1,1],[-1,-1],[1,-1],[-1,0],[1,0]]]
 for(let [n,dist] of [[[0,1,0],h],[[1,0,0],w],[[0,0,1],d],[[0,0,-1],d],[[-1,0,0],w],[[0,-1,0],h]].entries()){
  let [a,b]=dist,N=new V(...a)
  let gr=new T.Group();g.add(gr);gr.position.copy(N.clone().multiplyScalar(b));gr.quaternion.setFromUnitVectors(new V(0,0,1),N)
  const k=d6?n+1:a[1]?1:a[2]?2:3
  for(let [x,y] of dots[k]){
   let r=d6?(k===1?.18:.096):(k===1?.223:k===2?.162:.108)
   oval(gr,d6&&k===1?red:pip,x*(d6?.298:a[2]?.29:.294),y*(d6?.298:0),0,r,r,.012)
  }
 }
}
function duck(g){
 const gold=skin(0xffbc09,.315),wing=skin(0xff930b,.36),orange=skin(0xf55019,.29),black=skin(0x2a1e23,.145)
 const body=oval(g,gold,0,-.112,0,.679,.558,.78)
 let p=body.geometry.attributes.position
 for(let j=0;j<p.count;j++){
  let z=p.getZ(j),y=p.getY(j)
  if(z<-.62){p.setY(j,y+Math.pow((-z-.62)/.38,3)*.49);p.setZ(j,z*1.18)}
  p.setY(j,Math.max(p.getY(j),-.76))
 }
 body.geometry.computeVertexNormals()
 oval(g,gold,0,.381,.242,.483)
 oval(g,orange,0,.24,.726,.286,.095,.242)
 oval(g,skin(0xe04218,.39),0,.17,.717,.21,.052,.188)
 for(let side of [-1,1]){
  let a=oval(g,wing,side*.554,-.097,-.157,.13,.187,.386)
  a.rotation.x=.28;a.rotation.y=side*.17
  const e=oval(g,black,side*.274,.463,.615,.061,.084,.051)
  e.rotation.y=side*.57
  oval(g,skin(0xfffdf3),side*.281,.492,.653,.016)
  oval(g,skin(0xff8745),side*.365,.344,.536,.069,.027,.038).rotation.y=-side*.7
 }
}
function nut(g){
 const steel=skin(0x9fb3ce,.265,.43),light=skin(0xd4dfef,.29,.34),dark=skin(0x4f6989,.48,.43)
 // Six chamfered exterior faces, a cylindrical bore, and thread ridges.
 const rows=[[.32,.33,0],[.389,.341,0],[.685,.341,1],[.821,.254,1],[.821,-.254,1],[.685,-.341,1],[.389,-.341,0],[.32,-.33,0],[.32,.33,0]]
 for(let i=1;i<rows.length;i++){
  const pts=[]
  function pt(idx,j){
   let [r,y,hex]=rows[idx],theta=j*PI/24
   if(hex)r*=Math.cos(PI/6)/Math.cos((j%8-4)*PI/24)
   pts.push(r*Math.cos(theta),y,r*Math.sin(theta))
  }
  for(let j=0;j<48;j++){
   pt(i-1,j);pt(i-1,j+1);pt(i,j);pt(i,j);pt(i-1,j+1);pt(i,j+1)
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.computeVertexNormals()
  make(g,geo,i===8?dark:([1,3,5,7].includes(i)?light:steel))
 }
 for(let j=-2;j<=2;j++)ring(g,steel,.321,.016,j*.123,36)
}
function cap(g){
 const blue=skin(0x1762cb,.32),rib=skin(0x388df6,.34),low=skin(0x124689)
 cylinder(g,blue,.721,.108,.205)
 const shell=make(g,new T.CylinderGeometry(.718,.73,.469,64,1,true),blue,0,-.022)
 const inner=make(g,new T.CylinderGeometry(.546,.563,.435,64,1,true),low,0,-.059);inner.material.side=T.DoubleSide
 const lip=make(g,new T.RingGeometry(.551,.734,64),blue,0,-.256);lip.rotation.x=PI/2
 ring(g,rib,.715,.019,-.245);ring(g,rib,.688,.021,.247)
 ring(g,skin(0xf8f4cb),.541,.017,.259)
 cylinder(g,skin(0xc9eeef),.516,.027,.143);ring(g,rib,.503,.02,.117)
 for(let i=0;i<40;i++){
  let a=i*2*PI/40
  const m=make(g,new T.BoxGeometry(.047,.39,.037),rib,.722*Math.cos(a),-.012,.722*Math.sin(a))
  m.rotation.y=PI/2-a
 }
 const star=new T.Shape()
 for(let i=0;i<10;i++){
  let a=i*PI/5,r=i%2?.203:.468
  star[i?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a))
 }
 star.closePath()
 let badge=make(g,new T.ShapeGeometry(star),skin(0xffdd68),0,.263)
 badge.rotation.x=-PI/2
}
function boom(g){
 const sh=new T.Shape()
 sh.moveTo(0,-.64);sh.quadraticCurveTo(.095,-.625,.24,-.48)
 sh.lineTo(1.065,.277);sh.bezierCurveTo(1.36,.586,1.036,.789,.698,.559)
 sh.lineTo(.125,.10);sh.quadraticCurveTo(0,-.012,-.125,.10);sh.lineTo(-.698,.559)
 sh.bezierCurveTo(-1.036,.789,-1.36,.586,-1.065,.277)
 sh.lineTo(-.24,-.48);sh.quadraticCurveTo(-.095,-.625,0,-.64)
 const group=new T.Group();group.rotation.x=PI/2;g.add(group)
 for(let side of [-1,1]){
  let mesh=make(group,new T.ExtrudeGeometry(sh,{depth:.078,bevelSegments:4,steps:1,bevelSize:.026,bevelThickness:.052}),skin(side===-1?0x922dd6:0x32cde6,.34),0,0,side===-1?-.079:0)
 }
 const paint=skin(0xfff3c3)
 for(let k of [-1,1]){
  for(let t of [.57,.743]){
   let p=make(g,new T.BoxGeometry(.087,.006,.442),paint,t*k,.134,.86*t-.247,false)
   p.rotation.y=-k*.696
  }
  for(let t of [.43,.697,.951])oval(g,paint,t*k,-.133,.84*t-.25,.094,.008,.094)
 }
 oval(g,skin(0xffbf48),0,.133,-.297,.133,.006,.133)
}
function loft(g,mat,rows,sides,banana=false){
 const p=[],uv=[],ids=[]
 for(let i=0;i<rows.length;i++){
  const [x,y,h,w]=rows[i]
  for(let k=0;k<=sides;k++){
   let a=k*PI*2/sides
   let f=banana?1+.042*Math.cos(5*a+.72):1
   p.push(x,y+h*Math.cos(a)*f,w*Math.sin(a)*f)
   uv.push((x-rows[0][0])/(rows.at(-1)[0]-rows[0][0]),k/sides)
   if(i>0&&k>0){let l=(sides+1)*(i-1)+k-1,j=l+sides+1;ids.push(l,l+1,j,j,l+1,j+1)}
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals()
 for(let i=0;i<rows.length;i++){
  const at=i*(sides+1),n=geo.attributes.normal
  const v=new V().fromBufferAttribute(n,at).add(new V().fromBufferAttribute(n,at+sides)).normalize()
  for(let j of [at,at+sides])n.setXYZ(j,v.x,v.y,v.z)
 }
 return make(g,geo,mat)
}
function banana(g){
 let map=texture(512,256,(c,w,h)=>{
  let grad=c.createLinearGradient(0,0,w,0)
  for(const [x,color]of [[0,'#8e511d'],[.05,'#ffa801'],[.56,'#ffd421'],[.92,'#fbcd07'],[1,'#8dba2f']])grad.addColorStop(x,color)
  c.fillStyle=grad;c.fillRect(0,0,w,h)
  let rnd=rng(832)
  c.fillStyle='#b96721'
  for(let i=0;i<39;i++)softCircle(c,w*rnd(),h*rnd(),.8+rnd()*2.8)
  for(let n of [.25,.75]){
   c.fillStyle='#2368e9';c.beginPath();c.ellipse(231,n*h,42,16,-.11,0,2*PI);c.fill()
   c.strokeStyle='#fffce5';c.lineWidth=3;c.stroke()
   c.fillStyle='#fff';c.textAlign='center';c.font='bold 18px Arial';c.fillText('FRESH',231,n*h+6)
  }
 })
 const curve=new T.CatmullRomCurve3(bananaPath.map(v=>new V(...v)))
 const rows=curve.getPoints(50).map(v=>[v.x,v.y,v.z,v.z*.91])
 loft(g,skin(0xffffff,.47,0,{map}),rows,30,true)
 oval(g,skin(0x663418),-1.19,.365,0,.086,.084,.079)
 oval(g,skin(0x633216),1.223,.61,0,.079,.078,.077)
}
function paste(g){
 let map=texture(768,512,(c,w,h)=>{
  c.fillStyle='#fffbe9';c.fillRect(0,0,w,h)
  c.fillStyle='#04c7ab';c.fillRect(0,0,176,h);c.fillRect(504,0,42,h)
  c.fillStyle='#0954be';c.fillRect(134,0,17,h)
  for(let y of [0,h]){
   c.fillStyle='#0666c4';c.beginPath();c.roundRect(254,y-68,211,136,32);c.fill()
   c.fillStyle='#fff';c.fillRect(344,y-49,33,98);c.fillRect(301,y-15,116,30)
  }
  c.fillStyle='#243458'
  for(let i=0;i<20;i++)c.fillRect(233+i*11,203,i%3?4:9,108)
  c.fillRect(587,170,7,158);c.fillRect(615,184,7,131)
 })
 loft(g,skin(0xffffff,.385,0,{map}),tubeRings.map(([x,y,h,w])=>[x,y,h+.016,w+.016]),40)
 const dark=skin(0x068d82,.42),jade=skin(0x51e3c0,.31),ice=skin(0xfffaeb,.42),blue=skin(0x186cb8)
 let tube=cylinder(g,jade,.141,1.023);tube.rotation.x=PI/2;tube.position.x=-.947
 for(let k of [-1,1]){let end=ring(g,dark,.084,.017,0);end.rotation.x=PI/2;end.position.set(-.947,0,.515*k)}
 let lid=cylinder(g,ice,.204,.31);lid.rotation.z=PI/2;lid.position.x=1.046
 let rim=cylinder(g,blue,.181,.11);rim.rotation.z=PI/2;rim.position.x=.864
 for(let k=0;k<18;k++){
  let a=k*PI/9
  make(g,new T.BoxGeometry(.257,.014,.03),skin(0xc1dbe5),1.05,.202*Math.cos(a),.202*Math.sin(a),false).rotation.x=a
 }
}
export function buildPiece(spec){
 const g=new T.Group()
 ;({banana,block,duck,paste,boom,cap,nut,d6:group=>block(group,true)})[spec.kind](g)
 return g
}
function contour(w,d,r,h,fn){
 for(let k=0;k<4;k++){
 const x=(k===0||k===3?1:-1)*(w-r),z=(k<2?1:-1)*(d-r)
 for(let i=0;i<=12;i++){
  const a=(k+i/12)*PI/2
  fn(x+Math.cos(a)*r,h,z+Math.sin(a)*r)
 }}
}
function band(group,profile,material){
 const N=52,pts=[],idx=[],uv=[]
 for(let k=0;k<profile.length;k++){
  let [b,y]=profile[k]
  contour(X+b,Z+b,.44+b,y,(x,h,z)=>{pts.push(x,h,z);uv.push(.5+x/10+y*.08,.5+z/10+y*.07)})
  if(k>0)for(let i=0;i<N;i++){
   const a=(k-1)*N+i,b=(k-1)*N+(i+1)%N
   idx.push(a,b,a+N,b,b+N,a+N)
  }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 material.side=T.DoubleSide
 return make(group,geo,material)
}
export function tray(scene,arcade=false){
 let group=new T.Group();scene.add(group);group.name="wood"
 const pr=rng(49)
 function grain(wood){
  let map=texture(1024,1024,(c,w,h)=>{
   let img=c.createImageData(w,h)
   let rnd=Array.from({length:1500},()=>26*pr())
   for(let i=0;i<w*h;i++){
    let x=i%w,y=Math.floor(i/w)
    let value=wood?223+14*pr()-rnd[Math.round(40+y+7*Math.sin(x*.018+y*.002)+.03*x)]-7*Math.sin(y*.42+x*.06):204+48*pr()+3*Math.cos((x+y)*2)
    img.data.set([value,value,value,255],4*i)
   }
   c.putImageData(img,0,0)
   if(arcade&&!wood){
    // A subtle stamped compass and stitched edge, printed directly into the felt.
    c.save()
    const vignette=c.createRadialGradient(512,500,70,512,500,720)
    vignette.addColorStop(0,'rgba(255,255,255,0)');vignette.addColorStop(.63,'rgba(0,0,0,.06)');vignette.addColorStop(1,'rgba(0,0,0,.32)')
    c.fillStyle=vignette;c.fillRect(0,0,w,h)
    c.strokeStyle='rgba(242,255,245,.50)';c.lineWidth=1.9;c.setLineDash([7,7]);c.strokeRect(46,67,w-92,h-134)
    c.setLineDash([]);c.translate(512,512);c.scale(1,1.42)
    c.lineWidth=3;c.strokeStyle='rgba(16,40,28,.17)';c.fillStyle='rgba(12,33,20,.15)'
    for(const r of [134,144]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
    for(let i=0;i<48;i++){
     c.rotate(Math.PI/24)
     const l=i%4===0?12:5;c.fillRect(-1.6,129-l,3.2,l)
    }
    for(const x of [-1,1])for(const y of [-1,1]){
     c.save();c.translate(x*430,y*281);c.beginPath()
     c.moveTo(0,-13);c.quadraticCurveTo(1,-2,11,0);c.quadraticCurveTo(1,2,0,13)
     c.quadraticCurveTo(-1,2,-11,0);c.quadraticCurveTo(-1,-2,0,-13);c.stroke();c.restore()
    }
    for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(0,0);c.lineTo(-16,17);c.lineTo(0,i%2?98:52);c.lineTo(16,17);c.fill()}
    c.restore()
   }
  })
  return map
 }
 const wood=grain(true),felt=grain(false)
 const floor=make(group,new T.BoxGeometry(X*2,Z*2+0.01,.16),skin(arcade?'#146850':'#287766',.96,0,{map:felt}),0,-.08,0,false);floor.rotation.x=-PI/2
 const wool=skin(0x205a51,.93)
 band(group,[[-.005,-.25],[-.005,.315],[.045,.39],[.081,.4],[.102,.34]],wool)
 const walnut=skin(arcade?0xc06e32:0xd79254,.48,.02,{map:wood}),dark=skin(0x884221,.6,.01,{map:wood}),brass=skin(0xffce79,.32,.28)
 band(group,[[.06,-.26],[.06,.36],[.07,.442],[.092,.49],[.145,.521],[.34,.521],[.38,.506],[.409,.474],[.424,.42],[.424,.1],[.412,.054]],walnut)
 band(group,[[.401,.10],[.426,.073],[.426,-.128],[.402,-.19],[.349,-.239],[.21,-.26],[.03,-.26]],dark)
 band(group,[[.19,.5214],[.214,.5214]],brass).castShadow=false
 band(group,[[.424,.022],[.427,.024],[.427,.053],[.424,.055]],brass)
 const linen=skin(0xc2b782,.86)
 band(group,[[-.22,.004],[-.202,.004]],linen).castShadow=false
 band(group,[[-.285,.004],[-.279,.004]],linen).castShadow=false
 for(let x of [-1,1])for(let z of [-1,1]){
  make(group,new T.CylinderGeometry(.084,.082,.015,28),brass,x*(X+.077),.524,z*(Z+.077),false)
  const m=make(group,new T.BoxGeometry(.1,.005,.017),dark,x*(X+.077),.533,z*(Z+.077),false);m.rotation.y=.64*x*z
  let star=make(group,new T.BoxGeometry(.103,.006,.103),linen,x*(X-.437),.006,z*(Z-.437),false)
  star.rotation.y=PI/4
 }
}
export function blob(parent,w,d,opacity=.26){
 const map=texture(96,96,(c,w)=>{let g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'#000');g.addColorStop(.47,'#0008');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,w,w)})
 let m=make(parent,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,opacity,depthWrite:false}),0,.015,0,false)
 m.rotation.x=-PI/2;return m
}
