// Offline checks against the emitted meshes. No browser, build or survey
// downloads are required. Run with npm test from 04-murren.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Vector3} from 'three';
import {Batch} from '../src/geometry.js';
import {actors,buildWorld,plant,props,configureArt} from '../src/world.js';
import {sites,dem} from '../src/survey.js';
import {alps} from '../src/alps.js';
import {samples,relief} from '../src/relief.js';
import {lightFS} from '../src/materials.js';
import {U,Y,lots,blocks,lanes,height,surveyed,point,ground,distance,laneDistance,canPlant} from '../src/terrain.js';

const {min,max,abs,hypot}=Math;
const errors=[],review=[];
const expect=(ok,msg)=>{if(!ok)errors.push(msg)};
const fixed=v=>v.toFixed(2);
const label=(x,z)=>'('+fixed(x)+', '+fixed(z)+')';
const source=name=>readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8');
const metres=y=>1651+(y-2)*U;
const bytes=b=>Buffer.from(b.data.buffer,b.data.byteOffset,b.count*28);
const kinds=new Set();

function validate(b,name){
  const a=b.data.subarray(0,b.count*7);
  assert.ok(b.count>0&&b.count%3===0&&a.length===b.count*7,name+' vertex count');
  for(let i=0;i<a.length;i+=7){
    const tag=a[i+6];
    if(!Number.isFinite(a[i]+a[i+1]+a[i+2]) ||
      !(min(a[i+3],a[i+4],a[i+5])>=0&&max(a[i+3],a[i+4],a[i+5])<=1) ||
      !(tag>=0&&tag<18))
      assert.fail(name+' invalid position, pigment or material at vertex '+i/7);
    if(i%21===0){
      if(tag!==a[i+13]||tag!==a[i+20])assert.fail(name+' mixed triangle materials at '+i/21);
      kinds.add(tag);
    }
  }
  for(const p of b.lights)assert.ok(p.length===5&&p.every(Number.isFinite)&&p[3]>0&&p[4]>0,name+' invalid lamp');
}

// Sample cell centres and the interior of cells independently. The village
// uses the 2 m grid. The much coarser alpine data is radial and wraps at north.
assert.equal(U,3.5);
assert.equal(Y(1651),2);
assert.equal(dem.length,10000);
assert.ok(dem.every(Number.isFinite)&&sites.every(r=>r.length===3&&r.every(Number.isFinite)));
assert.deepEqual(sites[0],[-.86,-1.18,1666.25]);
assert.deepEqual(sites[9],[-54.45,16.39,1665.12]);
for(let z=0;z<99;z+=3)for(let x=0;x<99;x+=3){
  const n=x+100*z,u=x*2-99,v=z*2-99;
  const avg=(dem[n]+dem[n+1]+dem[n+100]+dem[n+101])/4;
  assert.ok(abs(surveyed(u,v)-1651-.01*dem[n])<1e-6&&abs(surveyed(u+1,v+1)-1651-.01*avg)<1e-6,
    'DEM orientation or interpolation '+label(u,v));
  const [a,h,b]=point(u,v);
  if(ground(a,b))assert.ok(abs(ground(a,b).y-h)<1e-6,'ground lookup disagrees with mesh');
}
assert.equal(ground(40,40),null);
const profiles=Buffer.from(relief,'base64'),stride=2+8*samples;
assert.ok(samples>2&&profiles.length%stride===0);
let previous=-1;
for(let j=0;j<profiles.length;j+=stride){
  const bearing=profiles.readUInt16LE(j);
  assert.ok(bearing>previous&&bearing-previous<200,'gap or overlap in alpine bearings');
  previous=bearing;
  let radius=0;
  for(let k=j+2;k<j+stride;k+=8){
    const next=profiles.readUInt16LE(k);
    assert.ok(next>radius&&profiles.readUInt16LE(k+2)/4<5000,'invalid alpine sample at '+k);
    radius=next;
  }
  assert.ok(radius>20000,'incomplete alpine profile');
}
assert.ok(previous<36000&&36000-previous+profiles.readUInt16LE(0)<200,'open alpine seam');
const mountain=new Batch();
alps(mountain);
validate(mountain,'alps');
assert.ok(mountain.count>=6*(samples-1)*profiles.length/stride,'missing terrain facets');

// Record top-level placement calls only. Measuring a second copy of each
// house separately would miss errors in the actual placement in buildWorld.
class Scene extends Batch {
  groups=[];
  depth=0;
  at(x,y,z,yaw,s,emit){
    const from=this.count*7;
    this.depth++;
    super.at(x,y,z,yaw,s,emit);
    if(--this.depth===0)this.groups.push({x:x*U,z:z*U,from,to:this.count*7,name:emit.name});
  }
}
function makeWorld(){const b=new Scene();buildWorld(b);return b}
function makeGrove(list=props){const b=new Batch();for(const p of list)plant(b,p);return b}
function checkSupport(b,from,to,name){
  assert.ok(to>from,name+' missing');
  let clearance=Infinity;
  for(let i=from;i<to;i+=7){
    const d=b.data;
    clearance=min(clearance,(d[i+1]-height(d[i]*U,d[i+2]*U))*U);
    if(clearance<=0)return;
  }
  expect(clearance<.08,name+' floats '+fixed(clearance)+' m above terrain');
}

configureArt();
const world=makeWorld(),grove=new Batch();
validate(world,'world');
// The analytic boundary is smooth but the rendered turf uses complete
// two-metre cells. Check the actual triangles under each object's origin.
const cells=new Map(),mesh=world.data;
const tile=(x,z)=>Math.floor(x/2)+256*Math.floor(z/2);
for(let j=0;j<world.count*7;j+=21){
  if(mesh[j+6]!==16)continue;
  const x=(mesh[j]+mesh[j+7]+mesh[j+14])*U/3;
  const z=(mesh[j+2]+mesh[j+9]+mesh[j+16])*U/3;
  const id=tile(x,z);
  cells.set(id,(cells.get(id)??0)+1);
  const y=(mesh[j+1]+mesh[j+8]+mesh[j+15])/3;
  if(abs(y-height(x,z))>.0001)assert.fail('terrain and ground interpolation differ '+label(x,z));
}
assert.ok(cells.size>0&&[...cells.values()].every(n=>n===2),'missing turf triangles');
for(const g of world.groups){
  expect(ground(g.x/U,g.z/U)&&cells.has(tile(g.x,g.z)),g.name+' outside island '+label(g.x,g.z));
  checkSupport(world,g.from,g.to,(g.name||'structure')+' '+label(g.x,g.z));
}
for(const p of props){
  const [type,x,z,s,r]=p,name=type+' '+label(x*U,z*U);
  assert.ok([x,z,s,r].every(Number.isFinite)&&s>0&&ground(x,z)?.wet===false,name+' outside dry ground');
  expect(cells.has(tile(x*U,z*U)),name+' missing turf');
  const start=grove.count*7;
  plant(grove,p);
  checkSupport(grove,start,grove.count*7,name);
  const d=laneDistance(x*U,z*U);
  if(d<-.25)review.push(name+' inside lane by '+fixed(-d)+' m');
  for(const l of blocks)if(distance(l,x*U,z*U)<-.05)review.push(name+' inside building '+l.id);
}
validate(grove,'grove');

// Estimate the plan centroid from the union of projected roof and wall
// triangles, not the average vertex position (which favours ornate facades).
// 20 cm pixels are smaller than a shingle. Exclude the below-ground footings.
function measure(group,lot){
  const data=world.data,plan=new Set(),pitch=.2,spire=new Map();
  let top=-Infinity,tip=-Infinity;
  for(let i=group.from;i<group.to;i+=21){
    const h=metres(max(data[i+1],data[i+8],data[i+15]));
    if(h<lot.elevation+.75)continue;
    const x=data[i]*U,z=data[i+2]*U,u=data[i+7]*U,v=data[i+9]*U,a=data[i+14]*U,b=data[i+16]*U;
    const dx=u-x,dz=v-z,ex=a-x,ez=b-z,area=dx*ez-dz*ex;
    tip=max(tip,h);
    // Surveyed crests exclude chimneys, the hotel turret and the weather
    // vane. The church has a pointed roof, so use its sloping cap facets.
    const span=max(hypot(dx,dz),hypot(ex,ez),hypot(u-a,v-b));
    if(lot.id===0){
      // A course of the square spire ends at one height on all four sides.
      if(abs(area)>.02){
        const level=Math.round(h*1000);
        spire.set(level,(spire.get(level)??0)+1);
        if(spire.get(level)>=4)top=max(top,h);
      }
    }else if(span>=min(lot.w,lot.d)*.45)top=max(top,h);
    if(abs(area)<1e-6)continue;
    for(let j=Math.ceil(min(x,u,a)/pitch);j<=max(x,u,a)/pitch;j++){
      for(let k=Math.ceil(min(z,v,b)/pitch);k<=max(z,v,b)/pitch;k++){
        const px=j*pitch-x,pz=k*pitch-z;
        const s=(px*ez-pz*ex)/area,t=(dx*pz-dz*px)/area;
        if(s>=0&&t>=0&&s+t<=1)plan.add(j*2048+k);
      }
    }
  }
  let x=0,z=0;
  for(const code of plan){
    const j=Math.round(code/2048);
    x+=j*pitch;z+=(code-j*2048)*pitch;
  }
  return {x:x/plan.size,z:z/plan.size,top,tip,area:plan.size*pitch*pitch};
}
const matches=new Set(),results=[];
for(const lot of lots){
  const {id,w,d}=lot;
  const [x,z,peak]=sites[id];
  const dist=g=>hypot(g.x-lot.x,g.z-lot.z);
  const g=world.groups.reduce((a,b)=>dist(a)<dist(b)?a:b);
  assert.ok(dist(g)<2&&!matches.has(g),'missing or duplicate model '+id);
  matches.add(g);
  const m=measure(g,lot);
  const offset=hypot(m.x-x,m.z-z),error=m.top-peak;
  const name=id===0?'Reformierte Kirche':id===9?'Hotel Jungfrau':'Chalet '+id;
  results.push({name,centre:label(m.x,m.z),offset:fixed(offset),crest:fixed(m.top),survey:peak,
    delta:fixed(error),withDetails:fixed(m.tip)});
  // Allow for overhangs and the hotel's composite wings. These limits
  // distinguish a misplaced mass from shifts of a few roof tiles.
  expect(m.area>w*d*.65&&m.area<w*d*2.8,name+' implausible projected area '+fixed(m.area));
  expect(offset<max(1.2,.09*max(w,d)),name+' plan offset '+fixed(offset)+' m');
  expect(abs(error)<.85,name+' roof delta '+fixed(error)+' m');
  expect(!canPlant(x,z,.1),name+' centre is editable grass');
}
assert.ok(lots.some(l=>l.id===0)&&lots.some(l=>l.id===9)&&blocks.length>0);
console.log('Survey comparison in metres, LV95 local X and south-positive Z');
console.table(results);

// Check the carriageways in survey metres. The lots are simple rectangles,
// so report shallow contacts for review (porch, stair or eaves). A centre
// line several metres inside a house is a different, actionable problem.
let roadSamples=0;
for(const [i,{points,width}] of lanes.entries()){
  assert.ok(points.length>1&&width>0&&Number.isFinite(width));
  const nearest=new Map();
  for(let j=1;j<points.length;j++){
    const [x,z]=points[j-1],[a,b]=points[j];
    const n=Math.ceil(hypot(x-a,z-b)/.25);
    assert.ok(n>0&&Number.isFinite(n),'bad lane segment '+i);
    for(let k=0;k<=n;k++){
      const u=x+(a-x)*k/n,v=z+(b-z)*k/n;
      if(!ground(u/U,v/U))continue; // source ways are clipped at the rim
      roadSamples++;
      assert.ok(!canPlant(u,v,.1),'can plant on road '+i);
      for(const l of lots){
        const d=distance(l,u,v);
        nearest.set(l.id,min(d,nearest.get(l.id)??Infinity));
      }
    }
  }
  for(const [id,d] of nearest){
    const msg='lane '+i+' vs building '+id+', centreline clearance '+fixed(d)+' m';
    expect(d>-.9,msg);
    if(d<width/2-.18&&!(id===0&&i===4))review.push(msg);
  }
}
// Check the actual front step in the emitted geometry, using the outer
// tread below the door. Porches face local +Z, including the rotated lots.
for(const [i,id] of [[5,1],[7,2],[8,13],[9,5],[10,14],[11,12]]){
  const l=lots.find(q=>q.id===id),g=world.groups.find(g=>hypot(g.x-l.x,g.z-l.z)<.1);
  const [u,v]=lanes[i].points.at(-1);
  let xSum=0,zSum=0,n=0;
  for(let j=g.from;j<g.to;j+=7){
    const x=world.data[j]*U,z=world.data[j+2]*U,y=metres(world.data[j+1])-l.elevation;
    const forward=(x-l.x)*Math.sin(l.yaw)+(z-l.z)*Math.cos(l.yaw)-l.d/2;
    if(forward>.5&&forward<1.16&&abs(y)<.25){
      xSum+=x;zSum+=z;n++;
    }
  }
  expect(n>0&&hypot(xSum/n-u,zSum/n-v)<lanes[i].width/2,'lane '+i+' misses the step of '+id);
}

const editor=source('editor'),engine=source('engine');
const limit=Number(editor.match(/\blimit\s*=\s*(\d+)/)?.[1]);
const capacity=Number(lightFS.match(/uniform vec4 lamps\[(\d+)\]/)?.[1]);
const lantern=makeGrove([['lantern',0,0,1,0]]);
assert.equal(lantern.lights.length,1);
const lights=world.lights.length+grove.lights.length;
expect(limit>0&&lights>0&&lights+limit<=capacity,'lamps '+lights+' + '+limit+' exceed '+capacity);
assert.ok(engine.includes('length:'+capacity)&&engine.includes('slice(0,'+capacity+')')&&
  lightFS.includes('i<'+capacity+';'),'inconsistent CPU / GPU lamp limits');

// Compare signed vertex data, not just triangle counts. Each geometry
// setting must change the appropriate batch and restoring defaults must
// restore identical data, including random details and lamp placement.
for(const [key,value] of Object.entries({crownScale:.79,treeScale:1.14,leafDetail:.63,
  meadowHeight:1.21,roadValue:.79,eaveDepth:1.15})){
  configureArt({[key]:value});
  const trees=['crownScale','treeScale','leafDetail'].includes(key);
  const sample=trees?makeGrove():makeWorld();
  validate(sample,key);
  expect(!bytes(sample).equals(bytes(trees?grove:world)),key+' has no effect');
}
configureArt();
for(const [base,restored] of [[world,makeWorld()],[grove,makeGrove()]]){
  assert.ok(bytes(base).equals(bytes(restored)),'default geometry did not reset');
  assert.deepEqual(base.lights,restored.lights);
}

// Traverse a complete cat circuit, testing the live dynamic buffer and
// the placement sent to the shadow shader. Check time and wind separately.
const live=new Batch(true),geometry=live.geometry(),paws=[new Vector3(),new Vector3()];
let peak=0;
function frame(t,wind){
  actors(live,t,wind,1,paws);
  live.update(geometry);
  assert.equal(geometry.drawRange.count,live.count);
  validate(live,'animation at '+t);
  peak=max(peak,live.count);
  for(const p of paws){
    const x=p.x*U,z=p.y*U;
    assert.ok(p.toArray().every(Number.isFinite)&&ground(p.x,p.y),'invalid cat placement');
    assert.ok(laneDistance(x,z)<.25,'cat outside the lane '+label(x,z));
    assert.ok(lots.every(q=>distance(q,x,z)>0),'cat in building '+label(x,z));
  }
  return bytes(live);
}
const first=Buffer.from(frame(3.25,1));
assert.ok(!frame(3.25,0).equals(first),'wind does not move the flags');
assert.ok(!frame(3.5,1).equals(first),'clock does not advance');
const path=[];
for(let i=0;i<181;i++){
  frame(i*.25,i%3);
  path.push(paws[0].x*U);
}
assert.ok(max(...path)-min(...path)>8,'travelling cat stuck');
assert.ok(frame(3.25,1).equals(first),'animation did not reset');
// Windows, lanterns, foliage, spring, stream, grass, flags, roads, ground and relief.
for(const tag of [1,2,3,5,6,9,14,15,16,17])expect(kinds.has(tag),'missing material '+tag);
console.log({buildings:matches.size,props:props.length,roadSamples,alpineProfiles:profiles.length/stride,
  lamps:lights,editorSlots:limit,capacity,worldTriangles:world.count/3,groveTriangles:grove.count/3,
  alpineTriangles:mountain.count/3,peakAnimatedVertices:peak,animatedCapacity:live.data.length/7});
if(review.length)console.warn('Review approximate boundary contacts:',review);
assert.ok(!errors.length,errors.join('\n'));
console.log('OK: survey, placement, roads, lighting, animation and reproducible defaults.');
