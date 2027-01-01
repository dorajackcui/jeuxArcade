import { test } from 'node:test';
import assert from 'node:assert/strict';
import { forecast } from '../src/forecast.js';
import { chances, observe, newMatch, randomFrom } from '../src/game.js';
import { doubleChances } from '../src/ai.js';

test('double action labels mention only possible signs',()=>{
  const view=observe(newMatch(randomFrom(8)),0);
  assert.equal(doubleChances(view).plus,0);
  assert.deepEqual(forecast(view,'left',true),['减两灯或相抵','减两灯或相抵']);
  view.cards[0]=-1;view.cards[4]=1;
  assert.deepEqual(forecast(view,'left',true),['相抵 · 换手','相抵 · 换手']);
  view.green=4;view.cards[0]=0;view.cards[4]=0;
  assert.deepEqual(forecast(view,'left',true),['加两灯或相抵','加两灯或相抵']);
});

test('single action tips respect immediate endings, chain and closing batch',()=>{
  const v=observe(newMatch(),0);
  v.lamps=[5,5];v.cards=[1,-1];v.green=1;
  assert.deepEqual(forecast(v,'left',false),['吉 · 满灯获胜','吉 · 狐仙获胜']);
  v.lamps=[1,1];
  assert.deepEqual(forecast(v,'right',false),['凶 · 灯灭落败','凶 · 熄灯获胜']);
  v.chain=true;
  assert.match(forecast(v,'left',false)[0],/换手/);
  v.deal=3;v.cards=[1];v.chain=false;
  assert.match(forecast(v,'left',false)[0],/比灯/);
});

test('inference across all two-to-five card public patterns sums to one',()=>{
  for(let length=2;length<=5;length++) {
    for(let code=0;code<3**length;code++){
      const cards=Array.from({length},(_,k)=>Math.floor(code/3**k)%3-1);
      const known=cards.filter(x=>x===1).length;
      const rest=cards.filter(x=>x===0).length;
      for(let n=0;n<=rest;n++){
        const view={turn:0,items:[{},{}],green:known+n,cards,lamps:[2,4],deal:2,chain:false};
        const probs=doubleChances(view), labels=forecast(view,'left',true);
        const probSum=probs.plus+probs.minus+probs.cancel;
        assert.ok(Math.abs(probSum-1)<1e-8);
        assert.ok(Math.abs(chances(view).reduce((a,b)=>a+b,0)-view.green)<1e-8);
        if(probs.plus===0)assert.doesNotMatch(labels.join(''),/两吉|满灯|加两灯/);
        if(probs.minus===0)assert.doesNotMatch(labels.join(''),/两凶|灭尽|减两灯/);
        if(probs.cancel===0)assert.doesNotMatch(labels.join(''),/相抵/);
      }
    }
  }
});
