import assert from 'node:assert/strict';
import {test} from 'node:test';
import {rewindPlan} from '../src/rewind.js';
import {returnFlight,stageLayout} from '../src/bundles.js';
import {project} from '../src/orbit.js';

test('the rewind starts on the current frame, reverses the film and finishes at zero',()=>{
  for(const n of [1,19,99,100,101,201,1548,3725,60000,900000000]){
    const plan=rewindPlan(n,3);
    assert(plan.duration>=550&&plan.duration<=4400);
    assert.equal(plan.remaining(0),n);
    assert.equal(plan.remaining(plan.duration+90),0);
    let prior=n,frame=3;
    for(let ms=0;ms<plan.duration;ms+=4){
      const left=plan.remaining(ms),next=plan.frame(ms);
      assert(left<=prior&&left>0&&Number.isInteger(left));
      assert(next===frame||next===(frame+11)%12);
      prior=left;frame=next;
    }
    assert.equal(plan.remaining(plan.duration),0);
  }
});

test('each strap crosses the intake as its last hundred-note group breaks',()=>{
  for(const n of [100,101,199,200,701,3725,11799]){
    const plan=rewindPlan(n);
    let prior=-1;
    for(let k=plan.bundles;k>=1;k--){
      const end=plan.arrival(k);
      assert(end>prior&&end>=339.999&&end<plan.duration);
      assert.equal(plan.remaining(end-.01),k*100);
      assert.equal(plan.remaining(end+.01),k*100-1);
      prior=end;
    }
  }
});

test('reverse flights stay bounded and clear the stage even when interrupted mid-launch',()=>{
  const L=stageLayout(390,535);
  for(const n of [0,20,100,103,3725,10100,700000000]){
    const plan=rewindPlan(n);
    const draw=returnFlight(L,plan,3010,165);
    for(const ms of [0,70,228,910,plan.duration]){
      let sprites=0;
      const ctx={clearRect(){},save(){},restore(){},scale(){},rotate(){},translate(){},
        drawImage(_,sx,sy,sw,sh,x,y,w,h){
          assert([x,y,w,h].every(Number.isFinite));
          if(sh===216)sprites++;
        }};
      draw(ctx,null,ms,project(14).tray);
      assert(sprites<=100);
      if(n<=10000)assert.equal(sprites,Math.floor(plan.remaining(ms)/100));
      if(ms===plan.duration)assert.equal(sprites,0);
    }
  }
});
