import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decode,cumulative,amount} from '../src/ledger.js';
import {cashPlan} from '../src/panel.js';
import {serve} from '../worker.js';

test('summary links are parsed in month order, including fractional units',()=>{
  const table=decode('202602.3.12345.111149.71149_202601.1.3501.111149.20000');
  const end=cumulative(table).at(-1);
  assert.deepEqual(end,{month:'202602',count:4,words:15846,total:222298,paid:91149});
  assert.equal(amount(end.total),'22.23');
  assert.equal(amount(end.paid),'9.11');
  assert.equal(amount(end.total-end.paid),'13.11');
  assert.equal(amount(1000000000),'100,000.00');
  assert.deepEqual(decode('empty'),[]);
});
test('broken and duplicate handoffs fail closed',()=>{
  for (const s of ['202613.2.3.4.5','202601.1.2.3.4_202601.1.2.3.4','202602.1.0.NaN.2','202604.1','bad',null]) assert.throws(()=>decode(s));
});
test('the displayed balance drives note counts across monthly adjustments',()=>{
  const totals=cumulative(decode('202701.70.123.499950.0_202702.2.111.499950.100_202703.1.33.100.0_202704.2.11.-100.100'));
  assert.deepEqual(totals.map(row=>cashPlan(row.total).notes),[0,0,1,0]);
});

test('no anonymous summary access, no write endpoint, no cache',async()=>{
  const env={VAULT_OWNER:'owner@example.invalid',START_LEDGER:'{"data":"empty"}'},url='https://example.org/summary';
  assert.equal(serve(new Request(url),env).status,401);
  assert.equal(serve(new Request(url,{method:'POST'}),env).status,405);
  const get=email=>new Request(url,{headers:{'oai-authenticated-user-id':'signed-in','oai-authenticated-user-email':email}});
  assert.equal(serve(get('viewer@example.invalid'),env).status,403);
  assert.equal(serve(get(''),env).status,403);
  assert.equal(serve(get('owner@example.invalid'),{START_LEDGER:'private'}).status,403);
  const response=serve(get('Owner@example.invalid'),env);
  assert.match(response.headers.get('cache-control'),/no-store/);
  assert.equal(await response.text(),env.START_LEDGER);
});

test('counter reconciles full hundred-yuan notes and change to the displayed cent',()=>{
  assert.deepEqual(cashPlan(3725000008),{cents:37250000,notes:3725,extra:0});
  assert.deepEqual(cashPlan(5678900),{cents:56789,notes:5,extra:6789});
  assert.deepEqual(cashPlan(999949),{cents:9999,notes:0,extra:9999});
  assert.deepEqual(cashPlan(999950),{cents:10000,notes:1,extra:0});
  for(const n of [-111100,0,1,5432100,10000000,900000000000000]){
    const plan=cashPlan(n);
    assert(plan.notes>=0 && Number.isInteger(plan.notes));
    assert.equal(plan.notes*10000+plan.extra,plan.cents);
    if(n>=0)assert(plan.extra>=0 && plan.extra<10000);
  }
});

test('only a configured Google sheet is shown to the authenticated owner',async()=>{
  const email='owner@example.invalid';
  const page={'/':['text/html',btoa('<a id="open" hidden>Sheet</a>')]};
  const request=new Request('https://example.invalid/',{headers:{
    'oai-authenticated-user-id':'signed-in','oai-authenticated-user-email':email
  }});
  for(const link of [undefined,'bad link','https://example.invalid/spreadsheets/d/abc','https://docs.google.com/document/d/abc']){
    const result=await serve(request,{VAULT_OWNER:email,SHEET_URL:link},page).text();
    assert.ok(result.includes('id="open" hidden'));
  }
  const link='https://docs.google.com/spreadsheets/d/example/edit#gid=1&range=A1';
  const result=await serve(request,{VAULT_OWNER:email,SHEET_URL:link},page).text();
  assert.ok(result.includes('gid=1&amp;range=A1'));
});
