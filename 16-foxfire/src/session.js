import { encounter, newMatch, randomFrom, selectEnd, observe } from './game.js';
import { chapters, endings, rules } from './road.js';
import { puzzles, puzzleAt } from './puzzles.js';
import { checkRecord } from './replay.js';
import { choose, solve } from './ai.js';

// All devices, online or offline, switch to the next table at midnight
// China Standard Time. An open daily slot keeps its original date.
export function dayKey(now=Date.now()) {
  return new Date(+now+8*3600000).toISOString().slice(0,10);
}
export function dailyIndex(day) {
  const serial=Math.floor(Date.parse(day+'T00:00:00Z')/86400000);
  return 1 + (serial%4+4)%4;
}
export function gameKey(state) {
  if(!state.mode)return 'classic';
  if(state.mode==='day')return 'day-'+state.day;
  return state.mode+'-'+state.index;
}
export function createGame(mode,index=0,day=dayKey()) {
  if(mode==='classic')return newMatch();
  if(mode==='puzzle')return puzzleAt(index);
  if(mode==='day')return {...encounter('day',dailyIndex(day),Number(day.replaceAll('-',''))),day};
  return encounter('road',index,Math.floor(Math.random()*0x100000000));
}
export function opponentMove(state,level) {
  const view=observe(state,state.turn);
  if(state.mode==='puzzle')return solve(view).move;
  if(state.mode==='day')return choose(view,'normal',randomFrom(state.seed*127+state.log.length*47));
  if(state.mode==='road')return choose(view,chapters[state.index].level);
  return choose(view,level);
}
const validDay=day=>typeof day==='string' && /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(Date.parse(day));
export function validGame(s) {
  if (!checkRecord(s))return false;
  if(s.earned!=null && (!Array.isArray(s.earned) || !s.earned.every(i=>Number.isInteger(i) && i>=0 && i<medals.length)))return false;
  if(s.ending!=null && (s.mode!=='road' || s.index!==chapters.length-1 || s.winner!==0 || ![0,1].includes(s.ending)))return false;
  if(!s.mode)return s.rule==null && s.host==null;
  if(!['road','puzzle','day'].includes(s.mode) || !Number.isInteger(s.index))return false;
  const spec=s.mode==='puzzle'?puzzles[s.index]:chapters[s.index];
  if(!spec || s.rule!==spec.rule || s.host!==spec.host)return false;
  if(s.mode==='day' && (!validDay(s.day) || dailyIndex(s.day)!==s.index))return false;
  if(s.mode!=='puzzle' && !Number.isSafeInteger(s.seed))return false;
  if(s.mode==='puzzle' && (s.deal!==3 || !s.tiles.every(t=>t.open)))return false;
  if(!Number.isInteger(s.spark) || s.spark< -1 || s.spark>=s.tiles.length)return false;
  if(!rules[s.rule].spark && s.spark!==-1)return false;
  return s.lock===null || rules[s.rule].frost && ['left','right'].includes(s.lock) && s.tiles.length>1;
}
const counter=x=>Number.isSafeInteger(x) && x>=0 ? x:0;
const flags=(a,n)=>Array.from({length:n},(_,i)=>a?.[i]===true);
export function readProfile(p={}) {
  const days={};
  for(const [key,entry] of Object.entries(p?.days || {}).filter(([k])=>validDay(k)).sort().slice(-60)) {
    if(!entry || !counter(entry.attempts))continue;
    days[key]={attempts:counter(entry.attempts),best:counter(entry.best),first:entry.first===true};
  }
  return {
    road:flags(p?.road,chapters.length), puzzles:flags(p?.puzzles,puzzles.length),
    endings:flags(p?.endings,endings.length),days,
    pure:flags(p?.pure,puzzles.length),
    badges:flags(p?.badges,6),
    styles:counter(p?.styles)<4 && p?.road?.[p?.styles]===true ? counter(p?.styles):0
  };
}
export function readGames(saved) {
  const slots={};
  const active=validGame(saved?.state) ? saved.state : newMatch();
  for (const obj of Object.values(saved?.slots||{})) {
    if(!validGame(obj?.state))continue;
    const key=gameKey(obj.state);
    slots[key]={state:obj.state,end:selectEnd(obj.state,obj.end)};
  }
  const end=selectEnd(active,saved?.end);
  slots[gameKey(active)]={state:active,end};
  return {state:active,end,slots};
}
export function putSlot(slots,state,end) {
  const out={...slots,[gameKey(state)]:{state,end:selectEnd(state,end)}};
  // Preserve earlier scores, never accumulate large historical transcripts.
  if(state.mode==='day')for(const key of Object.keys(out)){
    if(key.startsWith('day-') && key!==gameKey(state))delete out[key];
  }
  return out;
}

export const medals=[
  ['初见','在经典局赢下一场三局两胜。'],
  ['见风','在获胜的一局中用扇后，紧接着拿到一张吉签并留给自己。'],
  ['双落','用一对凶签熄灭对方最后两盏灯。'],
  ['惜灯','自己只剩一盏灯时赢下一局。'],
  ['无器','不动用法器赢下一局。'],
  ['赴约','在今日签局的首次完赛中取胜。']
];
export function scored(profile,state) {
  if(state.phase!=='round' && state.phase!=='match')return profile;
  const p=readProfile(profile),win=state.winner===0;
  if(state.mode==='puzzle'){
    if(win){p.puzzles[state.index]=true;if(!state.helped)p.pure[state.index]=true;}
    return p;
  }
  if(state.mode==='road' && win)p.road[state.index]=true;
  if(state.mode==='day'){
    const d=p.days[state.day]||{attempts:0,best:0,first:false};
    if(win && !d.attempts)d.first=true;
    if(win && (!d.best || d.best>state.moves))d.best=state.moves;
    d.attempts++;p.days[state.day]=d;
    if(d.first)p.badges[5]=true;
  }
  if(win){
    const our=state.log.filter(e=>e.round===state.round && e.actor===0 && e.type!=='deal');
    if(!state.mode && state.phase==='match')p.badges[0]=true;
    if(our.some((e,i)=>e.type==='fan' && our[i+1]?.type==='draw' && !our[i+1].double && our[i+1].target===0 && our[i+1].delta===1))p.badges[1]=true;
    if(state.last.actor===0 && state.last.double && state.last.target===1 && state.last.delta===-2 && state.reason==='dark')p.badges[2]=true;
    if(state.lamps[0]===1)p.badges[3]=true;
    if(our.length && our.every(e=>e.type==='draw' && !e.double))p.badges[4]=true;
  }
  return p;
}
