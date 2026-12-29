import * as T from 'three';
import vertexShader from '../art/precipitation.vert';
import drops from '../art/precipitation.frag';
import common from '../art/shared.glsl';
import {random} from '../core/geometry.js';
import {min,max} from '../core/math.js';

function cloud(ctx,name,count,kind){
  const geom=new T.InstancedBufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
  geom.setIndex([0,1,2,0,2,3]);
  const rng=random(kind?38846:254889);
  const seeds=new Float32Array(4*count);
  for(let i=0;i<seeds.length;i++)seeds[i]=rng();
  geom.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4));
  geom.instanceCount=count;
  const material=new T.ShaderMaterial({
    uniforms:{...ctx.uniforms,dropKind:{value:kind}},
    vertexShader,fragmentShader:common+drops,side:T.DoubleSide,transparent:true,
    forceSinglePass:true,depthTest:false,depthWrite:false
  });
  const mesh=new T.Mesh(geom,material);
  mesh.name=name;
  mesh.renderOrder=3;
  mesh.frustumCulled=false;
  mesh.visible=false;
  ctx.air.add(mesh);
  return mesh;
}
export function precipitation(ctx){
  const u=ctx.uniforms;
  const origin=new T.Vector3(),direction=new T.Vector3();
  u.dropOrigin={value:origin};
  u.dropRadius={value:0};
  const water=cloud(ctx,'Summer rain',31488,0),flakes=cloud(ctx,'First snow',22752,1);
  function draw(view){
    const {cfg}=ctx;
    const {pivot,camera,span,ortho}=view;
    water.visible=cfg.rain>.009&&(!ortho||span<360);
    flakes.visible=cfg.snow>.009&&(!ortho||span<440);
    const r=ortho?max(18,min(410,span*1.447)):21.5;
    u.dropRadius.value=r;
    if(ortho)origin.set(pivot.x,pivot.y,pivot.z);
    else{
      camera.getWorldDirection(direction);
      origin.copy(camera.position).addScaledVector(direction,r*.45);
    }
  }
  return {draw};
}
