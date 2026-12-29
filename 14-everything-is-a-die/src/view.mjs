import * as T from 'three'
import {tray,blob,make,buildPiece as object} from './tray.mjs'
import {buildPiece as ritual} from './ritual.mjs'
import {buildPiece as solid} from './solid.mjs'
import {extraPiece,extraSpec} from './additions.mjs'
import {pieces as cups} from './cups.mjs'
import {pieces as poly} from './poly.mjs'
import {bodiesFor,spec,polyIndex,face} from './cards.mjs'
import {icon} from './icons.mjs'
const pi=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const shape=({k,shade})=>k==='cup'?ritual(cups[shade]):k==='coin'?ritual(cups[3]):extraSpec[k]?extraPiece(k):k in polyIndex?solid(poly[polyIndex[k]]):object(spec[k])
export function initBoard(host,turn){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,5,-5,.01,95),proto={},shadows=[],models=[]
 let gl,persp=-.10,tilt=1.04,scale=1,ids=[],poses=[],fallback=false,request=0,wood
 try{
  const el=document.createElement('canvas'),ctx=el.getContext('webgl2',{alpha:true,antialias:true})
  if(!ctx)throw new Error('WebGL2')
  gl=new T.WebGLRenderer({canvas:el,context:ctx,antialias:true,alpha:true})
  gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
  const key=new T.DirectionalLight(0xfff2d5,2.02);key.position.set(-4.6,10,4.8);key.castShadow=true
  key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.5,far:30})
  key.shadow.bias=-.00025;key.shadow.normalBias=.035
  const rim=new T.DirectionalLight(0xd3efff,1.05);rim.position.set(4,4,-6)
  scene.add(key,rim,new T.HemisphereLight(0xfffaf1,0xfde8d6,1.67))
  const sheet=make(scene,new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:0x301c0e,opacity:.19}),0,-.268,0,false)
  sheet.rotation.x=-pi/2;tray(scene);wood=scene.getObjectByName('wood')
  host.append(el)
 }catch(e){fallback=true;host.classList.add('fallback');turn.textContent='平面视角';turn.disabled=true}
 function render(){
  if(!host.clientHeight)return
  const ratio=host.clientWidth/host.clientHeight
  if(fallback){
   const f=host.firstElementChild
   if(!f)return
   f.style.width=Math.min(94,140/ratio)*scale+'%'
   poses.forEach((p,i)=>{
    const node=f.children[i],k=ids[i].k
    node.style.left=(50+p[0]*11.1/scale)+'%';node.style.top=(50+(p[2]-p[1]*.31)*15.6/scale)+'%'
    node.style.zIndex=String(Math.round(100+p[1]*32+p[2]))
    node.style.transform='translate(-50%,-50%) scale('+Math.min(1.25,1+p[1]*.04)+')'
    node.style.opacity=Math.max(0,Math.min(1,1.5-p[1]*.17))
    node.firstChild.style.transform='rotate('+Math.round(Math.atan2(2*(p[6]*p[4]+p[3]*p[5]),1-2*(p[4]**2+p[5]**2))*-57.3)+'deg)'
    node.lastChild.textContent=p[1]<1?face(k,p).value:''
   });return
  }
  const c=Math.cos(persp),s=Math.sin(persp),u=Math.sin(tilt),v=Math.cos(tilt)
  const w=9.92*Math.abs(c)+7.28*Math.abs(s),h=(9.92*Math.abs(s)+7.28*Math.abs(c))*u+v*.93
  const d=Math.max(w/ratio,h)*1.048
  camera.top=d/2;camera.bottom=-d/2;camera.left=-d*ratio/2;camera.right=d*ratio/2
  camera.position.set(30*s*v,30*u+.15,30*c*v);camera.lookAt(0,.15,0);camera.updateProjectionMatrix()
  gl.render(scene,camera)
 }
 function later(){if(!request)request=requestAnimationFrame(()=>{request=0;render()})}
 function resize(){if(gl&&!fallback){gl.setPixelRatio(Math.min(1.7,devicePixelRatio));gl.setSize(host.clientWidth,host.clientHeight,false)}later()}
 new ResizeObserver(resize).observe(host)
 function populate(items,factor){
  ids=items;scale=factor
  if(fallback){host.innerHTML='<div class="felt">'+items.map(it=>'<div>'+icon(it.k)+'<small></small></div>').join('')+'</div>';return}
  wood.scale.set(scale,1,scale)
  models.forEach(m=>scene.remove(m));models.length=0
  for(let it of items){
   const key=it.k+it.shade
   const m=(proto[key]??=shape(it)).clone()
   scene.add(m);models.push(m)
  }
  while(shadows.length<items.length)shadows.push(blob(scene,2.39,1.92))
  shadows.forEach((m,i)=>m.visible=i<items.length)
 }
 function show(p){
  poses=p
  if(!fallback)poses.forEach((t,i)=>{
   models[i].position.fromArray(t);models[i].quaternion.fromArray(t,3).normalize()
   const sh=shadows[i];sh.position.set(t[0],.012,t[2]);sh.material.opacity=.37*clamp(1.42-1.2*t[1],0,1)
   const v=new T.Vector3(1,0,0).applyQuaternion(models[i].quaternion)
   sh.rotation.z=-Math.atan2(v.z,v.x);sh.scale.set(['cup','pencil','banana'].includes(ids[i].k)?1.48:1,.91,1)
  })
  render()
 }
 function start(custom){
  persp=-.095;tilt=1.05;turn.textContent=fallback?'平面视角':'俯视'
  if(custom){
   let list=bodiesFor(custom),factor=custom.includes('tray')?.76:1
   populate(list,factor);resize()
   const cols=Math.min(4,Math.ceil(Math.sqrt(list.length*1.25))),rows=Math.ceil(list.length/cols)
   show(list.map(({k},i)=>{
    const col=i%cols,row=Math.floor(i/cols),n=Math.min(cols,list.length-row*cols)
    const x=(col-(n-1)/2)*Math.min(2.64,8.4*factor/cols),z=(row-(rows-1)/2)*Math.min(2,5.68*factor/rows)
    const item=spec[k]
    const h=Math.max(...item.cols.map(p=>p.ball?p.ball-p.pos[1]:p.box?p.box[1]+p.rho:Math.max(...p.pts.map(t=>-t[1]))+p.rho))
    return [x,h,z,0,0,0,1]
   }))
   return
  }
  populate(bodiesFor(['cup']),1)
  resize()
  show([[-1.26,.325,-.28,0,Math.sin(.255),0,Math.cos(.255)],[1.25,.184,.30,Math.cos(.32),0,Math.sin(.32),0]])
 }
 let drag=null
 host.onpointerdown=e=>{if(fallback)return;drag={x:e.clientX,y:e.clientY,a:persp,t:tilt};host.setPointerCapture(e.pointerId)}
 host.onpointermove=e=>{if(!drag)return;persp=drag.a-(e.clientX-drag.x)*.009;tilt=clamp(drag.t+(e.clientY-drag.y)*.007,.28,pi/2-.0001);turn.textContent=tilt<1.5?'俯视':'斜看';later()}
 host.onpointerup=host.onpointercancel=host.onlostpointercapture=()=>drag=null
 turn.onclick=()=>{const top=tilt<1.5;tilt=top?pi/2-.0001:1.05;persp=top?0:-.095;turn.textContent=top?'斜看':'俯视';later()}
 let anim=null
 function stop(){
  if(!anim)return
  const {sim,done}=anim;anim=null;show(sim.last);done()
 }
 function play(sim,slow,done){
  populate(sim.ids,sim.factor)
  const f=sim.frames,ms=clamp(f.length*18,1390,2360)*(slow?2.25:1),entry={sim,done}
  anim=entry
  let began
  function tick(time){
   if(anim!==entry)return
   began??=time
   const progress=(time-began)/ms
   if(progress>=1){stop();return}
   const v=progress*(f.length-1),a=f[Math.floor(v)],b=f[Math.ceil(v)],t=v%1
   show(a.map((x,i)=>{
    const q=new T.Quaternion().fromArray(x,3).slerp(new T.Quaternion().fromArray(b[i],3),t)
    return [...x.slice(0,3).map((y,j)=>y+(b[i][j]-y)*t),...q.toArray()]
   }))
   requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 }
 start()
 return {start,stop,play}
}
