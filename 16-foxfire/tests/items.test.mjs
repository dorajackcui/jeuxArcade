import test from 'node:test';
import assert from 'node:assert/strict';
import {newMatch, observe, proceed, randomFrom, takeAction, usable, availableEnds} from '../src/game.js';
import {held, newBag, RELICS, attached} from '../src/items.js';
import {readGames} from '../src/session.js';
import {replaySteps} from '../src/replay.js';
import {guide, showTally, clearTally} from '../src/display.js';

const keys=s=>s.tiles.map(t=>t.id.at(-1)).join('');
const standalone=(s,type,end='left')=>takeAction(s,{type,end});
const draw=(s,skill=null,end='left',target=0)=>takeAction(s,{type:'draw',skill,end,target});
function fixture(signs=[-1,1,-1,1,1]){
  const s=newMatch(randomFrom(18));
  const tiles=signs.map((sign,i)=>({id:'1-1-'+i,sign,open:false,seen:[false,false]}));
  const green=signs.filter(n=>n===1).length;
  const last={...s.last,green,red:tiles.length-green,layout:signs,open:[]};
  return {...s,tiles,green,last,log:[last],items:[0,1].map(()=>newBag(RELICS,0,randomFrom(2)))};
}
test('1,000 classic openings cover every count, deal three distinct tools and expose one interior card',()=>{
  const sets=new Set(), tools=new Set();
  for(let seed=1;seed<=1000;seed++){
    const s=newMatch(randomFrom(seed));
    const n=s.tiles.length;
    sets.add(n+'-'+s.green);
    assert.equal(s.shown,false);
    assert.deepEqual(s.last.layout,s.tiles.map(c=>c.sign));
    assert.equal(s.last.green+s.last.red,n);
    assert.equal(s.green,s.tiles.filter(c=>c.sign>0).length);
    assert.equal(s.tiles.filter(t=>t.open).length,1);
    assert.ok(s.tiles[1].open||s.tiles.at(-2).open);
    for(const bag of s.items){
      assert.equal(new Set(held(bag)).size,3);
      for(const id of held(bag))tools.add(id);
    }
  }
  assert.deepEqual(sets,new Set(['5-2','5-3','7-2','7-3','7-4','7-5']));
  assert.deepEqual(tools,new Set(RELICS));
});
test('count text is emptied after the reveal and a restored table keeps its seen flag and order',()=>{
  const s=newMatch(randomFrom(613));
  const tally={hidden:true,replaceChildren(){this.innerHTML='';}};
  const doc=globalThis.document;
  try{
    globalThis.document={getElementById:id=>{assert.equal(id,'tally');return tally;}};
    showTally(s);
    assert.ok(!tally.hidden&&tally.innerHTML.includes('吉 × '+s.green)&&tally.innerHTML.includes('凶 × '+s.last.red));
    clearTally();
    assert.equal(tally.hidden,true);
    assert.equal(tally.innerHTML,'');
  }finally{if(doc)globalThis.document=doc;else delete globalThis.document;}
  const saved=readGames(JSON.parse(JSON.stringify({state:{...s,shown:true},end:'right'})));
  assert.equal(saved.state.shown,true);
  assert.equal(saved.end,'right');
  assert.deepEqual(saved.state.tiles,s.tiles);
  assert.deepEqual(replaySteps(saved.state,1),[]);
  assert.equal(guide(saved.state,'right',null),null);
});
test('the third round gives the new loser the lead and two fresh tools, without returning unused winner tools',()=>{
  const a=newMatch(randomFrom(15));
  const b=proceed({...a,phase:'round',winner:0,wins:[1,0]},randomFrom(22));
  assert.equal(b.turn,1);
  assert.deepEqual(b.carry,[[],held(a.items[1])]);
  const left=held(b.items[0]).slice(0,1);
  b.items[0]=newBag(left,0,randomFrom(19));
  const c=proceed({...b,phase:'round',winner:1,wins:[1,1]},randomFrom(33));
  assert.equal(c.turn,0);
  assert.deepEqual(c.carry,[left,[]]);
  assert.equal(held(c.items[0]).length,3);
  assert.equal(held(c.items[1]).length,2);
  assert.ok(c.items[0][left[0]]);
  assert.equal(c.shown,false);
  assert.equal(c.deal,1);
  assert.deepEqual(c.lamps,[3,3]);
});
test('tools may only be used once, by the active player and in the appropriate action',()=>{
  assert.equal(RELICS.length,9);
  for(const key of RELICS){
    const s=fixture();
    const bound=attached.includes(key);
    const invalid=bound?standalone(s,key):draw(s,key);
    assert.equal(invalid,s);
    const n=bound?draw(s,key):standalone(s,key);
    assert.notEqual(n,s,key);
    assert.equal(n.items[0][key],false);
    assert.equal(n.items[1][key],true);
    assert.equal(s.items[0][key],true);
    assert.equal(usable(observe({...n,turn:0},0),key),false);
    assert.equal(n.moves,Number(bound));
  }
});
test('hook draws the second physical card from either end and leaves its neighbour in place',()=>{
  const s=fixture();
  const a=draw(s,'hook');
  assert.equal(keys(a),'0234');
  assert.deepEqual(a.last.ids,['1-1-1']);
  assert.deepEqual(a.lamps,[4,3]);
  assert.equal(a.turn,0);
  const b=draw(s,'hook','right',1);
  assert.equal(keys(b),'0124');
  assert.deepEqual(b.last.ids,['1-1-3']);
  assert.deepEqual(b.lamps,[3,4]);
  assert.equal(b.turn,1);
  const short=fixture([1,-1]);
  assert.equal(draw(short,'hook'),short);
});
test('brush reverses the selected effect while counting the removed card by its actual face',()=>{
  const s=fixture();
  const a=draw(s,'brush');
  assert.deepEqual(a.last.raw,[-1]);
  assert.deepEqual(a.last.signs,[1]);
  assert.deepEqual(a.lamps,[4,3]);
  assert.equal(a.green,3);
  assert.ok(a.chain);
  const b=draw(s,'brush','right',1);
  assert.equal(b.green,2);
  assert.deepEqual(b.lamps,[3,2]);
  assert.equal(b.turn,1);
});
test('candle grants only one extra action, knot releases after the next draw, bell can break it',()=>{
  const s=fixture();
  const a=draw(s,'candle','left',1);
  assert.equal(a.turn,0);assert.ok(a.chain);
  assert.equal(draw({...s,chain:true},'candle').moves,0);
  assert.equal(draw(a).turn,1);
  const b=draw(s,'knot');
  assert.deepEqual(availableEnds(b),['right']);
  assert.equal(draw(b),b);
  assert.equal(standalone(b,'mirror'),b);
  assert.equal(draw(b,null,'right').lock,null);
  assert.equal(draw(b,'bell').lock,null);
});
test('comb moves the nearest centre and fan carries a private mark with the physical card',()=>{
  const s=fixture();
  assert.equal(keys(standalone(s,'comb')),'20134');
  assert.equal(keys(standalone(s,'comb','right')),'01342');
  const even=draw(s);
  assert.equal(keys(standalone(even,'comb')),'2134');
  assert.equal(keys(standalone(even,'comb','right')),'1243');
  const a=standalone(standalone(s,'mirror'),'fan');
  assert.equal(keys(a),'12340');
  assert.deepEqual(observe(a,0).cards,[0,0,0,0,-1]);
  assert.deepEqual(observe(a,1).cards,[0,0,0,0,0]);
});
test('kite reveals both second cards publicly and counts an overlapping middle once',()=>{
  const s=standalone(fixture(),'kite');
  assert.deepEqual(observe(s,0).cards,[0,1,0,1,0]);
  assert.deepEqual(observe(s,1).cards,observe(s,0).cards);
  assert.equal(s.turn,0);
  assert.equal(s.moves,0);
  const t=standalone(fixture([1,-1,1]),'kite');
  assert.deepEqual(observe(t,1).cards,[0,-1,0]);
  assert.deepEqual(t.last.ids,['1-1-1']);
});
