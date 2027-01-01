import { solve } from '../src/ai.js';
import { observe,takeAction } from '../src/game.js';
import { puzzleAt } from '../src/puzzles.js';
import { rules } from '../src/road.js';

import { tileFace, engravings } from '../src/tokens.js';
import { golden, svg } from '../src/drawing.js';

document.body.insertAdjacentHTML('afterbegin',svg('0 0 1 1','<defs>'+golden()+engravings()+'</defs>','library'));
const $=id=>document.getElementById(id);
const starting=[1,4,8].map(puzzleAt);
let index=0, side='', step=0, states=[];
const sideName=end=>end==='left'?'左':'右';
function assemble() {
  const s=starting[index];
  states=[s];
  if(side) {
    const path=solve(observe(s,0)).choices.find(c=>!c.move.double && c.move.target===1 && c.move.end===side);
    for(const move of path.line)states.push(takeAction(states.at(-1),move));
  }
  render();
}
function render() {
  const s=states[step];
  for(const b of $('compare').querySelectorAll('[data-rule]'))b.setAttribute('aria-pressed',String(+b.dataset.rule===index));
  for(const b of $('compare').querySelectorAll('[data-side]'))b.setAttribute('aria-pressed',String(b.dataset.side===side));
  $('policy').textContent=rules[s.rule].short;
  $('row').innerHTML=s.tiles.map((c,i)=>{
    const frost=s.lock && (s.lock==='left'?i===0:i===s.tiles.length-1);
    return '<span role="img" class="piece '+(c.sign>0?'up':'down')+'" aria-label="'+(c.sign>0?'吉':'凶')+(frost?'，已封':'')+'">'+tileFace(c.sign)+(frost?'<em>封</em>':'')+'</span>';
  }).join('') || '<strong>终阵已尽</strong>';
  $('your-lamps').textContent=s.lamps[0];
  $('their-lamps').textContent=s.lamps[1];
  $('stage').textContent=step?'第 '+step+' / 5 手':'出手之前';
  $('previous').disabled=step===0;
  $('next').disabled=step===states.length-1;
  $('reset').disabled=side==='';
  const e=s.last;
  const actor=who=>who?'对手':'你';
  const action=step?actor(e.actor)+'取'+sideName(e.end)+'端'+(e.signs[0]===1?'吉':'凶')+'签，'+
    (e.target===e.actor?'留给自己':'交给'+actor(e.target))+'。'+(s.phase==='match'?'终阵结束。':e.repeat?actor(e.actor)+'可以连动。':'接着由'+actor(s.turn)+'取签。'):
    '两端都是凶签。你先手，决定把哪一张送给对手。';
  $('action').textContent=action;
  $('outcome').textContent=side?(states.at(-1).winner===0?'你能保证获胜':'对手能保证获胜'):'等待出手';
  $('outcome').dataset.who=side?String(states.at(-1).winner):'';
  $('reason').textContent=!side?'换一条规则，比较同一手会留下什么。':
    step===states.length-1?'上方是双方都走最佳应手时的一条完整路线。':'第一手的选择已固定。点「下一手」看双方此后都尽力取胜时的一种走法。';
}
$('compare').addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b || b.disabled)return;
  if(b.dataset.rule!=null)index=+b.dataset.rule;
  if(b.dataset.side)side=b.dataset.side;
  if(b.id==='reset')side='';
  if(b.id==='previous'||b.id==='next'){step+=b.id==='previous'?-1:1;render();return;}
  step=side?1:0;
  assemble();
});
assemble();
const rows=[...document.querySelectorAll('#screening li')];
const filter=()=>{
  const q=$('query').value.trim().toLowerCase();
  let n=0;
  for(const r of rows){
    const found=(r.textContent+' '+r.querySelector('a')?.href).toLowerCase().includes(q);
    r.hidden=!found;
    if(found)n++;
  }
  for(const list of document.querySelectorAll('#screening ul')){
    const empty=!list.querySelector('li:not([hidden])');
    list.hidden=empty;
    if(list.previousElementSibling.matches('h2,h3'))list.previousElementSibling.hidden=empty;
  }
  $('found').textContent=n+' / '+rows.length+' 页';
};
$('query').addEventListener('input',filter);
filter();
for(const t of document.querySelectorAll('table')){
  const names=[...t.querySelectorAll('th')].map(n=>n.textContent);
  for(const row of t.querySelectorAll('tbody tr'))[...row.children].forEach((td,i)=>td.dataset.col=names[i]);
}
