import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chances } from '../src/game.js';
import { doubleChances } from '../src/ai.js';
test('inference across all two-to-seven card public patterns sums to one',()=>{
  for(let length=2;length<=7;length++) {
    for(let code=0;code<3**length;code++){
      const cards=Array.from({length},(_,k)=>Math.floor(code/3**k)%3-1);
      const known=cards.filter(x=>x===1).length;
      const rest=cards.filter(x=>x===0).length;
      for(let n=0;n<=rest;n++){
        const view={turn:0,items:[{},{}],green:known+n,cards,lamps:[2,4],deal:2,chain:false};
        const probs=doubleChances(view);
        const probSum=probs.plus+probs.minus+probs.cancel;
        assert.ok(Math.abs(probSum-1)<1e-8);
        assert.ok(Math.abs(chances(view).reduce((a,b)=>a+b,0)-view.green)<1e-8);
      }
    }
  }
});
