import {inn} from './inn.js';
import * as T from 'three';
import {Batch} from './geometry.js';
import * as shader from './paint.js';
import {hull} from './hull.js';
import {town} from './town.js';
import {swifts} from './swifts.js';
import {walker,footprint} from './walker.js';
import {horizon} from './horizon.js';
import {meadow,level} from './meadow.js';
import {foundry,machinery,chimneys,seeds,fireflies} from './works.js';

import * as paper from './lantern.js';
import {mist,wharf} from './mist.js';
import {rim} from './rim.js';
import {prairie,ground} from './prairie.js';
import {hayVS} from './air.js';

export const grassViews=[
  [1.6,7.65,0,31,4.5,48],
  [2.28,6.89,0,24,23,51.2],
  [0,3.6,2.1,16,3,20],
  [.3,11.78,1,33,20,23.1],
  [-1,8,.44,-138,4,46],
  [9.3,7.36,0,8,3.9,46.7]
];

export const islandViews=[
  [0,4.2,0,38,27,58.2],
  [0,7.05,0,38,26,35.25],
  [-.1,4.42,2,50,18,18.7],
  [.2,11.74,1,32,25,18.98],
  [0,4.5,0,-137,31,56],
  [3.5,1.13,9.4,38,26,22.4]
];
export const looks={
  prairie:{lantern:2,sun:.6,aperture:.69,ink:1},
  island:{lantern:1,sun:.51,aperture:.72,ink:1},
  classic:{lantern:0,sun:.94,aperture:.64,ink:.89}
};
export const views=[
  [0,7.47,0,31,-1,38],
  [0,7.55,0,41,22,37.8],
  [-.24,4.58,1,15,-5.5,19.8],
  [.46,11.62,1.1,17,8.65,18],
  [-1.1,9,.44,-141,4.1,39]
];
export function engine(canvas,style='prairie'){
  const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  const cfg={wind:1,speed:1,density:1,oldRoof:0,anchor:-1,...(looks[style]||looks.prairie)};
  const state={x:0,y:7.47,z:0,yaw:31,alt:-1,dist:38};
  const scene=new T.Scene(),cabin=new T.Group();
  const convoy=new T.Group();
  scene.add(convoy);convoy.add(cabin);
  const offset=new T.Vector3();
  const camera=new T.PerspectiveCamera(37,1,.45,365);
  const doll=new T.OrthographicCamera(-1,1,1,-1,.1,100);
  const light=new T.OrthographicCamera(-17,17,17,-17,1,74);
  const target=(n,count=1)=>new T.WebGLRenderTarget(n,n,{count,
    magFilter:T.NearestFilter,minFilter:T.NearestFilter,depthTexture:new T.DepthTexture(n,n,T.UnsignedIntType)});
  const data=target(1,2),shadow=target(1536);
  const beauty=new T.WebGLRenderTarget(1,1,{magFilter:T.NearestFilter,minFilter:T.NearestFilter,depthBuffer:false});
  const bloom=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const u={
    valleyOrigin:new T.Vector2(),glow:bloom.texture,flow:1,nLights:0,lamps:Array.from({length:48},()=>new T.Vector4()),
    albedo:data.textures[0],basisTex:data.textures[1],depth:data.depthTexture,
    sceneTex:beauty.texture,shade:shadow.depthTexture,eye:camera.position,
    invVP:new T.Matrix4(),lightVP:new T.Matrix4(),keyDir:new T.Vector3(),
    feet:Array.from({length:4},()=>new T.Vector3()),texel:new T.Vector2(),focus:35,t:0,travel:0,...cfg
  };
  const uniforms=Object.fromEntries(Object.entries(u).map(([key,value])=>[key,{value}]));
  for(const [key,source] of Object.entries({clock:'t',picture:'sceneTex',shadow:'shade',lightMatrix:'lightVP',sunDir:'keyDir'})){
    uniforms[key]=uniforms[source];
  }
  const material=(vertexShader,defines={})=>new T.ShaderMaterial({
    uniforms,defines,vertexShader,fragmentShader:paper.geometryFS,side:T.DoubleSide
  });
  const shore=material(paper.geometryVS),metal=material(paper.geometryVS,{METAL:1});
  const timber=material(paper.geometryVS,{LODGE:1});
  const blades=material(paper.laneVS);
  const surface=new T.ShaderMaterial({uniforms,vertexShader:shader.vertex,
    fragmentShader:shader.fragment,side:T.DoubleSide});
  surface.defaultAttributeValues.root=[0,0];
  const mesh=(parent,geo)=>{
    const obj=new T.Mesh(geo,surface);parent.add(obj);return obj;
  };
  const model=(parent,build)=>{
    const b=new Batch();build(b);
    return mesh(parent,b.geometry());
  };
  const machine=model(cabin,b=>{hull(b);town(b);foundry(b)});
  const drive=walker(convoy,cabin,model);
  const works=machinery(cabin,model);
  const rig=[...convoy.children.filter(child=>child!==cabin),...cabin.children];
  const valley=prairie(scene,shore,material(hayVS));
  // Build the alternative landscapes only on their first visit.
  let land;
  const island=mesh(scene);island.material=shore;
  const lane=mesh(scene);lane.material=blades;
  const guest=new Batch();inn(guest);
  const innGeo=guest.geometry();
  const upper=mesh(cabin,innGeo);upper.material=timber;
  // Controlled comparison. Both upper decks get the same timber shader,
  // light positions, camera, gait and surroundings.
  let oldGeo;
  function roof(){
    if(!cfg.oldRoof)return innGeo;
    if(!oldGeo){
      const other=new Batch();town(other);oldGeo=other.geometry();
    }
    return oldGeo;
  }
  const hullOnly=model(cabin,b=>{hull(b);foundry(b)});
  hullOnly.material=metal;
  const lampPoints=guest.lights.concat([
    [-2.8,7.98,3.86,2.45,1],[.10,8.,4.1,2.,1],[4.51,7.9,3.09,2.25,1],
    [4.64,8.,-3.,2.3,1],[-3.27,8.,-3.6,2.28,1],[-5.8,7.68,.1,2.3,1]
  ]);
  const lampPos=new T.Vector3();
  function lights(){
    let i=0;
    if(cfg.lantern===1)for(const [x,y,z,r,power] of land.lights)u.lamps[i++].set(x,y,z,1/(r*Math.sqrt(power)));
    for(const [x,y,z,r,power] of lampPoints){
      if(i===48)break;
      lampPos.set(x,y,z).applyMatrix4(cabin.matrix).add(convoy.position);
      u.lamps[i++].set(lampPos.x,lampPos.y,lampPos.z,1/(r*Math.sqrt(power)));
    }
    uniforms.nLights.value=i;
  }
  const grass=mesh(scene),far=mesh(scene);
  function prepareLegacy(small){
    if(small&&!land){
      land=new Batch();rim(land);
      island.geometry=land.geometry();
      lane.geometry=meadow(true);
    }else if(!small&&!grass.geometry.attributes.position){
      grass.geometry=meadow();
      const mountains=new Batch();horizon(mountains);
      far.geometry=mountains.geometry();
    }
  }
  const steam=new Batch(true),cloud=mesh(cabin,steam.geometry());
  cloud.frustumCulled=false;
  const wildlife=new Batch(true),birds=mesh(scene,wildlife.geometry());
  birds.frustumCulled=false;
  const depthMaterial=new T.MeshBasicMaterial({side:T.DoubleSide});
  const screen=new T.Scene();
  const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const pass=fs=>new T.ShaderMaterial({uniforms,vertexShader:shader.flat,fragmentShader:fs,depthTest:false,depthWrite:false});
  const lighting=pass(shader.lighting),lens=pass(shader.lens);
  const dusk=pass(paper.lightFS),bright=pass(paper.bloomFS),diorama=pass(paper.lensFS);
  const daybreak=pass(paper.lightFS),airLens=pass(paper.lensFS);
  daybreak.defines=airLens.defines={OPEN_COUNTRY:1};
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),lighting);
  plane.frustumCulled=false;
  screen.add(plane);
  function resize(){
    const scale=cfg.density*Math.min(cfg.lantern?.66:.88,(cfg.lantern?790:1000)/Math.max(innerWidth,innerHeight));
    const w=Math.max(1,Math.round(innerWidth*scale)),h=Math.max(1,Math.round(innerHeight*scale));
    renderer.setSize(w,h,false);
    data.setSize(w,h); beauty.setSize(w,h);
    bloom.setSize(Math.ceil(w/4),Math.ceil(h/4));
    u.texel.set(1/w,1/h);
  }
  function updateCamera(){
    const {x,y,z,yaw,alt,dist}=state;
    const a=yaw*Math.PI/180,e=alt*Math.PI/180;
    camera.aspect=innerWidth/innerHeight;
    offset.set(0,0,0);
    if(cfg.lantern===2){
      const track=cfg.anchor<0?uniforms.travel.value:cfg.anchor;
      // The framing is relative to a point in the valley, independent of
      // the sway of the deck. Pin the same point for a static camera.
      offset.set(track,.58*Math.sin(track*.046)+.52*Math.cos(track*.032),0);
      u.valleyOrigin.set(track+x,z);
      camera.far=1450;
      camera.fov=360/Math.PI*Math.atan(Math.tan(32*Math.PI/360)*Math.max(1,.83/camera.aspect));
      camera.position.set(x+dist*Math.cos(e)*Math.sin(a),y+dist*Math.sin(e),z+dist*Math.cos(e)*Math.cos(a)).add(offset);
      const {x:cx,z:cz}=camera.position;
      camera.position.y=Math.max(1.26+ground(cx,cz),camera.position.y);
      camera.lookAt(x+offset.x,y+offset.y,z);camera.updateMatrixWorld();camera.updateProjectionMatrix();
      // Inverse ray from the actual eye. Cancels the large translation
      // before dividing by perspective depth for very far peaks.
      u.invVP.copy(camera.matrixWorld).setPosition(0,0,0).multiply(camera.projectionMatrixInverse);
      uniforms.focus.value=camera.position.distanceTo(new T.Vector3(x,y,z).add(offset))-1.05;
      return;
    }
    camera.far=365;
    if(cfg.lantern){
      const span=2*Math.tan(37*Math.PI/360)*dist*Math.max(1,1.12/camera.aspect);
      const w=span*camera.aspect;
      Object.assign(doll,{left:-w/2,right:w/2,top:span/2,bottom:-span/2});
      doll.position.set(x+48*Math.cos(e)*Math.sin(a),y+48*Math.sin(e),z+48*Math.cos(e)*Math.cos(a));
      doll.lookAt(x,y,z);doll.updateMatrixWorld();doll.updateProjectionMatrix();
      u.invVP.multiplyMatrices(doll.matrixWorld,doll.projectionMatrixInverse);
      uniforms.focus.value=48-Math.min(2.8,Math.max(0,(span-21)*.19));
      return;
    }
    // A narrow screen needs a wider lens, not a retreat into the trees.
    // Keep the camera inside the open patch, even when panned off centre.
    const reach=(39.-Math.hypot(x,z))/Math.max(.05,Math.cos(e));
    const range=Math.max(9.5,Math.min(dist,reach));
    const scale=dist/range*Math.max(1,.735/camera.aspect);
    camera.fov=360/Math.PI*Math.atan(Math.tan(37*Math.PI/360)*scale);
    camera.position.set(x+range*Math.cos(e)*Math.sin(a),y+range*Math.sin(e),z+range*Math.cos(e)*Math.cos(a));
    camera.position.y=Math.max(1.48+level(camera.position.x+uniforms.travel.value,camera.position.z),camera.position.y);
    camera.lookAt(x,y,z);camera.updateMatrixWorld();camera.updateProjectionMatrix();
    u.invVP.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    uniforms.focus.value=camera.position.distanceTo(new T.Vector3(x,y,z))-.89;
  }
  function draw(t,travel=t*1.98){
    uniforms.t.value=t;
    uniforms.travel.value=travel;
    updateCamera();
    for(const k in cfg)uniforms[k].value=cfg[k];
    const small=!!cfg.lantern,open=cfg.lantern===2;
    convoy.position.x=open?travel:0;
    if(open)valley.update(u.valleyOrigin.x,u.valleyOrigin.y);
    else {valley.root.visible=false;prepareLegacy(small)}
    for(const part of rig)part.material=small?metal:surface;
    machine.visible=!small;
    if(small)upper.geometry=roof();
    hullOnly.visible=upper.visible=small;
    island.visible=small&&!open;
    cloud.material=small?shore:surface;
    birds.material=open?metal:small?shore:surface;
    birds.position.x=convoy.position.x;
    far.rotation.y=travel*.0043;
    drive(travel,open?ground:level);
    works(t,travel,cfg.wind);
    wildlife.count=0;
    if(!small)swifts(wildlife,t,cfg.wind);
    // The two styles have different material tag tables.
    if(open)wildlife.at(-6,4,-8,.19,.81,()=>swifts(wildlife,t,cfg.wind));
    else if(small)wharf(wildlife,t,cfg.wind);
    seeds(wildlife,travel,small?0:7,open?ground:level);
    fireflies(wildlife,t,travel,cfg.sun,small);
    wildlife.update(birds.geometry);
    u.feet.forEach((v,i)=>{
      const foot=footprint(i,travel,open?ground:level);
      v.set(foot.x+convoy.position.x,foot.z,foot.lift);
    });
    steam.count=0;
    (small?mist:chimneys)(steam,t,cfg.wind);
    steam.update(cloud.geometry);
    if(small){
      lights();
      if(open)u.keyDir.set(-.273,.59+.27*cfg.sun,-.962).normalize();
      else u.keyDir.set(19,32,22).normalize();
    }else u.keyDir.set(.72,.28+cfg.sun*.91,.56).normalize();
    const bound=small?22:17;
    Object.assign(light,{left:-bound,right:bound,top:bound,bottom:-bound,near:small?.1:1,far:small?88:74});
    light.updateProjectionMatrix();
    light.position.copy(u.keyDir).multiplyScalar(38);
    light.position.x+=convoy.position.x;
    light.position.y+=7.8;
    light.lookAt(convoy.position.x,7.8,0);light.updateMatrixWorld();
    u.lightVP.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse);
    // Omit moving grass, steam, birds and horizon from the shadow pass.
    if(open)for(const mesh of valley.root.children)mesh.visible=mesh.name.startsWith('stones');
    lane.visible=grass.visible=far.visible=birds.visible=cloud.visible=false;
    renderer.setRenderTarget(shadow);
    scene.overrideMaterial=depthMaterial;
    renderer.render(scene,light);
    scene.overrideMaterial=null;
    grass.visible=far.visible=!small;
    lane.visible=small&&!open;
    if(open)for(const mesh of valley.root.children)mesh.visible=true;
    birds.visible=cloud.visible=true;
    renderer.setRenderTarget(data);
    renderer.render(scene,small&&!open?doll:camera);
    plane.material=open?daybreak:small?dusk:lighting;
    renderer.setRenderTarget(beauty);
    renderer.render(screen,ortho);
    if(small){
      plane.material=bright;
      renderer.setRenderTarget(bloom);
      renderer.render(screen,ortho);
    }
    plane.material=open?airLens:small?diorama:lens;
    renderer.setRenderTarget(null);
    renderer.render(screen,ortho);
  }
  const islandRig=[...rig.filter(part=>part!==machine),hullOnly,upper];
  return {renderer,convoy,offset,valley,get rig(){return cfg.lantern?islandRig:rig},resize,draw,scene,cabin,state,cfg,
    get camera(){return cfg.lantern===1?doll:camera},machine,updateCamera};
}
