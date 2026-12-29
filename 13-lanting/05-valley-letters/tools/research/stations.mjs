// High detail station meshes against the vehicle motion. The whole roof
// and furniture count, not just the centreline of the platform.
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {readAtlas} from '../../src/land/atlas.js';
import {shapeGround} from '../../src/land/sculpt.js';
import {bullwheel} from '../../src/stations/aerial.js';
import {shutter} from '../../src/stations/depot.js';
import {stations} from '../../src/stations/index.js';
import {trainPose,network,at} from '../../src/rail/motion.js';
import {timetable} from '../../src/rail/service.js';
import {receivers} from '../../src/rail/transit.js';
import {liftPose,ropeway} from '../../src/rail/rope.js';
import {collisionMesh,cabinBoxes} from './clearance.mjs';
const bounds=(p,q)=>new T.Box3(new T.Vector3(...p),new T.Vector3(...q));
// A radial envelope tests a full rotation, including the spokes; the
// hub and the shaft are meant to meet, leave those out of the test.
function pulleyVolume(){
  const cuts=20;
  const vols=[];
  for(let j=0;j<cuts;j++){
    const x=5.82*(2*j/cuts-1),u=x+11.64/cuts;
    const z=Math.sqrt(5.82**2-Math.min(x*x,u*u));
    if(Math.abs(x+u)>.212*11.64)vols.push(bounds([x,-.289,-z],[u,.289,z]));
    else for(const k of [-1,1])vols.push(bounds([x,-.289,k>0?1.18:-z],[u,.289,k>0?z:-1.18]));
  }
  return vols;
}
const pallet=[bounds([-1.147,.036,-1.637],[1.147,1.042,1.637]),bounds([-.926,.963,-1.391],[.961,1.311,1.387]),
  bounds([-.121,1.242,-1.582],[.841,1.813,-.727])];
const mounted=[
  bounds([-1.379,.699,-1.46],[1.398,1.456,1.46]),
  bounds([-.948,.268,-5.017],[.948,1.068,5.017]),
  bounds([-.948,.261,-5.802],[.948,.572,5.802]),
  bounds([-.868,.754,-.812],[.868,1.719,.812])
];
const coach=[
  bounds([-1.357,.382,.229],[1.357,3.214,12.984]),
  bounds([-1.299,.423,12.984],[1.299,3.17,14.451]),
  bounds([-1.241,3.205,.089],[1.241,3.934,12.79])
];
const powered=[...coach,bounds([-1.14,3.775,9.475],[1.14,5.636,11.855])];
function opening(side){
  // Door frame at its maximum plug travel, the lower rubber seal,
  // and space for one passenger to step onto the platform.
  const block=(x,y,z,u,v,w)=>bounds([side>0?x:-u,y,z],[side>0?u:-x,v,w]);
  return [block(1.203,.571,3.062,1.518,2.806,7.082),
          block(1.412,.977,3.062,1.552,1.204,7.082),
          block(1.44,.735,4.458,2.918,2.403,5.703)];
}
const truck=[bounds([-1.256,.295,-3.211],[1.256,.817,3.226]),bounds([-1.165,.844,-1.325],[1.165,2.644,1.923])];

export function prepare(atlas){
  const way=network(atlas.route),line=ropeway(atlas.route.cable);
  const freight=receivers(way,line);
  const service=timetable(way,line);
  const ctx={way,line,atlas,freight,service,travel:service.at(20),
    cfg:{eaveDepth:1,crownScale:1,leafDetail:1,wind:1,treeScale:1},stage:new T.Scene(),surface:new T.MeshBasicMaterial()};
  const frames={};
  const {rows}=stations(ctx,frames);
  return {ctx,rows,frames};
}
export function stationTests(atlas,verbose=false){
  const {ctx,rows}=prepare(atlas);
  const {way,line,freight}=ctx;
  let tested=0;
  const hits=[];
  for(const row of rows){
    const {s,x,z,name}=row;
    const range=(a,b)=>Math.hypot(a-x,b-z);
    const anchors=[0,line.length].filter(k=>{
      const f=line.frame(k);
      return range(f.x,f.z)<62;
    });
    const halts=way.route.stops.filter(k=>{
      const f=way.main.frame(k);
      return range(f.x,f.z)<85;
    });
    if(!halts.length&&!anchors.length)continue;
    const batch=collisionMesh(b=>b.matrix(s.matrix,t=>{
      row.build(t,ctx,0);
      if(row.update!==shutter)row.update?.(t,ctx,0,0);
    }));
    const seen=new Set();
    const test=(label,d,matrix,boxes,extra=.044)=>{
      if(seen.has(label))return;
      const hit=batch.test(matrix,boxes,extra);
      tested++;
      if(!hit)return;
      seen.add(label);
      const world=at(matrix,...hit.point);
      hits.push({name,label,d,...hit,local:s.inside(...world).map(x=>+x.toFixed(2))});
    };
    for(const q of anchors){
      if(!name.startsWith('Landing ')){
        const site=q?ctx.sites.upper:ctx.sites.lower;
        const W=bullwheel(site,line,q!==0);
        test('wheel',0,site.matrix.clone().multiply(W.m),pulleyVolume(),.012);
      }
    }
    const ranges=[...(anchors.includes(0)?[[1702,1726]]:[]),
      ...(halts.includes(way.route.stops[0])||anchors.includes(line.length)?[[282,322]]:[]),
      ...(halts.includes(way.route.stops[2])?[[1005,1102]]:[])];
    for(const [low,high] of ranges)for(let t=low;t<high;t+=.37){
      const v=freight.shipment(t);
      const m=new T.Matrix4().makeRotationY(v.yaw).setPosition(v.x,v.y,v.z).premultiply(v.matrix);
      test('pallet',+t.toFixed(2),m,pallet);
      if(row.update===shutter){
        const frame=collisionMesh(b=>b.matrix(s.matrix,g=>shutter(g,{travel:{phase:t}})));
        const hit=frame.test(m,pallet,.044);
        tested++;
        if(hit)hits.push({name,label:'shutter',time:t,...hit});
      }
    }
    for(const k of anchors){
      for(let d=0;d<=32;d+=.368){
        const pose=liftPose(line,k+(k?-d:d),d*.167,1.36,3,.216);
        test('cabin',d,pose.matrix,cabinBoxes);
        test('gear',d,pose.bogie,mounted);
      }
    }
    for(const k of halts){
      for(const id of [0,1]){
        if(id===1&&k!==way.route.stops[1])continue;
        for(let j=-74;j<=74;j++){
          const a=k+j*.88;
          if(a<way.route.stops[0]||a>way.route.stops[2])continue;
          const p=trainPose(id?way.branch:way.main,id?way.siding(a):a,!id);
          test('forward '+id,j,p.forward.matrix,powered);
          if(j===0){
            const side=id===1?-1:1;
            for(const unit of [p.forward,p.rear]){
              test('door '+unit.sign+' '+id,j,unit.matrix,opening(unit.sign*side),.003);
            }
          }
          test('rear '+id,j,p.rear.matrix,coach);
          if(p.trailer)test('van',j,p.trailer.matrix,truck);
        }
      }
    }
    if(verbose)console.log(name,batch.triangles);
  }
  return {tested,hits};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
  shapeGround(atlas);
  console.dir(stationTests(atlas,true),{depth:5});
}
