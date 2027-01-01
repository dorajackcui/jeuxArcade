import test from 'node:test';
import assert from 'node:assert/strict';
import { YOU, FOX, GREEN, RED, LIMIT, MAX_DEALS, TABLE_SIZE, newMatch, takeAction, observe, usable, proceed, chances, outcome, randomFrom } from '../src/game.js';
import {held,newBag} from '../src/items.js';
import { choose, doubleChances } from '../src/ai.js';

function fixture(cards, opts = {}) {
  const start = newMatch(randomFrom(15));
  const tiles = cards.map((v, i) => ({ id: String(i), sign:v, open:false, seen:[false,false] }));
  return { ...start, items:[0,1].map(()=>newBag(["mirror","fan","bell"],0,Math.random)), tiles, green: cards.filter(x => x === GREEN).length, ...opts };
}
const play = (s, target, double=false, end='left') => takeAction(s, {type:'draw',target,double,end});
const use = (s, type, end='left') => takeAction(s, {type,end});

test('one public clue, one concealed sequence, two accessible ends', () => {
  const rng = randomFrom(0);
  const s = newMatch(rng);
  assert.deepEqual(s.lamps, [3,3]);
  assert.equal(s.green, 4);
  assert.equal(s.tiles.length, 7);
  assert.equal(s.tiles.filter(x=>x.open).length, 1);
  assert.ok(s.tiles[1].open||s.tiles.at(-2).open);
  assert.deepEqual(observe(s, YOU).cards, observe(s, FOX).cards);
  assert.equal(play(s, YOU,false,'middle'),s);
  assert.equal(play(s, 2),s);
  const after = play(s, FOX, false, 'right');
  assert.deepEqual(after.tiles, s.tiles.slice(0,-1));
  assert.equal(s.tiles.length,7);
  assert.deepEqual(after.last.signs, [s.tiles.at(-1).sign]);
});

test('a self blessing keeps initiative just once; all other single moves pass', () => {
  for (const actor of [YOU,FOX]) for (const who of [YOU,FOX]) for (const sign of [GREEN,RED]) {
    const a = outcome([3,3],actor,who,[sign],false);
    assert.equal(a.lamps[who], 3+sign);
    assert.equal(a.lamps[1-who],3);
    assert.equal(a.turn,actor===who && sign===GREEN ? actor:1-actor);
    const b = outcome([3,3],actor,who,[sign],true);
    assert.equal(b.turn,1-actor);
    assert.equal(b.chain,false);
  }
});

test('private mirror knowledge follows the tile and is absent from the rival view and public log', () => {
  const first = fixture([RED, GREEN, GREEN, RED, RED]);
  const seen = use(first,'mirror');
  assert.deepEqual(chances(observe(seen,YOU)),[0,.5,.5,.5,.5]);
  assert.deepEqual(chances(observe(seen,FOX)),Array(5).fill(.4));
  assert.equal('sign' in seen.last,false);
  assert.equal(use(seen,'mirror','right'), seen);
  const moved = use(seen,'fan');
  assert.equal(moved.tiles.at(-1).id,first.tiles[0].id);
  assert.deepEqual(observe(moved,YOU).cards,[0,0,0,0,-1]);
  assert.equal(moved.turn, YOU);
  assert.equal(use(moved,'fan'), moved);
  const sent = play(moved, FOX,false,'right');
  assert.equal(sent.green, 2);
  assert.deepEqual(sent.lamps,[3,2]);
  assert.deepEqual(observe(sent,FOX).cards,[0,0,0,0]);
});

test('conservation gives certainties; mirror availability never discloses a deducible last sign', () => {
  const s = fixture([RED, GREEN, RED]);
  s.tiles[1].open = true;
  assert.deepEqual(chances(observe(s,YOU)), [0,1,0]);
  assert.notEqual(use(s,'mirror'),s);
  const moved = use(s,'fan','right');
  assert.equal(moved.tiles[0].id,'2');
  assert.equal(moved.tiles[2].open,true);
  const single = fixture([GREEN]);
  assert.equal(use(single,'fan'),single);
  assert.equal(play(single,YOU,true),single);
  assert.notEqual(use(single,'mirror'),single);
});

test('bell consumes opposite ends once, with no transient loss or extra turn', () => {
  const start = fixture([RED,RED,GREEN],{lamps:[1,3]});
  const a = play(start,YOU,true);
  assert.equal(a.winner,null);
  assert.deepEqual(a.lamps,[1,3]);
  assert.equal(a.turn,FOX);
  assert.equal(a.green,0);
  assert.equal(a.tiles.length,1);
  assert.equal(a.items[YOU].bell,false);
  assert.equal(a.items[FOX].bell,true);
  const b = play(fixture([GREEN, RED, GREEN]),YOU,true);
  assert.deepEqual(b.lamps,[5,3]);
  assert.equal(b.turn,FOX);
  const c = play(fixture([RED, GREEN, RED],{lamps:[4,1]}),FOX,true);
  assert.equal(c.winner, YOU);
  assert.equal(c.reason,'dark');
  assert.equal(c.lamps[1],0);
});

test('two draws without replacement use conditional odds and account for a known edge', () => {
  const s = fixture([GREEN,RED,GREEN,RED,RED]);
  const odds = doubleChances(observe(s,YOU));
  assert.ok(Math.abs(odds.cancel-.6)<1e-10);
  assert.ok(Math.abs(odds.plus-.1)<1e-10);
  assert.ok(Math.abs(odds.minus-.3)<1e-10);
  assert.deepEqual(doubleChances(observe(use(s,'mirror'),YOU)),{plus:.25,minus:0,cancel:.75});
  s.tiles[4].open = true;
  assert.deepEqual(doubleChances(observe(use(s,'mirror'),YOU)),{plus:0,minus:0,cancel:1});
});

test('a new batch carries lamps, priority and spent items forward', () => {
  const s = fixture([RED,GREEN]);
  const empty = play(use(s,'mirror'),YOU,true);
  assert.equal(empty.phase,'empty');
  assert.equal(empty.winner,null);
  assert.equal(empty.turn,FOX);
  const next = proceed(empty,randomFrom(17));
  assert.equal(next.turn,FOX);
  assert.deepEqual(next.items,empty.items);
  assert.equal(next.deal,2);
  assert.deepEqual(next.lamps,empty.lamps);
  assert.equal(next.turn,FOX);
  const chain = proceed(play(fixture([GREEN]),YOU),randomFrom(1));
  assert.equal(chain.turn,YOU);
  assert.equal(chain.chain,true);
});

test('last batch uses lamp difference and checks boundaries first', () => {
  const end = play(fixture([RED],{deal:MAX_DEALS, lamps:[3,3]}),FOX);
  assert.equal(end.reason,'dawn');
  assert.equal(end.winner,YOU);
  const wrong = play(fixture([GREEN],{deal:MAX_DEALS,lamps:[5,5]}),FOX);
  assert.equal(wrong.reason,'full');
  assert.equal(wrong.winner,FOX);
  assert.equal(wrong.lamps[1],LIMIT);
  const double = play(fixture([GREEN,RED],{deal:MAX_DEALS,lamps:[2,3]}),FOX,true);
  assert.equal(double.reason,'dawn');
  assert.equal(double.winner,FOX);
});

test('round loss gets next opening, only the loser carries items, and two victories finish the match', () => {
  const s = play(fixture([GREEN], {lamps:[5,3]}),YOU);
  assert.equal(s.phase,'round');
  assert.equal(play(s,FOX),s);
  const next = proceed(s,randomFrom(1));
  assert.equal(next.turn,FOX);
  assert.equal(next.round,2);
  assert.deepEqual(next.lamps,[3,3]);
  assert.deepEqual(next.wins,[1,0]);
  assert.equal(held(next.items[0]).length,2);
  assert.equal(held(next.items[1]).length,5);
  assert.deepEqual(next.carry[1],held(s.items[1]));
  const finish = play(fixture([RED],{round:2,wins:next.wins,lamps:[3,1]}),FOX);
  assert.equal(finish.phase,'match');
  assert.equal(finish.winner,YOU);
  assert.deepEqual(finish.wins,[2,0]);
  assert.equal(proceed(finish),finish);
});

test('same observations produce identical decisions even with different concealed orders', () => {
  const a=use(fixture([GREEN,GREEN,RED,RED,RED]),'mirror');
  const b=use(fixture([RED,RED,GREEN,GREEN,RED]),'mirror');
  assert.deepEqual(observe(a,FOX),observe(b,FOX));
  for (const level of ['gentle','normal','expert']) {
    const v=observe({...a,turn:FOX},FOX), w=observe({...b,turn:FOX},FOX);
    assert.deepEqual(choose(v,level,randomFrom(65)),choose(w,level,randomFrom(65)));
  }
});

test('AI takes a visible winning draw', () => {
  for (const level of ['gentle','normal','expert']) {
    const s=fixture([GREEN,RED,RED],{lamps:[4,5],turn:FOX});
    s.tiles[0].open=true;
    const action=choose(observe(s,FOX),level,randomFrom(0));
    assert.equal(takeAction(s,action).winner,FOX);
  }
});

test('seeded matches terminate legally, keep hidden information consistent and never tie at dawn', () => {
  for (let seed=0; seed<150; seed++) {
    const random=randomFrom(seed);
    let state=newMatch(random), guard=0;
    while (state.phase!=='match') {
      assert.ok(guard++ < 3*(TABLE_SIZE*MAX_DEALS+7+MAX_DEALS));
      assert.ok(state.deal<=MAX_DEALS && state.round<=3);
      assert.equal(state.green,state.tiles.filter(t=>t.sign===GREEN).length);
      if(state.reason==='dawn') assert.notEqual(...state.lamps);
      if (state.phase!=='play') { state=proceed(state,random);continue; }
      const knowledge=observe(state,state.turn);
      const p=chances(knowledge);
      assert.ok(p.every(v=>v>=0 && v<=1 && Number.isFinite(v)));
      assert.ok(Math.abs(p.reduce((a,b)=>a+b,0)-state.green)<1e-8);
      const move=choose(knowledge,seed%12===0?'expert':'normal',random);
      if(move.type!=='draw')assert.equal(usable(knowledge,move.type,move.end),true);
      const next=takeAction(state,move);
      assert.notEqual(next,state);
      state=next;
    }
    assert.equal(state.wins[state.winner],2);
    assert.ok(state.round===2 || state.round===3);
    if(state.reason==='dawn')assert.notEqual(...state.lamps);
  }
});
