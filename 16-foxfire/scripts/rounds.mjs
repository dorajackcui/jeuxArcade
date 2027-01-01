import { newMatch, proceed, observe, takeAction, randomFrom } from '../src/game.js';
import { held, powerOf, RELICS } from '../src/items.js';
import { choose } from '../src/ai.js';
const count=Number(process.argv[2]||1500), level=process.argv[3]||'normal';
const sets={}, tally=Object.fromEntries(RELICS.map(k=>[k,[0,0]]));
function countResult(key,win){
  const v=sets[key]||=[0,0];v[0]++;v[1]+=Number(win);
}
let steps=0;
for(let i=1;i<=count;i++){
  const deck=randomFrom(i),rng=randomFrom(1e6+i);
  let s=newMatch(deck),opener=0;
  while(s.phase!=='match'){
    if(s.phase==='empty'){s=proceed(s,deck);continue;}
    if(s.deal===1&&!s.moves&&s.last.type==='deal'){
      for(const bag of s.items)for(const key of held(bag))tally[key][0]++;
    }
    const a=choose(observe(s,s.turn),level,rng);
    const key=powerOf(a);
    if(key)tally[key][1]++;
    const n=takeAction(s,a);
    if(n===s)throw Error('Illegal move');
    s=n;
    if(s.winner!=null){
      const won=s.winner===opener;
      countResult('opener',won);countResult('round'+s.round,won);
      if(s.round>1)countResult('kept'+s.carry[opener].length,won);
      steps+=s.moves;
      if(s.phase==='round'){s=proceed(s,deck);opener=s.turn;}
    }
  }
  countResult('match',s.winner===0);
}
const show=rows=>Object.fromEntries(Object.entries(rows).map(([k,[n,y]])=>[k,{n,y,percent:Math.round(y*1000/n)/10}]));
console.log(level,count,show(sets),show(tally),'mean draws',steps/sets.opener[0]);
