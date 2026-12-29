// Layer 0 is the visible world. Layers 1 and 2 distinguish fixed and
// changing casters, so the warm window shadows can remain cached at rest.
import * as T from 'three';
import {Batch} from './geometry.js';

export function staticProp(ctx,name,populate,layer=1){
  const batch=new Batch();
  populate(batch);
  return staticBatch(ctx,name,batch,layer);
}

export function staticBatch(ctx,name,batch,layer=1){
  const mesh=new T.Mesh(batch.geometry(),ctx.surface);
  mesh.name=name;
  mesh.visible=batch.count>0;
  if(layer)mesh.layers.enable(layer);
  ctx.stage.add(mesh);
  if(layer===1)ctx.invalidateShadow();
  return {mesh,lights:batch.lights,triangles:batch.count/3,
    show(show=true){
      if(!batch.count)return;
      if(mesh.visible!==show&&layer===1)ctx.invalidateShadow();
      mesh.visible=show;
      if(show){
        ctx.lights.push(...batch.lights);
        if(batch.chimneys.length)ctx.chimneys.push(...batch.chimneys);
      }
    },
    dispose(){
      mesh.removeFromParent();
      mesh.geometry.dispose();
      if(layer===1)ctx.invalidateShadow();
    }
  };
}

export function dynamicProp(ctx,name,capacity=33000,shade=true){
  const batch=new Batch(true,capacity);
  const mesh=new T.Mesh(batch.geometry(),ctx.surface);
  mesh.name=name;
  if(shade)mesh.layers.enable(2);
  mesh.frustumCulled=false;
  ctx.stage.add(mesh);
  function draw(populate){
    batch.count=0;
    batch.lights.length=0;
    if(populate)populate(batch);
    mesh.visible=batch.count>0;
    if(mesh.visible){
      if(mesh.geometry.attributes.position.data.array!==batch.data){
        mesh.geometry.dispose();
        mesh.geometry=batch.geometry();
      }
      batch.update(mesh.geometry);
      ctx.lights.push(...batch.lights);
    }
  }
  return {batch,mesh,draw};
}
