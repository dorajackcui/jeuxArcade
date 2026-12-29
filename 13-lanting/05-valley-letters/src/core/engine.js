import * as T from 'three';
import atlasFile from '../../assets/valley.zip';
import {readAtlas,terrainInks} from '../land/atlas.js';
import {limestone} from '../land/limestone.js';
import {footbridges} from '../land/footbridges.js';
import {meadows} from '../land/meadow.js';
import {precipitation} from '../land/precipitation.js';
import {falls} from '../land/falls.js';
import {creeks} from '../land/streams.js';
import {shapeGround} from '../land/sculpt.js';
import {paintLanes} from '../land/lanes.js';
import {forest} from '../land/groves.js';
import {relief} from '../land/relief.js';
import {meshVS,meshFS,passVS,lightFS,lensFS,bloomFS} from '../art/shaders.js';
import {shade,collectLights} from './shade.js';
import {staubbachChurch} from '../town/staubbach.js';
import {kirchweg} from '../town/kirchweg.js';
import {hamlets} from '../town/hamlets.js';
import {villageCore} from '../town/gruebi/index.js';
import {stations} from '../stations/index.js';
import {flockLife} from '../life/sheep.js';
import {airLife} from '../life/air.js';
import {pastures} from '../life/grazing.js';
import {company} from '../life/index.js';
import {rail} from '../rail/index.js';
import {reader} from '../view/pick.js';
import {frames,eyeOf,distance} from '../view/frames.js';
import {deg,max} from './math.js';

// The art controls remain compatible with the small scenes. One metre is
// now one world unit, including the camera pivot and aperture focus offset.
export const defaults={
  wind:.98,flow:1,sun:.51,aperture:.72,density:1,
  crownScale:1,leafDetail:1,treeScale:1,meadowHeight:1,roadValue:1,eaveDepth:1,
  lampGain:1,bloomGain:1,chromaGain:1,grainGain:1,foliageValue:1,toneSteps:27,
  mist:.13,rain:0,wet:0,snow:0,snowCover:0,autumn:0,fallWeight:1,storm:0,morning:0,ridgeSoftness:.54,poolGain:.88,rockValue:1,snowLine:2640,alpenglow:1,detail:1
};

export function engine(canvas){
  const duration={};let last=performance.now();
  function lap(name){const end=performance.now();duration[name]=Math.round((end-last)*10)/10;last=end;}
  const atlas=readAtlas(atlasFile);
  lap('unpack');
  shapeGround(atlas);lap('sculpt');
  const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true,
    powerPreference:'high-performance'});
  renderer.info.autoReset=false;lap('WebGL');
  const ortho=new T.OrthographicCamera(),field=new T.PerspectiveCamera();
  const stage=new T.Scene(),screen=new T.Scene(),air=new T.Scene();
  const screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const flat={magFilter:T.NearestFilter,minFilter:T.NearestFilter};
  const gbuffer=new T.WebGLRenderTarget(4,4,{...flat,count:2,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});
  const image=new T.WebGLRenderTarget(4,4,{...flat,depthBuffer:false});
  const bloom=new T.WebGLRenderTarget(4,4,{depthBuffer:false});
  const map=terrainInks(atlas);lap('terrainInks');
  const cfg={...defaults,...window.__LANTING_ART__?.values};
  const cameraState={...frames.cover};
  const numberKeys=Object.keys(defaults);
  const uniforms=Object.fromEntries(Object.entries({
    ...cfg,clock:0,filmHeight:10,focus:1,lens:0,logRange:0,texel:new T.Vector2(),
    extent:new T.Vector2(),range:new T.Vector2(),eye:new T.Vector3(),sunDir:new T.Vector3(),
    frameAxes:new T.Matrix3(),valleyInk:map.valley,hillInk:map.hills,
    albedo:gbuffer.textures[0],basisTex:gbuffer.textures[1],depth:gbuffer.depthTexture,
    picture:image.texture,glow:bloom.texture,
    nLights:0,lamps:Array.from({length:32},()=>new T.Vector4())
  }).map(([k,value])=>[k,{value}]));
  const material=defines=>new T.ShaderMaterial({vertexShader:meshVS,fragmentShader:meshFS,
    defines,uniforms,side:T.DoubleSide});
  const surface=material({}),ground=material({GROUND:1});
  const pass=fragmentShader=>new T.ShaderMaterial({vertexShader:passVS,fragmentShader,uniforms,depthWrite:false,depthTest:false});
  const lighting=pass(lightFS),finish=pass(lensFS),bright=pass(bloomFS);
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),finish);
  quad.frustumCulled=false;
  screen.add(quad);
  const mountains=relief(atlas,ground,stage);
  const frustum=new T.Frustum(),matrix=new T.Matrix4();
  const lights=[],systems=[];
  const stats={};
  const ctx={atlas,cfg,stats,duration,stage,air,renderer,chimneys:[],cameraState,uniforms,lights,surface,material,systems};
  const shadows=shade(ctx);
  lap('pipeline');
  function install(list){
    for(const [name,init] of Object.entries(list)){
      const system=init(ctx,frames);
      systems.push(system);lap(name);
    }
  }
  install({villageCore,hamlets,staubbachChurch,kirchweg,forest,paintLanes,footbridges,creeks,meadows,limestone,falls});
  map.settle(ctx.lots);lap('settle');
  install({rail,stations,company,pastures,flockLife,airLife,precipitation});
  const viewInfo={frustum,camera:field,ortho:false,units:0,quality:1,span:1};
  let width=4,height=4;
  function setFrameSize(w,h){
    width=Math.max(1,Math.round(w));
    height=Math.max(1,Math.round(h));
    renderer.setSize(width,height,false);
    gbuffer.setSize(width,height);
    image.setSize(width,height);
    bloom.setSize(Math.ceil(width/4),Math.ceil(height/4));
    uniforms.texel.value.set(1/width,1/height);
  }
  function resize(){
    const density=cfg.density*Math.min(.66,790/Math.max(innerWidth,innerHeight));
    setFrameSize(innerWidth*density,innerHeight*density);
  }
  function view(id){
    const p=typeof id==='string'?frames[id]:Object.values(frames)[id];
    if(!p)throw Error('无此机位 '+id);
    Object.assign(cameraState,p);
  }
  function place(){
    const p=cameraState,lens=p.lens>.001?p.lens:0;
    const span=p.span,aspect=width/height,dist=distance(p);
    const camera=lens?field:ortho;
    if(lens){
      camera.aspect=aspect;
      camera.fov=2/deg*Math.atan(.4625*lens);
      camera.near=max(.092,dist-max(span*9.2,200));
      camera.far=dist+39800;
    }else{
      Object.assign(camera,{left:-span*aspect/2,right:span*aspect/2,top:span/2,bottom:-span/2,
        near:.12,far:dist+max(290,span*4)});
    }
    camera.position.fromArray(eyeOf(p));
    camera.lookAt(p.x,p.y,p.z);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    uniforms.frameAxes.value.setFromMatrix4(camera.matrixWorld);
    uniforms.range.value.set(camera.near,camera.far);
    uniforms.logRange.value=Math.log2(1+camera.far);
    uniforms.eye.value.copy(camera.position);
    uniforms.lens.value=lens;
    uniforms.extent.value.set(aspect,1).multiplyScalar(lens?.4625*lens:span*.5);
    uniforms.filmHeight.value=span;
    uniforms.focus.value=dist+p.focus+(ctx.focusOffset||0)*p.span;
    viewInfo.camera=camera;
    viewInfo.ortho=!lens;
    viewInfo.units=(lens?.925*lens:span)/height;
    viewInfo.quality=cfg.detail;
    viewInfo.span=span;
    viewInfo.distance=dist;
    viewInfo.pivot=p;
    return camera;
  }
  let lastView;
  function draw(t){
    renderer.info.reset();
    for(const k of numberKeys)uniforms[k].value=cfg[k];
    uniforms.clock.value=t;
    ctx.beforeView?.(t);
    const camera=place();
    const signature=[width,height,cfg.detail,ctx.replant,...Object.values(cameraState)].join();
    viewInfo.sameView=signature===lastView;lastView=signature;
    const u=cfg.sun;
    uniforms.sunDir.value.set((2*cfg.morning-1)*(.98-.36*u),.11+u*.92,.14+.52*u).normalize();
    lights.length=0;
    ctx.chimneys.length=0;
    stats.terrain=mountains.draw(viewInfo);
    for(const system of systems)system.draw(viewInfo,t);
    collectLights(ctx,viewInfo);
    stats.shadow=shadows(viewInfo);
    renderer.info.reset();
    renderer.setRenderTarget(gbuffer);
    renderer.render(stage,camera);
    const info=renderer.info.render;
    stats.triangles=info.triangles;
    stats.calls=info.calls;
    stats.geometries=renderer.info.memory.geometries;
    function post(target,mat){
      quad.material=mat;
      renderer.setRenderTarget(target);
      renderer.render(screen,screenCamera);
    }
    post(image,lighting);
    if(air.children.length){
      renderer.autoClear=false;
      renderer.render(air,camera);
      renderer.autoClear=true;
    }
    post(bloom,bright);
    post(null,finish);
  }
  ctx.pick=reader(ctx,screen,quad,screenCamera);
  return Object.assign(ctx,{draw,view,viewInfo,place,resize,setFrameSize,stats,frames});
}
