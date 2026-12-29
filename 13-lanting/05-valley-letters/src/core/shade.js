import * as T from 'three';
import {min} from './math.js';

function shadowPlane(width){
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,1200);
  const target=new T.WebGLRenderTarget(width,width,{
    depthTexture:new T.DepthTexture(width,width,T.UnsignedIntType),
    magFilter:T.NearestFilter,minFilter:T.NearestFilter
  });
  return {camera,target,matrix:new T.Matrix4(),width};
}

export function shade(ctx){
  const {stage,renderer,atlas,uniforms:u}=ctx;
  const fixed=shadowPlane(1536),moving=shadowPlane(768);
  const shelter=shadowPlane(768);
  const squall=new T.Vector3(),upwind=new T.Vector3();
  shelter.camera.layers.set(1);
  shelter.camera.layers.enable(2);
  fixed.camera.layers.set(1);
  moving.camera.layers.set(2);
  const material=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
  const center=new T.Vector3(),last=new T.Vector3(1e6,0,0);
  const axis=new T.Vector3(),sun=new T.Vector3();
  let dirty=true,previousRadius=0;
  const values={staticMap:fixed.target.depthTexture,motionMap:moving.target.depthTexture,
    fixedVP:fixed.matrix,movingVP:moving.matrix,shadowSpread:1,
    roofVP:shelter.matrix,roofMap:shelter.target.depthTexture,fallVector:squall};
  for(const k in values)u[k]={value:values[k]};
  ctx.invalidateShadow=()=>{dirty=true};
  function render(which,radius,origin=center,direction=u.sunDir.value){
    const {camera,target,matrix}=which;
    camera.position.copy(origin).addScaledVector(direction,578);
    camera.lookAt(origin);
    Object.assign(camera,{left:-radius,right:radius,top:radius,bottom:-radius});
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    renderer.setRenderTarget(target);
    stage.overrideMaterial=material;
    renderer.render(stage,camera);
    stage.overrideMaterial=null;
    return renderer.info.render.calls;
  }
  return function shadows(view){
    const {camera,span,distance,pivot}=view;
    const radius=span<44?49:span<95?94:span<207?182:345;
    const shift=radius*.126;
    if(view.ortho||distance<239)center.set(pivot.x,pivot.y,pivot.z);
    else{
      camera.getWorldDirection(axis);
      center.copy(camera.position).addScaledVector(axis,min(distance,radius*.57+52));
      center.y=atlas.height(center.x,center.z);
    }
    center.divideScalar(shift).round().multiplyScalar(shift);
    let fixedCalls=0;
    if(dirty||radius!==previousRadius||!center.equals(last)||sun.distanceToSquared(u.sunDir.value)>.000036){
      fixedCalls=render(fixed,radius);
      last.copy(center);
      previousRadius=radius;
      sun.copy(u.sunDir.value);
      dirty=false;
    }
    u.shadowSpread.value=radius;
    const before=renderer.info.render.calls;
    render(moving,radius*.82);
    const movingCalls=renderer.info.render.calls-before;
    const {rain,snow,wet,snowCover,wind}=ctx.cfg;
    const active=Math.max(rain,snow,wet,snowCover)>.005;
    let rainCalls=0;
    if(active){
      // A third, small depth pass looks directly along the falling
      // drops. Snow on a roof, a dry overhang, and no rain in a car.
      squall.set(wind*.151,-1.,wind*-.062);
      upwind.copy(squall).normalize().negate();
      const before=renderer.info.render.calls;
      render(shelter,Math.max(36,u.dropRadius.value*1.171),u.dropOrigin.value,upwind);
      rainCalls=renderer.info.render.calls-before;
    }
    return {fixed:fixedCalls,moving:movingCalls,shelter:rainCalls};
  };
}

export function collectLights(ctx,view){
  const u=ctx.uniforms,lamps=ctx.lights;
  const center=new T.Sphere();
  const {frustum,camera,pivot}=view;
  const distance=([x,y,z])=>view.ortho?
    (x-pivot.x)**2+(y-pivot.y)**2+(z-pivot.z)**2:
    (x-camera.position.x)**2+(y-camera.position.y)**2+(z-camera.position.z)**2;
  const list=lamps.filter(l=>{
    center.center.set(l[0],l[1],l[2]);center.radius=l[3]*Math.sqrt(l[4]);
    return frustum.intersectsSphere(center);
  });
  if(list.length>32)list.sort((a,b)=>distance(a)-distance(b));
  u.nLights.value=min(list.length,32);
  for(let i=0;i<u.nLights.value;i++){
    const [x,y,z,r,power]=list[i];
    u.lamps.value[i].set(x,y,z,1/(r*Math.sqrt(power)));
  }
}
