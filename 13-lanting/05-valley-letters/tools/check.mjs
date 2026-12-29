// Fast checks before looking at the rendered pictures. No DOM or GPU.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readAtlas} from '../src/land/atlas.js';
import {shapeGround} from '../src/land/sculpt.js';
import {planGrove} from '../src/land/groves.js';
import {selectHamlets,lotDistance} from '../src/town/hamlets.js';
import {frames,eyeOf} from '../src/view/frames.js';
import {gap} from '../src/core/path.js';
import {network,at,trainPose} from '../src/rail/motion.js';
import {timetable,CYCLE} from '../src/rail/service.js';
import {ropeway} from '../src/rail/rope.js';
import {receivers} from '../src/rail/transit.js';
import {signals,indication,turnout} from '../src/rail/block.js';
import {postalTests} from './research/rounds.mjs';
import {postbag} from '../src/rail/transit.js';
import {stationTests} from './research/stations.mjs';
import {continuity,stage} from './research/continuity.mjs';
import {life} from './research/life.mjs';
import {checkLift} from './research/clearance.mjs';
const {abs,min,max,hypot,ceil}=Math;
const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
shapeGround(atlas);
const way=network(atlas.route),line=ropeway(atlas.route.cable);
const service=timetable(way,line);
const freight=receivers(way,line);
const report={};
function check(name,value,low,high){
  report[name]=Number(value.toFixed(7));
  assert.ok(value>=low&&value<=high,name+' = '+value+' (expected '+low+' … '+high+')');
}
function stations(){
  const [g,w,m]=way.route.stops;
  check('chainage',way.main.length,4248,4330);
  check('passing',way.loop.length,142,177);
  check('bridges',atlas.route.bridges.length,5,8);
  let pin=0,wire=0,grade=0,arm=0,wheels=0;
  let deck=-Infinity,platform=0,outer=0;
  for(const [k,route] of [way.main,way.branch].entries()){
    const a=k?way.siding(m):m;
    for(let step=0;step<=ceil((a-g)/.57);step++){
      const s=min(a,g+step*.57);
      const {trailer:t,forward:f,rear:r,center}=trainPose(route,s);
      const rod=at(t.bar.matrix,0,0,1.29);
      pin=max(pin,gap(rod,at(t.matrix,0,.639,3.15)));
      for(const car of [f,r]){
        wheels=max(wheels,gap(at(car.matrix,0,0,10.74),route.locate(car.drive)));
        for(const side of [-1,1]){
          for(const z of [0,5.072,10.74,14.21]){
            const [x,y,u]=at(car.matrix,side*1.326,.27,z);
            const near=route.frame(s+car.sign*z);
            const v=abs((x-near.x)*near.co-(u-near.z)*near.si);
            outer=max(outer,v);
            deck=max(deck,atlas.height(x,u)-y);
          }
        }
      }
      const c=f.collector;
      grade=max(grade,abs(center.grade));
      arm=max(arm,hypot(c.x,c.z));
      const p=at(f.matrix,0,5.518*c.stretch+c.offset,11.048);
      wire=max(wire,abs(p[1]-route.locate(c.s)[1]-5.52));
    }
    for(const s of [g,w,m]){
      const origin=k?way.siding(s):s;
      const stop=trainPose(route,origin);
      for(const car of [stop.forward,stop.rear]){
        const side=k&&s===w?-1:1;
        const [x,y,z]=at(car.matrix,side*car.sign*1.343,.596,5.072);
        const f=route.frame(origin+car.sign*5.072);
        const offset=abs((x-f.x)*f.co-(z-f.z)*f.si);
        // Floor can sit just above the edge. No full stair at the door.
        platform=max(platform,abs(y-f.y-.563));
        assert.ok(offset<1.46,JSON.stringify({s,k,offset}));
      }
    }
  }
  check('couplingError',pin,0,.000011);
  check('driveBogieError',wheels,0,.00011);
  check('overheadHeightError',wire,0,.00001);
  check('panDrift',arm,0,.38);
  check('grade',grade,.04,.055);
  check('sweptRadius',outer,1.33,2.4);
  check('groundExcess',deck,-5,.01);
  check('platformStep',platform,0,.116);
}

function timetableChecks(){
  let gapMin=Infinity,speed=0,stopSeconds=0,family=0;
  const indications=signals.map(()=>new Set());
  let previous,lastOwner;
  const seen=new Set();
  for(let k=0;k<CYCLE*8;k++){
    const t=k/8,state=service.at(t),{lift,cars:[A,B]}=state;
    for(const f of [lift,A,B]){
      assert.ok(!f.open||((f.place!=null)&&f.speed===0),'A door opened between stations');
      speed=max(speed,abs(f.speed));
    }
    if(previous){
      for(const [f,g] of [[lift,previous.lift],[A,previous.cars[0]],[B,previous.cars[1]]]){
        assert.ok(abs(f.s-g.s)<1.191,'Jump at '+t);
      }
    }
    const meet=A.place==='winter'&&B.place==='winter';
    if(meet){
      assert.equal(A.side,-B.side);
      stopSeconds+=.125;
    }
    // Two 2.7-m coaches and the mail truck on the two passing tracks.
    if(abs(A.chain-B.chain)<56){
      for(let s=-22;s<=15;s+=.5){
        const p=A.pose.path.locate(A.s+s);
        const other=B.pose.path.locate(B.s+min(15,max(-15,A.chain+s-B.chain)));
        gapMin=min(gapMin,gap(p,other));
      }
      family++;
    }
    for(const [i,key] of signals.entries()){
      const aspect=indication(key,state);
      indications[i].add(aspect);
      for(const car of [A,B]){
        if(car.direction!==key.dir||key.id!=null&&key.id!==car.id)continue;
        if(!car.place&&abs((key.s-car.chain)*key.dir-14.92)<.6)
          assert.equal(aspect,2,'red aspect '+key.name+' at '+t);
      }
    }
    for(const s of [way.start+3.61,way.end-3.61])for(const car of [A,B]){
      const d=s-car.chain;
      if(d>=-(car.id?15:22)&&d<=15)
        assert.equal(turnout(state,s),!!car.id,'turnout at '+t);
    }
    const q=freight.locate(state);
    if(q)seen.add(q.place);
    const active=Number(A.loaded)+Number(B.loaded)+Number(lift.loaded)+Number(!!freight.shipment(t));
    assert.equal(active,t<1102||t>=1702?1:0,'mail ownership at '+t);
    if(lastOwner&&q)assert.ok(gap(freight.position(lastOwner),freight.position(q))<1.202,'cargo jumped at '+t);
    lastOwner=q;
    previous=state;
  }
  for(const a of indications)assert.equal(a.size,3);
  assert.deepEqual([...seen].sort(),['air','depot','intake','load','train','turn','unload','up']);
  check('bothTrainsAtWinteregg',stopSeconds,58,58);
  check('maxSpeed',speed,6,9);
  check('passingSamples',family,280,3000);
  check('passingCentres',gapMin,3.02,3.61);
  let error=0;
  for(const id of [0,1,'lift'])for(const back of [false,true]){
    const lo=id==='lift'?0:way.route.stops[0],hi=id==='lift'?line.length:way.route.stops[2];
    for(let k=0;k<=200;k++){
      const s=lo+(hi-lo)*k/200;
      const t=service.when(s,back,id);
      const state=service.at(t);
      const passage=id==='lift'?state.lift.s:state.cars[id].chain;
      error=max(error,abs(s-passage));
    }
  }
  check('seekError',error,0,.0001);
  let handoff=0;
  for(const t of [-74,282,292,297,316,322,1005,1026]){
    for(const [x,y,z] of [[0,0,0],[postbag.x,postbag.y,postbag.z],[1,1,1],[-1,0,-1]]){
      const sample=t=>freight.position(freight.locate(service.at(t)),x,y,z);
      handoff=max(handoff,gap(sample(t-.0001),sample(t+.0001)));
    }
  }
  check('cargoHandover',handoff,0,.000001);
}

function fit(){
  const mail=postalTests(atlas);
  assert.deepEqual(mail.hits,[]);
  check('walkChecks',mail.tests,10000,200000);
  check('carrierPickup',mail.dist,0,.0001);
  check('arrivalAtInn',mail.finish,0,.0001);
  const station=stationTests(atlas);
  assert.deepEqual(station.hits,[]);
  check('stationChecks',station.tested,4000,100000);
  const c=checkLift(atlas);
  check('minimumLiftClearance',c.gapMin,.36,5);
  check('rollerMaxError',c.error,0,.005);
  check('pylonHits',c.collisions.length,0,0);
  const houses=selectHamlets(atlas),trees=planGrove(atlas);
  check('houseClusters',houses.length,400,1500);
  check('treeCount',trees.points.length,30000,150000);
  const clearance=life(atlas,way,line,trees,houses);
  check('thermalSamples',clearance.checks,10000,200000);
  check('birdClearance',clearance.air,3,90);
  check('wireClearance',clearance.wire,16,300);
  check('flockSeparation',clearance.neighbour,1.62,20);
  check('pastureSetback',clearance.grass,2,12);
  const film=continuity(stage(atlas),trees,houses,24);
  check('cinemaViews',film.frames,10000,35000);
  assert.deepEqual(film.errors,[]);
  const issues=[];
  for(const [id,view] of Object.entries(frames))if(view.lens){
    const [x,y,z]=eyeOf(view);
    if(y<atlas.height(x,z)+.12)issues.push({id,ground:y-atlas.height(x,z)});
    for(const t of houses)if(y<t.y+t.h+t.rise&&lotDistance(t,x,z)<.12)issues.push({id,house:t.id});
    for(const t of trees.points){
      if(y<t.y+t.h&&hypot(t.x-x,t.z-z)<t.w*(t.type?.34:.241)*min(1,(t.y+t.h-y)/t.h+.37))
        issues.push({id,tree:t.id});
    }
  }
  assert.deepEqual(issues,[]);
  report.views=Object.keys(frames).length;
}
for(const fn of [stations,timetableChecks,fit]){
  try{fn()}finally{console.log(JSON.stringify({[fn.name]:{...report}}));for(const k in report)delete report[k]}
}
