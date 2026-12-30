import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const pi=Math.PI, s=Math.sin,c=Math.cos, V=T.Vector3, abs=Math.abs
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const hull=(pts,rho=.018,density=1)=>({pts,rho,density})
const orb=(pos,ball,density=1)=>({pos,ball,density})
const circ=(x,y,z,r,d=r,n=12)=>seq(n,i=>[x+r*c(i*2*pi/n),y,z+d*s(i*2*pi/n)])
const prism=(v,depth,axis)=>[-depth,depth].flatMap(h=>v.map(([x,y])=>axis==='y'?[x,h,y]:axis==='x'?[h,x,y]:[x,y,h]))
const magnetSegment=(lo,hi)=>[lo,hi].flatMap(a=>[.325,.705].map(r=>[r*c(a),-.035-r*s(a)]))
const halfRod=seq(15,i=>[.113-.282*s(i*pi/14),.282*c(i*pi/14)])
const boneSections=[[-.71,.17,.17,.02],[-.61,.30,.33,.01],[-.42,.34,.355,-.025],[-.17,.255,.296,-.022],[.10,.253,.30,.01],[.39,.335,.39,.04],[.58,.328,.35,.03],[.72,.217,.228,.025]]
const boneRing=([x,h,d,y])=>seq(16,i=>{
 const a=i*pi/8,p=t=>Math.sign(t)*abs(t)**.67
 return [x,y+h*p(c(a)),d*p(s(a))]
})
const halfTone=(_,y)=>y>.67?0:y<-.67?1:2
export const extraSpec={
 pig:{name:'小猪',color:'#f77f97',cols:[
  hull([...circ(0,-.359,-.048,.34,.495),...circ(0,-.06,-.048,.484,.66),...circ(0,.22,-.074,.398,.538),...circ(0,.36,-.12,.232,.316)],.049,1.02),
  orb([0,.077,.367],.437,.77),
  hull([-.085,.112].flatMap(y=>circ(0,y,.80,.207,.114)),.027,.76),
  ...[-1,1].flatMap(k=>[-.36,.30].map(z=>hull([-.538,-.309].flatMap(y=>circ(k*.254,y,z,.122,.133,7)),.028,1.17))),
  ...[-1,1].map(k=>hull([[.17*k,.39,.28],[.40*k,.30,.28],[.30*k,.56,.337],[.27*k,.43,.557]],.045,.76))
 ],names:['四脚着地','侧躺','四脚朝天','坐起','拱鼻'],pts:[3,1,4,5,8],
 classify:(x,y,z,m)=>abs(y)===m?(y>0?0:2):abs(z)===m?(z>0?3:4):1},
 magnet:{name:'磁铁',color:'#d43e39',cols:[
  ...seq(8,i=>hull(prism(magnetSegment(i*pi/8,(i+1)*pi/8),.139,'y'),.029,1.9)),
  ...[-1,1].map(k=>hull(prism([[.325*k,-.04],[.705*k,-.04],[.325*k,.731],[.705*k,.731]],.139,'y'),.029,1.9))
 ],names:['平放','立边'],pts:[1,3],classify:(_,y)=>abs(y)>.7?0:1},
 ball:{name:'橡胶球',color:'#f57620',cols:[orb([0,0,0],.547,.76)],names:['落定'],pts:[1],classify:()=>0},
 sponge:{name:'大海绵',color:'#f8c645',cols:[{box:[.788,.223,.485],rho:.093,density:.38}],
 names:['黄面','绿面','侧立'],pts:[1,2,3],classify:halfTone},
 wedge:{name:'木楔',color:'#ce7950',cols:[
   hull(prism([[-.815,-.306],[.744,-.306],[.744,.433],[-.815,-.249]],.432,'z'),.036,.91)
 ],names:['斜面朝上','底面朝上','侧立','端立'],pts:[1,2,3,5],
 classify:(x,y,z,m)=>abs(y)===m?(y>0?0:1):abs(z)===m?2:3},
 stick:{name:'掷柶木棒',color:'#af612b',cols:[hull(prism(halfRod,.822,'x'),.026,.80)],
 names:['平面','弧面'],pts:[1,0],classify:(_,y)=>y>=0?0:1},
 bone:{name:'羊拐骨',color:'#dfc091',cols:[
   ...[[0,1,2],[2,3,4,5],[5,6,7]].map(ix=>hull(ix.flatMap(j=>boneRing(boneSections[j])),.015,1.28))
 ],names:['一纹','二纹','三纹','四纹','端立'],pts:[1,2,3,4,7],
 classify:(x,y,z,m)=>abs(y)===m?(y>0?0:1):abs(z)===m?(z>0?2:3):4},
 top:{name:'陀螺',color:'#1ba6a0',cols:[
  hull([...circ(0,-.575,0,.069),...circ(0,-.337,0,.334),...circ(0,.029,0,.637,.637,20),...circ(0,.189,0,.599,.599,20),...circ(0,.30,0,.395)],.026,1.06),
  hull([...circ(0,.294,0,.116),...circ(0,.676,0,.129)],.025,.81),
  orb([0,-.612,0],.076,1.9)
 ],names:['柄朝上','横倒','倒立'],pts:[4,1,6],classify:(_,y)=>y>.75?0:y<-.75?2:1}
}
for(const [kind,p] of Object.entries(extraSpec)){
 p.kind=kind
 p.radius=Math.max(...p.cols.map(a=>a.ball?Math.hypot(...a.pos)+a.ball:a.box?Math.hypot(...a.box)+a.rho:Math.max(...a.pts.map(pt=>Math.hypot(...pt)))+a.rho))
}

// Small procedural models. All parts using the same paint are batched for rendering.
const paint=(color,roughness=.4,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness})
function mesh(g,m,geo,x=0,y=0,z=0){
 const b=new T.Mesh(geo,m);b.position.set(x,y,z);g.add(b);return b
}
function oval(g,m,x,y,z,w,h=w,d=w){
 const b=mesh(g,m,new T.SphereGeometry(1,w>.4?28:16,w>.4?22:10),x,y,z);b.scale.set(w,h,d);return b
}
function box(g,m,x,y,z,w,h,d,r=.025){
 return mesh(g,m,new RoundedBoxGeometry(w,h,d,3,r),x,y,z)
}
function line(g,m,arr,r){
 const curve=new T.CatmullRomCurve3(arr.map(v=>new V(...v)))
 return mesh(g,m,new T.TubeGeometry(curve,Math.max(8,arr.length*2),r,7,false))
}
function plate(g,m,v,depth,bevel=.015){
 const sh=new T.Shape(v.map(p=>new T.Vector2(...p)))
 sh.closePath()
 const d=Math.max(.001,depth-2*bevel)
 return mesh(g,m,new T.ExtrudeGeometry(sh,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3}).translate(0,0,-d/2))
}
function lathe(g,m,profile){
 return mesh(g,m,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48))
}
function pig(g){
 const pink=paint(0xff92a5,.36),peach=paint(0xffb3b6),red=paint(0xf75579),dark=paint(0x3a1c2b,.18),cherry=paint(0xb72d54)
 oval(g,pink,0,-.028,-.086,.526,.452,.733)
 oval(g,pink,0,.078,.361,.47,.454,.477)
 oval(g,peach,0,.009,.793,.265,.175,.142)
 oval(g,red,0,.009,.829,.228,.142,.123)
 const white=paint(0xfff9dd)
 for(const k of [-1,1]){
   for(const z of [-.36,.30]){
    oval(g,pink,k*.254,-.375,z,.165,.186,.166)
    box(g,cherry,k*.254,-.514,z,.249,.107,.248,.046)
   }
   oval(g,cherry,.093*k,.021,.938,.036,.059,.016)
   oval(g,dark,.225*k,.192,.757,.048,.061,.036)
   oval(g,white,.220*k,.214,.788,.014)
   oval(g,red,.322*k,.068,.708,.073,.029,.031).rotation.y=.72*k
   const ear=oval(g,pink,.306*k,.426,.357,.144,.222,.093)
   ear.rotation.z=-k*.49;ear.rotation.x=.29
   const inset=oval(g,red,.307*k,.453,.428,.088,.142,.035)
   inset.rotation.z=-k*.49;inset.rotation.x=.29
 }
 line(g,pink,seq(17,i=>[.086*s(i*.57),.13+.085*c(i*.57),-.674-i*.016]),.031)
}
function magnet(g){
 const metal=paint(0xe5f1ff,.24,.42)
 for(const k of [-1,1]){
  const m=paint(k===1?0xe53632:0x2373dc,.28,.11)
  const sh=[...seq(21,i=>[k*.704*c(i*pi/40),-.035-.704*s(i*pi/40)]),
    ...seq(21,i=>[k*.329*c((20-i)*pi/40),-.035-.329*s((20-i)*pi/40)]),
    [k*.329,.487],[k*.704,.487]]
  let p=plate(g,m,sh,.336,.026);p.rotation.x=pi/2;p.position.set(k*.003,0,0)
  box(g,metal,k*.52,0,.631,.429,.337,.253,.026)
  for(const j of [-1,1]){
    box(g,metal,k*.52,j*.17,.167,.229,.01,.054,.004)
    if(k>0)box(g,metal,k*.52,j*.17,.167,.054,.01,.222,.004)
  }
 }
}
function ball(g){
 const orange=paint(0xff7516,.32),cream=paint(0xffeab1,.31),red=paint(0xb72e2d,.36)
 oval(g,orange,0,0,0,.547)
 const stripe=(m,lo,hi,yaw)=>mesh(g,m,new T.SphereGeometry(.55,48,10,0,2*pi,lo,hi-lo)).rotation.z=yaw
 for(const d of [-1,1]){
   stripe(cream,pi/2+d*.41-.088,pi/2+d*.41+.088,.39)
   stripe(red,pi/2+d*.56-.023,pi/2+d*.56+.023,.39)
 }
 const crown=mesh(g,red,new T.TorusGeometry(.546,.009,7,48));crown.rotation.x=pi/2;crown.rotation.y=-.39
}
function sponge(g){
 const yellow=paint(0xffd53b,.89),teal=paint(0x218979,.96),dark=paint(0xd88913,.94),rim=paint(0xffec82,.9),mint=paint(0x51ad86,.97)
 box(g,yellow,0,.051,0,1.762,.53,1.156,.103)
 box(g,teal,0,-.23,0,1.762,.171,1.156,.057)
 let i=0
 for(const [x,z,r] of [[-.64,-.29,.097],[-.62,.02,.059],[-.48,.29,.104],[-.34,-.13,.065],[-.13,-.32,.074],[-.08,.093,.108],[.18,.339,.052],[.21,-.105,.079],[.467,-.33,.111],[.507,.015,.045],[.628,.234,.092],[.691,-.133,.056],[-.21,.311,.036]]){
   oval(g,rim,x,.317,z,r,r*.04,r*.87)
   oval(g,dark,x-.008,.322,z-.009,r*.87,r*.05,r*.70)
   oval(g,mint,x,-.317,z,.047,.007,.019).rotation.y=(i++%3)*.68
 }
 for(const k of [-1,1]){
  for(let j=0;j<6;j++)oval(g,dark,(j-2.5)*.248,.046+.091*s(4*j),k*.577,.05+.019*c(j),.045,.008)
  for(let j=0;j<3;j++)oval(g,dark,k*.878,.048+.096*c(3*j),(j-1)*.285,.009,.047,.065)
 }
}
function wedge(g){
 const wood=paint(0xe7a652,.58),deep=paint(0xa25429,.60),red=paint(0xef4b21,.65),ivory=paint(0xffebac)
 plate(g,wood,[[-.815,-.306],[.744,-.306],[.744,.433],[-.815,-.249]],.935,.036)
 const tilt=Math.atan(.682/1.559)
 for(const i of [-1,0,1]){
   let x=.24+i*.226
   box(g,i===0?ivory:red,x,.145+x*.437,.0,.145,.025,.916,.011).rotation.z=tilt
 }
 for(const k of [-1,1]){
  for(let j=0;j<3;j++){
    const x0=-.64+.29*j
    line(g,deep,seq(7,i=>[x0+(.674-x0)*i/6,-.238+j*.075+i*(.012+j*.017)+.014*s(i*1.44+j),k*.468]),.011)
  }
  box(g,deep,.78,.037,k*.236,.012,.551,.08,.005)
 }
}
function stick(g){
 const amber=paint(0xe7ab5a,.5),mark=paint(0x8f3020,.5),rim=paint(0xfbd98b,.4)
 const sh=halfRod.map(([y,z])=>[-z,y])
 let p=plate(g,amber,sh,1.696,.026);p.rotation.y=pi/2
 for(const k of [-1,1]){
  for(const j of [-1,1])box(g,mark,.375*k,.141,0,.38,.01,.058,.004).rotation.y=j*pi/4
  const band=plate(g,mark,sh,.076,.029);band.rotation.y=pi/2;band.position.x=.664*k
  const end=plate(g,rim,sh,.025,.009);end.rotation.y=pi/2;end.position.x=.838*k
 }
}
function bone(g){
 const ivory=paint(0xffe5af,.5),ink=paint(0x994822,.47),inset=paint(0xedb86c,.55)
 const rows=[[-.742,.001,.001,0],...boneSections,[.746,.001,.001,.02]].map(boneRing)
 const vertices=rows.flat().flat(),idx=[]
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<16;j++){
  const a=i*16+j,b=i*16+(j+1)%16
  idx.push(a,b,a+16,b,b+16,a+16)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(idx);geo.computeVertexNormals()
 mesh(g,ivory,geo)
 for(const k of [-1,1]){
  oval(g,inset,k*.735,.014,0,.014,.111,.11)
  for(const x of k>0?[0]:[-.094,.094])
   oval(g,ink,x,k*.254+.116*x,0,.054,.013,.069)
  for(const x of k>0?[-.135,0,.135]:[-.16,-.054,.054,.16]){
   const z=abs(x)>.1&&x>0?.32:.301
   oval(g,ink,x,.01,k*z,.037,.104,.012).rotation.x=-k*.07
  }
 }
}
function top(g){
 const cyan=paint(0x15b6b3,.28),red=paint(0xe8382c,.34),gold=paint(0xffbd2e,.3),cream=paint(0xffecb5,.36),steel=paint(0xc3d0da,.22,.43)
 lathe(g,cyan,[[0,-.61],[.071,-.60],[.353,-.354],[.57,-.13],[.646,-.052],[.654,-.005],[0,-.005]])
 lathe(g,red,[[0,-.006],[.654,-.006],[.658,.064],[.64,.134],[.595,.201],[.512,.26],[.391,.312],[.305,.341],[0,.341]])
 lathe(g,gold,[[0,.312],[.195,.321],[.169,.38],[.12,.431],[.125,.57],[.161,.608],[.159,.675],[.117,.712],[0,.712]])
 oval(g,steel,0,-.605,0,.081)
 for(const [m,h,r,t] of [[cream,-.211,.488,.025],[gold,-.035,.65,.021],[cream,.093,.654,.019],[gold,.218,.575,.019],[cream,.295,.434,.019],[red,.527,.124,.015]]){
  mesh(g,m,new T.TorusGeometry(r,t,8,48),0,h,0).rotation.x=pi/2
 }
}
export function extraPiece(kind){
 const tmp=new T.Group(),g=new T.Group()
 ;({pig,magnet,ball,sponge,wedge,stick,bone,top})[kind](tmp)
 const paints=new Map()
 for(const m of tmp.children){
  m.updateMatrix()
  let geo=m.geometry
  if(geo.index){const src=geo;geo=geo.toNonIndexed();src.dispose()}
  geo.applyMatrix4(m.matrix);geo.deleteAttribute('uv')
  if(!paints.has(m.material))paints.set(m.material,[])
  paints.get(m.material).push(geo)
 }
 for(const [mat,list] of paints){
  const geom=list.length===1?list[0]:mergeGeometries(list,false)
  if(list.length>1)list.forEach(geo=>geo.dispose())
  const m=mesh(g,mat,geom);m.castShadow=true;m.receiveShadow=true
 }
 g.name=kind
 return g
}
