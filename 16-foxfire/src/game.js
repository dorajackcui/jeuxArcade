import { chapters, dailyRules, ruleOf } from './road.js';
import { RELICS, attached, held, newBag, blocked, powerOf } from './items.js';
export { RELICS };

export const YOU = 0, FOX = 1, GREEN = 1, RED = -1;
export const LIMIT = 6, WINS = 2, TABLE_SIZE = 7, MAX_DEALS = 3;

export function randomFrom(seed) {
  let x = seed >>> 0;
  return () => {
    x = x + 0x6D2B79F5 | 0;
    let t = Math.imul(x ^ x >>> 15, 1 | x);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffle(list,rng) {
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
export const edgeIndex=(list,end)=>end==='left'||list.length===1?0:list.length-1;
export const ends=list=>!list.length?[]:list.length===1?['left']:['left','right'];
export function availableEnds(view) {
  return ends(view.cards??view.tiles).filter(side=>side!==view.lock);
}
export function selectEnd(view,preferred) {
  const options=availableEnds(view);
  return options.includes(preferred)?preferred:options[0]||'left';
}
function append(state,event) {
  const last={round:state.round,deal:state.deal,...event};
  return {...state,last,log:[...state.log,last]};
}
export const finalDeal=s=>s.mode==='road'||s.deal===MAX_DEALS;

// A deal is fixed before animation. Present a sorted tally, never these
// positions. Training I fixes two public ends; the interior stays random.
function deal(state,rng) {
  const batch=state.deal+1;
  if(state.seed!=null)rng=randomFrom(state.seed+batch*7919);
  const training=state.mode==='road', first=training && !state.index;
  const count=training||rng()<.5?5:7;
  const green=2+Math.floor(rng()*(count-3));
  const signs=Array.from({length:count},(_,i)=>i<green?GREEN:RED);
  const open=[];
  if(first){
    const middle=shuffle(signs.slice(1,-1),rng);
    signs.splice(1,count-2,...middle);
    open.push(0,count-1);
  }else{
    shuffle(signs,rng);
    open.push(rng()<.5?1:count-2);
  }
  const spark=ruleOf(state).spark?(open[0]===1?count-2:1):-1;
  const tiles=signs.map((sign,i)=>({
    id:state.round+'-'+batch+'-'+i,sign,open:open.includes(i),seen:[false,false]
  }));
  return append({...state,tiles,green,spark,lock:null,deal:batch,phase:'play',shown:false},{
    type:'deal',actor:state.turn,layout:signs,open,green,red:count-green,
    lampsAtStart:[...state.lamps],spark
  });
}

function beginRound(previous,rng) {
  const round=previous.round+1;
  const loser=round===1?null:1-previous.winner;
  const carry=[YOU,FOX].map(side=>side===loser?held(previous.items[side]):[]);
  const items=carry.map(keys=>newBag(keys,round===1?3:2,rng));
  return deal({
    ...previous,round,deal:0,moves:0,turn:loser??YOU,lamps:[3,3],items,carry,
    winner:null,chain:false,reason:null
  },rng);
}
export function newMatch(rng=Math.random) {
  return beginRound({version:3,round:0,wins:[0,0],log:[]},rng);
}
export function encounter(mode,index,seed) {
  const daily=mode==='day';
  const rng=randomFrom(seed);
  const items=daily?[newBag([],3,rng),newBag([],3,rng)]:
    index===0?[newBag([],0,rng),newBag([],0,rng)]:
    [newBag(['mirror'],2,rng),newBag([],3,rng)];
  return deal({
    version:3,mode,index,seed,rule:daily?dailyRules[index]:chapters[index].rule,
    host:'fox',round:1,deal:0,wins:[0,0],log:[],moves:0,turn:YOU,
    lamps:[3,3],items,carry:[[],[]],winner:null,chain:false,reason:null
  },rng);
}
export function problem(index,spec) {
  const {layout,lamps,rule,gear}=spec;
  const spark=spec.spark??-1;
  const tiles=layout.map((sign,i)=>({id:'1-3-'+i,sign,open:true,seen:[false,false]}));
  const green=layout.filter(x=>x===GREEN).length;
  const items=gear.map(f=>newBag([...(f.includes('f')?['fan']:[]),...(f.includes('b')?['bell']:[])],0,Math.random));
  return append({
    version:3,mode:'puzzle',index,rule,host:'fox',lock:null,spark,lamps:[...lamps],items,tiles,green,
    round:1,deal:MAX_DEALS,log:[],moves:0,turn:YOU,chain:false,wins:[0,0],carry:[[],[]],
    phase:'play',winner:null,reason:null
  },{type:'deal',actor:YOU,layout:[...layout],open:layout.map((_,i)=>i),green,red:tiles.length-green,
    lampsAtStart:[...lamps],spark});
}
export function proceed(state,rng=Math.random) {
  if(state.phase==='empty')return deal(state,rng);
  if(state.phase==='round')return beginRound(state,rng);
  return state;
}

// Unknown cards are always zero. Totals are used internally by the opponent
// as memory of the opening and exposed draws, never printed on a live board.
export function observe(state,viewer) {
  const cards=state.tiles.map(c=>c.open||c.seen[viewer]?c.sign:0);
  return {
    turn:state.turn,lamps:[...state.lamps],items:state.items.map(bag=>({...bag})),
    chain:state.chain,green:state.green,cards,open:state.tiles.map(t=>t.open),
    round:state.round,deal:state.deal,phase:state.phase,mode:state.mode,
    rule:state.rule,spark:state.spark,lock:state.lock
  };
}
export function chances(view) {
  const unknown=view.cards.filter(x=>x===0).length;
  const remaining=view.green-view.cards.filter(x=>x===GREEN).length;
  return view.cards.map(sign=>sign===0?remaining/unknown:sign===GREEN?1:0);
}
export function usable(view,item,end='left') {
  if(view.phase!=='play'||!RELICS.includes(item)||!view.items[view.turn]?.[item])return false;
  if(item!=='bell'&&!availableEnds(view).includes(end))return false;
  return !blocked(view,item,end);
}
export function rotate(list,end){
  return end==='left'?[...list.slice(1),list[0]]:[list.at(-1),...list.slice(0,-1)];
}
export function positions(row,action) {
  const {end,type}=action, n=row.length;
  const edge=edgeIndex(row,end), inner=end==='left'?1:n-2;
  if(action.double||action.skill==='bell')return [0,n-1];
  if(type==='kite')return [...new Set([1,n-2])];
  if(type==='comb')return [end==='left'?Math.floor((n-1)/2):Math.floor(n/2)];
  return [action.skill==='hook'?inner:edge];
}

// All visual, AI and history permutations use the same physical indices.
export function shiftRow(view,row,action) {
  const {end,type}=action;
  let order=row.map((_,i)=>i);
  let lock=view.lock??null;
  const power=powerOf(action), pair=power==='bell';
  if(type==='fan')order=rotate(order,end);
  if(type==='comb'){
    const [i]=positions(row,action);
    order.splice(i,1);
    if(end==='left')order.unshift(i);else order.push(i);
  }
  if(type==='draw'){
    const picked=positions(row,action);
    order=order.filter(i=>!picked.includes(i));
    const rule=ruleOf(view);
    if(!pair&&rule.tide&&order.length>1)order=rotate(order,end);
    lock=!pair&&(rule.frost||power==='knot')&&order.length>1?end:null;
  }
  return {row:order.map(i=>row[i]),order,fields:{spark:order.indexOf(view.spark),lock}};
}
export function litWick(view,end,skill=null) {
  return !!ruleOf(view).spark&&view.spark===positions(view.cards??view.tiles,{type:'draw',end,skill})[0];
}
// A brush changes only the drawn effect. It never alters the rest of the
// deck, nor the sign that was removed from public memory.
export function outcome(lamps,actor,target,signs,chain,closing=false,wick=false) {
  const delta=signs.reduce((sum,v)=>sum+v,0);
  const after=[...lamps];
  after[target]=Math.max(0,Math.min(LIMIT,lamps[target]+delta));
  const full=after[target]===LIMIT,dark=after[target]===0;
  const winner=full?target:dark?1-target:closing?(after[0]>after[1]?YOU:FOX):null;
  const repeat=winner===null&&signs.length===1&&(wick||signs[0]===GREEN&&actor===target)&&!chain;
  return {lamps:after,delta:after[target]-lamps[target],winner,
    reason:full?'full':dark?'dark':closing?'dawn':null,
    turn:repeat?actor:1-actor,chain:repeat};
}
export function settle(view,action,raw,left){
  const skill=powerOf(action);
  const signs=skill==='brush'?raw.map(v=>-v):raw;
  const wick=skill==='candle'||(skill!=='bell'&&litWick(view,action.end,skill));
  return {...outcome(view.lamps,view.turn,action.target,signs,view.chain,!left&&finalDeal(view),wick),
    green:view.green-raw.filter(x=>x===GREEN).length,signs,wick};
}
export function spend(items,actor,key) {
  return key?items.map((bag,i)=>i===actor?{...bag,[key]:false}:bag):items;
}
export function takeAction(state,action) {
  if(state.phase!=='play'||!action)return state;
  const {type,end,target,double=false,skill=null}=action;
  if(!ends(state.tiles).includes(end)||typeof double!=='boolean')return state;
  if(type!=='draw'&&(skill||double||attached.includes(type)||!RELICS.includes(type)))return state;
  if(type==='draw'&&(![YOU,FOX].includes(target)||skill!==null&&!attached.includes(skill)||double&&skill&&skill!=='bell'))return state;
  const actor=state.turn,power=powerOf(action),pair=power==='bell';
  if(!pair&&!availableEnds(state).includes(end))return state;
  if(power&&!usable(observe(state,actor),power,end))return state;
  const items=spend(state.items,actor,power);
  const picked=positions(state.tiles,action).map(i=>state.tiles[i]);
  const ids=picked.map(t=>t.id);
  const {row,fields}=shiftRow(state,state.tiles,action);
  if(type!=='draw'){
    const tiles=row.map(tile=>{
      if(!picked.includes(tile))return tile;
      if(type==='kite')return {...tile,open:true};
      if(type!=='mirror')return tile;
      const seen=[...tile.seen];
      seen[actor]=true;
      return {...tile,seen};
    });
    return append({...state,...fields,tiles,items},{type,actor,end,ids});
  }
  const raw=picked.map(c=>c.sign);
  const result=settle(state,action,raw,row.length);
  const {winner,lamps,reason,delta,turn,chain,signs,green,wick}=result;
  const wins=[...state.wins];
  if(winner!==null)wins[winner]++;
  const phase=winner!==null?state.mode||wins[winner]>=WINS?'match':'round':row.length?'play':'empty';
  const entry={type,actor,target,end,signs,raw,double:pair,skill:pair?null:power,
    ids,delta,repeat:chain,lamps,winner,wick,lock:fields.lock};
  return append({...state,...fields,turn,chain,tiles:row,items,green,lamps,reason,winner,wins,
    phase,moves:state.moves+1},entry);
}
