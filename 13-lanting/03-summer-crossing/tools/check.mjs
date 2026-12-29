import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Vector3} from 'three';
import {Batch} from '../src/geometry.js';
import {lightFS} from '../src/materials.js';
import {actors,buildWorld,plant,props} from '../src/world.js';
import {ground,bounds} from '../src/terrain.js';
import {road} from '../src/road.js';
import {paddies} from '../src/paddy.js';

const html=readFileSync('index.html','utf8');
assert.match(html,/Three\.js[\s\S]*MIT License/);
assert.doesNotMatch(html,/<(?:img|video)\b|<script\b[^>]+\bsrc=|data:(?:image|video)\//i);
assert.doesNotMatch(html,/\/\*(?:SCENE|STYLE)\*\//);

function check(batch){
  const end=batch.count*7;
  assert.ok(batch.count>0 && batch.count%3===0 && end<=batch.data.length);
  assert.ok(batch.data.subarray(0,end).every(Number.isFinite),'Non-finite geometry');
  for(const bulb of batch.lights){
    assert.ok(bulb.every(Number.isFinite) && bulb[3]>0 && bulb[4]>0,'Invalid lamp');
  }
}

const terrain=new Batch(),grove=new Batch();
buildWorld(terrain);
check(terrain);
for(const c of bounds())assert.equal(ground(c.x,c.z),c);
for(const item of props){
  const [name,x,z]=item;
  assert.equal(ground(x,z)?.wet,false,name+' needs dry land at '+x+','+z);
  const before=grove.count;
  plant(grove,item);
  assert.ok(grove.count>before,name+' missing');
}
check(grove);

// A full editor load of lanterns must fit both CPU and shader arrays.
const editor=readFileSync('src/editor.js','utf8'),engine=readFileSync('src/engine.js','utf8');
const limit=Number(editor.match(/\blimit\s*=\s*(\d+)/)?.[1]);
const capacity=Number(lightFS.match(/uniform vec4 lamps\[(\d+)\]/)?.[1]);
const defaultLights=terrain.lights.length+grove.lights.length;
const lantern=new Batch();
plant(lantern,['lantern',0,0,.95,0]);
assert.equal(lantern.lights.length,1);
const maxLights=defaultLights+limit*lantern.lights.length;
assert.ok(defaultLights>0 && limit>0 && maxLights<=capacity,'Lamp budget exceeded');
assert.match(engine,new RegExp('lamps:.*length:'+capacity+'\\b'));
assert.match(engine,new RegExp('bulbs=.*slice\\(0,'+capacity+'\\)'));
assert.match(lightFS,new RegExp('i<'+capacity+';i\\+\\+'));

const materials=new Set();
for(let j=6;j<terrain.count*7;j+=7)materials.add(Math.floor(terrain.data[j]));
// Windows, lanterns, water, waterfall, foam, cloth, leaves, blades, grains, sign.
for(const kind of [1,2,5,6,7,8,9,12,13,14])assert.ok(materials.has(kind),'Missing material '+kind);

// Rice motion is driven by the height packed into the material tag. All
// roots should stay fixed on their plot, and every tip should bend by height.
const plots=new Batch();
paddies(plots);
let roots=0,tips=0;
for(let j=0;j<plots.count*7;j+=7){
  const x=plots.data[j],y=plots.data[j+1],z=plots.data[j+2],tag=plots.data[j+6];
  if(tag<12 || tag>=14)continue;
  const height=2*(tag-Math.floor(tag));
  assert.ok(Math.abs(height-Math.max(0,y-.08))<2e-6,'Incorrect blade weight');
  if(!height){
    assert.equal(ground(x,z)?.wet,false,'Rice root beyond the paddy');
    roots++;
  }else tips++;
}
assert.ok(roots>0 && tips>roots);

// Test the actual deck and paving under the moving cat for one full route.
// The small offsets allow the ray to fall between adjacent planks.
const lane=new Batch();
road(lane);
const deck=new Mesh(lane.geometry(),new MeshBasicMaterial({side:DoubleSide}));
const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.23);
function supported(x,z){
  return [0,.045,-.045].some(dz=>{
    ray.ray.origin.set(x,.23,z+dz);
    const [hit]=ray.intersectObject(deck,false);
    return hit && Math.abs(hit.point.y-.04)<.03;
  });
}
const life=new Batch(true),dynamic=life.geometry(),paws=[new Vector3(),new Vector3()];
let peak=0,overWater=0,fishVertices=0;
const samples=157;
for(let frame=0;frame<samples;frame++){
  actors(life,frame*.25,frame%3,Math.floor(frame/3)%3,paws);
  life.update(dynamic); // Also catches reallocations of the dynamic buffer.
  check(life);
  assert.equal(dynamic.drawRange.count,life.count);
  peak=Math.max(peak,life.count);
  for(const p of paws)assert.ok(p.toArray().every(Number.isFinite));
  const {x,y:z}=paws[0];
  assert.ok(supported(x,z),'Cat off the lane at '+x+','+z);
  if(ground(x,z)?.wet)overWater++;
  let fish=0;
  for(let i=0;i<life.count*7;i+=7){
    const x=life.data[i],y=life.data[i+1],z=life.data[i+2];
    // Only the fish swim below the bridge in the southern channel.
    if(z<=8.5 || y>=-.3)continue;
    const cell=ground(x,z);
    assert.ok(cell?.wet && Math.abs(y-cell.y)<.1,'Fish outside water at '+x+','+z);
    fish++;
  }
  assert.ok(fish>0,'Missing koi');
  fishVertices+=fish;
}
assert.ok(overWater>0 && overWater<samples,'Cat should cross between land and bridge');

// Isolate the mill from the other clock-driven geometry, without stopping
// the clock. Setting water speed to zero must stop only the wheel here.
function millVertices(t,flow){
  actors(life,t,1,flow);
  const xyz=[];
  for(let i=0;i<life.count*7;i+=7){
    const x=life.data[i],y=life.data[i+1],z=life.data[i+2];
    if(x< -9 && x> -11 && z>1.5 && z<5)xyz.push(x,y,z);
  }
  assert.ok(xyz.length>0);
  return xyz;
}
assert.deepEqual(millVertices(0,0),millVertices(3.25,0));
assert.notDeepEqual(millVertices(0,1),millVertices(3.25,1));
assert.deepEqual(millVertices(3.25,1),millVertices(1.625,2));

console.log('OK — offline build, dry placement, materials, lamps and rice weights',{
  cells:bounds().length,props:props.length,staticTriangles:terrain.count/3,
  editableTriangles:grove.count/3,defaultLights,maxLights,capacity,roots,tips
});
console.log('OK — cat route, koi, wheel speed and dynamic buffer',{
  samples,overWater,fishVertices,peak,capacity:life.data.length/7
});
