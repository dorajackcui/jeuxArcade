import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decode,ledgerYears,periodPoints} from '../src/ledger.js';
import {cashPlan,recentPlan} from '../src/panel.js';
const rows=decode('202701.2.500.2500000.10200_202612.3.1200.1230000.1230000_202703.4.700.1000050.10200_000000.1.300.30100.0');

test('a year starts from zero and aggregates only the months in it',()=>{
  assert.deepEqual(ledgerYears(rows,new Date('2026-12-31T15:59:59Z')),['2027','2026','0000']);
  const points=periodPoints(rows,'2027');
  assert.deepEqual(points[0],{month:'202701',count:2,words:500,total:2500000,paid:10200});
  assert.deepEqual(points.at(-1),{month:'202703',count:6,words:1200,total:3500050,paid:20400});
  assert.equal(cashPlan(points.at(-1).total).cents,35001);
  assert.deepEqual(periodPoints(rows,'2025'),[]);
  assert.equal(periodPoints(rows,'0000').at(-1).count,1);
  assert.deepEqual(ledgerYears(decode('empty'),new Date('2026-12-31T16:00:00Z')),['2028','2027']);
  assert.deepEqual(periodPoints(decode('empty')),[]);
});
test('last month crosses the year only when both months are in scope',()=>{
  const all=periodPoints(rows),year=periodPoints(rows,'2027');
  assert.equal(all.at(-1).count,10);
  assert.equal(recentPlan(all,all[2]).cents,37300);
  assert.equal(recentPlan(year,year[0],'2027').cents,25000);
  assert.equal(recentPlan(year,year[0],'2027').since,'202701');
  assert.equal(recentPlan(all,all[2]).since,'202612');
  assert.equal(recentPlan(year,year[1]).cents,10001);
  assert.equal(recentPlan(all,all[0]),null);
});
