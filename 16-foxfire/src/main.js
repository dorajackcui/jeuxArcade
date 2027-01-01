import { YOU, FOX, takeAction, proceed, observe, usable, edgeIndex, chances, selectEnd, litWick } from './game.js';
import { forecast } from './forecast.js';
import { enableDrag } from './gestures.js';
import { opponentMove, dayKey, gameKey, readProfile, scored, createGame, readGames, putSlot } from './session.js';
import { chapters, ruleOf } from './road.js';
import { puzzles, undoProblem, decisionFork } from './puzzles.js';
import { atlasPage, introPage, detailsPage, hintPage, endingPage, forkPage, tabFor, owesEnding } from './atlas.js';
import { icon } from './icons.js';
import {
  $, sideName, names, tools, drawMeter, drawStatus, drawCards, drawTools,
  drawToolInfo, resultText, setHost
} from './display.js';
import { confirmPage, prefsPage, rulesPage, historyPage, resultPage, difficultyText, replayPage } from './panels.js';
import { replaySteps } from './replay.js';
import { createAudio, embers } from './media.js';

const STORE='fox:night:1';
const defaults={speed:1, reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,
  mental:false, muted:false, music:43, effects:78, level:'gentle'};
const cleanStats={matches:0,wins:0,best:0,streak:0};
function load() {
  try {
    const value=JSON.parse(localStorage.getItem(STORE));
    return value && typeof value==='object' ? value : {};
  } catch { return {}; }
}
const memory=load();
let {state,end,slots}=readGames(memory);
let profile=readProfile(memory.profile);
let atlasTab=tabFor(state), focusStop=0, introMode='road', introIndex=0, finalIndex=-1;
let fromAlbum=false, canStore=true, badgeNotes=[];
const settings=memory.prefs || {};
const prefs={...defaults};
for (const k of ['muted','reduce','mental']) if (typeof settings[k]==='boolean')prefs[k]=settings[k];
for (const k of ['music','effects']) if(Number.isFinite(settings[k])) prefs[k]=Math.max(0,Math.min(100,settings[k]));
if ([1,1.65,2.6].includes(settings.speed))prefs.speed=settings.speed;
if (['gentle','normal','expert'].includes(settings.level))prefs.level=settings.level;
const stats={...cleanStats};
for(const k of Object.keys(stats)) if(Number.isSafeInteger(memory.stats?.[k]) && memory.stats[k]>=0)stats[k]=memory.stats[k];
let replay=null, pending=null;
let pair=false, busy=false, epoch=0, dialogType='', marker=null;
let subtitles='', notifyHandle=0;
const audio=createAudio(()=>prefs);
const burst=embers($('sparks'),()=>prefs);
const dialog=$('dialog');
const save=()=>{
  const current=pending?.state ?? state;
  slots=putSlot(slots,current,end);
  const others={...slots};
  delete others[gameKey(current)];
  try {
    localStorage.setItem(STORE,JSON.stringify({prefs,stats:pending?.stats ?? stats,
      state:current,end:selectEnd(current,end),slots:others,profile:pending?.profile ?? profile}));
  } catch { canStore=false; }
};
const isFinished=()=>state.phase==='round'||state.phase==='match';
const free=()=>!busy && !dialog.open && state.phase==='play' && state.turn===YOU;
const nodeFor=id=>[...$('cards').children].find(c=>c.dataset.card===id);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function hideTool() {
  $('tool-info').hidden=true;
  $('tool-info').replaceChildren();
  if(marker) marker.removeAttribute('data-active');
  marker=null;
}
function notify(msg,duration=1900) {
  clearTimeout(notifyHandle);
  const toast=$('notice');
  toast.textContent=msg;
  toast.hidden=!msg;
  if(msg)notifyHandle=setTimeout(()=>{toast.hidden=true;},duration);
}
function applyPrefs() {
  document.body.classList.toggle('reduce',prefs.reduce);
  $('audio').innerHTML='<i>'+icon(prefs.muted?'mute':'sound')+'</i>';
  const name=prefs.muted?'打开声音':'静音';
  $('audio').title=name;
  $('audio').setAttribute('aria-label',name);
  $('audio').setAttribute('aria-pressed',String(!prefs.muted));
  if($('modal-audio')) $('modal-audio').innerHTML=icon(prefs.muted?'mute':'sound')+name;
  burst();
  audio.update();
  save();
}
for(const i of document.querySelectorAll('[data-icon]'))i.innerHTML=icon(i.dataset.icon);

function render(options={}) {
  setHost(state);
  document.body.dataset.suit=state.mode ? String(Math.max(0,['fox','crane','stag','raven'].indexOf(state.host))) : String(profile.styles);
  const puzzle=state.mode==='puzzle';
  const mental=prefs.mental && !puzzle;
  const rival=names[FOX];
  const playing=state.phase==='play';
  const canPlay=!busy && playing && state.turn===YOU;
  const view=observe(state,YOU);
  const current=options.end || end, double=options.pair ?? pair;
  const picking=canPlay||options.end;
  const normalTitle=state.turn===FOX?(state.chain?rival+'连动':rival+'的回合'):(state.chain?'你的连动':'你的回合');
  const status=options.title || (playing ? normalTitle:'结算中');
  $('app').dataset.phase=state.phase;
  $('app').dataset.busy=String(busy);
  $('app').dataset.turn=state.turn===YOU?'you':'fox';
  drawMeter(state,YOU);drawMeter(state,FOX);
  drawCards(state,view,current,double,!canPlay,picking);
  drawTools(state,view,!canPlay,double);
  drawStatus(state,view,current,double,playing?'play':state.phase,status,
    options.note || (canPlay?'':subtitles || (playing?rival+'正在端详签阵…':' ')), mental);
  $('give').disabled=$('keep').disabled=!canPlay;
  const p=canPlay?chances(view)[edgeIndex(view.cards,end)]:.5;
  const [keepHelp,sendHelp]=canPlay && !mental ? forecast(view,end,double,rival) : ['',''];
  for (const [id,name,help] of [['keep','留给自己',keepHelp],['give','交给'+rival,sendHelp]]) {
    $(id+'-help').textContent=canPlay?help:'';
    $(id).setAttribute('aria-label',name+(canPlay?'，'+help:''));
  }
  $('hint').hidden=$('undo').hidden=!puzzle;
  $('hint').disabled=!canPlay;
  $('undo').disabled=!canPlay || state.log.length===1;
  if(state.mode) {
    const r=ruleOf(state);
    let copy=r.short;
    if(double)copy=state.lock?'双签可解封，之后换手':'双签同开，吉凶相抵';
    else if(state.lock)copy=sideName(state.lock)+'端已封，只能取'+sideName(selectEnd(state,end))+'签或双签';
    else if(!state.chain && litWick(view,current))copy='灯芯签 · 单抽可再行动';
    else if(state.chain)copy='连动第二手，之后换手';
    else if(state.rule==='gate' && state.log.length===1)copy='选左签用流风扇，让吉签来到手边';
    else if(state.rule==='gate' && state.moves===0 && view.cards[edgeIndex(view.cards,end)]===1)copy='把这张吉签留给自己，还能再抽';
    else if(puzzle)copy=({plain:'终阵比灯数',tide:'单抽后移位',spark:'灯芯可连动',frost:'单抽封同端',summit:'移位与灯芯'})[state.rule];
    if(puzzle && state.lock && !double)copy=sideName(state.lock)+'端已封';
    else if(puzzle && double)copy=state.lock?'破霜取双签':'同时取两端';
    else if(puzzle && state.chain)copy='第二手换手';
    else if(puzzle && litWick(view,current))copy='单取可连动';
    $('purpose').innerHTML='<b>'+r.name+'</b>　'+copy+' <span>›</span>';
    return;
  }
  $('purpose').textContent=state.deal===3?'终阵结束时，命灯更多的一方获胜':
    state.chain?'连动仅一次，本手结束后换手':'点满自己的六盏命灯，或熄灭狐仙的全部命灯';
  if(canPlay && double) $('purpose').textContent=state.deal===3 && state.tiles.length===2?'双签同时结算，命灯更多的一方获胜':'两端同时结算，一吉一凶相抵，之后换手';
  else if(canPlay && !prefs.mental && state.deal<3 && !state.chain && state.moves>0){
    $('purpose').textContent=p===0?'凶签会熄灭收签人的一盏命灯':p===1?'吉签会点亮收签人的一盏命灯':'吉签点灯，凶签灭灯。自留吉签可再抽一次';
  }
}

function loadReplay(round=state.round) {
  const frames=replaySteps(state,round);
  if(!frames.length) {openDialog('review');return;}
  replay={frames,round,idx:0,showAll:false};
  openDialog('replay');
}
function updateReplay(idx, showAll=replay.showAll) {
  if(dialogType!=='replay')return;
  replay.idx=Math.min(replay.frames.length-1,Math.max(0,idx));
  replay.showAll=showAll;
  // Keep the range control alive while a pointer is dragging it.
  const copy=document.createElement('div');
  copy.innerHTML=replayPage(state,replay.frames,replay.idx,replay.round,replay.showAll);
  dialog.querySelector('.replay-body').replaceWith(copy.querySelector('.replay-body'));
  const range=dialog.querySelector('[name=step]');
  range.value=replay.idx;
  dialog.querySelector('[data-act=backward]').disabled=replay.idx===0;
  dialog.querySelector('[data-act=forward]').disabled=replay.idx===replay.frames.length-1;
  audio.play('tap',.6,1.2);
}

function openDialog(type,tab=0) {
  hideTool(); notify('');
  dialogType=type;
  dialog.className='panel '+type;
  audio.scene(['atlas','intro','decide','ending'].includes(type));
  const book=pending?.profile ?? profile;
  dialog.innerHTML=type==='atlas'?atlasPage(book,slots,atlasTab,focusStop)+
      (!canStore?'<p class="storage-warn">浏览器未允许存档，关闭页面后进度将丢失。</p>':''):
    type==='intro'?introPage(introMode,introIndex,slots):
    type==='fork'?forkPage(state):
    type==='detail'?detailsPage(state):
    type==='hint'?hintPage(state,tab===1):
    type==='decide'||type==='ending'?endingPage(finalIndex,fromAlbum):
    type==='result'?resultPage(state,stats,profile):
    type==='replay'?replayPage(state,replay.frames,replay.idx,replay.round,replay.showAll):
    type==='rules'?rulesPage(tab,state):
    type==='history'||type==='review'?historyPage(state,type==='review'):
    type==='confirm'?confirmPage(state):prefsPage(prefs,stats,state);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  if (type==='history'||type==='review') {
    const journal=dialog.querySelector('.journal');journal.scrollTop=journal.scrollHeight;
  }
  if(type==='atlas')dialog.querySelector('.shelf[aria-pressed=true]').focus({preventScroll:true});
  else if (type==='rules') dialog.querySelector('.tabs button[aria-pressed="true"]').focus({preventScroll:true});
  else dialog.querySelector('button.close, button.primary')?.focus({preventScroll:true});
}
function dismiss() {
  if(dialogType==='result') return;
  if(dialogType==='intro' || dialogType==='ending' && fromAlbum)return openDialog('atlas');
  if(dialogType==='decide' || dialogType==='ending' || dialogType==='atlas' && isFinished())return openDialog('result');
  if(dialogType==='review'||dialogType==='replay'||dialogType==='fork') return openDialog('result');
  if(dialogType==='confirm') return openDialog('prefs');
  dialogType='';
  dialog.close();
  audio.scene(false);
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dismiss();
});
dialog.addEventListener('input',e=>{
  const el=e.target;
  if(el.name==='step'){updateReplay(Number(el.value));return;}
  if(!['music','effects','speed','reduce','mental'].includes(el.name)) return;
  prefs[el.name]=el.type==='checkbox'?el.checked:Number(el.value);
  if(el.type==='range') {
    el.nextElementSibling.textContent=String(el.value);
    if(prefs[el.name]) {prefs.muted=false;audio.wake();}
  }
  applyPrefs();
  if(el.name==='mental' && !busy)render();
});
dialog.addEventListener('change',e=>{ if(e.target.name==='effects')audio.play('tap'); });

function showItem(trigger) {
  if(!free()) return;
  const same=trigger===marker && !$('tool-info').hidden;
  hideTool();
  if(same)return;
  drawToolInfo(trigger,state,observe(state,YOU),end,pair);
  marker=trigger;
  marker.setAttribute('data-active','true');
  const action=$('tool-info').querySelector('[data-act="use"]');
  if(action && trigger.matches(':focus-visible'))action.focus({preventScroll:true});
}

function selectEdge(side) {
  if(!free())return;
  hideTool();
  if(side!=='left' && side!=='right') return;
  end=selectEnd(state,side);
  if(pair) pair=false;
  audio.play('tap',.8,side==='left'?1.05:.95);
  render();
  save();
}

function animate(el,frames,duration,delay=0,easing='cubic-bezier(.2,.77,.2,1)') {
  if(!el || prefs.reduce || !el.animate) return;
  el.animate(frames,{duration:duration/prefs.speed,delay:delay/prefs.speed,easing,fill:'backwards'});
}
function dealIn() {
  audio.play('deal');
  [...$('cards').children].forEach((node,i)=>animate(node,[
    {transform:'translate('+(2-i)*88+'%, -33%) rotate('+(2-i)*10+'deg) scale(.6)',opacity:0},
    {transform:'translate(0, 5%)',opacity:1,offset:.8},
    {transform:'translate(0, 0)',opacity:1}],420,i*55));
}
const stopped=Symbol('stopped');
async function pause(ms,run) {
  let remaining=ms/prefs.speed;
  do {
    if (run!==epoch) throw stopped;
    const time=performance.now();
    const blocked=dialog.open || document.hidden;
    await wait(blocked?70:Math.min(remaining,65));
    if(!blocked) remaining-=performance.now()-time;
  } while(remaining>0 || dialog.open || document.hidden);
  if(run!==epoch) throw stopped;
}
function placeReveal(card,sign) {
  const skin=card.querySelector('.skin');
  skin.className='skin '+(sign===1?'good':'bad');
  card._html='';
}
function flipped(card,out) {
  if(!card)return;
  const shell=card.querySelector('.block');
  const flat='translateY(-5%) rotateY(90deg) scale(1.09)';
  const face='translateY(0) rotateY(0deg) scale(1)';
  animate(shell,out?[{transform:face},{transform:flat}]:[{transform:flat},{transform:face}],205,0,out?'ease-in':'ease-out');
}
function moveTiles(before) {
  for(const el of $('cards').children) {
    const r=before.get(el.dataset.card);
    if(!r)continue;
    const dx=r.left-el.getBoundingClientRect().left;
    if(!dx)continue;
    const high=Math.abs(dx)>r.width*1.5;
    animate(el,[{transform:'translateX('+dx+'px)'},{transform:'translate('+dx*.54+'px,'+(high?'-36%':'0%')+') rotate('+(high?'-5deg':'0deg')+')'},{transform:'translate(0,0)'}],high?540:380);
  }
}
const positions=()=>new Map([...$('cards').children].map(el=>[el.dataset.card,el.getBoundingClientRect()]));
function flyToMeter(cards,target,delta) {
  const recipient=$(target===YOU?'human':'spirit');
  const r=recipient.querySelector('.lamps').getBoundingClientRect();
  if (prefs.reduce) return;
  for(const el of cards) {
    const b=el.getBoundingClientRect();
    const start={x:b.left+b.width*.5,y:b.top+b.height*.5};
    const final={x:r.left+r.width*.5-start.x,y:r.top+r.height*.55-start.y};
    const flame=document.createElement('i');
    flame.className='light-trail '+(delta>0?'light-up':delta<0?'light-out':'light-neutral');
    flame.style.left=start.x+'px';flame.style.top=start.y+'px';
    $('effects').append(flame);
    animate(flame,[{opacity:.1,transform:'scale(.3)'},{opacity:1,transform:'translate('+final.x*.56+'px,'+final.y*.27+'px) scale(1.2)',offset:.55},{opacity:.7,transform:'translate('+final.x+'px,'+final.y+'px) scale(.72)'}],440,0,'ease-in-out');
    setTimeout(()=>flame.remove(),440/prefs.speed);
  }
}

// Commit before showing a sign. Reloading mid-animation resumes with the
// outcome already counted. The presentation may lag this snapshot, never
// overwrite it with the previous turn.
function reserveAction(next) {
  const future={...stats};
  if(next.phase==='match' && !next.mode) {
    future.matches++;
    if(next.winner===YOU) {
      future.wins++;future.streak++;
      future.best=Math.max(future.best,future.streak);
    } else future.streak=0;
  }
  const book=scored(profile,next);
  badgeNotes=book.badges.flatMap((b,i)=>b && !profile.badges[i]?[i]:[]);
  if(next.mode && badgeNotes.length)next.earned=badgeNotes;
  pending={state:next,stats:future,profile:book};
  save();
}
function install(next) {
  if(pending?.state===next){
    Object.assign(stats,pending.stats);
    profile=pending.profile;
  }
  pending=null;
  state=next;
  end=selectEnd(state,end);
  save();
}
async function resolveAction(action,run) {
  const next=takeAction(state,action);
  if(next===state) throw new Error('Unavailable action');
  reserveAction(next);
  const event=next.last, actor=state.turn;
  const who=names[actor];
  const chosen=event.double?[state.tiles[0],state.tiles.at(-1)]:[state.tiles[edgeIndex(state.tiles,action.end)]];
  const targets=chosen.map(tile=>nodeFor(tile.id));
  const picked={end:action.end,pair:action.double};
  if(actor===FOX) {
    const actionName=action.type==='draw'?(event.target===FOX?'自留':'送给你'):'施法';
    render({...picked,title:who+'择签',note:who+'选了'+(action.double?'两端':sideName(action.end)+'签')+'，准备'+actionName});
    audio.play('tap',.85,.9);
    await pause(600,run);
  }
  if(action.type==='fan'||action.type==='mirror') {
    const show=action.type==='mirror' && actor===YOU;
    const desc=show?'只有你能看到这张签':resultText(event);
    subtitles=desc;
    render({...picked,title:who+'用'+tools[action.type].name,note:desc});
    audio.play('charm',.8,show?1.05:.88);
    const slot=$(actor===YOU?'own':'rival').querySelector('[data-key="'+action.type+'"]');
    burst(slot);
    animate(slot,[{transform:'scale(1)'},{transform:'scale(1.26) translateY(-10%)'},{transform:'scale(1)'}],450);
    if(show) flipped(targets[0],true);
    await pause(205,run);
    const old=positions();
    install(next);
    render({...picked,title:tools[action.type].name,note:desc});
    if(action.type==='fan') {audio.play('deal',.8,1.25);moveTiles(old);}
    if(show) {audio.play('tap');flipped(targets[0],false);burst(targets[0],chosen[0].sign);}
    await pause(action.type==='fan'?610:actor===FOX?665:450,run);
    return;
  }
  const intro=event.actor===event.target?who+'收下了签':who+'把签交给了'+names[event.target];
  render({...picked,title:event.double?'双签同开':'揭签',note:intro});
  audio.play('knock',.89,.95);
  if(event.double)audio.play('charm',.62,1.18);
  await pause(155,run);
  const covered=targets.map(t=>!!t.querySelector('.skin.back'));
  targets.forEach((c,i)=>{if(covered[i]) flipped(c,true);});
  await pause(205,run);
  targets.forEach((card,i)=>{
    placeReveal(card,event.signs[i]);
    if(covered[i]) flipped(card,false);
    else animate(card,[{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],280);
    burst(card,event.signs[i]);
  });
  audio.play(event.delta===0?'charm':event.delta>0?'kindle':'ember',event.double?1:.88);
  const summary=resultText(event);
  $('message').innerHTML=summary;
  subtitles=summary;
  await pause(295,run);
  flyToMeter(targets,event.target,event.delta);
  await pause(420,run);
  drawMeter(next,event.target);
  const meter=$(event.target===YOU?'human':'spirit');
  if(event.delta!==0) {
    burst(meter.querySelector('.lamps'),Math.sign(event.delta));
    const v=event.delta<0?'-':'+';
    const mark=document.createElement('span');
    mark.textContent=v+Math.abs(event.delta);
    mark.className='diff '+(event.delta>0?'good':'bad');
    meter.append(mark);
    animate(mark,[{transform:'translateY(0)',opacity:1},{transform:'translateY(-85%)',opacity:0}],940);
    setTimeout(()=>mark.remove(),910/prefs.speed);
    if(event.delta<0)animate(meter.querySelector('.lamps'),[{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(-2px)'},{transform:'translateX(0px)'}],340);
  }
  await pause(275,run);
  for(const card of targets) animate(card,[{opacity:1},{transform:'translateY(-22%) scale(.78)',opacity:0}],245);
  await pause(227,run);
  const old=positions();
  install(next);
  const flowing=!event.double && ruleOf(next).tide && next.tiles.length>1;
  render({title:next.winner!=null?'本局已定':event.repeat?who+'连动':next.phase==='empty'?'此阵已尽':flowing?'回澜移签':next.lock?'霜封'+sideName(next.lock)+'端':'换手',note:summary});
  moveTiles(old);
  await pause(flowing?590:400,run);
}
async function sequence(action, redeal=false) {
  const run=++epoch;
  busy=true;pair=false;hideTool();notify('');
  try {
    if(redeal) {
      render({title:'布阵',note:state.mode==='puzzle'?puzzles[state.index].name+' · 终阵比灯':state.mode?ruleOf(state).name+' · '+ruleOf(state).short:'双方各有三盏命灯'});
      dealIn();
      await pause(720,run);
    }
    if(action) await resolveAction(action,run);
    for(;;) {
      if(isFinished()) {
        render({title:state.winner===YOU?'你赢了':names[FOX]+'胜出',note:subtitles});
        audio.play(state.winner===YOU?'charm':'gong',1,state.phase==='match'?.84:1);
        await pause(460,run);
        openDialog('result');
        break;
      }
      if(state.phase==='empty'){
        end='left';pair=false;
        install(proceed(state));
        const note=state.deal===3?'这是最后一阵，结束时比拼命灯数':'双方保留命灯和剩余法器';
        render({title:state.deal===3?'终阵':'换阵',note});
        dealIn();
        await pause(prefs.mental?1800:980,run);
      }
      if(state.turn===YOU)break;
      render({title:state.chain?names[FOX]+'连动':names[FOX]+'的回合',note:names[FOX]+'正在端详签阵…'});
      await pause(730,run);
      const move=opponentMove(state,prefs.level);
      await resolveAction(move,run);
    }
  } catch(e) {
    if(e!==stopped){console.error(e);notify('本手未能完成，请在设置里重新开局');}
  } finally {
    if(run===epoch){busy=false;subtitles='';if(!isFinished())render();}
  }
}

function useTool(key) {
  if(!free())return;
  hideTool();
  if(key==='bell' && pair) {pair=false;render();return;}
  if(!usable(observe(state,YOU),key,end)){notify('当前无法使用这个法器');return;}
  if(key==='bell'){pair=true;render();audio.play('tap');return;}
  sequence({type:key,end});
}
function switchTo(next,side='left',deal=false) {
  epoch++;
  if(pending)install(pending.state);
  if(dialog.open)dialog.close();
  dialogType='';audio.scene(false);hideTool();notify('');
  pending=null;replay=null;
  $('effects').replaceChildren();
  $('cards').replaceChildren();
  for(const el of document.querySelectorAll('.diff'))el.remove();
  state=next;
  subtitles='';end=selectEnd(state,side);pair=false;busy=false;save();render();
  if(isFinished()){openDialog('result');return;}
  if(deal || state.phase==='empty' || state.turn===FOX)sequence(null,deal);
}
function start(again) {
  switchTo(again?createGame(state.mode || 'classic',state.index,state.day):proceed(state),'left',true);
}
function showAtlas(tab=tabFor(state)) {
  const book=pending?.profile ?? profile;
  atlasTab=tab;
  const first=book.road.findIndex(v=>!v);
  focusStop=state.mode==='road' && !isFinished() ? state.index : first<0 ? chapters.length-1 :first;
  openDialog('atlas');
}
function introduce(mode,index) {
  if(mode==='road') {
    if(!chapters[index] || index>0 && !(pending?.profile ?? profile).road[index-1])return;
    atlasTab=0;focusStop=index;
  } else if(mode!=='puzzle' || !puzzles[index])return;
  else atlasTab=1;
  introMode=mode;introIndex=index;
  openDialog('intro');
}
function enter(mode,index=0,day=dayKey()) {
  const key=gameKey(mode==='classic'?{}:{mode,index,day});
  const old=slots[key];
  if(old && (mode==='classic' || old.state.phase!=='match')){
    switchTo(old.state,old.end);return;
  }
  switchTo(createGame(mode,index,day),'left',true);
}
function archiveAction(act,trigger) {
  const i=Number(trigger.dataset.idx);
  switch(act) {
    case 'atlas': showAtlas();break;
    case 'shelf': atlasTab=Number(trigger.dataset.tab);openDialog('atlas');audio.play('tap',.5);break;
    case 'point': focusStop=i;openDialog('atlas');audio.play('tap',.45);break;
    case 'classic': enter('classic');break;
    case 'intro': introduce('road',i);break;
    case 'problem': introduce('puzzle',i);break;
    case 'enter': enter(trigger.dataset.mode,i);break;
    case 'today':
      if(dayKey()!==trigger.dataset.day){openDialog('atlas');break;}
      enter('day');break;
    case 'back-atlas': openDialog('atlas');break;
    case 'style': {
      const book=pending?.profile ?? profile;
      if(i===0 || i<=3 && book.road[i]){
        const y=dialog.querySelector('.collection').scrollTop;
        book.styles=i;save();
        if(!state.mode)document.body.dataset.suit=String(i);
        openDialog('atlas');
        dialog.querySelector('.collection').scrollTop=y;
        dialog.querySelector('.skin-option[aria-pressed=true]')?.focus({preventScroll:true});
        audio.play('deal',.55);
      }
      break;
    }
    case 'detail': openDialog(state.mode?'detail':'rules');break;
    case 'next-road': introduce('road',state.index+1);break;
    case 'next-problem': introduce('puzzle',state.index+1);break;
    case 'retry': start(true);break;
    case 'finish-road': {
      const won=slots['road-'+i]?.state;
      if(owesEnding(won)) {
        switchTo(won);
        fromAlbum=false;finalIndex=-1;openDialog('decide');
      }
      break;
    }
    case 'decide':
      fromAlbum=false;finalIndex=state.ending ?? -1;
      openDialog(finalIndex<0?'decide':'ending');break;
    case 'epilogue':
      if(!owesEnding(state) || ![0,1].includes(i))break;
      fromAlbum=false;finalIndex=i;profile.endings[i]=true;state={...state,ending:i};
      save();openDialog('ending');audio.play('kindle');break;
    case 'read-ending': fromAlbum=true;finalIndex=i;openDialog('ending');break;
    case 'album': showAtlas(3);break;
    case 'fork': openDialog('fork');break;
    case 'rewind': {
      const step=decisionFork(state);
      if(step){switchTo({...step.before,helped:true});audio.play('deal',.55);}
      break;
    }
    case 'undo': {
      if(state.mode!=='puzzle' || busy && !isFinished())break;
      const previous=undoProblem(state);
      if(state!==previous){switchTo({...previous,helped:true});audio.play('deal',.55);}
      break;
    }
    case 'hint':
      if(state.mode!=='puzzle'||!free())break;
      state={...state,helped:true};save();openDialog('hint');break;
    case 'answer': openDialog('hint',1);break;
    default:return false;
  }
  return true;
}
document.addEventListener('click',ev=>{
  const trigger=ev.target.closest('button[data-act]');
  if(!ev.target.closest('#tool-info,.relic'))hideTool();
  if(!trigger || trigger.disabled)return;
  const { act, key, level }=trigger.dataset;
  if(dialog.open && !dialog.contains(trigger)) return;
  if(archiveAction(act,trigger))return;
  if(act==='replay'){loadReplay();return;}
  if(act==='replay-round'){loadReplay(Number(trigger.dataset.round));return;}
  if(act==='reveal'){updateReplay(replay.idx,!replay.showAll);return;}
  if(act==='forward'||act==='backward'){updateReplay(replay.idx+(act==='forward'?1:-1));return;}
  if(act==='rules'||act==='history'||act==='prefs'||act==='result'||act==='review') {openDialog(act);return;}
  if(act==='close') { if(trigger.closest('#tool-info'))hideTool();else dismiss();return; }
  if(act==='tab'){openDialog('rules',Number(trigger.dataset.tab));return;}
  if(act==='sound'){
    prefs.muted=!prefs.muted;
    if(!prefs.muted)audio.wake();
    applyPrefs();audio.play('tap',.8);return;
  }
  if(act==='level') {
    prefs.level=level;
    for(const el of dialog.querySelectorAll('[data-level]'))el.setAttribute('aria-pressed',String(el===trigger));
    $('level-help').textContent=difficultyText(level);save();audio.play('tap');return;
  }
  if(act==='restart'){openDialog('confirm');return;}
  if(act==='new'||act==='next'){start(act==='new');return;}
  if(!free())return;
  if(act==='card'){selectEdge(trigger.dataset.end);return;}
  if(act==='relic'){showItem(trigger);return;}
  if(act==='use'){useTool(key);return;}
  if(act==='disarm'){pair=false;render();return;}
  if(act==='keep'||act==='give')sequence({type:'draw',end,double:pair,target:act==='keep'?YOU:FOX});
});
document.addEventListener('keydown',ev=>{
  if(dialog.open && dialogType==='replay' && ev.target.name!=='step' && ['ArrowLeft','ArrowRight'].includes(ev.key)) {
    ev.preventDefault();updateReplay(replay.idx+(ev.key==='ArrowLeft'?-1:1));return;
  }
  if(ev.repeat||ev.metaKey||ev.altKey||ev.ctrlKey||dialog.open)return;
  if(ev.key==='Escape') {
    if(marker)hideTool();
    else if(pair){pair=false;render();}
    else openDialog('prefs');
    return;
  }
  if(!free())return;
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight') {
    ev.preventDefault();selectEdge(ev.key==='ArrowLeft'?'left':'right');return;
  }
  if(['1','2','3'].includes(ev.key)){ showItem($('own').querySelectorAll('button')[Number(ev.key)-1]);return; }
  if(marker)return;
  if(ev.code==='KeyA'||ev.code==='KeyD'){ev.preventDefault();$(ev.code==='KeyA'?'keep':'give').click();}
});
enableDrag({
  free, paired:()=>pair,select:selectEdge,audio,reduce:()=>prefs.reduce,
  hint:msg=>{if(!msg){if(free())render();}else $('message').textContent=msg;},
  act:target=>sequence({type:'draw',end,double:false,target})
});
window.addEventListener('resize',hideTool);
applyPrefs();
render();
// A shared link opens the requested shelf once. Reloading during a game
// must always resume the precise turn, even when the original link had a mode.
const link=new URL(location.href);
const requestedTab=['road','puzzles','day','album'].indexOf(link.searchParams.get('mode'));
if(requestedTab>=0){
  showAtlas(requestedTab);
  link.searchParams.delete('mode');
  try{ history.replaceState(null,'',link); }catch{}
} else if(isFinished())openDialog('result');
if(!isFinished() && (state.phase==='empty'||state.turn===FOX))sequence();
