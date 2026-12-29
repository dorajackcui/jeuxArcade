import * as T from 'three';
import Martini from '@mapbox/martini';
import {min,max,clamp} from '../core/math.js';

const samplers=new Map();
function hierarchy(tile){
  if(tile.tree)return tile.tree;
  const n=tile.n;
  if(!samplers.has(n))samplers.set(n,new Martini(n));
  tile.tree=samplers.get(n).createTile(tile.values);
  return tile.tree;
}

// Reuse Mapbox's error hierarchy. A short strip at the four borders hides
// the T junction between two live meshes with different screen error.
function make(tile,tol){
  const {n,step,values:h,x,z}=tile,end=n-1;
  const {vertices:uv,triangles:indices}=hierarchy(tile).getMesh(tol);
  const size=uv.length>>1;
  const pos=new Float32Array(3*(size+4*n));
  const normals=new Int8Array(pos.length);
  const sides=[[],[],[],[]];
  for(let i=0;i<size;i++){
    const u=uv[i*2],v=uv[i*2+1],k=u+v*n;
    pos[3*i]=x+step*u;
    pos[3*i+1]=h[k];
    pos[3*i+2]=z+step*v;
    const dx=(h[k+(u>0?-1:0)]-h[k+(u<end?1:0)])/(step*(u===0||u===end?1:2));
    const dz=(h[k+(v>0?-n:0)]-h[k+(v<end?n:0)])/(step*(v===0||v===end?1:2));
    const l=127/Math.sqrt(dx*dx+1+dz*dz);
    normals[3*i]=Math.round(dx*l);
    normals[3*i+1]=Math.round(l);
    normals[3*i+2]=Math.round(dz*l);
    if(v===0)sides[0].push(i);
    if(u===end)sides[1].push(i);
    if(v===end)sides[2].push(i);
    if(u===0)sides[3].push(i);
  }
  let cursor=size,j=indices.length;
  const skirt=min(300,max(.4,step*.75,tol*4.25));
  const tri=new Uint16Array(indices.length+4*n*6);
  tri.set(indices);
  for(let k=0;k<4;k++){
    const row=sides[k];
    row.sort((a,b)=>(uv[a*2+k%2]-uv[b*2+k%2])*(k<2?1:-1));
    let prev=-1;
    for(const id of row){
      const p=id*3,v=cursor*3;
      pos[v]=pos[p];pos[v+1]=pos[p+1]-skirt;pos[v+2]=pos[p+2];
      normals[v]=normals[p];normals[v+1]=normals[p+1];normals[v+2]=normals[p+2];
      if(prev!==-1){
        tri[j++]=prev;tri[j++]=id;tri[j++]=cursor;
        tri[j++]=cursor;tri[j++]=cursor-1;tri[j++]=prev;
      }
      cursor++;prev=id;
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos.subarray(0,cursor*3),3));
  g.setAttribute('normal',new T.BufferAttribute(normals.subarray(0,cursor*3),3,true));
  g.setIndex(new T.BufferAttribute(tri.subarray(0,j),1));
  g.boundingBox=tile.box;
  g.boundingSphere=tile.box.getBoundingSphere(new T.Sphere());
  return g;
}

const errors=[.045,.13,.31,.7,1.57,3.5,7.8,17,36,72,150,300];
// Reserve one GPU buffer for the active landscape. MARTINI picks its
// triangles, Three's BatchedMesh submits the surviving tiles together
// (falling back to individual ranges if WEBGL_multi_draw is absent).
// Terrain coordinates are already in world metres. No per-tile transforms.
export function relief(atlas,material,scene){
  const group=new T.Group();
  group.name='Bernese Alps';
  scene.add(group);
  const batch=new T.BatchedMesh(5376,445000,2310000,material);
  batch.name='Bernese Alps · adaptive relief';
  batch.frustumCulled=false;
  batch.perObjectFrustumCulled=false;
  batch.sortObjects=false;
  group.add(batch);
  const pool=new Map(),active=new Set();
  let frame=0;
  const overflow=new Set();
  function makeRoom(){
    // All the requested tiles have been marked before eviction. This
    // avoids a delete + re-create cycle after a sharp turn of the head.
    const retired=Array.from(pool.entries()).filter(([key,q])=>q.frame!==frame);
    retired.sort((a,b)=>a[1].frame-b[1].frame);
    const n=Math.ceil(retired.length*.89);
    for(let i=0;i<n;i++){
      const [key,q]=retired[i];
      batch.deleteGeometry(q.slot);
      pool.delete(key);active.delete(q);
    }
    if(n)batch.optimize();
  }
  let previous={tiles:0,created:0,triangles:0};
  function draw(view){
    if(view.sameView)return {...previous,created:0};
    const {camera,frustum,ortho,units,quality}=view;
    const eye=camera.position;
    frame++;
    let tris=0,created=0,tiles=0;
    const fresh=[];
    let vertices=0,indices=0;
    for(const tile of atlas.tiles){
      if(!frustum.intersectsBox(tile.box))continue;
      const d=tile.box.distanceToPoint(eye);
      const length=ortho?1:max(12,d);
      const pixels=length*units;
      const target=pixels*(d<500?1.55:2.05)*quality;
      const level=clamp(Math.round(Math.log(max(.055,target)/.058)*1.216),0,errors.length-1);
      const key=tile.id*16+level;
      const q=pool.get(key);
      if(q){
        if(!active.has(q)){
          batch.setVisibleAt(q.id,true);
          active.add(q);
        }
        q.frame=frame;
        tris+=q.triangles;
      }else{
        const g=make(tile,errors[level]);
        const count=g.index.count;
        vertices+=g.attributes.position.count;
        indices+=count;tris+=count/3;created++;
        fresh.push({key,g});
      }
      tiles++;
    }
    for(const q of active)if(q.frame!==frame){
      batch.setVisibleAt(q.id,false);
      active.delete(q);
    }
    for(const extra of overflow){
      extra.removeFromParent();
      extra.geometry.dispose();
    }
    overflow.clear();
    const full=(v,i,n)=>v>batch.unusedVertexCount||i>batch.unusedIndexCount||
        n+batch.instanceCount>batch.maxInstanceCount;
    if(full(vertices,indices,fresh.length))makeRoom();
    for(const {key,g} of fresh){
      if(full(g.attributes.position.count,g.index.count,1)){
        // Extreme test lenses can fill the budget in a single shot.
        const extra=new T.Mesh(g,material);
        group.add(extra);overflow.add(extra);continue;
      }
      const slot=batch.addGeometry(g);
      const q={slot,id:batch.addInstance(slot),triangles:g.index.count/3,frame};
      pool.set(key,q);
      active.add(q);
      g.dispose();
    }
    batch.visible=active.size!==0;
    previous={tiles,created,triangles:tris};
    return previous;
  }
  return {draw,group};
}
