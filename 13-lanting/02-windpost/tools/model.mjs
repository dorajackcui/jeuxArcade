// Run with Node 18+: node tools/model.mjs [output.glb]
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Batch, tau} from '../src/geometry.js';
import {hull} from '../src/hull.js';
import {inn} from '../src/inn.js';
import {town} from '../src/town.js';
import {stride,walker} from '../src/walker.js';
import {foundry,machinery,pennants} from '../src/works.js';

// GLTFExporter uses FileReader twice for GLB production, even without images.
globalThis.FileReader ??= class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer();
    this.onloadend();
  }
};

const island=process.argv.includes('--island');
const scene=new T.Scene();
scene.name='Windpost';
const castle=new T.Group();
castle.name='WalkingCastle';
scene.add(castle);
const cabin=new T.Group();
cabin.name='UpperWorks';
castle.add(cabin);
const standard={side:T.DoubleSide,vertexColors:true};
const painted=new T.MeshStandardMaterial({...standard,name:'Painted surfaces',roughness:.78,metalness:.06});
const glass=new T.MeshStandardMaterial({...standard,name:'Lamplight',roughness:.38,
  emissive:new T.Color(0xffa84e).multiplyScalar(.44)});

// glTF specifies flat face normals for primitives without NORMAL, matching
// the scene's derivative-based shader. Share only equal positions AND colours.
// Linear RGBA8 fits a vertex in 16 bytes, with no external texture or decoder.
const linear=Array.from({length:256},(_,i)=>Math.round(255*new T.Color(i*0x010101).r));
function geometry(batch,lit){
  const {data,count}=batch;
  const xyz=[],rgba=[],indices=[],vertices=new Map();
  function vertex(j){
    const x=data[j],y=data[j+1],z=data[j+2];
    const r=linear[Math.round(255*data[j+3])];
    const g=linear[Math.round(255*data[j+4])];
    const b=linear[Math.round(255*data[j+5])];
    const key=[x,y,z,r,g,b].join(',');
    let index=vertices.get(key);
    if(index===undefined){
      index=vertices.size;
      vertices.set(key,index);
      xyz.push(x,y,z);
      rgba.push(r,g,b,255);
    }
    indices.push(index);
  }
  // Some generated surfaces end in a point. Drop their collapsed triangles
  // before indexing so every exported face has a well-defined normal.
  const a=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3();
  for(let j=0;j<count*7;j+=21){
    if((data[j+6]===1||data[j+6]===2)!==lit)continue;
    a.fromArray(data,j);
    u.fromArray(data,j+7).sub(a);
    v.fromArray(data,j+14).sub(a);
    if(u.cross(v).lengthSq()<1e-16)continue;
    vertex(j);vertex(j+7);vertex(j+14);
  }
  if(!indices.length)return null;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new T.Uint8BufferAttribute(rgba,4,true));
  geo.setIndex(indices);
  return geo;
}

// Instanced geometry for the twelve leg parts and both flywheels. Each copy
// is a separate named transform so editors can change the animation freely.
const templates=new Map();
function part(parent,name,build,template=name){
  if(!templates.has(template)){
    const b=new Batch();
    build(b);
    const mesh=new T.Mesh(geometry(b,false),painted);
    const lamps=geometry(b,true);
    if(lamps){
      const glow=new T.Mesh(lamps,glass);
      glow.name=name+'_Lights';
      mesh.add(glow);
    }
    templates.set(template,mesh);
  }
  const obj=templates.get(template).clone();
  obj.name=name;
  parent.add(obj);
  return obj;
}

part(cabin,'Hull',hull);
part(cabin,'Village',island?inn:town);
part(cabin,'Foundry',foundry);
part(cabin,'Pennants',b=>pennants(b,0,1));

const limbs=['ForePort','ForeStarboard','AftPort','AftStarboard'];
const links=['Upper','Lower','Foot'];
const legs=[];
// Level ground makes the starting and ending contact elevations agree.
const walk=walker(castle,cabin,(parent,build)=>{
  const leg=limbs[Math.floor(legs.length/3)],link=links[legs.length%3];
  const obj=part(parent,leg+'_'+link,build,link);
  legs.push(obj);
  return obj;
},()=>0);
const rotors=[];
const turn=machinery(cabin,(parent,build)=>{
  const name=['Windmill','PortWheel','StarboardWheel'][rotors.length];
  const obj=part(parent,name,build,rotors.length?'Wheel':'Sails');
  rotors.push(obj);
  return obj;
});
assert.equal(legs.length,12);
assert.equal(rotors.length,3);

// Three full strides turn the mill once and each wheel three times. This keeps
// the walking speed and uses a constant breeze close to the default setting.
const duration=3*stride/1.98;
const wind=tau/(duration*.69);
const steps=300;
const channels=[];
for(const obj of [cabin,...legs,...rotors]){
  if(!rotors.includes(obj))channels.push({obj,key:'position',values:[]});
  channels.push({obj,key:'quaternion',values:[]});
}
const times=[];
for(let i=0;i<=steps;i++){
  const f=i/steps,t=duration*f,distance=3*stride*f;
  walk(distance);
  turn(t,distance,wind);
  times.push(t);
  for(const {obj,key,values} of channels){
    const value=obj[key];
    if(key==='quaternion' && values.length){
      const prev=new T.Quaternion().fromArray(values,values.length-4);
      if(prev.dot(value)<0){
        values.push(-value.x,-value.y,-value.z,-value.w);
        continue;
      }
    }
    values.push(...value.toArray());
  }
}
walk(0);
turn(0,0,wind);
// The browser leaves a little clearance for grass. In the standalone model
// put the contact plane at y = 0 so the whole assembly is easy to place.
castle.updateMatrixWorld(true);
const floor=new T.Box3();
for(const foot of legs.filter(obj=>obj.name.endsWith('_Foot')))floor.expandByObject(foot,true);
castle.position.y=-floor.min.y;
const tracks=channels.map(({obj,key,values})=>{
  const Track=key==='position'?T.VectorKeyframeTrack:T.QuaternionKeyframeTrack;
  return new Track(obj.name+'.'+key,times,values).optimize();
});
const clip=new T.AnimationClip('Windpost_Walk_In_Place',duration,tracks);
const buffer=await new GLTFExporter().parseAsync(scene,{binary:true,trs:true,animations:[clip]});

// Re-import the actual binary and check the interpolation, including both
// ends of the clip. Quaternions q and -q represent the same orientation.
const asset=await new GLTFLoader().parseAsync(buffer,'');
const [walkCycle]=asset.animations;
assert.equal(asset.animations.length,1);
assert.equal(walkCycle.tracks.length,channels.length);
assert(Math.abs(walkCycle.duration-duration)<1e-5);
for(const track of walkCycle.tracks){
  const [name]=track.name.split('.');
  assert(asset.scene.getObjectByName(name));
  assert(track.values.every(Number.isFinite));
  const n=track.getValueSize();
  const start=track.values.subarray(0,n),end=track.values.subarray(-n);
  if(n===4){
    const q=new T.Quaternion().fromArray(start).normalize();
    assert(q.angleTo(new T.Quaternion().fromArray(end).normalize())<1e-5,track.name);
  }else assert(start.every((v,j)=>Math.abs(v-end[j])<1e-5),track.name);
}
let triangles=0;
asset.scene.traverse(obj=>{
  if(!obj.isMesh)return;
  const {geometry,material}=obj;
  assert(material.vertexColors && material.side===T.DoubleSide);
  const {position,color}=geometry.attributes;
  assert(color.normalized && color.count===position.count);
  assert(position.array.every(Number.isFinite));
  const index=geometry.index.array;
  assert(index.length%3===0 && index.every(i=>i>=0 && i<position.count),obj.name);
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2];
    assert(a!==b && a!==c && b!==c,obj.name);
  }
  triangles+=geometry.index.count/3;
});
const mixer=new T.AnimationMixer(asset.scene);
mixer.clipAction(walkCycle).play();
const bounds=new T.Box3();
for(let i=0;i<steps;i+=3){
  mixer.setTime(duration*i/steps);
  bounds.union(new T.Box3().setFromObject(asset.scene,true));
}
assert(Math.abs(bounds.min.y)<1e-5);
assert(bounds.max.y>17 && bounds.max.y<19);
const path=process.argv.slice(2).find(s=>!s.startsWith('--'))||new URL(island?'../windpost-lanting.glb':'../windpost.glb',import.meta.url);
await writeFile(path,new Uint8Array(buffer));
console.log(String(path),{
  bytes:buffer.byteLength,triangles,duration:walkCycle.duration,tracks:walkCycle.tracks.length,
  bounds:[bounds.min.toArray(),bounds.max.toArray()]
});
