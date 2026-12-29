import * as T from 'three';
import {alps} from './alps.js';
import {Batch} from './geometry.js';
import {actors,buildWorld,plant,props,configureArt} from './world.js';
import {geometryVS,geometryFS,lightFS,passVS,bloomFS,lensFS} from './materials.js';

export function engine(canvas) {
  const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  const ortho=new T.OrthographicCamera(-1,1,1,-1,.1,100);
  const field=new T.PerspectiveCamera();
  let camera=ortho;
  const stage=new T.Scene();
  const screen=new T.Scene();
  const screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const target=(w,h,count=1)=>new T.WebGLRenderTarget(w,h,{count,
    depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType),
    magFilter:T.NearestFilter,minFilter:T.NearestFilter});
  const gbuffer=target(4,4,2);
  const image=new T.WebGLRenderTarget(4,4,{depthBuffer:false,magFilter:T.NearestFilter,minFilter:T.NearestFilter});
  const shadow=target(1536,1536);
  const bloom=new T.WebGLRenderTarget(4,4,{depthBuffer:false});
  const light=new T.OrthographicCamera(-34,34,34,-34,.1,137);
  light.position.set(-35,49,32);
  light.lookAt(0,1,0);
  light.updateMatrixWorld();
  const sunDir=light.position.clone().normalize();
  // Geometry inputs are independent of the material uniforms. At rest a
  // normal draw has the same cost and uses the same seed as the original.
  const shape={crownScale:1,leafDetail:1,treeScale:1,meadowHeight:1,roadValue:1,eaveDepth:1};
  const shading={lampGain:1,bloomGain:1,chromaGain:1,grainGain:1,foliageValue:1,toneSteps:27};
  const cfg={wind:.98,flow:1,sun:.51,aperture:.72,density:1,...shape,...shading};
  const custom=window.__LANTING_ART__?.values;
  for(const name of Object.keys(cfg))if(Number.isFinite(custom?.[name]))cfg[name]=custom[name];
  const live=['wind','sun','flow','aperture',...Object.keys(shading)];
  const shapeKeys=Object.keys(shape);
  const signature=()=>shapeKeys.map(k=>cfg[k]).join(',');
  let built=signature(), added=[], removed=[];
  configureArt(cfg);
  const cameraState={x:0,y:3,z:0,yaw:42,alt:28,span:25,focus:0,lens:0};
  const uniforms={
    lens:{value:0},range:{value:new T.Vector2(.1,100)},eye:{value:new T.Vector3()},
    paws:{value:[new T.Vector3(),new T.Vector3()]},
    shadow:{value:shadow.depthTexture},lightMatrix:{value:new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)},
    texel:{value:new T.Vector2()},picture:{value:image.texture},depth:{value:gbuffer.depthTexture},
    albedo:{value:gbuffer.textures[0]},basisTex:{value:gbuffer.textures[1]},invVP:{value:new T.Matrix4()},glow:{value:bloom.texture},
    sunDir:{value:sunDir},clock:{value:0},sun:{value:0},wind:{value:0},focus:{value:48},flow:{value:1},aperture:{value:0},
    nLights:{value:0},lamps:{value:Array.from({length:80},()=>new T.Vector4())}
  };
  for(const key of Object.keys(shading))uniforms[key]={value:cfg[key]};
  const surface=new T.ShaderMaterial({vertexShader:geometryVS,fragmentShader:geometryFS,uniforms,side:T.DoubleSide});
  const depthMaterial=new T.MeshBasicMaterial({side:T.DoubleSide});
  const pass=fs=>new T.ShaderMaterial({vertexShader:passVS,fragmentShader:fs,uniforms,depthWrite:false,depthTest:false});
  const lighting=pass(lightFS),finish=pass(lensFS),bright=pass(bloomFS);
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),finish);
  plane.frustumCulled=false;
  screen.add(plane);
  const life=new Batch(true);
  let terrain=new Batch();
  buildWorld(terrain);
  const base=new T.Mesh(terrain.geometry(),surface);
  const moving=new T.Mesh(life.geometry(),surface);
  moving.frustumCulled=false;
  const grove=new T.Mesh(new T.BufferGeometry(),surface);
  const relief=new Batch();
  alps(relief);
  const mountain=new T.Mesh(relief.geometry(),surface);
  mountain.frustumCulled=false;
  stage.add(base,grove,moving,mountain);
  const ranges=[];
  function rebuild(extras=[],hidden=[]) {
    added=extras; removed=hidden;
    const trees=new Batch();
    ranges.length=0;
    function add(p,i,custom) {
      plant(trees,p);
      ranges.push({end:trees.count/3,i,custom});
    }
    props.forEach((p,i)=>{if(!hidden.includes(i))add(p,i,false)});
    extras.forEach((p,i)=>add(p,i,true));
    grove.geometry.dispose();
    grove.geometry=trees.geometry();
    const bulbs=[...terrain.lights,...trees.lights].slice(0,80);
    uniforms.nLights.value=bulbs.length;
    bulbs.forEach(([x,y,z,r,power],i)=>uniforms.lamps.value[i].set(x,y,z,1/(r*Math.sqrt(power))));
    moving.visible=mountain.visible=false;
    renderer.setRenderTarget(shadow);
    stage.overrideMaterial=depthMaterial;
    renderer.render(stage,light);
    stage.overrideMaterial=null;
    moving.visible=true;
    renderer.setRenderTarget(null);
  }
  function resize(){
    const density=cfg.density*Math.min(.66,790/Math.max(innerWidth,innerHeight));
    const w=Math.max(1,Math.round(innerWidth*density)),h=Math.max(1,Math.round(innerHeight*density));
    renderer.setSize(w,h,false);
    gbuffer.setSize(w,h);
    image.setSize(w,h);
    bloom.setSize(Math.ceil(w/4),Math.ceil(h/4));
    uniforms.texel.value.set(1/w,1/h);
  }
  function draw(t){
    const next=signature();
    if(next!==built){
      configureArt(cfg);
      terrain=new Batch();
      buildWorld(terrain);
      base.geometry.dispose();
      base.geometry=terrain.geometry();
      rebuild(added,removed);
      built=next;
    }
    const {x,y,z,alt,yaw,span,focus,lens}=cameraState;
    const a=yaw*Math.PI/180,e=alt*Math.PI/180, w=span*innerWidth/innerHeight;
    // Maintain the same projected height at the pivot as we travel from
    // a true orthographic camera to the view across the Lauterbrunnen valley.
    let dist=55;
    camera=ortho;
    if(lens>.01){
      camera=field;
      dist=span/(.925*lens);
      camera.aspect=innerWidth/innerHeight;
      camera.fov=360/Math.PI*Math.atan(.4625*lens);
      camera.near=Math.max(.1,dist-38);
      camera.far=dist+618;
    }else Object.assign(camera,{left:-w/2,right:w/2,top:span/2,bottom:-span/2});
    camera.position.set(x+dist*Math.cos(e)*Math.sin(a),y+dist*Math.sin(e),z+dist*Math.cos(e)*Math.cos(a));
    if(camera===field)camera.position.y=Math.max(.65,camera.position.y);
    mountain.visible=lens>.13;
    // Preserve the bearings when orbiting the village. Nearby architecture
    // has full parallax. Only the remote DEM follows the eye horizontally.
    mountain.position.set(camera.position.x,2,camera.position.z);
    camera.lookAt(x,y,z);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    uniforms.lens.value=camera===field?lens:0;
    uniforms.eye.value.copy(camera.position);
    uniforms.range.value.set(camera.near,camera.far);
    uniforms.focus.value=dist+focus;
    uniforms.clock.value=t;
    for(const name of live)uniforms[name].value=cfg[name];
    actors(life,t,cfg.wind,cfg.flow,uniforms.paws.value);
    life.update(moving.geometry);
    uniforms.invVP.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    renderer.setRenderTarget(gbuffer);
    renderer.render(stage,camera);
    plane.material=lighting;
    renderer.setRenderTarget(image);
    renderer.render(screen,screenCamera);
    plane.material=bright;
    renderer.setRenderTarget(bloom);
    renderer.render(screen,screenCamera);
    plane.material=finish;
    renderer.setRenderTarget(null);
    renderer.render(screen,screenCamera);
  }
  return {renderer,draw,resize,rebuild,base,grove,ranges,get camera(){return camera},cameraState,cfg,stage};
}
