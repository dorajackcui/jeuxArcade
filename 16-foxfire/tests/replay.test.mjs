import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkRecord, replaySteps } from '../src/replay.js';
import { newMatch, observe, chances, proceed, takeAction, positions, randomFrom } from '../src/game.js';
import { choose, doubleChances } from '../src/ai.js';

test('no omniscient replay during play, even after the mirror',()=>{
  const start=newMatch();start.items[0].mirror=true;
  const s=takeAction(start,{type:'mirror',end:'left'});
  assert.equal(checkRecord(s),true);
  assert.deepEqual(replaySteps(s,1),[]);
  assert.equal('log' in observe(s,1),false);
});
test('replay accounts for moves, mixed ownership, private mirrors and fan rotations',()=>{
  let counts={mirror:0,fan:0,draw:0,double:0};
  for(let k=12;k<47;k++){
    const rng=randomFrom(k);
    let state=newMatch(rng);
    const frames=[[],[],[]];
    for(let j=0;j<125;j++){
      assert.ok(checkRecord(JSON.parse(JSON.stringify(state))));
      if(state.phase==='match')break;
      if(state.phase!=='play'){state=proceed(state,rng);continue;}
      const v=observe(state,state.turn);
      const move=choose(v,'gentle',rng);
      counts[move.type]=(counts[move.type]||0)+1;
      if(move.double)counts.double++;
      const expected={
        actor:state.turn,known:[...v.cards],cards:state.tiles.map(c=>c.sign),
        chain:state.chain,lamps:state.lamps,prob:move.double?doubleChances(v):chances(v)[positions(v.cards,move)[0]]
      };
      frames[state.round-1].push(expected);
      state=takeAction(state,move);
    }
    assert.equal(state.phase,'match');
    for(let round=1;round<=state.round;round++){
      const steps=replaySteps(state,round);
      assert.equal(steps.length,frames[round-1].length);
      for(const [idx,e] of steps.entries()){
        const {actor,known,cards,chain,before:lamps,prob}=e;
        assert.deepEqual({actor,known,cards,chain,lamps,prob},frames[round-1][idx]);
      }
    }
  }
  for(const [k,n] of Object.entries(counts))assert.ok(n>0,k+' '+n);
});
test('invalid or empty saves are rejected without disrupting a new game',()=>{
  assert.ok(!checkRecord({tiles:[],log:[]}));
  for (const [key,value] of [['items',[{},{}]],['lamps',[2,'x']],['phase','oops'],['tiles',[]],['wins',['x',0]],['log',[{type:'draw',actor:1}]]]){
    assert.equal(checkRecord({...newMatch(),[key]:value}),false);
  }
});
