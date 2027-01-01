// Only completed rounds can be inspected. Reconstructing each physical order
// from the deals lets a player compare what they knew then with the truth.
import { GREEN, YOU, MAX_DEALS, positions, observe, shiftRow, chances, LIMIT, TABLE_SIZE } from './game.js';
import { RELICS,attached } from './items.js';
import { doubleChances } from './ai.js';

export function replaySteps(state, round) {
  if (state.phase !== 'round' && state.phase !== 'match' || round>state.round) return [];
  const entries=state.log.filter(event=>event.round===round);
  const events=entries.filter(e=>e.type!=='deal');
  let cards=[], lamps=[3,3], chain=false, terrain={};
  const frames=[];
  let i=0;
  for(const e of entries) {
    if(e.type==='deal') {
      if (!e.layout?.length || e.layout.length>TABLE_SIZE) return [];
      lamps=e.lampsAtStart ?? lamps;
      terrain={rule:state.rule,spark:e.spark,lock:null};
      cards=e.layout.map((sign,i)=>({sign,open:e.open.includes(i),id:e.round+'-'+e.deal+'-'+i,seen:[false,false]}));
      continue;
    }
    if(!cards.length || !e.end) return [];
    const current={tiles:cards,green:cards.filter(c=>c.sign===GREEN).length,turn:e.actor,
      ...terrain,lamps,chain,items:[{},{}],round,deal:e.deal,phase:'play'};
    const view=observe(current,e.actor);
    const picked=positions(cards,e);
    frames.push({
      index:i++, cards:cards.map(c=>c.sign), known:view.cards, selected:picked, actor:e.actor, event:e,
      before:lamps, after:e.lamps || lamps, chain, ...terrain,
      prob:e.double ? doubleChances(view) : chances(view)[picked[0]]
    });
    const shift=shiftRow(current,cards,e);
    cards=shift.row;
    terrain={...terrain,...shift.fields};
    if(e.type==='draw') {
      lamps=e.lamps;
      chain=e.repeat;
    } else if(e.type==='mirror') {
      cards[picked[0]].seen[e.actor]=true;
    } else if(e.type==='kite'){
      for(const i of picked)cards[i].open=true;
    }
  }
  return frames.length === events.length ? frames : [];
}

export function checkRecord(state) {
  if (!state || state.version!==3 || !Array.isArray(state.log) || !Array.isArray(state.tiles) || !Array.isArray(state.items)) return false;
  if (!['play','empty','round','match'].includes(state.phase) || ![0,1].includes(state.turn)) return false;
  if (![state.items,state.wins,state.lamps].every(a=>Array.isArray(a) && a.length===2)) return false;
  if (!state.items.every(bag=>RELICS.every(key=>typeof bag?.[key]==='boolean'))) return false;
  if(!state.items.every(bag=>Object.keys(bag).length===RELICS.length))return false;
  if(!Array.isArray(state.carry)||state.carry.length!==2||!state.carry.every(a=>Array.isArray(a)&&a.every(k=>RELICS.includes(k))))return false;
  if(!Number.isInteger(state.spark)||state.spark< -1||state.spark>=state.tiles.length)return false;
  if(state.lock!==null&&(!['left','right'].includes(state.lock)||state.tiles.length<2))return false;
  if (!state.lamps.every(n=>Number.isInteger(n) && n>=0 && n<=LIMIT)) return false;
  if (!state.wins.every(n=>[0,1,2].includes(n))) return false;
  if (![1,2,3].includes(state.round) || state.deal<1 || state.deal>MAX_DEALS || !Number.isInteger(state.deal)) return false;
  const ended=state.phase==='round'||state.phase==='match';
  if(ended ? ![0,1].includes(state.winner) : state.winner!=null)return false;
  if(!Number.isInteger(state.moves) || state.moves<0 || state.moves>MAX_DEALS*TABLE_SIZE)return false;
  if (state.phase==='play' && !state.tiles.length) return false;
  if (state.phase==='empty' && (state.tiles.length || state.deal===MAX_DEALS)) return false;
  if (state.tiles.length>TABLE_SIZE || state.tiles.filter(c=>c?.sign===GREEN).length!==state.green) return false;
  if (!state.tiles.every(c=>typeof c?.id==='string' && /^[1-3]-[1-3]-[0-6]$/.test(c.id) &&
    [1,-1].includes(c.sign) && Array.isArray(c.seen) && c.seen.length===2 && typeof c.open==='boolean')) return false;
  if (new Set(state.tiles.map(c=>c.id)).size!==state.tiles.length) return false;
  if(state.log[0]?.type!=='deal'||state.log.at(-1)?.type!==state.last?.type)return false;
  return state.log.length>=1 && state.log.length<160 && state.log.every(e=>
    ['draw','fan','comb','mirror','kite','deal'].includes(e?.type) && [YOU,1].includes(e.actor) &&
    [1,2,3].includes(e.round) && [1,2,3].includes(e.deal) &&
    (e.type==='deal' || ['left','right'].includes(e.end)) &&
    (e.lampsAtStart==null || Array.isArray(e.lampsAtStart) && e.lampsAtStart.length===2 && e.lampsAtStart.every(k=>Number.isInteger(k) && k>=0 && k<=LIMIT)) &&
    (e.type!=='draw' || (e.skill==null||attached.includes(e.skill)) && [0,1].includes(e.target) && Array.isArray(e.signs) && e.signs.every(k=>k===1||k===-1) &&
      Number.isInteger(e.delta) && Math.abs(e.delta)<=2 &&
      Array.isArray(e.lamps) && e.lamps.length===2 && e.lamps.every(k=>Number.isInteger(k) && k>=0 && k<=LIMIT)) &&
    (e.type!=='deal' || Number.isInteger(e.red) && Number.isInteger(e.green) &&
      Array.isArray(e.layout) && [5,7].includes(e.layout.length) && e.layout.every(x=>x===1 || x===-1) &&
      Array.isArray(e.open) && e.open.every(i=>Number.isInteger(i)&&i>=0&&i<e.layout.length))
  );
}
