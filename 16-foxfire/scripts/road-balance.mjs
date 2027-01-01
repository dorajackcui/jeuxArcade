import { availableEnds, chances, edgeIndex, encounter, observe, proceed, randomFrom, takeAction, usable } from '../src/game.js';
import { choose } from '../src/ai.js';
import { chapters } from '../src/road.js';
import { createGame, opponentMove } from '../src/session.js';

const trials=Number(process.argv[2] || 300);
const days=Number(process.argv[3] || 365);
const start=Date.parse(process.argv[4] || '2027-01-01');

// Two benchmarks. The first takes guaranteed good/bad signs, otherwise
// peeks/uncovers known signs and follows the odds. It never uses the bell.
// Both benchmarks know exactly what a human can see, not the seed or log.
function pick(view,policy,rng) {
  if(policy==='normal')return choose(view,'normal',rng);
  const ends=availableEnds(view),odds=chances(view);
  const at=side=>odds[edgeIndex(odds,side)];
  const draw=end=>({type:'draw',end,target:at(end)>=.5 ? 0:1});
  for(const end of ends)if(at(end)===1)return draw(end);
  for(const end of ends)if(at(end)===0)return draw(end);
  const edge=ends[Math.floor(rng()*ends.length)];
  for(const end of ends)if(usable(view,'fan',end) && view.cards.at(end==='left'?1:-2)===1)return {type:'fan',end};
  if(usable(view,'mirror',edge))return {type:'mirror',end:edge};
  for(const end of ends)if(usable(view,'fan',end) && view.cards.at(end==='left'?1:-2))return {type:'fan',end};
  return draw(edge);
}
function step(state,action) {
  const next=takeAction(state,action);
  if(next===state || next.log.length>22)throw Error('Invalid turn '+JSON.stringify(action));
  return next;
}
function trial(index,n,policy) {
  let s=encounter('road',index,n);
  const us=randomFrom(3000000+n), them=randomFrom(4000000+n);
  while(s.phase!=='match'){
    if(s.phase==='empty')s=proceed(s);
    else{
      const view=observe(s,s.turn);
      s=step(s,s.turn===0?pick(view,policy,us):choose(view,chapters[index].level,them));
    }
  }
  return s;
}
for(const policy of ['tools','normal'])for(const [index,chapter] of chapters.entries()){
  let wins=0,moves=0,dawn=0,short=0;
  for(let i=1;i<=trials;i++){
    const out=trial(index,i,policy);
    wins+=out.winner===0;moves+=out.moves;dawn+=out.reason==='dawn';short+=out.moves<4;
  }
  console.log(chapter.name,policy,trials,'wins',wins,(100*wins/trials).toFixed(1)+'%','mean draws',(moves/trials).toFixed(2),'at dawn',dawn,'under four draws',short);
}

// Offline QA only. Check whether *some* sequence can win against each
// fixed daily opponent. Existence is not a guaranteed human strategy.
function winnable(s) {
  if(s.phase==='match')return s.winner===0;
  if(s.phase==='empty')return winnable(proceed(s));
  if(s.turn===1)return winnable(step(s,opponentMove(s)));
  const v=observe(s,0),moves=[];
  for(const end of availableEnds(v)){
    for(const target of [0,1])moves.push({type:'draw',end,target});
    for(const type of ['fan','mirror'])if(usable(v,type,end))moves.push({type,end});
  }
  if(usable(v,'bell'))for(const target of [0,1])moves.push({type:'draw',end:'left',target,double:true});
  return moves.some(move=>winnable(step(s,move)));
}
let checked=0;
for(let i=0;i<days;i++){
  const date=new Date(start+i*86400000).toISOString().slice(0,10);
  if(!winnable(createGame('day',0,date)))throw Error('No winning line '+date);
  checked++;
}
console.log('Days with at least one winning line',checked);
