import test from 'node:test';
import assert from 'node:assert/strict';
import {cashPlan,recentPlan,splitNotes} from '../src/panel.js';
import {positions,stageLayout} from '../src/bundles.js';
import {cumulative,decode} from '../src/ledger.js';

test('every 100 notes makes a bundle, with no lost or duplicated loose notes',()=>{
  for(const n of [0,1,99,100,101,199,200,210,3725,5091,13040,359021]){
    const {bundles,loose}=splitNotes(n);
    assert.equal(100*bundles+loose,n);
    assert(loose>=0&&loose<100);
  }
  assert.deepEqual(splitNotes(cashPlan(99999949).notes),{bundles:0,loose:99});
  assert.deepEqual(splitNotes(cashPlan(99999950).notes),{bundles:1,loose:0});
  assert.deepEqual(splitNotes(3725),{bundles:37,loose:25});
});
test('recent mode includes only the selected and preceding calendar months, even across gaps and January',()=>{
  const sums=cumulative(decode('202610.2.2.1010000.0_202611.1.0.3010000.0_202612.1.2.100000.0_202701.3.1.511000.0_202704.1.0.30000.0'));
  assert.deepEqual(recentPlan(sums,sums[3]),{since:'202612',cents:6110,notes:0,extra:6110});
  assert.deepEqual(recentPlan(sums,sums[4]),{since:'202703',cents:300,notes:0,extra:300});
  assert.deepEqual(recentPlan(sums,sums[2]),{since:'202611',cents:31100,notes:3,extra:1100});
  assert.deepEqual(recentPlan(sums,sums[0]),{since:'202609',cents:10100,notes:1,extra:100});
  assert.equal(recentPlan([],undefined),null);
  assert.equal(recentPlan([],{month:'000000',total:1}),null);
});
test('opening bundles, loose notes and fractions never carry over into the new interval',()=>{
  const sums=cumulative(decode('202610.1.1.999999949.0_202611.1.2.50.0_202612.1.0.50.0'));
  const recent=recentPlan(sums,sums.at(-1));
  assert.deepEqual(recent,{since:'202611',cents:1,notes:0,extra:1});
  assert.deepEqual(splitNotes(recent.notes),{bundles:0,loose:0});
  assert.deepEqual(splitNotes(cashPlan(sums.at(-1).total).notes),{bundles:10,loose:0});
  // Differencing already rounded money would turn this fraction into a cent.
  const tiny=cumulative(decode('202610.1.1.49.0_202611.1.2.1.0_202612.1.1.1.0'));
  assert.equal(recentPlan(tiny,tiny.at(-1)).cents,0);
});
test('the newest bundle and both rows stay on stage and clear of the counter',()=>{
  for(const [w,h] of [[320,310],[390,506],[780,810],[1024,540],[1280,505],[1450,800],[1820,480]]){
    const L=stageLayout(w,h);
    for(const n of [0,1,2,3,5,17,28,39,40,41,75,100,101,9000000]){
      const cast=positions(L,n);
      assert.equal(cast.length,Math.min(n,100));
      assert.equal(new Set(cast.map(p=>p.id)).size,cast.length);
      if(n)assert(cast.some(p=>p.id===n-1&&p.lead));
      for(const p of cast){
        assert(p.x-p.w*.5>=0&&p.x+p.w*.5<=w&&p.y-.375*p.w>=0&&p.y+.375*p.w<=h);
        if(L.wide)assert(Math.abs(p.x-w/2)>=(p.w+L.machine.size)/2);
        else assert(p.y-p.w*.375>=L.machine.y+L.machine.size/1.12);
      }
    }
  }
});
