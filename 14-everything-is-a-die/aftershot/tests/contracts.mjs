// Independent rule contracts. Synthetic board inputs exercise rare poses and
// conditions without rerolling until an assertion happens to pass.
import assert from 'node:assert/strict'
import {ready,place,highest} from '../engine/table.mjs'
import {newRun,move,select,canAim,cardReason,capacity,limit,draw,bagCount,check} from '../engine/game.mjs'
import {context,score,chargeMax} from '../engine/score.mjs'
import {refreshPrice} from '../engine/supply.mjs'
import {index,list} from '../model/catalogue.mjs'
import {current} from '../model/current.mjs'
await ready
const tested=new Set()
function seen(...ks){for(const k of ks){assert.ok(index[k],k);tested.add(k)}}
export function fixture(names,options={}){
 const count=Math.max(names.length,options.count||12),more=Array(count-names.length).fill('six')
 const s=newRun(options.seed??1702,{...current,...options.cfg},{bag:[...names,...more],rings:options.rings||[],cards:options.cards||[],round:options.round||1})
 const order=s.bag.map(v=>v.uid)
 s.hand=order.slice(0,Math.min(count,capacity(s)))
 s.draw=order.slice(s.hand.length)
 s.selected=s.hand.slice(0,Math.min(names.length,limit(s)))
 for(const [i,v] of Object.entries(options.data||{}))Object.assign(s.bag[i],v)
 Object.assign(s,options.s||{})
 check(s)
 return s
}
function raw(names,faces,o={}){
 const s=fixture(names,o),ctx=context(s)
 assert.equal(ctx.active.length,faces.length,names.join(',')+' lengths')
 const chain=o.hit||[]
 const rows=ctx.keys.map((k,i)=>({k,raw:faces[i],pose:String(faces[i]),hit:chain.includes(i),start:i===chain[0],
  near:[],contact:[],front:[],wall:false,holds:false,stack:false,center:false,...o.board?.[i]}))
 const sim={chain,rows,settled:true}
 const frozen=structuredClone(s),r=score(s,ctx,sim)
 assert.deepEqual(s,frozen)
 assert.deepEqual(score(s,ctx,sim),r)
 s.turn={ctx,board:sim,result:r,first:r.points,strike:null}
 s.phase='landed'
 return {s,ctx,r}
}
function test(id,ks,faces,expected,opts={}){
 const names=typeof ks==='string'?ks.split(' '):ks
 const {s,r,ctx}=raw(names,faces,opts)
 if(typeof expected==='number')assert.equal(r.points,expected,id+' total')
 else if(Array.isArray(expected))assert.deepEqual(r.rows.map(x=>x.score),expected,id+' per item')
 else expected(s,r,ctx)
 seen(id);return {s,r,ctx}
}
const wall={wall:true},near={near:[1]},hit=[0,1],touch={contact:[1]}
const held={data:{0:{age:1}}},when=(o,i=0)=>({board:{[i]:o}})
const ring=(k,faces,result,opts={},ks=Array(faces.length).fill('six'))=>test(k,ks,faces,result,{...opts,rings:[k,...opts.rings||[]]})
const post=(op,n)=>(s,r)=>assert.equal(r.post.find(t=>t.op===op)?.v,n,op)
// 69 dice
test('four','four',[3],3);test('six','six',[4],4)
test('eight','eight',[8],18);test('eight','eight',[7],7)
test('ten','ten',[7],15,held);test('ten','ten',[7],7)
test('twelve','twelve',[11],22,when(wall));test('twenty','twenty four',[10,3],[10,8])
test('ramp','ramp cash four',[4,0,3],[8,4,3])
test('sun','sun four six',[2,2,3],[2,4,3])
test('cash','cash four four',[0,2,3],[0,8,3],when(near))
test('cap','cap',[2],(s,r)=>{assert.equal(r.points,5);assert.equal(s.bag[0].plus,0);move(s,['pay']);assert.equal(s.bag[0].plus,3)},when(wall))
test('nut','nut four',[4,3],[12,3],when({...wall,...touch}))
test('ball','ball six six',[1,2,1],[10,2,1],when({wall:true,contact:[1,2]}))
test('mag','mag nut six',[1,4,3],[1,12,3],when({contact:[1,2]}))
test('pad','pad four four',[1,4,4],(s,r)=>assert.deepEqual(r.rows.map(t=>t.gain),[0,1,0]),when(near))
test('wedge','wedge six',[1,3],[15,9],when({holds:true}))
test('tile','tile six four',[3,3,1],[9,9,1])
test('cell','cell four',[3,2],[9,8],{data:{0:{q:1}}})
test('cell','cell four',[3,2],(s,r)=>{assert.equal(r.rows[0].charge,1);assert.equal(r.points,5)})
test('bowling','bowling six six',[2,5,5],[10,13,5],{hit})
test('star','star four six eight ten',[5,2,3,4,5],[10,4,6,8,10])
test('cup','cup six',[3,6],18)
test('sticks','sticks four four',[5,1,2],14,when({contact:[1,2]}))
test('twins','twins',[6],18,when({samePose:true}))
test('lot','lot',[9],post('nextAdd',18))
test('bone','bone six',[4,4],[7,4])
test('plate','plate four four',[3,1,4],[3,7,4],when(near))
test('pencil','pencil six four',[6,5,3],[6,10,3],when({front:[1]}))
test('banana','banana six',[1,5],11,{...held,...when(touch)});test('banana','banana six',[1,5],6,when(touch))
test('top','top',[4],post('nextMul',3))
test('duck','duck six four',[1,1,3],[3,3,3])
test('brick','brick six four',[1,2,3],[5,6,3])
test('tube','tube four',[1,2],(s,r)=>{
 assert.equal(r.points,5);const {row}=move(s,['pay'])
 assert.equal(row.junk,2)
 assert.deepEqual(row.draw.map(v=>s.bag.find(t=>t.uid===v).k),['shell','shell']);check(s)
})
test('boom','boom',[2],(s,r)=>{assert.equal(r.points,6);move(s,['pay']);assert.ok(s.hand.includes(1));assert.equal(s.bag[0].times,1)},when(wall))
test('cueball','cueball four',[1,3],[3,10],{hit})
test('pocket','pocket four',[1,3],post('cash',2),{hit,...when(wall)})
test('knock','knock four',[8,1],[45,3],{hit})
test('chalk','chalk four six',[1,2,4],[3,8,4],{hit:[1,0],...when({contact:[0]},1)})
test('crown','crown four four four',[1,1,2,3],[28,28,32,36],{hit:[0,1,3,2]})
test('boot','boot four',[1,2],post('nextEach',8),{board:[wall,wall]})
test('railDie','railDie four',[6,1],[6,5],when(wall,1))
test('strip','strip twelve',[1,6],[13,12],when(wall,1))
test('band','band cash four',[4,4,4],(s,r,c)=>{assert.ok(c.physical.spring);assert.deepEqual(r.rows.map(x=>x.score),[8,8,4])},{board:[wall,wall,wall]})
test('saucer','saucer four',[1,3],[1,6],when({...near,...wall}))
test('axis','axis four',[1,4],[1,11],when({center:true},1))
test('island','island',[9],36);test('island','island four',[9,2],11,when(near))
test('honey','honey four six',[3,1,6],[3,6,11],when({near:[1,2]}))
test('spoon','spoon four six',[4,1,6],[5,1,6],when({near:[1,2]}))
test('button','button',[2],4)
test('snow','snow four four',[1,1,1],[5,1,1])
test('code','code four six',[3,2,2],[3,4,4])
test('tally','tally four six',[2,2,3],[2,4,3])
test('tower','tower four six',[8,2,3],[8,10,3])
test('summit','summit',[10],17)
test('scepter','scepter six six',[1,5,5],[1,15,5])
test('split','split six',[4,1],(s,r)=>{assert.equal(r.points,10);move(s,['pay']);assert.ok(!s.bag.some(t=>t.k==='split'));check(s)})
test('capacitor','capacitor',[2],post('nextTeam',3),{data:{0:{q:2}}})
test('coil','coil cell',[1,3],[7,9])
test('comet','comet four',[5,2],[25,10],{data:{0:{q:2}}})
test('old','old',[3],4)
test('sprout','sprout',[1],5,held)
test('cask','cask',[2],post('cash',2),held)
test('weight','weight',[3],9,{data:{0:{times:1}}})
test('spool','spool',[1],post('nextDraw',3))
test('dawn','dawn',[5],15)
test('clock','clock four',[2,3],[2,9],{data:{1:{age:1}}})
test('pouch','pouch',[3,3],[3,3])
test('box','old box',[4,2,1],[10,2,7],{data:{0:{plus:5}}})
test('wheel','wheel shell',[1,6],[4,3])
test('tax','tax',[3],27,{s:{coins:18}})
test('feast','feast six four',[1,3,4],[8,3,4],{count:18})


// 45 persistent rings
ring('felt',[1,3,6],[8,10,6],{hit});ring('cueRing',[2,6],[12,8],{hit})
ring('loop',[2,6],[8,8],{hit,...when(wall)})
ring('spare',[2],s=>assert.equal(s.cues,2))
ring('breakRing',[1,2,3],[10,12,14],{hit:[0,2,1]})
ring('cushion',[5,3],(s,r,c)=>{assert.equal(r.points,12);assert.ok(c.physical.spring)},when(wall))
ring('rail',[4,4],[4,8],when(wall,1))
ring('brake',[4,4],[9,4],when(wall,1))
ring('fog',[4,4],[4,10],when({center:true},1))
ring('reef',[4,4,2],[8,4,2],when({near:[1,2]}))
ring('pyramid',[4,2],[8,4],when({stack:true}))
ring('magnetRing',[4,3],(s,r,c)=>{assert.equal(r.points,14);assert.equal(c.physical.field,2)},{board:[{contact:[1]},{contact:[0]}]},['cash','cell'])
ring('weld',[4,3],[6,3],when(touch),['cash','six'])
ring('load',[4,1,3],[12,3,9],{},['cash','nut','cell'])
ring('coal',[1,2,3],[6,7,3]);ring('dawnRing',[2,3],[2,6]);ring('noon',[2,3],[4,3])
ring('zeroRing',[2,6],[2,12],{},['six'])
ring('match',[4,4,2],[8,8,2])
ring('unison',[4,4,4],[12,12,12])
ring('deck',[2,3,5,6],[4,6,10,12]);ring('deck',[2,3,5],[2,3,5])
ring('peak',[5,6],[5,12]);ring('peakRing',[5,6],[5,12])
ring('seed',[5,6],[7,6])
ring('wood',[5,6],[18,6],{data:{0:{plus:2}},rings:['seed']})
ring('returnRing',[5,6],[15,6],{data:{0:{times:1}}})
ring('hold',[5,6],[10,6],held)
ring('glove',[1],s=>{assert.equal(capacity(s),11);assert.equal(s.hand.length,11)})
ring('delay',[2,3],[14,3],{data:{0:{age:4}}})
ring('dynamo',[3],[9],{},['cell'])
ring('light',[3],[27],{data:{0:{q:1}}},['cell'])
ring('arc',[3],[10],{},['cell'])
ring('stage',[2,3],[6,9]);ring('stage',[2,3],[2,3],{s:{t:2}})
ring('last',[2,3],[8,12],{s:{t:3}})
ring('pulse',[2,3,4],post('nextTeam',2))
ring('vane',[2,3],[4,3])
ring('gem',[4],[8],{},['shell'])
ring('swarm',[2,3,4,5,6,1],[6,9,12,15,18,3],{cfg:{limit:6}})
ring('duet',[2,1],[2,1],{},['six'])
ring('cache',[1,4],[2,8],{count:17})
ring('mint',[1],post('cash',2))
ring('pawn',[1,4],[11,14],{s:{coins:19}})
ring('aisle',[1],(s)=>{assert.equal(refreshPrice(s),1);s.refresh=1;assert.equal(refreshPrice(s),4)})
ring('tailor',[1,4],[1,10],{s:{removed:8}})
ring('prize',[1,4],[3,12],{s:{earned:32}})
// 13 cards. Exercise all timing windows through the command boundary.
const game=(k,names=['six'],opts={})=>fixture(names,{cards:[k],...opts})
const use=(s,i=0)=>{
 const k=s.cards[i];assert.equal(cardReason(s,k),'',k)
 move(s,['card',i]);seen(k)
}
{
 const s=game('draw')
 use(s);assert.equal(s.hand.length,12);assert.equal(s.draw.length,0)
}
{
 const s=fixture(['six'],{cards:['paint','draw']})
 use(s);use(s);select(s,[1,9]);const a=move(s,['roll']).result.rows
 assert.deepEqual(a.map(x=>x.score-x.raw),[6,0])
}
{
 const s=game('etch');use(s);assert.equal(s.bag[0].plus,6)
}
{
 const s=game('copy',['six','four'])
 use(s);select(s,[2]);const c=context(s);assert.deepEqual(c.keys,['d4','d6']);assert.equal(c.active[1].temp,'copy')
}
{
 const s=game('slot');use(s);assert.equal(limit(s),6)
}
{
 const s=game('battery',['comet']);use(s);const a=move(s,['roll']);assert.equal(a.result.global,5)
 assert.ok(cardReason(game('battery'),'battery'))
}
{
 const s=fixture(['six'],{cards:['flip','wax','extra','mark'],cfg:{cardSlots:4}})
 for(let j=0;j<4;j++)use(s)
 assert.equal(s.cues,2)
 const c=context(s);assert.equal(c.physical.slick,true);assert.equal(c.physical.pulse,true)
 const a=move(s,['roll']);assert.equal(a.result.rows[0].point,6)
}
{
 const s=fixture(['six','four'],{cards:['power','echo']})
 assert.ok(cardReason(s,'power'));move(s,['roll']);use(s);use(s)
 move(s,['cue',0,1])
 assert.equal(s.turn.strike.speed,15);assert.equal(s.turn.result.rows[0].times,2)
 assert.ok(!canAim(s));assert.throws(()=>move(s,['cue',1,0]))
}
{
 let saved=false
 for(let seed=0;seed<50&&!saved;seed++){
  const s=game('net',['twenty'],{seed})
  move(s,['roll']);const original=structuredClone(s.turn.result)
  use(s);const a=move(s,['cue',0,0])
  if(a.protectedShot){
   assert.deepEqual(original,s.turn.result);assert.ok(s.turn.strike.trial<original.points)
   assert.equal(s.cards.length+s.cues,0);saved=true
  }
 }
 assert.ok(saved)
}
assert.deepEqual(list.map(d=>d.id).filter(k=>!tested.has(k)),[])
assert.equal(tested.size,127)
console.log('Effect fixtures passed:',tested.size)

