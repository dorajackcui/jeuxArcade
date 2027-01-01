// Only public knowledge and the acting player's own mirror are inputs.
// Evaluate the conditional probabilities without reconstructing a real deal.
import { chances, edgeIndex, availableEnds, outcome, shiftRow, litWick, usable, LIMIT, MAX_DEALS } from './game.js';

function draws(view, action) {
  const i = edgeIndex(view.cards, action.end);
  const positions = action.double ? [0, view.cards.length - 1] : [i];
  const {row:rest,fields}=shiftRow(view,view.cards,{...action,type:'draw'});
  let unknown = view.cards.filter(c => !c).length;
  const green = view.green - view.cards.filter(c => c === 1).length;
  const branches = [];
  function visit(signs, left, good, weight) {
    if (signs.length === positions.length) {
      const state = outcome(view.lamps, view.turn, action.target, signs, view.chain,
        !rest.length && view.deal === MAX_DEALS,litWick(view,action.end));
      const n = view.green - signs.filter(c => c === 1).length;
      const next = { ...view, ...fields, ...state, green: n, cards: rest };
      if (action.double) {
        next.items = view.items.map((inv, k) => k === view.turn ? {...inv, bell:false} : inv);
      }
      branches.push({ weight, next });
      return;
    }
    const card = view.cards[positions[signs.length]];
    if (card) visit([...signs, card], left, good, weight);
    else {
      if (good > 0) visit([...signs, 1], left - 1, good - 1, weight * good / left);
      if (left > good) visit([...signs, -1], left - 1, good, weight * (left - good) / left);
    }
  }
  visit([], unknown, green, 1);
  return branches;
}

// Probability shown when the player commits both ends to one recipient.
export function doubleChances(view) {
  const answer = { plus: 0, cancel: 0, minus: 0 };
  if (view.cards.length < 2) return answer;
  for (const {weight, next} of draws(view, {end:'left', double:true, target:view.turn})) {
    answer[next.delta === 0 ? 'cancel' : next.delta < 0 ? 'minus' : 'plus'] += weight;
  }
  return answer;
}

const reserve = inv => Number(inv.mirror)*0.42 + Number(inv.fan)*0.26 + Number(inv.bell)*0.24;

function value(view, side) {
  if (view.winner != null) return view.winner === side ? 11 : -11;
  const them = 1-side;
  // The closer of the two ways to win matters more than total lamp difference.
  const us = Math.min(LIMIT - view.lamps[side], view.lamps[them]);
  const enemy = Math.min(LIMIT - view.lamps[them], view.lamps[side]);
  const strength = (view.lamps[side] - view.lamps[them]) * 0.66 + (enemy-us)*0.72;
  const move = (view.turn === side ? 1 : -1) * (view.chain ? 0.43 : 0.54);
  return strength + move + reserve(view.items[side]) - reserve(view.items[them]);
}

function basic(view, includeBell) {
  const list = [];
  for (const target of [view.turn, 1-view.turn]) {
    for (const end of availableEnds(view)) list.push({ type:'draw', end, target });
    if (includeBell && usable(view, 'bell')) list.push({ type:'draw', end:'left', target, double:true });
  }
  return list;
}

function afterTool(view, tool, end, sign) {
  const cards = [...view.cards];
  if (tool === 'mirror') cards[edgeIndex(cards,end)] = sign;
  const items = view.items.map((x,i) => i === view.turn ? {...x,[tool]:false} : x);
  const shift=shiftRow(view,cards,{type:tool,end});
  return { ...view, ...shift.fields, items, cards: shift.row };
}

// Search only the current batch. Future batches are unknown to both players.
// "side" is fixed throughout a tree, including responses by the other actor.
function predict(view, side, remaining, cache, allowTools) {
  if (view.winner != null || !view.cards.length || !remaining) return value(view, side);
  const key = [remaining,view.turn,+view.chain,+allowTools,view.spark,view.lock,...view.lamps,view.green,
    ...view.items.map(i=>+i.mirror+2*i.fan+4*i.bell),...view.cards].join(',');
  if (cache.has(key)) return cache.get(key);
  const moves = scoreMoves(view, side, remaining, cache, allowTools);
  const result = view.turn === side ? Math.max(...moves.map(m=>m.score)) : Math.min(...moves.map(m=>m.score));
  cache.set(key,result);
  return result;
}

function scoreMoves(view, side, depth, cache, allowTools) {
  const scored = basic(view, true).map(move => {
    let score = 0;
    for (const {weight, next} of draws(view, move)) {
      score += weight * predict(next, side, depth - 1, cache, allowTools && depth > 2);
    }
    return {move,score};
  });
  if (!allowTools) return scored;
  for (const end of availableEnds(view)) {
    if (usable(view,'fan',end)) {
      const after = afterTool(view,'fan',end);
      const score = predict(after,side,depth,cache,true);
      scored.push({move:{type:'fan',end},score});
    }
    if (usable(view,'mirror',end)) {
      const p = chances(view)[edgeIndex(view.cards,end)];
      const test = sign => predict(afterTool(view,'mirror',end,sign),side,depth,cache,true);
      const score = p * test(1) + (1-p) * test(-1);
      scored.push({move:{type:'mirror',end},score});
    }
  }
  return scored;
}

export function choose(view, level = 'normal', rng = Math.random) {
  if (view.phase !== 'play') return null;
  const depth = { gentle: 1, normal: 2, expert: 3 }[level] ?? 2;
  const options = scoreMoves(view, view.turn, depth, new Map(), true);
  const drawOptions = options.filter(o=>o.move.type === 'draw');
  const bestDraw = Math.max(...drawOptions.map(o=>o.score));
  const best = Math.max(...options.map(o=>o.score));
  // Conserve one-use information unless it actually helps. Avoid chains of
  // theatrics once a forced win is already available on the table.
  const margin = level === 'gentle' ? 0.65 : level === 'normal' ? 0.19 : 0.015;
  let pool = best <= bestDraw + margin ? drawOptions : options;
  if (bestDraw >= 10.99) pool = drawOptions.filter(x=>x.score >= 10.99);
  const max = Math.max(...pool.map(o=>o.score));
  const jitter = level === 'gentle' ? 1.35 : level === 'normal' ? 0.42 : 1e-7;
  let picks = pool.filter(o=>o.score >= max-jitter && (o.move.type==='draw' || o.score > bestDraw));
  if (picks.some(o=>!o.move.double && o.score >= max-1e-6)) picks=picks.filter(o=>!o.move.double);
  return picks[Math.floor(rng() * picks.length)].move;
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
      const next=move.type==='fan'?afterTool(node,'fan',move.end):draws(node,move)[0].next;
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
