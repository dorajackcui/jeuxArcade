import * as T from 'three'
import {ritualMesh} from '../geometry/ritual-extras.mjs'
import {blob,make,buildPiece as object} from '../geometry/tray.mjs'
import {buildPiece as ritual} from '../geometry/ritual.mjs'
import {buildPiece as solid} from '../geometry/solid.mjs'
import {extraPiece,extraSpec} from '../geometry/additions.mjs'
import {arcadePiece,custom} from '../geometry/arcade.mjs'
import {pieces as cups} from '../geometry/cups.mjs'
import {pieces as poly} from '../geometry/poly.mjs'
import {spec,polyIndex,bodiesFor} from '../geometry/cards.mjs'
import {lookup} from '../model/catalogue.mjs'
import {X,Z} from '../geometry/objects.mjs'
import {cloth,cueArt} from './felt.mjs'
import {hue,toy,fmt,tip} from './ui.mjs'
const shape=({k,shade})=>custom[k]?arcadePiece(k):k==='slip'||k==='plate'?ritualMesh(k):k==='cup'?ritual(cups[shade%3]):k==='coin'?ritual(cups[3]):extraSpec[k]?extraPiece(k):k in polyIndex?solid(poly[polyIndex[k]]):object(spec[k])
const clip=(a,x,b)=>Math.max(a,Math.min(x,b))
const TAU=Math.PI*2
function actor(obj,id){
 const g=shape(obj),h=hue(lookup(id))
 if(h){
  const mats=new Map()
  g.traverse(m=>{
   if(!m.isMesh||!m.material?.color)return
   const old=m.material
   if(!mats.has(old)){
    const n=old.clone()
    const hsl=n.color.getHSL({})
    if(hsl.s>.18)n.color.offsetHSL(h/360,0,.025)
    else if(hsl.l>.65)n.color.setHSL(h/360,.39,.72)
    mats.set(old,n)
   }
   m.material=mats.get(old)
  })
 }
 return g
}
function stage(items,factor){
 const ids=bodiesFor(items.map(k=>lookup(k).shape)),n=items.length
 const coords=[[],[[0,.15]],[[-1.48,-.28],[1.46,.44]],[[0,-1.17],[-1.5,1.23],[1.5,1.23]],
  [[-1.46,-1.07],[1.47,-1.15],[-1.42,1.29],[1.55,1.18]],
  [[-2.44,-.85],[.05,-1.12],[2.45,-.85],[-1.27,1.31],[1.28,1.31]],
  [[-2.5,-.93],[.05,-1.08],[2.55,-.9],[-2.5,1.27],[.02,1.16],[2.5,1.21]]]
 if(n>6){
  const cols=4,rows=Math.ceil(n/cols)
  coords[n]=Array.from({length:n},(_,i)=>[(i%cols-(Math.min(n-Math.floor(i/cols)*cols,cols)-1)/2)*7.93/cols,(Math.floor(i/cols)-(rows-1)/2)*5.5/rows+.22])
 }
 const count={},scale=[]
 const last=ids.map(({k,owner})=>{
  const obj=spec[k],b=ids.filter(r=>r.owner===owner).length,j=count[owner]||0
  count[owner]=j+1
  let [x,z]=coords[n][owner]
  const basic=!['banana','pencil','paste','slip','wedge','boom','magnet','pin','cell','star'].includes(k)
  const size=(b===1?(basic?1.10:.88):b===4?.7:.72)*factor*(n<=2?1.23:n>6?.79:1)
  scale.push(size)
  if(b===4)z+=(j-1.5)*.4
  if(b===2){if(k==='cup')z+=j?.42:-.42;else x+=j?.53:-.53}
  const up=new T.Vector3(0,1,0)
  const faces=[[-1,0,0],[0,0,-1],[0,1,0],[0,-1,0],[0,0,1],[1,0,0]]
  const v=k==='d4'?obj.vs[(owner+2)%4].clone().normalize():k==='d6'?new T.Vector3(...faces[owner%6]):k==='cup'&&j?new T.Vector3(0,-1,0):up
  const q=new T.Quaternion().setFromAxisAngle(up,[.36,-.39,.27,-.24,.36,-.32][owner%6]).multiply(new T.Quaternion().setFromUnitVectors(v,up))
  const tmp=new T.Vector3()
  const h=Math.max(...obj.cols.map(p=>p.ball?p.ball-tmp.fromArray(p.pos).applyQuaternion(q).y:p.box?p.box[1]+p.rho:Math.max(...p.pts.map(a=>-tmp.fromArray(a).applyQuaternion(q).y))+p.rho))
  return [x*factor,h*size,z*factor,...q.toArray()]
 })
 return {ids,last,scale,factor}
}
export function board(host,events){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,5,-5,.01,100)
 const proto={},models=[],shadows=[]
 const layer=(tag,name)=>{const m=document.createElement(tag);m.className=name;host.appendChild(m);return m}
 const bed=layer('canvas','cloth'),rail=layer('canvas','cue-line'),canvas=layer('canvas','models')
 const flat=layer('div','flat-board'),tagBox=layer('div','table-labels')
 const bc=bed.getContext('2d'),rc=rail.getContext('2d')
 let gl=null,display=[],poses=[],scales=[],names=[],table='felt',aim=null,result=null,staging=true
 let w=0,h=0,t=.86,cos=.5,px=64,f=1,ratio=1,raf=0,interrupt=null,lastMat=''
 try{
  const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!ctx)throw Error('WebGL2 unavailable')
  gl=new T.WebGLRenderer({canvas,context:ctx,antialias:true,alpha:true})
  gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
  const key=new T.DirectionalLight(0xfff4d5,2.14)
  key.position.set(-4.9,10,4.2);key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  Object.assign(key.shadow.camera,{left:-6.8,right:6.8,top:6.8,bottom:-6.8,near:.5,far:30})
  key.shadow.bias=-.00028;key.shadow.normalBias=.025
  const rim=new T.DirectionalLight(0xc5eaff,1.34);rim.position.set(4,4,-6)
  scene.add(key,rim,new T.HemisphereLight(0xfff9f0,0xbde4ff,1.54))
  const floor=make(scene,new T.PlaneGeometry(16,12),new T.ShadowMaterial({color:0x041438,opacity:.4}),0,.002,0,false)
  floor.rotation.x=-Math.PI/2
  canvas.addEventListener('webglcontextlost',e=>{
   e.preventDefault();gl=null;host.classList.add('flat');load(display,names,scales);render()
  })
 }catch(e){gl=null;host.classList.add('flat')}
 function size(){return {w,h,t,px,f}}
 function resize(){
  if(!host.clientWidth||!host.clientHeight)return
  w=host.clientWidth;h=host.clientHeight
  ratio=Math.min(1.75,devicePixelRatio||1)
  t=clip(.735,h/w*10.03/7.55,.942);cos=Math.sqrt(1-t*t)
  px=Math.min(w/10.03,h/(7.55*t))
  for(const c of [bed,rail]){
   c.width=Math.round(w*ratio);c.height=Math.round(h*ratio)
   c.getContext('2d').setTransform(ratio,0,0,ratio,0,0)
  }
  if(gl){
   gl.setPixelRatio(ratio);gl.setSize(w,h,false)
   camera.position.set(0,t*25,cos*25);camera.lookAt(0,0,0)
   Object.assign(camera,{left:-w/(2*px),right:w/(2*px),top:h/(2*px),bottom:-h/(2*px)})
   camera.updateProjectionMatrix()
  }
  lastMat='';render()
 }
 const project=(x,y,z)=>[w/2+x*px,h/2+(z*t-y*cos)*px]
 const locate=i=>project(...poses[i])
 function load(ids,items,ss=[]){
  display=ids;names=items;scales=ss
  if(!gl){
   flat.innerHTML=ids.map(({k,owner})=>`<div style="--h:${hue(lookup(names[owner]))}deg">${toy(k,true)}</div>`).join('');return
  }
  models.forEach(m=>scene.remove(m));models.length=0
  for(const [i,it] of ids.entries()){
   const key=names[it.owner]+'-'+it.shade%3
   const m=(proto[key]??=actor(it,names[it.owner])).clone()
   m.scale.multiplyScalar(ss[i]??1)
   scene.add(m);models.push(m)
  }
  while(shadows.length<ids.length)shadows.push(blob(scene,2.25,2.05))
  shadows.forEach((m,i)=>m.visible=i<ids.length)
 }
 function labelRows(){
  if(!tagBox.children.length)return
  const pinned=[]
  for(const [i,el] of Array.from(tagBox.children).entries()){
   const body=display.findIndex(o=>o.owner===i)
   if(body<0||!poses[body])continue
   const [a,b]=locate(body),W=el.offsetWidth/2+1,H=el.offsetHeight/2+1
   let best,cost=Infinity
   for(const sign of [1,-1])for(let j=0;j<10;j++){
    const ang=(j%2?1:-1)*Math.ceil(j/2)*.36
    const m=px*(staging?.95:.77)
    const x=clip(W,a+m*Math.sin(ang),w-W)
    const y=clip(H,b+sign*m*Math.cos(ang),h-H)
    const clash=pinned.filter(([u,v])=>Math.abs(x-u)<W*2+4&&Math.abs(y-v)<H*2+4).length
    const occludes=poses.some((p,j)=>j!==body&&Math.hypot(locate(j)[0]-x,locate(j)[1]-y)<.54*px)
    const c=clash*100+Number(occludes)*15+Math.abs(ang)+(sign===1?0:.9)+Math.abs(x-a)/px
    if(c<cost){best=[x,y];cost=c}
   }
   el.style.left=best[0]+'px';el.style.top=best[1]+'px';pinned.push(best)
  }
 }
 function tag(){
  tagBox.innerHTML=names.map((k,i)=>{
   const r=result?.rows[i],sel=aim&&display[aim.body]?.owner===i
   return `<button data-marker="${i}" class="ball-tag ${staging?'at-rest':''} ${sel?'on':''} ${r?.hit?'linked':''}" ${tip(k,r?.d.uid)} aria-label="${lookup(k).title}${r?' '+r.score+' 分':''}"><b>${i+1}</b>${r?'<span>'+fmt(r.score)+'</span>':''}</button>`
  }).join('')
  labelRows()
 }
 function drawAim(){
  if(!aim||!poses[aim.body])return cueArt(rc,size())
  const [x,y,z]=poses[aim.body],u=Math.cos(aim.angle),v=Math.sin(aim.angle)
  const a=locate(aim.body)
  const len=Math.min((X*f-Math.sign(u)*x)/Math.max(.00001,Math.abs(u)),(Z*f-Math.sign(v)*z)/Math.max(.00001,Math.abs(v)))
  const dest=project(x+u*len,y,z+v*len)
  cueArt(rc,size(),a,dest,aim.target!=null?locate(aim.target):null)
 }
 function render(){
  if(!w||!h)return
  if(lastMat!==table+f){cloth(bc,size(),table);lastMat=table+f}
  if(gl){
   for(const [i,p] of poses.entries()){
    const m=models[i]
    if(!m)continue
    m.position.fromArray(p);m.quaternion.fromArray(p,3).normalize()
    const sh=shadows[i];sh.position.set(p[0],.012,p[2]);sh.material.opacity=.31*clip(0,1.7-1.27*p[1],1)
   }
   gl.render(scene,camera)
  }else{
   for(const [i,p] of poses.entries()){
    const el=flat.children[i];if(!el)continue
    const [x,y]=locate(i),o=display[i]
    el.style.width=px*1.51*(scales[i]||1)*(o.k==='cup'||o.k==='pig'||o.k==='stick'?.69:1)+'px'
    el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${Math.round(p[4]*200)}deg)`
    el.style.zIndex=Math.floor(y)+1
   }
  }
  drawAim();labelRows()
 }
 function show(b,items,env,r,a){
  table=env;f=b.factor;result=r;aim=a;staging=!r
  load(b.ids,items,b.scale);poses=b.last
  if(!w)resize()
  tag();render()
 }
 function target(p){
  const rect=host.getBoundingClientRect(),x=p.clientX-rect.left,y=p.clientY-rect.top
  const m=p.target.closest('[data-marker]')
  let hit=m?display.findIndex(d=>d.owner===+m.dataset.marker):-1
  if(hit<0){
   let nearest=.81*px
   poses.forEach((pos,i)=>{
    const [a,b]=locate(i),q=Math.hypot(a-x,b-y)
    if(q<nearest){hit=i;nearest=q}
   })
  }
  const pt=[(x-w/2)/px,(y-h/2)/(t*px)]
  return {hit,pt}
 }
 host.addEventListener('click',e=>{if(!interrupt){const {hit,pt}=target(e);events.click(hit,pt,e)}})
 host.addEventListener('pointermove',e=>{
  if(interrupt)return
  const {hit,pt}=target(e)
  host.classList.toggle('over',hit>=0)
  if(aim&&events.move)events.move(hit,pt,e)
 })
 function stop(){
  cancelAnimationFrame(raf);if(interrupt){const r=interrupt;interrupt=null;r()}
 }
 async function animate(sim,items,env,speed=1){
  stop()
  aim=null;result=null;staging=false;table=env;f=sim.factor
  tagBox.innerHTML='';load(sim.ids,items);poses=sim.frames[0]
  if(!w)resize()
  if(!speed||!sim.frames.length)return
  return new Promise(resolve=>{
   const end=sim.frames.length-1,start=performance.now()
   const duration=clip(430,sim.steps*5.7,1550)/speed
   interrupt=resolve
   const tick=time=>{
    const fraction=clip(0,(time-start)/duration,1)
    const v=end*fraction**1.15,i=Math.floor(v),a=sim.frames[i],b=sim.frames[Math.min(i+1,end)]
    const dt=v-i
    poses=a.map((p,j)=>{
     const r=new T.Quaternion().fromArray(p,3).slerp(new T.Quaternion().fromArray(b[j],3),dt)
     return [0,1,2].map(k=>p[k]+(b[j][k]-p[k])*dt).concat(r.toArray())
    })
    render()
    if(fraction<1)raf=requestAnimationFrame(tick)
    else{interrupt=null;resolve()}
   }
   raf=requestAnimationFrame(tick)
  })
 }
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host)
 document.fonts?.ready.then(()=>{lastMat='';render()})
 return {stage(items,env){show(stage(items,env==='small'?.84:1),items,env,null,null)},show,animate,resize,stop,gl:()=>!!gl,
  aim(a){const change=aim?.body!==a?.body;aim=a;if(change)tag();drawAim()}}
}

