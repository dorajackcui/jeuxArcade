import { availableEnds, positions, observe, usable, edgeIndex } from './game.js';
import { tools, held, blocked } from './items.js';
import { icon } from './icons.js';
import { indexName,ruleOf } from './road.js';
import { tileFace, itemArt, light } from './tokens.js';
import { svg, group, pair, path, line, diamond, many, paint, use } from './drawing.js';
import { landscape,stipple } from './scene.js';

export const $=id=>document.getElementById(id);
const medal=(kind,body)=>'<span class="medal '+kind+'">'+body+'</span>';
const signName=sgn=>sgn===1?'吉':sgn===-1?'凶':'暗';
const gold='#db9e52',ivory='#ffe2a3';
const wing=pair(path('M142 -3Q173 -15 222 0Q184 3 177 9Q170 10 142 3Z','#422423',gold,1.8)+
  line('M151 0H202M160 3L185 -12L191 -9L160 0M161 5L187 12L195 8','#fec776',1.6)+
  diamond(183,0,8,ivory)+diamond(228,0,3,ivory));
const shelf=svg('-240 -43 480 86',wing+
  path('M-162 0L-144 -14L-135 -29H135L144 -14L162 0L144 14L135 29H-135L-144 14Z','#1e1520','#391922',7)+
  path('M-162 0L-144 -14L-135 -29H135L144 -14L162 0L144 14L135 29H-135L-144 14Z','#211720',paint('bronze'),3.5)+
  path('M-144 0L-131 -22H131L144 0L131 22H-131Z','#100f19','#8b5030',1.3)+
  pair(diamond(132,0,6,ivory)),'shelf');
function meter(state,side) {
  const n=state.lamps[side],el=$(side?'spirit':'human'),who=side?'狐狸':'你';
  const markers=!state.mode?many(2,i=>'<i class="win-gem gem'+i+(i<state.wins[side]?' on':'')+'"></i>'):'';
  el.innerHTML=shelf+'<span class="wickset">'+many(6,i=>'<i class="wick '+(i<n?'lit':'')+'">'+light(i<n)+'</i>')+'</span>'+markers;
  el.setAttribute('aria-label',who+'亮了'+n+'盏灯'+(!state.mode?'，赢了'+state.wins[side]+'局':''));
  el.setAttribute('role','img');
}
export function plaque(keep) {
  const main=keep?'#146058':'#972922',top=keep?'#2e8970':'#d75129',edge=keep?'#9cdbaa':'#fda65d';
  const cut='M-110 0L-97 -13L-94 -26L-80 -36H80L94 -26L97 -13L110 0L97 13L94 26L80 36H-80L-94 26L-97 13Z';
  return svg('-116 -42 232 90',path(cut,'#341621','#140f1c',6,'transform="translate(0 5)"')+
    path(cut,main,paint('bronze'),4.8)+
    path('M-96 0L-89 -13L-83 -25L-74 -30H74L83 -25L89 -13L96 0Q0 -11 -96 0Z',top)+
    path(cut,paint('wave'),'none',0,'opacity=".115"')+
    path('M-94 0L-78 -28H78L94 0L78 28H-78Z','none',edge,1.3)+
    pair(diamond(92,0,7,ivory)+line('M69 -24H76L84 -10M69 24H76L84 10',ivory,1.6)),'plaque');
}
export function buildStage() {
  $('scene').innerHTML=landscape();
  stipple(document.documentElement);
  for(const [key,symbol,copy] of [['keep','palm','留'],['give','fox','送']]){
    $(key).innerHTML=plaque(key==='keep')+'<span>'+icon(symbol)+copy+'</span>';
  }
  for(const [key,symbol] of [['menu','menu'],['hint','book'],['undo','undo']])$(key).innerHTML=medal('knob',icon(symbol));
}
export function audioIcon(muted) {
  $('audio').innerHTML=medal('knob',icon(muted?'mute':'sound'));
  $('audio').setAttribute('aria-label',muted?'打开声音':'静音');
  $('audio').setAttribute('aria-pressed',String(!muted));
}
function chips(state,side,skill) {
  const bag=state.items[side];
  const host=$(side?'rival':'own'),stock=held(bag);
  host.hidden=!stock.length;
  host.innerHTML=stock.map(key=>{
    const k=tools[key],active=side===0&&skill===key;
    const old=state.carry[side].includes(key);
    return '<button class="relic'+(old?' old':'')+'" data-act="item" data-key="'+key+'" data-owner="'+side+
      '" aria-label="'+(side?'狐狸的':'')+k.name+'，'+k.text+'" aria-pressed="'+active+'">'+
      medal('well',itemArt(key))+'</button>';
  }).join('');
}
export function rackLens(state,end,side,key,free) {
  const v=observe(state,side),k=tools[key],enabled=!side&&free&&usable(v,key,end);
  return '<div class="title-art">'+itemArt(key)+'</div><div class="lens-copy"><strong>'+k.name+'</strong><span>'+k.text+'</span></div>'+
    (side||!free?'':enabled?'<button class="accept" data-act="use" data-key="'+key+'" aria-label="使用'+k.name+'">'+icon('check')+'</button>':
       '<small>'+blocked(v,key,end)+'</small>')+
    '<button class="cancel" data-act="hide" aria-label="收起">'+icon('close')+'</button>';
}

export function cardArt(sign,style=0,attrs='') {
  return '<span class="carving" '+attrs+'>'+tileFace(sign,style)+'</span>';
}
export function drawCards(state,ui) {
  const {end,skill,style,free,opening}=ui;
  const view=observe(state,0);
  const sides=availableEnds(view);
  const picked=positions(view.cards,{type:'draw',end,skill});
  const n=view.cards.length;
  const cards=$('cards');
  cards.style.setProperty('--size',[...state.log].reverse().find(e=>e.type==='deal').layout.length);
  cards.classList.toggle('seven',cards.style.getPropertyValue('--size')==='7');
  cards.innerHTML=view.cards.map((value,i)=>{
    const edge=i===0?'left':i===n-1?'right':'';
    const selectable=edge&&sides.includes(edge);
    const locked=edge&&!selectable;
    const guided=free&&guide(state,end,skill)?.edge;
    const active=free&&(guided?edge===guided:picked.includes(i));
    const wick=i===state.spark;
    const visible=opening?0:value;
    const privateCard=visible&&!view.open[i];
    const mark=locked?icon('lock'):wick?svg('-22 -28 44 56',use('ember')):privateCard?itemArt('mirror'):'';
    const name=(edge?edge==='left'?'左端':'右端':'中间')+signName(visible)+'牌'+
      (privateCard?'，仅你可见':'')+(locked?'，已封':'')+(wick?'，灯芯':'');
    return '<button type="button" data-act="card" data-card="'+state.tiles[i].id+'" data-end="'+edge+
      '" aria-label="'+name+'" aria-pressed="'+!!active+'" class="tile '+(selectable?'edge ':'')+(active?'chosen ':'')+
      (locked?'tied ':'')+(wick?'spark ':'')+(edge?'side':'inner')+'" '+(free&&selectable?'':'disabled')+'>'+
      cardArt(visible,style)+(mark&&!opening?'<b class="tag">'+mark+'</b>':'')+
      '<span class="arrow">'+icon('up')+'</span></button>';
  }).join('');
}
export function guide(state,end,skill) {
  if(state.mode!=='road'||state.turn!==0||state.phase!=='play')return null;
  const first=!state.index, choices=state.log.filter(e=>e.actor===0&&e.type==='draw');
  if(first&&choices.length<2){
    const left=!choices.length;
    const edge=left?'left':'right',target=left?'keep':'give';
    return {edge,target,text:left?'吉牌留给自己':'凶牌送给狐狸'};
  }
  if(!first&&!choices.length) {
    if(state.items[0].mirror)return {item:'mirror',text:'用铜镜看牌'};
    const sign=observe(state,0).cards[edgeIndex(state.tiles,end)];
    if(sign&&!skill)return {edge:end,target:sign>0?'keep':'give',text:sign>0?'吉牌留给自己':'凶牌送给狐狸'};
  }
  if(first&&choices.length===2)return {text:'选一端，留或送'};
  return null;
}
// The moving hand is only a cue. Its hit area is always transparent. Both
// direct drags and the highlighted end + plaque are real ways to play.
export function guideHand() {
  const helper=$('coach');
  if(!helper||helper.hidden)return;
  const el=document.querySelector('#own .prompted, #cards .prompted');
  const target=helper.dataset.target;
  const dest=target?$(target==='keep'?'human':'spirit').querySelector('.wickset'):el;
  if(!el||!dest){helper.hidden=true;return;}
  const a=el.getBoundingClientRect(),b=dest.getBoundingClientRect();
  const x=a.left+a.width*.54,y=a.top+a.height*(target==='give'?.24:.69);
  const dx=b.left+b.width*.5-x,dy=b.top+b.height*.44-y;
  helper.style.setProperty('--reach-x',target?dx+'px':'0px');
  helper.style.setProperty('--reach-y',target?dy+'px':'0px');
  helper.style.left=x+'px';helper.style.top=y+'px';
  helper.className=target?'gesture':'poke';
  const trail=$('trail');
  if(target){
    const way=target==='keep'?1:-1;
    const endX=x+dx*.96, endY=y+dy-way*b.height*.28;
    const d='M'+(x+dx*.12)+' '+(y+dy*.18)+' Q'+(x+dx*.39)+' '+(y+dy*.93)+' '+endX+' '+endY;
    trail.innerHTML=line(d,'#1b0c16',4,'stroke-dasharray="2 8" opacity=".4"')+
      line(d,'#ffe3a0',2,'stroke-dasharray="2 8" opacity=".82"')+
      group('translate('+endX+' '+endY+') scale('+Math.sign(dx||1)+' 1)',pathArrow());
  }else trail.replaceChildren();
}
function pathArrow(){return path('M-7 -5L4 0L-7 5L-4 0Z','#ffe3a0');}
export function indicate(state,ui) {
  const {end,skill,free}=ui;
  const guideNow=free?guide(state,end,skill):null;
  for(const n of document.querySelectorAll('.prompted'))n.classList.remove('prompted');
  const focus=sel=>document.querySelector(sel)?.classList.add('prompted');
  if(guideNow?.edge)focus('#cards [data-end="'+guideNow.edge+'"]');
  if(guideNow?.item)focus('#own [data-key="'+guideNow.item+'"]');
  if(guideNow?.target)focus('#'+guideNow.target);
  const lesson=$('lesson'),hand=$('coach');
  const cue=guideNow?.edge||guideNow?.item;
  const text=guideNow?.text||(free&&skill?tools[skill].text:free&&state.chain?'再抽一次':'');
  lesson.textContent=text;
  lesson.hidden=!text;
  lesson.classList.toggle('assisted',!!cue);
  hand.hidden=!cue;
  $('trail').replaceChildren();
  if(cue){
    hand.dataset.target=guideNow.target||'';
    hand.innerHTML=icon('hand');
    guideHand();
  }
}
export function render(state,ui) {
  const {free,skill,opening}=ui, app=$('app');
  const puzzle=state.mode==='puzzle';
  app.dataset.turn=state.turn?'fox':'you';
  app.dataset.phase=state.phase;
  app.dataset.edge=ui.end;
  app.dataset.busy=String(!free);
  app.dataset.mode=state.mode||'classic';
  app.dataset.lesson=state.mode==='road'?String(state.index):'';
  app.classList.toggle('preparing',!!opening);
  app.classList.toggle('has-items',!!held(state.items[0]).length);
  for (const side of [0,1]) {meter(state,side);chips(state,side,skill);}
  drawCards(state,ui);
  $('keep').disabled=$('give').disabled=!free;
  $('progress').innerHTML=state.mode==='road'?'<button data-act="lessons">教学 '+indexName(state.index+1)+'</button>':
    puzzle?'<button data-act="details">'+indexName(state.index+1)+' · '+ruleOf(state).name+'</button>':
    state.mode==='day'?'<button data-act="details">今日 · '+ruleOf(state).name+'</button>':
    '<button data-act="details" aria-label="第'+state.round+'局，第'+state.deal+'批">第'+indexName(state.round)+'局 <span class="stones">'+many(3,i=>'<i class="'+(i<state.deal?'on':'')+'"></i>')+'</span></button>';
  $('gamescore').innerHTML=state.mode==='road'?'<button data-act="skip" aria-label="跳过教学">跳过</button>':'';
  $('puzzle-controls').hidden=!puzzle;
  $('hint').disabled=!free;
  $('undo').disabled=!free||state.log.length<=1;
  indicate(state,ui);
}
export function showTally(state){
  const {green,red}=state.last;
  const el=$('tally');
  el.innerHTML='<span class="good">吉 × '+green+'</span><i></i><span class="bad">凶 × '+red+'</span>';
  el.hidden=false;
}
export function clearTally(){
  $('tally').hidden=true;
  $('tally').replaceChildren();
}
