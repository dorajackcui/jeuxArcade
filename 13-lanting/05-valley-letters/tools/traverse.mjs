// Export a renderer-independent camera and transport clock, and measure
// projected displacements in the locked Mürren view.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {readAtlas} from '../src/land/atlas.js';
import {shapeGround} from '../src/land/sculpt.js';
import {stage} from './research/continuity.mjs';
import {traverse} from '../src/view/traverse.js';
import {deg} from '../src/core/math.js';
const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
shapeGround(atlas);
const scene=stage(atlas);
const {service,frames:{twin}}=scene;
assert.deepEqual(twin,{x:-986.7,y:1647.955,z:2236,yaw:43,alt:31,span:161,lens:0,focus:0});
const film=traverse(scene);
const rate=24,frames=[];
const screen=([dx,dy,dz])=>{
  const a=twin.yaw*deg,e=twin.alt*deg;
  return [dx*Math.cos(a)-dz*Math.sin(a),dy*Math.cos(e)-(dx*Math.sin(a)+dz*Math.cos(a))*Math.sin(e)];
};
const stats={},diff=(p,q)=>p.map((x,i)=>x-q[i]);
function high(name,value,t){
  if(!(name in stats)||stats[name].value<value)stats[name]={value,t};
}
let last,phase0=-Infinity,d0,travel=0;
for(let i=0;i<=film.duration*rate;i++){
  const t=i/rate;
  const {view,phase,hours,clock}=film.sample(t);
  const {x,y,z,span,yaw,alt,lens}=view;
  const v=[x,y,z];
  assert(v.every(Number.isFinite));
  assert.deepEqual([span,yaw,alt,lens,view.focus],[161,43,31,0,0]);
  assert(phase>phase0);phase0=phase;
  const moving=service.at(phase,clock);
  if(phase>34&&phase<1000){
    const target=phase<=303?moving.lift.pose.floor:moving.cars[0].pose.center.p;
    const [u,h]=screen(diff(target,v));
    high('subjectX',Math.abs(u),t);high('subjectY',Math.abs(h),t);
  }
  high('heightAboveTerrain',y-atlas.height(x,z),t);
  high('terrainAbovePivot',atlas.height(x,z)-y,t);
  if(last){
    const delta=diff(v,last),d=screen(delta);
    travel+=Math.hypot(...delta);
    high('maxProjectedMetresPerSecond',Math.hypot(...d)*rate,t);
    high('maxPixelsPerFrame540',Math.hypot(...d)*540/161,t);
    if(d0)high('maxProjectedAccel',Math.hypot(...diff(d,d0))*rate**2,t);
    d0=d;
  }
  last=v;
  if(i%3===0)frames.push({t,...view,phase,hour:hours,clock});
}
assert.deepEqual(film.sample(film.duration).view,twin);
assert(stats.subjectX.value<63&&stats.subjectY.value<40);
assert(stats.maxPixelsPerFrame540.value<6.9);
console.log({duration:film.duration,travel,...stats});
if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify({duration:film.duration,frames,chapters:film.track}));
