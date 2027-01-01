import { newMatch, observe, takeAction, proceed, randomFrom, chances, usable, availableEnds, edgeIndex } from '../src/game.js';
import { choose } from '../src/ai.js';

function pick(view, policy, rng) {
  const actor = view.turn;
  const legal=availableEnds(view);
  const end=legal[Math.floor(rng()*legal.length)];
  const base = { type: 'draw', end, target: actor };
  if (policy === 'self') return base;
  if (policy === 'send') return {...base,target:1-actor};
  if (policy === 'random') return {...base,target: rng()<0.5 ? 0 : 1};
  if (policy === 'odds' || policy === 'tools') {
    const p = chances(view);
    for (const side of legal) {
      const prob = p[edgeIndex(p,side)];
      if (prob === 1 || prob === 0) return {...base,end:side,target:prob === 1 ? actor : 1-actor};
    }
    if (policy==='tools') {
      if (usable(view,'mirror',end)) return {type:'mirror',end};
      for(const side of legal) {
        if(usable(view,'fan',side) && view.cards.at(side==='left'?1:-2))return {type:'fan',end:side};
      }
    }
    return {...base,target:p[edgeIndex(p,end)] >= .5 ? actor : 1-actor};
  }
  return choose(view, policy, rng);
}
function simulate(games, a, b) {
  let matches = 0, rounds = 0, hands = 0, first = 0, turns = 0, double = 0, mirror = 0, fan = 0, chains=0,full=0, minimum=1e5, maximum=0;
  const start=performance.now();
  for (let i=1; i<=games; i++) {
    const deck = randomFrom(i), rng = randomFrom(1e6+i);
    let state=newMatch(deck);
    let opener = state.turn;
    for (let guard=0;guard<800;guard++) {
      if (state.phase === 'match' || state.phase === 'round') {
        rounds++;
        first+= Number(state.winner === opener);
        full += Number(state.reason === 'full');
        minimum=Math.min(minimum,state.moves);
        maximum=Math.max(maximum,state.moves);
        if(state.phase==='match') break;
        state=proceed(state, deck);
        opener=state.turn;
      } else if (state.phase === 'empty') state=proceed(state, deck);
      else {
        const who=state.turn;
        const action=pick(observe(state,who),who === 0?a:b,rng);
        if(who===1) {
          if(action.double) double++;
          if(action.type==='mirror') mirror++;
          if(action.type==='fan') fan++;
        }
        if(action.type==='draw'){turns++;hands+=action.double?2:1;}
        const next=takeAction(state,action);
        if(next===state)throw Error(JSON.stringify({state,action}));
        if(action.type==='draw' && next.chain) chains++;
        state=next;
      }
    }
    if(state.phase!=='match')throw Error('Stalled match');
    matches+=Number(state.winner===0);
  }
  const pct=(n,d=rounds)=>(100*n/d).toFixed(1)+'%';
  console.log(a+' v '+b,{games, playerMatch:pct(matches,games),firstRoundSide:pct(first), full:pct(full),actionsPerRound:(turns/rounds).toFixed(2),actionsPerMatch:(turns/games).toFixed(2),cardsPerMatch:(hands/games).toFixed(2),minimum,maximum,extraTurns:pct(chains,turns),mirror:pct(mirror),fan:pct(fan),bell:pct(double),seconds:((performance.now()-start)/1e3).toFixed(1)});
}
const [count='400', policies='self,send,random,odds,tools,normal',opponents='normal']=process.argv.slice(2);
for(const b of opponents.split(',')) for (const a of policies.split(',')) simulate(+count,a,b);
