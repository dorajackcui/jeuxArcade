import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {Group,Vector3} from 'three';
import {Batch} from '../src/geometry.js';
import {meadow,level} from '../src/meadow.js';
import {horizon} from '../src/horizon.js';
import {chimneys,seeds,fireflies} from '../src/works.js';
import {swifts} from '../src/swifts.js';
import {walker,footprint,duty,stride} from '../src/walker.js';

const html=readFileSync('index.html','utf8');
assert(!html.includes('/*SCENE*/')&&!html.includes('/*STYLE*/'));
assert(!/data:(image|video)\/|<script[^>]+src=|<img\s|<video\s/i.test(html));
assert(html.includes('MIT License'));
const glb=readFileSync('windpost.glb');
assert.equal(glb.toString('ascii',0,4),'glTF');
assert.equal(glb.readUInt32LE(8),glb.length);
const data=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)));
assert.equal(data.animations[0].channels.length,29);
assert(!data.buffers.some(b=>b.uri));

const geo=meadow();
assert(geo.getAttribute('root').count===geo.getAttribute('position').count);
assert(geo.getAttribute('position').data.array.every(Number.isFinite));
const distant=new Batch();
horizon(distant);
assert(distant.data.every(Number.isFinite));
const deck=new Group(),legs=[];
const animate=walker(new Group(),deck,()=>{
  const mesh=new Group();
  legs.push(mesh);
  return mesh;
});

const prev=[],vertical=new Vector3(0,3.12,0);
let drift=0,error=0;
for(let j=0;j<=2400;j++){
  const d=j*stride/192;
  animate(d);
  for(let i=0;i<4;i++){
    const q=footprint(i,d);
    const p=prev[i];
    if(q.phase<=duty){
      assert(Math.abs(q.y-level(q.x+d,q.z))<1e-6);
      if(p && p.phase<q.phase && p.phase<=duty)drift=Math.max(drift,Math.abs(q.x+d-p.world));
    }
    prev[i]={phase:q.phase,world:q.x+d};
    const shin=legs[i*3+1],sole=legs[i*3+2];
    const ankle=vertical.clone().applyQuaternion(shin.quaternion).add(shin.position);
    const contact=new Vector3(0,.49,0).applyMatrix4(sole.matrix);
    error=Math.max(error,ankle.distanceTo(contact));
  }
}
assert(drift<1e-7 && error<1e-6);
const moving=new Batch(true);
const buffer=moving.geometry();
for(let j=0;j<80;j++){
  const t=j*.31;
  moving.count=0;
  chimneys(moving,t,j%2?1.7:0);
  moving.update(buffer);
  assert(moving.data.subarray(0,moving.count*7).every(Number.isFinite));
  moving.count=0;
  swifts(moving,t);seeds(moving,t*1.98);fireflies(moving,t,t*1.98,0);
  moving.update(buffer);
  assert(moving.data.subarray(0,moving.count*7).every(Number.isFinite));
}
console.log('OK — offline build, GLB, scenery, dynamic buffers, 2,401 gait samples',{drift,error});

const {inn}=await import('../src/inn.js');
const {mist,wharf}=await import('../src/mist.js');
const {rim}=await import('../src/rim.js');
const {islandViews}=await import('../src/engine.js');
const building=new Batch(),shore=new Batch();
inn(building);rim(shore);
for(const batch of [building,shore]){
  assert(batch.count>10000 && batch.count%3===0);
  assert(batch.data.subarray(0,batch.count*7).every(Number.isFinite));
  assert(batch.lights.every(p=>p.every(Number.isFinite)&&p[3]>0&&p[4]>0));
}
assert(building.lights.length+shore.lights.length+6<=48);
for(const pose of islandViews)assert(pose.every(Number.isFinite));
const lawn=meadow(true);
assert.equal(lawn.getAttribute('root').count,lawn.getAttribute('position').count);
assert(lawn.getAttribute('position').data.array.every(Number.isFinite));
for(let j=0;j<90;j++){
  const t=.21*j,w=j%2?1.7:0;
  for(const f of [mist,wharf]){
    moving.count=0;
    f(moving,t,w);
    if(f===wharf){
      seeds(moving,t*1.98,0);
      fireflies(moving,t,t*1.98,0,true);
    }
    moving.update(buffer);
    assert(moving.data.subarray(0,moving.count*7).every(Number.isFinite));
  }
}
const innGlb=readFileSync('windpost-lanting.glb');
assert.equal(innGlb.toString('ascii',0,4),'glTF');
assert.equal(innGlb.readUInt32LE(8),innGlb.length);
const village=JSON.parse(innGlb.toString('utf8',20,20+innGlb.readUInt32LE(12)));
assert.equal(village.animations[0].channels.length,29);
assert(!village.buffers.some(b=>b.uri));
console.log('OK — island, lamps, dynamic figures, second GLB',
 {inn:building.count/3,bank:shore.count/3,lamps:building.lights.length+shore.lights.length+6});

const {Mesh,MeshBasicMaterial,DoubleSide,Raycaster}=await import('three');
const {ground,pasture,grasses}=await import('../src/prairie.js');
const {ranges}=await import('../src/ranges.js');
const {grassViews}=await import('../src/engine.js');
for(const pose of grassViews)assert(pose.every(Number.isFinite));

function prairieBatch(build,...args){
  const batch=new Batch();
  build(batch,...args);
  assert(batch.count>0 && batch.count%3===0);
  assert(batch.data.subarray(0,batch.count*7).every(Number.isFinite));
  return batch;
}

// Compare every shared vertex, including the ends of the snowline cuts.
function edge(batch,x){
  const points=new Set();
  for(let i=0;i<batch.count*7;i+=7)if(batch.data[i]===x)
    points.add(batch.data[i+1]+','+batch.data[i+2]);
  assert(points.size>1);
  return points;
}
const cycles=256,samples=96,terrain=new Map();
const soil=new MeshBasicMaterial({side:DoubleSide});
let previousEdge,seams=0,ridgeSeams=0;
for(let k=-1;k<=Math.ceil((cycles*stride+6)/48);k++){
  const batch=prairieBatch(pasture,k);
  if(previousEdge){
    assert.deepEqual(edge(batch,k*48-24),previousEdge,'pasture seam '+k);
    seams++;
  }
  previousEdge=edge(batch,k*48+24);
  terrain.set(k,new Mesh(batch.geometry(),soil));
}
for(const side of [-1,1]){
  let end;
  for(let k=-7;k<=14;k++){
    const batch=prairieBatch(ranges,k*192,(k+1)*192,side);
    if(end){
      assert.deepEqual(edge(batch,k*192),end,'ridge seam '+k+' on side '+side);
      ridgeSeams++;
    }
    end=edge(batch,(k+1)*192);
  }
}

// Regenerate the same cells in reverse order. Wind may bend tips on the GPU
// but the complete input geometry, colours and root heights must be stable.
const cells=[[-5,1],[0,0],[1,0],[19,-2],[60,2]];
const patch=([i,j])=>{
  const b=prairieBatch(grasses,i,j);
  return b.data.slice(0,b.count*7);
};
const patches=cells.map(patch);
assert.notDeepEqual(patches[1],patches[2]);
for(let i=cells.length-1;i>=0;i--)assert.deepEqual(patch(cells[i]),patches[i]);

// Measure the transformed rig itself, not just footprint() targets. Test
// planted feet against both the continuous function and rendered triangles.
const convoy=new Group(),house=new Group(),parts=[];
convoy.add(house);
const walk=walker(convoy,house,parent=>{
  const part=new Group();
  parent.add(part);parts.push(part);
  return part;
},ground);
const down=new Raycaster(new Vector3(),new Vector3(0,-1,0));
const point=(object,y=0)=>new Vector3(0,y,0).applyMatrix4(object.matrixWorld);
const planted=[];
const toes=[-.63,0,.63,Math.PI].map(a=>{
  const len=(a===0?1.05:.89)*(a===Math.PI?.84:1);
  return new Vector3(len*Math.cos(a),0,-len*Math.sin(a));
});
let tipError=0;
let support=0,slip=0,heightError=0,meshError=0,jointError=0,touchdowns=0;
for(let j=0;j<=cycles*samples;j++){
  const d=j*stride/samples;
  convoy.position.x=d;
  walk(d);
  convoy.updateMatrixWorld(true);
  assert(house.matrixWorld.elements.every(Number.isFinite));
  for(let i=0;i<4;i++){
    const [thigh,shin,foot]=parts.slice(3*i,3*i+3);
    jointError=Math.max(jointError,point(thigh,3.42).distanceTo(point(shin)),
      point(shin,3.12).distanceTo(point(foot,.49)));
    if(footprint(i,d,ground).phase>duty){planted[i]=null;continue}
    support++;
    const sole=point(foot);
    for(const toe of toes){
      const p=toe.clone().applyMatrix4(foot.matrixWorld);
      tipError=Math.max(tipError,Math.abs(p.y-.02-ground(p.x,p.z)));
    }
    // The model leaves 2 cm of clearance for compressed grass.
    heightError=Math.max(heightError,Math.abs(sole.y-.02-ground(sole.x,sole.z)));
    if(!planted[i]){
      planted[i]=sole;
      touchdowns++;
      down.ray.origin.set(sole.x,20,sole.z);
      const [hit]=down.intersectObject(terrain.get(Math.round(sole.x/48)),false);
      assert(hit,'missing pasture under foot '+i+' at '+d);
      meshError=Math.max(meshError,Math.abs(sole.y-.02-hit.point.y));
    }
    slip=Math.max(slip,sole.distanceTo(planted[i]));
  }
}
assert(support>0 && touchdowns>=4*cycles);
assert(slip<1e-7 && heightError<1e-7 && jointError<1e-6 && meshError<.002 && tipError<.02);
console.log('OK — prairie seams, grass regeneration and world-space gait',{
  seams,ridgeSeams,grassCells:cells.length,metres:cycles*stride,poses:cycles*samples+1,
  support,touchdowns,slip,heightError,meshError,jointError,tipError
});
