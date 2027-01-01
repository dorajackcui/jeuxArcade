import { chances, edgeIndex, usable, YOU, FOX, GREEN, LIMIT } from './game.js';
import { hostOf, ruleOf, indexName } from './road.js';
import { doubleChances } from './ai.js';
import { icon, sprite, flourish } from './icons.js';

export const $ = id => document.getElementById(id);
export const ord = ['零','一','二','三','四','五','六'];
export const levels = { gentle: '初识', normal: '斗智', expert: '诡谋' };
export const names = ['你','狐仙'];
export function setHost(state) {
  const next=state.host || 'fox';
  if($('app').dataset.host!==next)$('give').querySelector('i').innerHTML=icon(next);
  names[FOX]=hostOf(state).name;
  $('rival-label').textContent='交给'+names[FOX];
  $('rival').setAttribute('aria-label',names[FOX]+'的法器');
  $('app').dataset.host=next;
  $('app').dataset.mode=state.mode || 'classic';
}
export const sideName = end => end==='left'?'左':'右';
export const signName = sign => sign===GREEN?'吉':'凶';
export const ink = sign => sign===GREEN?'good':'bad';
export const tint = sign => '<b class="'+ink(sign)+'">'+signName(sign)+'</b>';
export const percent = value => Math.round(value*100)+'%';
export const tools = {
  mirror: {name:'照妖镜', effect:'查看所选的暗签。只有用镜的一方能看到签面。', short:'看清此签'},
  fan: {name:'流风扇', effect:'将所选的签移到另一端，露出下一张。至少要有三张签。', short:'移到另一端'},
  bell: {name:'合欢铃', effect:'将两端的签一起交给同一方。两吉点两灯，两凶灭两灯，一吉一凶相抵。之后换手。',short:'选中两端'}
};
export const sealTitle = text => '<div class="ornate">'+flourish()+'<span>'+text+'</span>'+flourish(true)+'</div>';
export const signPic = sign => '<span class="mini-face '+ink(sign)+'" aria-label="'+signName(sign)+'签"></span>';
export const closeBtn = '<button class="close circle" data-act="close" aria-label="关闭">'+icon('close')+'</button>';
export const lampList = (count,side) => Array.from({length:LIMIT},(_,i)=>
  '<span class="wick '+(i<count?'lit':'unlit')+'">'+sprite('fire',side===FOX?'warm':'')+'</span>').join('');

export function drawMeter(state, side) {
  const el=$(side===YOU?'human':'spirit');
  const n=state.lamps[side];
  const won=state.wins[side];
  const title=names[side];
  const flag = state.mode ? '' : [0,1].map(i=>'<i class="gem '+(i<won?'won':'')+'"></i>').join('');
  el.classList.toggle('low',n===1 || n===5);
  el.classList.toggle('acting',state.turn===side && state.phase==='play');
  el.setAttribute('aria-label',title+'，命灯'+n+'盏，胜'+won+'局');
  const stamp=[title,n,won,state.mode].join('-');
  if(el.dataset.key===stamp) return;
  el.dataset.key=stamp;
  el.innerHTML='<div class="identity"><strong>'+title+'</strong><span class="wins" title="赢下两局即获胜">'+flag+'</span>'+
    '<span class="fraction"><b>'+n+'</b><span>/</span>6</span></div>'+
    '<div class="lamps">'+lampList(n,side)+'</div>';
}

export function drawTools(state, view, locked, armed) {
  for (const side of [YOU,FOX]) {
    const mine=side===YOU;
    const container=$(mine?'own':'rival');
    const header=mine?'我的法器':names[FOX]+'法器';
    const html= '<div class="tool-head">'+header+'</div><div class="kit">'+Object.entries(tools).map(([key,detail],idx)=>{
      const spent=!state.items[side][key];
      const dull=mine && !spent && !usable(view,key,'left') && !usable(view,key,'right');
      return '<button class="relic '+(spent?'spent':dull?'dull':'')+(armed && mine && key==='bell'?' armed':'')+'" data-act="relic" data-side="'+side+'" data-index="'+idx+'" data-key="'+key+'" aria-label="'+header+'，'+detail.name+(spent?'，已用':'')+'" aria-pressed="'+(armed && mine && key==='bell')+'"'+(locked?' disabled':'')+'>'+
          '<span class="well">'+sprite(key)+(spent?'<i class="spent-mark">'+(state.mode==='puzzle' && !state.log.some(e=>e.actor===side && (e.type===key || key==='bell' && e.double))?'无':'已用')+'</i>':'')+'</span>'+
          '<span class="caption">'+detail.name+'</span></button>';
    }).join('')+'</div>';
    if(container._html!==html){container.innerHTML=html;container._html=html;}
  }
}

function faceFor(view,k) {
  const sign=view.cards[k];
  return sign===GREEN?'good':sign===-1?'bad':'back';
}

export function drawCards(state, view, end, pair, disabled, picking=false) {
  const container=$('cards');
  const nodes=[...container.children];
  const activeId=document.activeElement?.dataset.card;
  const n=state.tiles.length;
  for(let k=0;k<n;k++) {
    const tile=state.tiles[k];
    const edge=k===0?'left':k===n-1?'right':null;
    const chosen=!!edge && (pair || end===edge || n===1) && picking;
    const cold=!!edge && edge===state.lock && !pair;
    const spark=k===state.spark;
    const tag=tile.open || !view.cards[k] ? '' : '私看';
    const known=view.cards[k]?signName(view.cards[k])+'签':'暗签';
    const desc=(n===1?'末签':edge?sideName(edge)+'端':'第'+(k+1)+'张')+'，'+known+(tag?'，只有你可见':'')+(chosen?'，已选中':'')+(cold?'，霜封':'')+(spark?'，灯芯':'');
    let node=nodes.find(c=>c.dataset.card===tile.id);
    if(!node) {
      node=document.createElement('button');
      node.dataset.card=tile.id;
      node.dataset.act='card';
    }
    node.dataset.end=edge||'';
    node.setAttribute('aria-label',desc);
    node.setAttribute('aria-pressed',String(chosen));
    node.className='tile '+(edge?'edge':'inner')+(chosen?' selected':'')+(tag?' private':'')+(cold?' frozen':'')+(spark?' marked':'');
    node.disabled=disabled || !edge || cold;
    const face=faceFor(view,k);
    const html='<span class="pick-arrow">'+icon('point')+'</span>'+
      '<span class="block"><span class="skin '+face+'"></span><span class="sheen"></span></span>'+
      (tag?'<span class="private-badge">'+tag+'</span>':'')+
      (cold?'<i class="sign-badge cold-mark">'+icon('frost')+'封</i>':'')+
      (spark?'<i class="sign-badge spark-mark">'+icon('lamp')+'芯</i>':'');
    if(node._html!==html){node.innerHTML=html;node._html=html;}
    if(container.children[k]!==node) container.insertBefore(node,container.children[k] || null);
  }
  for(const node of nodes) if(!state.tiles.some(c=>c.id===node.dataset.card)) node.remove();
  if(activeId && document.activeElement===document.body) {
    const saved=nodes.find(c=>c.dataset.card===activeId);
    if(saved?.isConnected && !saved.disabled) saved.focus({preventScroll:true});
  }
}

export function drawStatus(state,view,end,pair,mode,title,override='',mental=false) {
  const scene=state.mode==='puzzle'?'残局 '+indexName(state.index+1):state.mode==='day'?'今日签局':'第'+ord[state.index+1]+'关';
  $('round').innerHTML=state.mode?'<span>'+scene+'</span><i></i><span>'+ruleOf(state).name+'</span>':
    '<span>第'+ord[state.round]+'局</span><i></i><span>三局两胜</span>';
  $('turn').innerHTML=sealTitle(title);
  const red=state.tiles.length-state.green;
  $('stock').innerHTML='<span class="deal-number '+(state.deal===3?'dawn':'')+'">第'+ord[state.deal]+'阵'+(state.deal===3?' · 终阵':'')+'</span><i></i>'+
    '<span class="good">'+sprite('fire')+'吉签 <b>'+state.green+'</b></span><span class="bad">'+sprite('fire','warm')+'凶签 <b>'+red+'</b></span>';
  if(mental) {
    const start=state.log.find(e=>e.type==='deal' && e.round===state.round && e.deal===state.deal);
    if(start) $('stock').innerHTML='<span class="deal-number">'+(state.deal===3?'终阵':'第'+ord[state.deal]+'阵')+' · 初始</span><i></i>'+
      '<span class="good">'+sprite('fire')+'吉签 <b>'+start.green+'</b></span><span class="bad">'+sprite('fire','warm')+'凶签 <b>'+start.red+'</b></span>';
  }
  if(state.mode==='puzzle')$('stock').querySelector('.deal-number').textContent='终阵 · 全明';
  const note=$('message');
  note.classList.toggle('result-line',!!override);
  if(override) { note.innerHTML=override;return; }
  if(mode!=='play' || !state.tiles.length) {note.textContent='';return;}
  if(mental) {
    const chosen=state.tiles.length===1?'最后一签':'已选'+sideName(end)+'签';
    note.innerHTML='<span>心算</span><i></i>'+(pair?'<strong>双签同开</strong><button data-act="disarm">取消</button>':'<strong>'+chosen+'</strong>'+(state.tiles.length>1?'<span class="swap-note">'+(state.lock?sideName(state.lock)+'端已封':'点另一端改选')+'</span>':''));
    return;
  }
  if(pair) {
    const odds=doubleChances(view);
    note.innerHTML='<strong>双签</strong><i></i><b class="good">两吉 '+percent(odds.plus)+'</b><span>相抵 '+percent(odds.cancel)+'</span><b class="bad">两凶 '+percent(odds.minus)+'</b><button data-act="disarm">取消</button>';
    return;
  }
  const p=chances(view)[edgeIndex(view.cards,end)];
  const current=state.tiles.length===1?'最后一签':'已选'+sideName(end)+'签';
  note.innerHTML='<strong>'+current+'</strong><i></i><span class="good">吉 '+percent(p)+'</span><span class="bad">凶 '+percent(1-p)+'</span>'+
    (state.tiles.length>1 ? '<span class="swap-note">'+(state.lock?sideName(state.lock)+'端已封':'点另一端改选')+'</span>' : '');
}

export function resultText(e) {
  const subject=names[e.actor], same=e.actor===e.target;
  if(e.type==='fan') return subject+'用流风扇将'+sideName(e.end)+'签移到另一端';
  if(e.type==='mirror') return subject+'用照妖镜查看了'+sideName(e.end)+'签';
  if(e.type==='deal') return '新阵 · '+e.green+' 吉 '+e.red+' 凶 · '+subject+'先手';
  const whom=names[e.target];
  const gain=e.delta===0?'吉凶相抵':whom+(e.delta>0?'点亮':'熄灭')+ord[Math.abs(e.delta)]+'盏灯';
  const picked=e.double?'双签':sideName(e.end)+(e.wick?'灯芯签':'签');
  const move=same?subject+'自留'+picked:subject+'将'+picked+'交给'+whom;
  return move+' '+e.signs.map(tint).join('')+'，'+gain+(e.repeat?'，再抽一次':'');
}

export function drawToolInfo(trigger,state,view,end,armed) {
  const panel=$('tool-info');
  const key=trigger.dataset.key, side=+trigger.dataset.side;
  const info=tools[key];
  const used=!state.items[side][key];
  const both=key==='bell';
  const switched=key==='mirror' && state.tiles.length>1 && usable(view,key,end==='left'?'right':'left');
  const available=usable(view,key,end);
  const suffix = used?(state.mode==='puzzle'?'本题已无此法器':'本局已用，下局补回'):side===FOX?names[FOX]+'持有，尚未使用':
    available?'':key==='fan'?'签数不足三张':both?'只剩一张签':switched?'此签已知，可选另一端':state.lock?'可选的签已经确定':'两端的吉凶都已确定';
  const button=armed && both?'取消双签':info.short;
  panel.innerHTML=closeBtn+'<h3>'+sprite(key)+info.name+'</h3><p>'+info.effect+'</p>'+
    (suffix?'<p class="note">'+suffix+'</p>':'<button class="primary small" data-act="use" data-key="'+key+'">'+button+(both?'':' · '+sideName(end)+'签')+'</button>');
  panel.hidden=false;
  panel.className=side===YOU?'my-info':'their-info';
  if(matchMedia('(max-width: 720px) and (orientation: portrait)').matches) {
    panel.style.left='50%';
    panel.style.top='';
  } else {
    const rect=trigger.closest('.tools').getBoundingClientRect(), width=panel.offsetWidth;
    const x=rect.left+rect.width/2;
    panel.style.left=Math.min(innerWidth-width/2-10, Math.max(width/2+10,x))+'px';
    panel.style.top=Math.max(panel.offsetHeight+6,rect.top-10)+'px';
  }
}
