// Check the player's walk through an entire station using the actual
// platform furniture. No basis in the public operator's real procedures.
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {readAtlas} from '../../src/land/atlas.js';
import {shapeGround} from '../../src/land/sculpt.js';
import {shutter} from '../../src/stations/depot.js';
import {prepare} from './stations.mjs';
import {collisionMesh} from './clearance.mjs';
import {gateAngle} from '../../src/stations/depot.js';
import {rounds} from '../../src/life/post.js';
import {postbag} from '../../src/rail/transit.js';
import {gap} from '../../src/core/path.js';
import {travellers} from '../../src/life/riders.js';

const box=(a,b)=>new T.Box3(new T.Vector3(...a),new T.Vector3(...b));
const body=[box([-.132,.326,-.137],[.132,1.23,.124]),box([-.141,1.23,-.089],[.141,1.692,.152])];
const sack=[box([-.33,.017,-.18],[.33,.51,.271]),box([-.146,.532,-.03],[.146,.706,.033])];

export function postalTests(atlas){
  const {ctx,rows}=prepare(atlas);
  const route=rounds(ctx);
  const {depot:d,village:m}=ctx.sites;
  let tests=0;
  const hits=[],seen=new Set();
  const pair=[travellers(ctx,false),travellers(ctx,true)];
  let couplet=100,waypoint=0;
  const walkers=[];
  for(const [s,e] of [[0,22],[276,326],[1001,1198]]){
    for(let t=s;t<=e;t+=.125){
      const state=ctx.service.at(t);
      const a=pair.map(fn=>fn(state));
      if(a[1]&&a[0]){
        const distance=gap(a[0].site.p(),a[1].site.p());
        if(distance<couplet){couplet=distance;waypoint=t}
      }
      for(const actor of a)if(actor)walkers.push({...actor,phase:t,at:actor.site.p()});
    }
  }
  const poses=[];
  for(let k=1018*8;k<1261*8;k++){
    const phase=k/8;
    const {w,pose,bag}=route(phase);
    const [x,y,z]=w.site.p();
    poses.push({phase,w,pose,bag,x,y,z});
  }
  for(const row of rows){
    if(Math.abs(ctx.sites.winter.inside(row.x,row.y,row.z)[2])<620)continue;
    const dynamicGate=row.name.startsWith('Landing ');
    const mesh=collisionMesh(b=>b.matrix(row.s.matrix,t=>{
      row.build(t,ctx,0);
      if(row.update!==shutter&&!dynamicGate)row.update?.(t,ctx,0,0);
    }));
    for(const {phase,site,dye,pose,scale,at:[x,y,z]} of walkers){
      const key=dye+row.name;
      if(seen.has(key)||Math.hypot(row.x-x,row.z-z)>row.radius+4)continue;
      const matrix=site.matrix.clone().scale(new T.Vector3(scale,scale,scale));
      tests++;
      const hull=body.map(q=>q.clone());
      // On the stairs the knee and hip rise half a tread before the
      // weight transfer. Add the height of the footfall to the pose.
      if(pose.feet)for(const part of hull)part.translate(new T.Vector3(0,-pose.drop,0));
      let hit=mesh.test(matrix,hull,.008);
      if(dynamicGate&&!hit&&Math.abs(row.s.inside(x,y,z)[0]-2.757)<.68){
        const scene={...ctx,travel:ctx.service.at(phase)};
        const gates=collisionMesh(b=>b.matrix(row.s.matrix,t=>row.update(t,scene,phase,0)));
        hit=gates.test(matrix,hull,.008);
        tests++;
      }
      if(hit){
        seen.add(key);
        hits.push({obj:row.name,name:dye,phase,...hit,at:row.s.inside(x,y,z).map(n=>+n.toFixed(2))});
      }
    }
    for(const {phase,w,bag,x,y,z} of poses){
      if(Math.hypot(row.x-x,row.z-z)>row.radius+4)continue;
      const check=(name,matrix,boxes)=>{
        const key=row.name+name;
        if(seen.has(key))return;
        tests++;
        const hit=mesh.test(matrix,boxes,.001);
        if(!hit)return;
        seen.add(key);
        hits.push({obj:row.name,name,phase,...hit,at:m.inside(x,y,z).map(q=>+q.toFixed(2))});
      };
      check('post',w.site.matrix,body);
      if(bag&&phase<1127.32)check('parcel',bag.matrix,sack);
    }
  }
  for(const {phase,w} of poses){
    const [x,,z]=d.inside(...w.site.p());
    if(x>7.834&&x<9.22&&Math.abs(z-.29)<1.81){
      if(gateAngle(phase)>.01)hits.push({phase,name:'raised bridge'});
      tests++;
    }
  }
  const a=route(1036).bag,freight=ctx.freight;
  const q=freight.shipment(1036);
  const dist=gap(a.p(),freight.position(q,postbag.x,postbag.y,postbag.z));
  const back=route(1127.317).bag;
  const finish=gap(back.p(),route(1127.31699).bag.p());
  return {tests,dist,finish,hits,couplet,waypoint};
}

if(import.meta.url===pathToFileURL(process.argv[1]).href){
  const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
  shapeGround(atlas);
  console.log(JSON.stringify(postalTests(atlas)));
}
