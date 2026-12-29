import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Batch} from '../src/geometry.js';
import {actors,buildWorld,plant,props} from '../src/world.js';
import {ground,bounds} from '../src/terrain.js';

const html=readFileSync('index.html','utf8');
assert.match(html,/Three\.js[\s\S]*MIT License/);
assert.doesNotMatch(html,/\b(?:src|poster)\s*=\s*["'](?:https?:|[^"']+\.(?:webp|png|jpg|mp4|glb|gltf))|data:(?:image|video)\//i);
assert.ok(!html.includes('/*SCENE*/')&&!html.includes('/*STYLE*/'));
for(const c of bounds())assert.equal(ground(c.x,c.z),c);

const terrain=new Batch(), grove=new Batch(), life=new Batch(true);
const dynamic=life.geometry();
function check(batch){
  assert.ok(batch.count>0 && batch.count%3===0);
  for(const n of batch.data.subarray(0,batch.count*7))assert.ok(Number.isFinite(n));
}
buildWorld(terrain);
check(terrain);
for(const item of props) {
  const [name,x,z]=item;
  assert.equal(ground(x,z)?.wet,false,name+' must have a dry base');
  const before=grove.count;
  plant(grove,item);
  assert.ok(grove.count>before,name+' was not built');
}
check(grove);
assert.ok(terrain.lights.length+grove.lights.length+28<=48,'Lamp budget exceeded');
for(let frame=0;frame<90;frame++){
  actors(life,frame/5,frame%3);
  life.update(dynamic);
  check(life);
  assert.equal(dynamic.drawRange.count,life.count);
}
console.log('OK — offline build, placement, light budget and 90 animation samples');
console.log(terrain.count/3,'static triangles +',grove.count/3,'editable triangles');
