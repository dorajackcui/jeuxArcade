import { chapters, ruleOf } from './road.js';

// A positive sign lights one lamp. A negative sign extinguishes one.
// Card indices refer to positions *now*. A physical tile keeps its id and
// private information as it moves.
export const YOU = 0, FOX = 1;
export const GREEN = 1, RED = -1;
export const LIMIT = 6, WINS = 2;
export const RELICS = ['mirror', 'fan', 'bell'];
export const TABLE_SIZE = 5, MAX_DEALS = 3;

export function randomFrom(seed) {
  let x = seed >>> 0;
  return () => {
    x = x + 0x6D2B79F5 | 0;
    let t = Math.imul(x ^ x >>> 15, 1 | x);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function shuffle(list, rng) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function edgeIndex(list, end) {
  return end === 'left' || list.length === 1 ? 0 : list.length - 1;
}

export function ends(list) {
  if (!list.length) return [];
  return list.length === 1 ? ['left'] : ['left', 'right'];
}

// Frost blocks a position, not a physical sign. The bell may still take both.
export function availableEnds(view) {
  const row = view.cards ?? view.tiles;
  return ends(row).filter(side => row.length === 1 || side !== view.lock);
}

export function selectEnd(view, preferred) {
  const options = availableEnds(view);
  return options.includes(preferred) ? preferred : options[0] || 'left';
}

function inventory() {
  return { mirror: true, fan: true, bell: true };
}

function append(state, entry) {
  const info = { round: state.round, deal: state.deal, ...entry };
  // The full layout is retained only for the post-round replay.
  // The AI view omits the log. Live history renders public fields only.
  return { ...state, last: info, log: [...state.log.slice(-159), info] };
}

function deal(state, rng) {
  const n = state.deal + 1;
  if (state.seed != null) rng=randomFrom(state.seed + n*7919);
  const first = state.round === 1 && n === 1;
  const lesson = state.rule==='gate' && first;
  const classic = !state.mode && first;
  const green = classic || lesson ? 2 : (rng() < 0.5 ? 2 : 3);
  // A forced lesson tile must not bias the four unknown positions.
  // Keep the original RNG stream and reveal distribution in other modes.
  const signs = Array.from({length: TABLE_SIZE}, (_, i) => i < green ? GREEN : RED);
  if(lesson) {
    signs.shift();
    shuffle(signs,rng);
    signs.splice(1,0,GREEN);
  } else shuffle(signs,rng);
  const open = classic || lesson ? 1 : (rng() < 0.5 ? 1 : 3);
  const spark=ruleOf(state).spark ? (open===1 ? 3 : 1) : -1;
  const fields=state.mode ? {spark,lock:null} : {};
  const tiles = signs.map((sign, i) => ({
    id: state.round + '-' + n + '-' + i, sign, open: open === i, seen: [false, false]
  }));
  return append({ ...state, ...fields, tiles, green, deal: n, phase: 'play' }, {
    type: 'deal', green, red: TABLE_SIZE - green, actor: state.turn, layout: signs, faceUp: open,
    ...(state.mode?{spark,lampsAtStart:[...state.lamps]}:{})
  });
}

function beginRound(previous, rng) {
  const round = previous.round + 1;
  return deal({
    ...previous, round, deal: 0, moves: 0,
    turn: previous.round === 0 ? YOU : (1 - previous.winner),
    lamps: [3, 3], items: [inventory(), inventory()],
    winner: null, chain: false, reason: null
  }, rng);
}

export function newMatch(rng = Math.random) {
  return beginRound({ round: 0, wins: [0, 0], log: [] }, rng);
}

// Road battles and daily challenges are one decisive round. Per-deal seeds
// keep future shuffles independent of AI tie breaks, animation and reloads.
export function encounter(mode, index, seed) {
  const chapter=chapters[index];
  const daily=mode==='day';
  const base = {
    mode,index,seed,rule:chapter.rule,host:chapter.host,
    round:1, deal:0, wins:[0,0], log:[], moves:0, turn:YOU,
    lamps:daily ? [3,3] : [...chapter.lamps], items:[inventory(),inventory()],
    winner:null, chain:false, reason:null
  };
  return deal(base,Math.random);
}

// A problem is an open-information final batch. Its result is determined
// solely by play. No seed or hidden order is needed.
export function problem(index, spec) {
  const {layout,lamps,host,rule,gear}=spec;
  const spark=spec.spark ?? -1;
  const tiles=layout.map((sign,i)=>({id:'1-3-'+i,sign,open:true,seen:[false,false]}));
  const green=layout.filter(x=>x===GREEN).length;
  const items=gear.map(flags=>({mirror:false,fan:flags.includes('f'),bell:flags.includes('b')}));
  return append({
    mode:'puzzle',index,rule,host,lock:null,spark,lamps:[...lamps],items,tiles,green,
    round:1,deal:MAX_DEALS,log:[],moves:0,turn:YOU,chain:false,wins:[0,0],
    phase:'play',winner:null,reason:null
  },{type:'deal',actor:YOU,layout:[...layout],faceUp:'all',green,red:tiles.length-green,
    lampsAtStart:[...lamps],spark});
}

export function proceed(state, rng = Math.random) {
  if (state.phase === 'empty') return deal(state, rng);
  if (state.phase === 'round') return beginRound(state, rng);
  return state;
}

// This is the only view available to an agent. In particular it contains no
// RNG, future deals, actual hidden signs, or the other side's private values.
export function observe(state, viewer) {
  const cards = state.tiles.map(c => c.open || c.seen[viewer] ? c.sign : 0);
  return {
    turn: state.turn, lamps: [...state.lamps], items: state.items.map(bag => ({...bag})),
    chain: state.chain, green: state.green, cards,
    round: state.round, deal: state.deal, phase: state.phase,
    ...(state.rule ? {rule:state.rule, spark:state.spark, lock:state.lock} : {})
  };
}

export function chances(view) {
  const unknown = view.cards.filter(x => x === 0).length;
  const remaining = view.green - view.cards.filter(x => x === GREEN).length;
  return view.cards.map(sign => sign === 0 ? remaining / unknown : sign === GREEN ? 1 : 0);
}

export function usable(view, item, end = 'left') {
  if (view.phase !== 'play' || !view.items[view.turn]?.[item]) return false;
  const count = view.cards.length;
  if(item!=='bell' && !availableEnds(view).includes(end))return false;
  if (item === 'fan') return count >= 3;
  if (item === 'bell') return count >= 2;
  if (item === 'mirror') {
    const p = chances(view)[edgeIndex(view.cards, end)];
    return p > 0 && p < 1;
  }
  return false;
}

export function rotate(list, end) {
  if (end === 'left') return [...list.slice(1), list[0]];
  return [list.at(-1), ...list.slice(0, -1)];
}

// The renderer, replay, simulator and AI all apply the same permutation.
// Return indices so a private observation and the wick always move together.
export function shiftRow(view, row, action) {
  const {end,double,type}=action;
  const n=row.length;
  let order=Array.from({length:n},(_,i)=>i);
  let lock=view.lock ?? null;
  if(type==='fan') order=rotate(order,end);
  if(type==='draw') {
    order=double ? order.slice(1,-1) : end==='left' ? order.slice(1) : order.slice(0,-1);
    const rule=ruleOf(view);
    if(!double && rule.tide && order.length>1)order=rotate(order,end);
    lock=!double && rule.frost && order.length>1 ? end : null;
  }
  const fields=view.rule?{spark:order.indexOf(view.spark),lock}:{};
  return {row:order.map(i=>row[i]),fields};
}

export function litWick(view,end) {
  return !!ruleOf(view).spark && view.spark===edgeIndex(view.cards ?? view.tiles,end);
}

// The bell makes a single, simultaneous wager. Opposite signs cancel before
// checking either win condition. A double draw always passes priority.
export function outcome(lamps, actor, target, signs, chain, closing = false, wick=false) {
  const delta = signs.reduce((sum, v) => sum + v, 0);
  const after = [...lamps];
  after[target] = Math.max(0, Math.min(LIMIT, lamps[target] + delta));
  const full = after[target] === LIMIT, dark = after[target] === 0;
  // Every mode starts with an even lamp total and has an odd number of
  // signs (15 or 5). Even with double draws there cannot be a tie at dawn.
  const winner = full ? target : dark ? 1 - target :
    closing ? (after[0] > after[1] ? YOU : FOX) : null;
  const repeat = winner === null && signs.length === 1 && (wick || signs[0] === GREEN && actor === target) && !chain;
  return {
    lamps: after, delta: after[target] - lamps[target], winner,
    reason: full ? 'full' : dark ? 'dark' : closing ? 'dawn' : null,
    turn: repeat ? actor : 1 - actor, chain: repeat
  };
}

export function takeAction(state, action) {
  if (state.phase !== 'play' || !action) return state;
  const { type, end, target, double = false } = action;
  if (!ends(state.tiles).includes(end)) return state;
  if (!(type==='draw' && double===true) && !availableEnds(state).includes(end)) return state;
  const actor = state.turn;
  const selected = state.tiles[edgeIndex(state.tiles, end)];
  const items = state.items.map(bag => ({ ...bag }));
  if (type === 'mirror' || type === 'fan') {
    if (!usable(observe(state, actor), type, end)) return state;
    items[actor][type] = false;
    const shift=shiftRow(state,state.tiles,action);
    const tiles = type === 'fan' ? shift.row : state.tiles.map(card => {
      if (card !== selected) return card;
      const seen = [...card.seen];
      seen[actor] = true;
      return { ...card, seen };
    });
    return append({ ...state, ...shift.fields, tiles, items }, { type, actor, end, id: selected.id });
  }
  if (type !== 'draw' || ![YOU, FOX].includes(target) || typeof double !== 'boolean') return state;
  if (double && !usable(observe(state, actor), 'bell', end)) return state;
  if (double) items[actor].bell = false;
  const picked = double ? [state.tiles[0], state.tiles.at(-1)] : [selected];
  const signs = picked.map(c => c.sign);
  const {row:tiles,fields}=shiftRow(state,state.tiles,action);
  const green = state.green - signs.filter(x => x === GREEN).length;
  const result = outcome(state.lamps, actor, target, signs, state.chain,
    !tiles.length && state.deal === MAX_DEALS,litWick(state,end));
  const { winner, lamps, reason, delta, turn, chain } = result;
  const wins = [...state.wins];
  if (winner !== null) wins[winner]++;
  const phase = winner !== null ? state.mode || wins[winner] >= WINS ? 'match' : 'round' : tiles.length ? 'play' : 'empty';
  const entry = {
    type, actor, target, end, signs, double, ids: picked.map(c => c.id), delta,
    repeat: chain, lamps, winner,
    ...(state.mode?{wick:!double && litWick(state,end),lock:fields.lock}:{})
  };
  return append({
    ...state, ...fields, turn, chain, tiles, items, green, lamps, reason, winner, wins,
    phase, moves: state.moves + 1
  }, entry);
}
