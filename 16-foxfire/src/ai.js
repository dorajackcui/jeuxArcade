// Strategy is given observe() only. Every hidden position has the same
// conditional distribution until it is inspected or publicly turned over.
import { chances, edgeIndex, availableEnds, shiftRow, usable, LIMIT, MAX_DEALS,
  positions, settle, spend, finalDeal, GREEN, RED, litWick } from './game.js';
import { held, attached, powerOf } from './items.js';

function eachSign(view,indices,visit) {
  const unknown=view.cards.filter(c=>!c).length;
  const good=view.green-view.cards.filter(c=>c===1).length;
  function step(signs,left,available,weight) {
    if(signs.length===indices.length)return visit(signs,weight);
    const v=view.cards[indices[signs.length]];
    if(v)step([...signs,v],left,available,weight);
    else{
      if(available>0)step([...signs,GREEN],left-1,available-1,weight*available/left);
      if(left>available)step([...signs,RED],left-1,available,weight*(left-available)/left);
    }
  }
  step([],unknown,good,1);
}
export function branches(view,move){
  const tool=powerOf(move);
  const {order,fields,row}=shiftRow(view,view.cards,move);
  const items=spend(view.items,view.turn,tool);
  const open=order.map(i=>view.open?.[i]??false);
  const base={...view,...fields,items,open,cards:row};
  const choices=[];
  if(move.type==='fan'||move.type==='comb')return [{weight:1,next:base}];
  const places=positions(view.cards,move);
  eachSign(view,places,(signs,weight)=>{
    if(move.type==='draw'){
      const change=settle(view,move,signs,row.length);
      const next={...base,...change};
      // The next decision-maker cannot see a private mirror.
      if(next.turn!==view.turn)next.cards=row.map((c,i)=>open[i]?c:0);
      choices.push({weight,next});
    }else{
      const next={...base,cards:[...row],open:[...open]};
      places.forEach((i,j)=>{
        next.cards[i]=signs[j];
        if(move.type==='kite')next.open[i]=true;
      });
      choices.push({weight,next});
    }
  });
  return choices;
}
export function doubleChances(view){
  const result={plus:0,cancel:0,minus:0};
  if(view.cards.length<2)return result;
  for(const {weight,next} of branches(view,{type:'draw',end:'left',double:true,target:view.turn})){
    result[next.delta===0?'cancel':next.delta<0?'minus':'plus']+=weight;
  }
  return result;
}
function value(view,side) {
  if(view.winner!=null)return view.winner===side?12:-12;
  const them=1-side;
  const us=Math.min(LIMIT-view.lamps[side],view.lamps[them]);
  const enemy=Math.min(LIMIT-view.lamps[them],view.lamps[side]);
  const strength=(view.lamps[side]-view.lamps[them])*.66+(enemy-us)*.72;
  const move=(view.turn===side?1:-1)*(view.chain?.49:.57);
  const remain=held(view.items[side]).length-held(view.items[them]).length;
  return strength+move+remain*(finalDeal(view)?.035:.14);
}
function basic(view,withTools=true) {
  const out=[];
  const sides=availableEnds(view);
  for(const target of [view.turn,1-view.turn]){
    for(const end of sides)out.push({type:'draw',end,target});
    if(!withTools)continue;
    if(usable(view,'bell'))out.push({type:'draw',end:'left',target,double:true});
    for(const skill of attached){
      if(skill==='bell'||!view.items[view.turn][skill])continue;
      for(const end of sides){
        if(!usable(view,skill,end))continue;
        if(skill==='candle'&&litWick(view,end))continue;
        out.push({type:'draw',end,target,skill});
      }
    }
  }
  return out;
}
function steps(view) {
  const out=[];
  const p=chances(view);
  for(const tool of ['mirror','fan','comb','kite']){
    if(!view.items[view.turn][tool])continue;
    for(const end of availableEnds(view)){
      if(!usable(view,tool,end))continue;
      const prob=p[edgeIndex(view.cards,end)];
      if(tool==='mirror'&&(prob===0||prob===1))continue;
      out.push({type:tool,end});
      if(tool==='kite')break;
    }
  }
  return out;
}
function rank(view,side,depth,extra,cache,withTools) {
  const actions=basic(view,withTools);
  if(extra)actions.push(...steps(view));
  return actions.map(move=>{
    const draw=move.type==='draw';
    let score=0;
    for(const {weight,next} of branches(view,move)){
      const d=depth-Number(draw);
      if(next.winner!=null||!d||!next.cards.length){
        score+=weight*value(next,side);
        continue;
      }
      // Bound the cost of consecutive inspections, especially in a five-tool
      // comeback. On a new actual turn all held options are reconsidered.
      const e=draw?0:extra-1, tools=!draw||d>1;
      const key=[d,e,+tools,next.turn,+next.chain,next.spark,next.lock,next.green,...next.lamps,
        ...next.items.map(b=>held(b).join('.')),next.open.map(Number).join(''),...next.cards].join(',');
      if(!cache.has(key)){
        const moves=rank(next,side,d,e,cache,tools);
        const fn=next.turn===side?Math.max:Math.min;
        cache.set(key,fn(...moves.map(m=>m.score)));
      }
      score+=weight*cache.get(key);
    }
    return {move,score};
  });
}
export function choose(view,level='normal',rng=Math.random){
  if(view.phase!=='play'||!view.cards.length)return null;
  const depth={gentle:1,normal:2,expert:3}[level]??2;
  const options=rank(view,view.turn,depth,1,new Map(),true);
  const best=Math.max(...options.map(o=>o.score));
  const error=depth===1?1.1:depth===2?.24:1e-7;
  let bests=options.filter(o=>o.score>=best-(best>=11.99?1e-6:error));
  // Preserve scarce items when a plain draw is just as good.
  const simple=bests.filter(o=>!powerOf(o.move)&&o.score>=best-(best>=11.99?1e-6:.1));
  if(simple.length)bests=simple;
  return bests[Math.floor(rng()*bests.length)].move;
}

// Open puzzles have at most five signs, no unknowns and no future deal.
// A whole-tree minimax lets the opponent punish every losing line. Equal
// choices are resolved by mate distance and then by conserving tools.
export function solve(view) {
  if (view.deal!==MAX_DEALS || view.cards.some(c=>!c) || !view.cards.length)
    throw Error('Only fully visible last deals can be solved');
  const cache=new Map();
  function search(node) {
    const key=[node.turn,+node.chain,node.spark,node.lock,...node.lamps,
      ...node.items.map(i=>+i.fan+2*i.bell),...node.cards].join(',');
    if(cache.has(key))return cache.get(key);
    const actions=basic(node,true);
    for(const end of availableEnds(node))if(usable(node,'fan',end))actions.push({type:'fan',end});
    const choices=actions.map(move=>{
      const next=branches(node,move)[0].next;
      const result=next.winner!=null ? {winner:next.winner,hands:0,line:[],margin:next.lamps[0]-next.lamps[1]} : search(next);
      const hands=result.hands+Number(move.type==='draw');
      const score=(result.winner===node.turn ? 1:-1)*(20-hands) +
        result.margin*(node.turn===0?1:-1)*.02;
      return {move,hands,winner:result.winner,margin:result.margin,score,line:[move,...result.line]};
    });
    choices.sort((a,b)=>b.score-a.score);
    const result={ ...choices[0],choices };
    cache.set(key,result);
    return result;
  }
  return search(view);
}
