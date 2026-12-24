import * as T from 'three';
import {box,line,text,dot,at,printPlate,pi,ink,milk,red,slab} from './ink.js';
import {travel} from './travel.js';

function fibre(){
  const tile=document.createElement('canvas');
  tile.width=tile.height=160;
  const ctx=tile.getContext('2d'), data=ctx.createImageData(160,160);
  for(let i=0;i<data.data.length;i+=4) {
    const k=255-Math.random()*132;data.data.set([k,k,k,255],i);
  }
  ctx.putImageData(data,0,0);
  document.body.style.setProperty('--fiber','url('+tile.toDataURL()+')');
}

function softShadow(width,depth,blur,alpha){
  const c=document.createElement('canvas');
  c.width=768;c.height=512;
  const ctx=c.getContext('2d');
  ctx.filter='blur('+blur+'px)';
  ctx.fillStyle='#38210b';
  ctx.fillRect((c.width-width)*.5,(c.height-depth)*.5,width,depth);
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;
  const mat=new T.MeshBasicMaterial({map,transparent:true,opacity:alpha,depthWrite:false});
  const obj=new T.Mesh(new T.PlaneGeometry(360*768/width,512/depth),mat);
  obj.rotation.x=-Math.PI/2;
  obj.position.y=-96.12;
  return obj;
}
function floor(scene){
  const broad=softShadow(454,205,52,.23);
  const close=softShadow(606,270,24,.39);
  const lines=Array.from({length:9},()=>softShadow(695,55,23,.56));
  const sheet=softShadow(608,47,47,.39);
  const smudges=lines.map(()=>sheet.clone());
  scene.add(broad,close,...lines,...smudges);
  return (depth,apart,solo)=>{
    const z=depth*(1-apart);
    broad.scale.y=z+69; broad.position.set(13,-96.24,-16);
    close.scale.y=z+16; close.position.set(2,-96.2,-2);
    broad.material.opacity=.225*(1-apart);
    close.material.opacity=.39*(1-apart);
    lines.forEach((m,i)=>{
      m.visible=smudges[i].visible=!solo||i===4;
      m.position.z=smudges[i].position.z=(4-i)*depth/8;
      m.scale.y=3.5;
      smudges[i].scale.y=12;
      smudges[i].material.opacity=.33*apart;
    });
  };
}

export function receipt(n){
  return printPlate(()=>{
    box(0,0,580,340,0,milk);
    for(let x of [16,564])for(let y=17;y<340;y+=24)dot(x,y,6,'#b78a57');
    box(35,14,510,264,4,null,ink,2);
    text('WINDOW SEAT',201,54,32,ink,slab,900,3);
    text('№ '+String(n).padStart(4,'0'),467,54,24,ink,slab,700,1);
    line('M49 86H531 M49 188H531',ink,2);
    text('82 APPLICATIONS',290,141,38,ink,slab);
    at(289,226,-.03,()=>{
      box(-188,-30,376,60,4,null,red,5);
      text('WAITLISTED',0,1,33,red,slab,900,1);
    });
  },2,580,340);
}
export function studio(canvas,{film=false}={}){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  const camera=new T.PerspectiveCamera(18,1,.35,2700);
  const scene=new T.Scene();
  const sun=new T.DirectionalLight(0xfff3df,2.23);
  sun.position.set(-85,130,763);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-226,right:226,top:223,bottom:-223,near:100,far:1500});
  const shadowSize=film?2048:1280;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  sun.shadow.bias=-.0002;sun.shadow.normalBias=.21;sun.shadow.radius=10;
  scene.add(sun,new T.AmbientLight(0xfffbfa,2.06));
  const reflected=new T.DirectionalLight(0xfff4da,1.29);
  reflected.position.set(280,150,-320);
  scene.add(reflected);
  fibre();
  const shadows=floor(scene);
  // Feed the receipt up through a slot just behind the cover.
  const clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),-94)];
  renderer.localClippingEnabled=true;
  const paper=new T.MeshStandardMaterial({clippingPlanes,color:0xedce9a});
  const print=new T.MeshStandardMaterial({clippingPlanes});
  const card=new T.Mesh(new T.BoxGeometry(116,68,.75),[paper,paper,paper,paper,print,paper]);
  card.visible=false;
  scene.add(card);
  function issue(number) {
    print.map?.dispose();
    print.map=new T.CanvasTexture(receipt(number));print.map.colorSpace=T.SRGBColorSpace;
    print.needsUpdate=true;
  }
  let w,h,frame;
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;frame=document.querySelector('#safe').getBoundingClientRect();
    const pixelRatio=film?Math.min(2,window.devicePixelRatio*1.32,3200/Math.max(w,h)):
      Math.min(2,Math.max(1.14,window.devicePixelRatio),Math.sqrt(2090000/(w*h)));
    if(renderer.getPixelRatio()!==pixelRatio)renderer.setPixelRatio(pixelRatio);
    if(canvas.width!==Math.floor(w*pixelRatio)||canvas.height!==Math.floor(h*pixelRatio))renderer.setSize(w,h,false);
  }
  resize();

  function render({yaw=0,pitch=0,zoom=1,depth=368,apart=0,lift=0,trip=null,solo=false},dirty) {
    renderer.setScissorTest(false);
    shadows(depth,apart,solo);
    card.visible=lift>0;
    card.position.set(0,59+lift*66,depth/2-4.3);
    // Fit the projection of the actual corners. This keeps the book centered
    // even with a long perspective lens, a folded spine or a portrait screen.
    const u=Math.min(1,Math.abs(yaw)*2+pitch);
    const D=depth/2+445+u*(2-u)*355, sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
    camera.position.set(D*cp*sy,D*sp,D*cp*cy);
    camera.lookAt(0,0,0);
    let left=Infinity,right=-Infinity,top=-Infinity,bottom=Infinity;
    function project(x,y,z){
      const r=x*sy+z*cy, k=D/(D-r*cp-y*sp);
      const u=(x*cy-z*sy)*k,v=(y*cp-r*sp)*k;
      left=Math.min(left,u);right=Math.max(right,u);
      top=Math.max(top,v); bottom=Math.min(bottom,v);
    }
    for(let i of [-1,1])for(let j of [-1,1])for(let k of [-1,1]) project(180*i,96*j,(depth*.5+1.5)*k);
    if(lift>0) for(let i of [-1,1])project(58*i,94+lift*66,card.position.z);
    const scale=zoom*Math.min(frame.width/(right-left),frame.height/(top-bottom));
    camera.fov=360/pi*Math.atan(h/(2*D*scale));
    camera.setViewOffset(w,h,scale*(left+right)/2,h/2-(frame.y+frame.height/2)-scale*(top+bottom)/2,w,h);
    if(trip!==null){
      // Move the eye itself through all eight holes. No sheet is hidden,
      // scaled or faded during this shot. The mat stays outside the crop.
      const [z,x,y,field]=travel(trip);
      const fh=Math.min(frame.height,frame.width/1.875);
      const fw=fh*1.875;
      const left=(w-fw)/2,top=frame.y+(frame.height-fh)/2;
      renderer.clear();
      renderer.setScissor(left,h-top-fh,fw,fh);
      renderer.setScissorTest(true);
      camera.position.set(x,y,z);
      camera.lookAt(0,0,-184);
      camera.fov=360/pi*Math.atan(field*h/(2*fw));
      camera.setViewOffset(w,h,0,h/2-top-fh/2,w,h);
    }
    renderer.shadowMap.needsUpdate=dirty;
    renderer.render(scene,camera);
  }
  return {scene,render,resize,issue};
}
