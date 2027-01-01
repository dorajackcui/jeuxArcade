import { YOU, FOX, takeAction, proceed, observe, usable, positions, selectEnd, availableEnds } from './game.js';
import { opponentMove, dayKey, gameKey, readProfile, scored, createGame, readGames, putSlot } from './session.js';
import { undoProblem, decisionFork } from './puzzles.js';
import { replaySteps } from './replay.js';
import { tools } from './items.js';
import { createAudio, embers } from './media.js';
import { enableDrag } from './gestures.js';
import { $, buildStage, render, audioIcon, rackLens, indicate, guide, guideHand, clearTally } from './display.js';
import { performances } from './motion.js';
import * as panels from './panels.js';

const STORE='fox:night:3';
function read(key){
  try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
}
function previous(){
  const old=read('fox:night:1');
  // Old games use different inventory and opening rules; leave them intact
  // for the old app. Only transfer settings, results and puzzle progress.
  return {prefs:old.prefs,stats:old.stats,profile:{...old.profile,road:[]}};
}
const current=read(STORE);
const memory=current.state?current:previous();
const settings=memory.prefs||{};
const prefs={level:'gentle',reduce:matchMedia('(prefers-reduced-motion:reduce)').matches,
  speed:1,muted:false,music:40,effects:72};
for(const k of ['muted','reduce'])if(typeof settings[k]==='boolean')prefs[k]=settings[k];
for(const k of ['music','effects'])if(Number.isFinite(settings[k]))prefs[k]=Math.max(0,Math.min(100,settings[k]));
if([1,1.65,2.6].includes(settings.speed))prefs.speed=settings.speed;
if(['gentle','normal','expert'].includes(settings.level))prefs.level=settings.level;
const stats={matches:0,wins:0,streak:0,best:0};
for(const k of Object.keys(stats))if(Number.isSafeInteger(memory.stats?.[k])&&memory.stats[k]>=0)stats[k]=memory.stats[k];
let profile=readProfile(memory.profile);
let {state,slots,end}=readGames(memory);
let skill=null,lens=null,busy=false,queued=null,dialogType='',fromMenu=false;
let replay=[],frame=0,all=false,toastTimer,canStore=true;
const dialog=$('dialog'),app=$('app');
const finished=()=>state.phase==='match'||state.phase==='round';
const free=()=>!busy&&!dialog.open&&state.phase==='play'&&state.turn===YOU;
const ui=()=>({free:!busy&&state.phase==='play'&&!state.turn,skill,end,style:profile.styles});
const say=text=>{$('readout').textContent=text;};
const paint=opening=>render(state,{...ui(),opening});
function save(){
  slots=putSlot(slots,state,end);
  const others={...slots};
  delete others[gameKey(state)];
  try{localStorage.setItem(STORE,JSON.stringify({prefs,stats,profile,state,end:selectEnd(state,end),slots:others}));}
  catch{canStore=false;}
}
function commit(next) {
  state=next;skill=null;
  end=selectEnd(state,guide(state,end,skill)?.edge||end);
  if(finished()){
    profile=scored(profile,state);
    if(!state.mode&&state.phase==='match'){
      stats.matches++;
      if(state.winner===YOU){stats.wins++;stats.streak++;stats.best=Math.max(stats.best,stats.streak);}
      else stats.streak=0;
    }
  }
  save();
}
buildStage();
const audio=createAudio(()=>prefs);
const burst=embers($('sparks'),()=>prefs);
const motion=performances({prefs,audio,burst,style:()=>profile.styles,say,markSeen:()=>{
  state={...state,shown:true};save();
}});
function applyPreferences() {
  document.body.classList.toggle('reduce',prefs.reduce);
  audioIcon(prefs.muted);
  audio.update();burst();
}
function notice(str,ms=1400){
  const el=$('notice');
  clearTimeout(toastTimer);
  el.hidden=!str;
  el.textContent=str;
  if(str)toastTimer=setTimeout(()=>{el.hidden=true;el.textContent='';},ms);
}
function hideLens(){
  lens=null;$('lens').hidden=true;
  $('lens').replaceChildren();
  for(const item of document.querySelectorAll('.relic.aim'))item.classList.remove('aim');
}
function inspect(btn){
  if(!free()||!btn)return;
  const key=btn.dataset.key,side=+btn.dataset.owner,was=lens;
  hideLens();
  if(guide(state,end,skill)?.item==='mirror'&&(!side&&key!=='mirror')){
    notice('先用铜镜');return;
  }
  if(!side&&skill===key){skill=null;paint();return;}
  if(was===btn)return;
  lens=btn;btn.classList.add('aim');
  const panel=$('lens');
  panel.innerHTML=rackLens(state,end,side,key,free());panel.hidden=false;
  if(btn.matches(':focus-visible'))panel.querySelector('button')?.focus({preventScroll:true});
}
function use(key) {
  if(!free()||!usable(observe(state,0),key,end))return;
  hideLens();
  if(tools[key].bound){
    skill=key;paint();audio.play('charm',.5,1.15);return;
  }
  skill=null;
  cycle({type:key,end});
}
function select(side,drag=false){
  if(!free()||!availableEnds(state).includes(side))return;
  hideLens();
  const step=guide(state,end,skill);
  if(!drag&&step?.edge&&side!==step.edge){
    notice(step.text,950);
    return;
  }
  end=side;
  if(skill&&!usable(observe(state,0),skill,end))skill=null;
  audio.play('tap',.66,side==='left'?1.06:.98);
  // Do not replace the node which owns pointer capture until drag ends.
  if(!drag)paint();else{
    app.dataset.edge=side;
    for(const el of $('cards').children)el.classList.toggle('chosen',el.dataset.end===side);
  }
  save();
}
function draw(target) {
  if(!free())return;
  hideLens();
  const step=guide(state,end,skill);
  if(step?.item||step?.edge&&(step.edge!==end||target!==(step.target==='keep'?YOU:FOX))){
    if(step.item)notice('先用铜镜',1100);
    const focus=step.item?$('own').querySelector('[data-key="mirror"]'):
      step.edge!==end?$('cards').querySelector('[data-end="'+step.edge+'"]'):$(step.target);
    if(step.edge) {end=step.edge;paint();save();}
    if(focus)motion.anim(focus,[{scale:'1'},{scale:'1.14'},{scale:'1'}],420);
    audio.play('tap',.48,.7);indicate(state,ui());return;
  }
  cycle({type:'draw',end,target,skill});
}
function pointMove(move) {
  app.dataset.edge=move.end;
  app.dataset.acting=String(state.turn);
  const indices=positions(state.tiles,move);
  for(const i of indices)$('cards').children[i].classList.add('acting');
  if(state.turn){
    const tool=move.type==='draw'?move.double?'bell':move.skill:move.type;
    if(tool)$('rival').querySelector('[data-key="'+tool+'"]')?.classList.add('aim');
  }
}

async function cycle(move=null){
  if(busy||dialog.open)return;
  busy=true;hideLens();notice('');skill=null;
  try{
    while(true){
      if(queued)break;
      if(finished())break;
      if(state.phase==='empty'){
        commit(proceed(state));
        continue;
      }
      if(!state.shown&&state.mode!=='puzzle'&&state.last.type==='deal'){
        paint(true);
        await motion.deal(state);
        if(queued)break;
        paint();
      }
      if(!move&&state.turn===YOU)break;
      await motion.awaitVisible();
      if(queued)break;
      if(!move)move=opponentMove(state,prefs.level);
      const before=state,after=takeAction(before,move);
      if(after===before)throw Error('Move rejected: '+move.type);
      paint();
      pointMove(move);
      if(before.turn===FOX)await motion.beat(prefs.reduce?420:600);
      if(queued)break;
      // Write exactly one outcome before the animation. A closed tab can
      // never reroll a card or count a finished match twice.
      commit(after);
      await motion.play(before,after,ui());
      delete app.dataset.acting;
      move=null;
      if(queued)break;
      paint();
      if(finished()){
        audio.play('gong',.74,state.winner===YOU?1:.81);
        await motion.beat(460);
        break;
      }
      if(state.phase==='empty')await motion.beat(345);
      else if(state.turn===FOX&&state.chain){
        notice('再抽一次',700);await motion.beat(570);notice('');
      }
    }
  }finally{
    busy=false;
    delete app.dataset.acting;
    motion.reset();
    if(queued){
      const action=queued;queued=null;
      motion.stop();paint();action();return;
    }
    paint();
    if(finished())show('result');
    else if(state.turn===YOU){
      say('轮到你了。'+(guide(state,end,skill)?.text||'从两端选牌。'));
    }
  }
}
function interrupt(action) {
  if(!busy){action();return;}
  queued=action;
  motion.rush();
}
function leaveDialog(){
  dialogType='';dialog.close();
  audio.scene(false);burst();
}
function resume(){
  if(finished()){show('result');return;}
  leaveDialog();paint(!state.shown&&state.mode!=='puzzle');
  if(state.phase==='empty'||state.turn===FOX||!state.shown&&state.last.type==='deal')cycle();
}
function loadState(next,side='left'){
  leaveDialog();hideLens();notice('');clearTally();skill=null;
  end=selectEnd(next,guide(next,side,null)?.edge||side);
  state=next;
  save();
  if(finished()){paint();show('result');return;}
  cycle();
}
function start(mode,index=0,restart=false) {
  const key=mode==='classic'?'classic':mode==='day'?'day-'+dayKey():mode+'-'+index;
  const saved=slots[key];
  if(!restart&&saved&&saved.state.phase!=='match')loadState(saved.state,saved.end);
  else loadState(createGame(mode,index));
}
function dismiss(){
  if(['review','fork'].includes(dialogType))show('result');
  else if(dialogType==='result')return;
  else if(['rounds','tools'].includes(dialogType))show('details');
  else if(['lessons','puzzles','settings','collection','restart'].includes(dialogType)||dialogType==='details'&&fromMenu)show('menu');
  else resume();
}
function show(type,index=0) {
  hideLens();notice('');
  if(type==='details'&&!['rounds','tools'].includes(dialogType))fromMenu=dialogType==='menu';
  if(type==='collection'&&dialogType!=='collection')index=-1;
  dialogType=type;
  const pages={
    menu:()=>panels.mainMenu(state,profile),
    lessons:()=>panels.lessonsPage(profile),
    puzzles:()=>panels.puzzlesPage(profile),
    settings:()=>panels.settingsPage(prefs),
    details:()=>panels.detailPage(state,fromMenu),
    rounds:()=>panels.roundsPage(),
    collection:()=>panels.collectionPage(profile,stats,index),
    tools:()=>panels.toolPage(index),
    result:()=>panels.resultPage(state,profile),
    restart:()=>panels.confirmPage(state),
    review:()=>panels.replayPage(replay[frame],frame,replay.length,all),
    hint:()=>panels.hintPage(state,index===1),
    fork:()=>panels.forkPage(state)
  };
  dialog.innerHTML=pages[type]();
  if(type==='menu'&&!canStore)dialog.querySelector('.page-content').insertAdjacentHTML('beforeend','<p>无法保存进度</p>');
  dialog.className=type;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  dialog.querySelector('button.lacquer,button[data-top]')?.focus({preventScroll:true});
  audio.scene(type==='menu'||type==='lessons'||type==='collection');
}
function toggleSound(){
  prefs.muted=!prefs.muted;
  if(!prefs.muted)audio.wake();
  applyPreferences();save();
  if(dialogType==='settings')show('settings');
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
dialog.addEventListener('input',e=>{
  if(['music','effects'].includes(e.target.name)){
    prefs[e.target.name]=+e.target.value;prefs.muted=false;
    audio.wake();applyPreferences();save();
  }
});
dialog.addEventListener('change',e=>{if(e.target.name==='effects')audio.play('tap');});

document.addEventListener('click',ev=>{
  if(dialog.open&&ev.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dismiss();
    return;
  }
  const trigger=ev.target.closest('button[data-act]');
  if(!ev.target.closest('#lens,.relic'))hideLens();
  if(app.dataset.dealing==='show'&&!trigger){motion.shorten();return;}
  if(!trigger||trigger.disabled||dialog.open&&!dialog.contains(trigger))return;
  const {act,key,which,value}=trigger.dataset;
  const index=+trigger.dataset.index||0;
  if(act!=='card')audio.play('tap',.55);
  if(act==='sound')return toggleSound();
  if(act==='skip')return interrupt(()=>start('classic'));
  if(['menu','lessons','puzzles','details','rounds','settings','collection','tools','restart','result'].includes(act))
    return interrupt(()=>show(act,index));
  if(act==='close')return resume();
  if(act==='lesson')return start('road',index);
  if(act==='classic')return start('classic');
  if(act==='daily')return start('day');
  if(act==='puzzle')return start('puzzle',index);
  if(act==='again')return start(state.mode||'classic',state.index,true);
  if(act==='next')return loadState(proceed(state));
  if(act==='badge')return show('collection',index);
  if(act==='back-design'){
    profile.styles=index;paint();save();show('collection',-1);return;
  }
  if(act==='pref'){
    prefs[which]=which==='level'?value:which==='reduce'?value==='true':Number(value);
    applyPreferences();save();show('settings');return;
  }
  if(act==='review'){
    replay=replaySteps(state,state.round);frame=0;all=false;show('review');return;
  }
  if(['prev','forward','reveal'].includes(act)){
    if(act==='reveal')all=!all;
    else frame=Math.min(replay.length-1,Math.max(0,frame+(act==='prev'?-1:1)));
    show('review');return;
  }
  if(act==='fork')return show('fork');
  if(act==='retry'){
    const fork=decisionFork(state);
    if(fork)loadState({...fork.before,helped:true});
    return;
  }
  if(act==='answer')return show('hint',1);
  if(!free())return;
  if(act==='hint'){state={...state,helped:true};save();show('hint');return;}
  if(act==='undo'){loadState({...undoProblem(state),helped:true});return;}
  if(act==='card')return select(trigger.dataset.end);
  if(act==='item')return inspect(trigger);
  if(act==='hide')return hideLens();
  if(act==='use')return use(key);
  if(act==='keep'||act==='give')return draw(act==='keep'?YOU:FOX);
});
document.addEventListener('keydown',ev=>{
  if(ev.repeat||ev.metaKey||ev.altKey||ev.ctrlKey)return;
  if(dialog.open){
    if(dialogType==='review'&&['ArrowLeft','ArrowRight'].includes(ev.key))
      dialog.querySelector('[data-act="'+(ev.key==='ArrowLeft'?'prev':'forward')+'"]')?.click();
    return;
  }
  if(['Enter',' '].includes(ev.key)&&app.dataset.dealing==='show'){ev.preventDefault();motion.shorten();return;}
  if(ev.key==='Escape'){
    ev.preventDefault();
    if(lens)hideLens();else if(skill){skill=null;paint();}
    else interrupt(()=>show('menu'));
    return;
  }
  if(!free())return;
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
    ev.preventDefault();select(ev.key==='ArrowLeft'?'left':'right');return;
  }
  if(/^[1-5]$/.test(ev.key)){
    ev.preventDefault();inspect($('own').children[Number(ev.key)-1]);
    $('lens').querySelector('button')?.focus();return;
  }
  if(lens)return;
  if(['KeyA','KeyD','ArrowUp','ArrowDown'].includes(ev.code)){
    ev.preventDefault();draw(ev.code==='ArrowUp'||ev.code==='KeyD'?FOX:YOU);
  }
});
enableDrag({free,paired:()=>!!skill,select:s=>select(s,true),audio,reduce:()=>prefs.reduce,
  hint:msg=>{if(msg===null&&free())paint();},act:draw});
window.addEventListener('resize',()=>{hideLens();requestAnimationFrame(guideHand);});
window.addEventListener('orientationchange',()=>requestAnimationFrame(guideHand));
applyPreferences();
end=selectEnd(state,guide(state,end,null)?.edge||end);
const link=new URL(location.href);
const mode=link.searchParams.get('mode');
if(mode&&['classic','puzzles','day','road','album','tutorial'].includes(mode)){
  link.searchParams.delete('mode');
  try{history.replaceState(null,'',link);}catch{}
  if(mode==='puzzles'||mode==='album'){
    paint(!state.shown&&state.mode!=='puzzle');
    show(mode==='puzzles'?'puzzles':'collection');
  }else if(mode==='road'||mode==='tutorial')start('road',0);
  else start(mode);
}else{
  save();
  if(finished()){paint();show('result');}
  else cycle();
}
