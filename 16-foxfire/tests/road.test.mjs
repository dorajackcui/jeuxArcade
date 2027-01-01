import test from 'node:test';
import assert from 'node:assert/strict';
import { encounter, newMatch, observe, takeAction, proceed, availableEnds, randomFrom, litWick, usable } from '../src/game.js';
import { solve, choose } from '../src/ai.js';
import { chapters } from '../src/road.js';
import { puzzles, puzzleAt, undoProblem, hintFor, decisionFork } from '../src/puzzles.js';
import { replaySteps } from '../src/replay.js';
import { held, newBag } from '../src/items.js';
import { readProfile, scored, createGame, dayKey, dailyIndex, gameKey, readGames, putSlot, validGame, opponentMove } from '../src/session.js';
const copy=x=>JSON.parse(JSON.stringify(x));
const play=(s,end='left',target=0,double=false)=>takeAction(s,{type:'draw',end,target,double});
const use=(s,type,end='left')=>takeAction(s,{type,end});
const ids=s=>s.tiles.map(t=>t.id.at(-1)).join('');

test('two lessons, one fox, no tools before lesson II and only one batch each',()=>{
  assert.equal(chapters.length,2);
  for(let i=0;i<64;i++){
    const s=encounter('road',0,i);
    assert.equal(s.host,'fox');
    assert.deepEqual(s.items.map(held),[[],[]]);assert.equal(use(s,'fan'),s);
    assert.deepEqual(observe(s,0).cards,[1,0,0,0,-1]);
    const two=play(play(s),'right',1);
    assert.equal(two.turn,1);assert.deepEqual(two.lamps,[4,2]);
    const t=encounter('road',1,i);
    assert.equal(t.host,s.host);
    assert.equal(held(t.items[0]).length,3);assert.ok(t.items[0].mirror);
    assert.notEqual(use(t,'mirror'),t);
    for(const first of [s,t]){
      let a=first;
      while(a.phase==='play')a=play(a);
      assert.equal(a.phase,'match');assert.equal(a.deal,1);
      assert.equal(scored(readProfile(),a).road[a.index],true);
    }
  }
});
function variation(rule,spark=-1){
  const v=encounter('road',1,726);
  return {...v,rule,spark,items:[0,1].map(()=>newBag(['mirror','fan','bell'],0,Math.random))};
}
test('equal puzzle layouts can demand opposite end choices depending on the rule',()=>{
  const [a,b,c]=[1,4,8].map(puzzleAt);
  for(const p of [b,c]){
    assert.deepEqual(a.tiles,p.tiles);assert.deepEqual(a.items,p.items);assert.deepEqual(a.lamps,p.lamps);
  }
  const wins=[a,b,c].map(s=>children(s).filter(canForce).map(n=>n.last.end+'-'+n.last.target));
  assert.deepEqual(wins,[['right-1'],['left-1'],['left-1']]);
  assert.deepEqual([a,b,c].map(s=>play(s,'left',1).tiles.map(t=>t.sign).join(',')),
    ['1,1,-1,-1','1,-1,-1,1','1,1,-1,-1']);
});
test('tide moves the new adjacent sign, mirrors are private, pairs do not shift',()=>{
  const s=variation('tide');
  assert.equal(ids(play(s)),'2341');
  assert.equal(ids(play(s,'right')),'3012');
  assert.equal(ids(play(s,'right',1,true)),'123');
  const a=use(s,'mirror','right');
  const b=play(a);
  assert.equal(observe(b,0).cards[2],s.tiles[4].sign);
  assert.equal(observe(b,1).cards[2],0);
  assert.equal(b.items[0].mirror,false);
});
test('wick travels with sign and passes initiative back after second hand',()=>{
  for(const i of ['spark','summit']){
    const s=variation(i,3);
    const end=s.spark===1?'left':'right';
    const f=use(s,'fan',end);
    assert.ok(litWick(f,end));assert.ok(litWick(observe(f,0),end));
    const n=play(f,end,1);
    assert.equal(n.chain,true);assert.equal(n.turn,0);
    assert.equal(n.spark,-1);
    assert.equal(play(n).turn,1);
    assert.equal(play(f,end,1,true).turn,1);
    assert.equal(play({...f,chain:true},end,1).turn,1);
  }
});
test('frost restricts moves and private tools and permits a bell to take both ends',()=>{
  let s=play(variation('frost'));
  assert.equal(s.lock,'left');assert.deepEqual(availableEnds(s),['right']);
  assert.equal(usable(observe(s,s.turn),'fan','left'),false);
  assert.equal(use(s,'mirror','left'),s);assert.equal(use(s,'fan','left'),s);
  assert.equal(play(s),s);
  assert.equal(play(s,'left',1,true).lock,null);
  s=play(s,'right',1);assert.equal(s.lock,'right');
  s=play(s,'left',0);assert.equal(s.lock,'left');
  s=play(s,'right',1);assert.equal(s.lock,null);
});
test('every lesson replays actual cards, chain, lamps, frost and wick after each committed action',()=>{
  for(let i=0;i<chapters.length;i++)for(let seed=0;seed<32;seed++){
    let s=encounter('road',i,seed), rng=randomFrom(seed);
    const frames=[];
    for(let guard=0;s.phase!=='match';guard++){
      assert.ok(guard<32);
      assert.ok(validGame(copy(s)));
      if(s.phase==='empty'){s=proceed(copy(s)); continue;}
      const v=observe(s,s.turn);
      assert.ok(!('seed' in v || 'index' in v || 'log' in v));
      frames.push([v.cards,s.tiles.map(t=>t.sign),s.lamps,s.spark,s.lock,s.chain]);
      const m=choose(v,seed<3?'expert':'gentle',rng);
      const next=takeAction(s,m);
      assert.notEqual(s,next);s=next;
    }
    assert.ok(validGame(s));
    if(s.reason==='dawn')assert.notEqual(s.lamps[0],s.lamps[1]);
    assert.deepEqual(replaySteps(s,1).map(f=>[f.known,f.cards,f.before,f.spark,f.lock,f.chain]),frames);
  }
});

// An independent search walks the public reducer (including actual tile
// moves), never calls the AI or uses its probability/forecast routines.
function children(s) {
  const results=[];
  for(const end of ['left','right']){
    const fan=use(s,'fan',end);if(fan!==s)results.push(fan);
    for(const target of [0,1]){
      const n=play(s,end,target);
      if(n!==s)results.push(n);
      if(end==='left'){
        const both=play(s,end,target,true);
        if(both!==s)results.push(both);
      }
    }
  }
  return results;
}
function canForce(s) {
  if(s.phase==='match')return s.winner===0;
  const moves=children(s);
  assert.ok(moves.length);
  return s.turn===0?moves.some(canForce):moves.every(canForce);
}
test('all twelve puzzles have exactly one winning first decision against every response',()=>{
  for(const i of puzzles.keys()){
    const start=puzzleAt(i);
    assert.ok(validGame(copy(start)));
    const winning=children(start).filter(canForce);
    assert.equal(winning.length,1,'puzzle '+(i+1));
    assert.notEqual(hintFor(start),hintFor(start,true));
    const solution=solve(observe(start,0));
    assert.deepEqual(takeAction(start,solution.move),winning[0]);
    let s=start;
    for(const m of solution.line) {
      assert.ok(canForce(s));
      s=takeAction(s,m);
    }
    assert.equal(s.winner,0);assert.equal(s.phase,'match');
    const frames=replaySteps(s,1);
    assert.ok(frames.every(f=>f.known.every(Boolean)));
    assert.deepEqual(frames[0].before,start.lamps);
  }
  assert.throws(()=>solve(observe(newMatch(),0)));
});
test('review pinpoints the first error, including an error made after a winning start',()=>{
  let late=0;
  for(const i of puzzles.keys()) {
    let s=puzzleAt(i),count=0;
    assert.equal(decisionFork(s),null);
    while(s.phase==='play'){
      const win=solve(observe(s,s.turn));
      if(!s.turn){
        count++;
        const loss=win.choices.find(c=>c.winner===1);
        if(loss){
          let lost=loss.line.reduce(takeAction,s);
          if(count>1)late++;
          const d=decisionFork(copy(lost));
          assert.deepEqual(d.before,s);
          assert.equal(d.number,count);assert.equal(d.chosenGood,false);
          assert.equal(canForce(d.bad.after),false);assert.equal(canForce(d.good.after),true);
          assert.equal(canForce(d.before),true);
        }
      }
      s=takeAction(s,win.move);
    }
    const d=decisionFork(copy(s));
    assert.equal(d.number,1);assert.equal(d.chosenGood,true);
    assert.equal(canForce(d.bad.after),false);assert.equal(canForce(d.good.after),true);
  }
  assert.ok(late>0);assert.equal(decisionFork(newMatch()),null);
});
test('undo removes a human decision and all intervening replies, including from a result screen',()=>{
  for(const i of puzzles.keys()){
    const start=puzzleAt(i);let s=start;
    const expected=[];
    for(const m of solve(observe(start,0)).line) {
      if(!s.turn)expected.push(s);
      s=takeAction(s,m);
    }
    while(expected.length){s=undoProblem(copy(s));assert.deepEqual(s,expected.pop());}
    assert.equal(undoProblem(s),s);
  }
});
test('daily shifts at UTC+8, same human inputs yield identical decisions even across reloads',()=>{
  assert.equal(dayKey(Date.parse('2026-12-31T15:59:59Z')),'2026-12-31');
  assert.equal(dayKey(Date.parse('2026-12-31T16:00:00Z')),'2027-01-01');
  const indices=new Set();
  for(let i=1;i<=8;i++) {
    const key='2027-01-0'+i;indices.add(dailyIndex(key));
    let a=createGame('day',0,key),b=createGame('day',0,key);
    while(a.phase!=='match'){
      if(a.phase==='empty'){a=proceed(a);b=proceed(copy(b));}
      else{
        a=takeAction(a,opponentMove(a,'gentle'));
        b=takeAction(copy(b),opponentMove(b,'expert'));
      }
      assert.deepEqual(a,b);
    }
  }
  assert.equal(indices.size,4);
});
test('classic save migration, independent slots, earned progress and new day',()=>{
  const classic=newMatch(randomFrom(33));
  let {slots,state,end}=readGames({state:classic,end:'right'});
  assert.equal(end,'right');assert.deepEqual(state,classic);
  const a=play(encounter('road',1,8));
  slots=putSlot(slots,a,'left');
  assert.equal(slots[gameKey(a)].end,'left');
  const daily=createGame('day',0,'2027-03-02');
  slots=putSlot(slots,daily);
  slots=putSlot(slots,createGame('day',0,'2027-03-03'));
  assert.equal(slots[gameKey(daily)],undefined);
  const result=readGames(copy({state:a,slots}));
  assert.deepEqual(result.slots.classic.state,classic);
  assert.equal(result.slots.classic.end,'right');
  const puzzle=puzzleAt(0);
  const finish=solve(observe(puzzle,0)).line.reduce(takeAction,puzzle);
  const p=scored(readProfile(),finish);
  assert.ok(p.puzzles[0] && p.pure[0]);assert.ok(!p.road[0]);
  assert.equal(scored(readProfile(),{...finish,helped:true}).pure[0],false);
  assert.equal(validGame({...a,spark:4}),false);
  assert.equal(validGame({...puzzle,index:50}),false);
  assert.equal(validGame({...puzzle,tiles:classic.tiles}),false);
  assert.equal(validGame({...a,rule:'summit'}),false);
});
