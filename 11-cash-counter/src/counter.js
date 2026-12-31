import {rewindPlan} from './rewind.js';
import {turntable} from './orbit.js';
import {workout} from './bundles.js';
import {cashPlan,drawPanel,NOTE_YUAN,NOTE_CENTS,recentPlan,splitNotes} from './panel.js';
import {amount,integer,label} from './ledger.js';
import {motor} from './motor.js';
const quietMotion=matchMedia('(prefers-reduced-motion:reduce)');

const $=id=>document.getElementById(id);
const money=cents=>amount(cents*100);

export function counter(notify){
  const body=$('machine'),speed=$('countSpeed'),level=$('motorLevel');
  const engine=motor(),screen=$('led').getContext('2d');
  let plan=cashPlan(0),rate=20,phase='ready',offset=0,start=0,raf=0;
  let privateMode=false,enabled=true;
  let lastPaint=-Infinity,reverse=null;
  const press=$('press'),back=$('rewind'),skip=$('skipCount');
  const machine=body.querySelector('.counter-body');
  const gym=workout($('bundles'),machine,quietMotion,engine);
  const view=turntable(machine,gym,quietMotion);
  const all=$('allNotes'),recent=$('recentNotes');
  let full=plan,lastMonth=null,short=false;
  function audioUI(){
    const button=$('audio');
    button.setAttribute('aria-pressed',String(enabled));
    button.title=enabled?'静音':'开启点钞音效';
    button.setAttribute('aria-label',button.title);
    level.value=enabled?level.dataset.saved||'75':'0';
  }
  async function sound(){
    if(!enabled)return;
    try {
      if(reverse){
        const left=reverse.duration-(performance.now()-start);
        if(left>=550)await engine.rewind(left/1000,+level.value/100);
      }else await engine.start(rate,+level.value/100);
    }
    catch{
      enabled=false;
      audioUI();notify('未能开启声音，点钞将继续');
    }
  }
  function toggleAudio(){
    enabled=!enabled;
    audioUI();
    if(!enabled)engine.volume(0);
    else if(phase==='running'||phase==='rewinding')sound();
  }
  level.oninput=()=>{
    const audible=enabled;
    enabled=+level.value>0;
    if(enabled)level.dataset.saved=level.value;
    engine.volume(+level.value/100);
    if(enabled!==audible){
      audioUI();
      if(enabled&&(phase==='running'||phase==='rewinding'))sound();
    }
  };
  function setState(next){
    phase=body.dataset.state=next;
    const text={ready:'开始点钞',running:'暂停点钞',paused:'继续点钞',done:'再点一次',rewinding:'从这里继续点钞'}[phase];
    press.title=text;press.setAttribute('aria-label',text);
    back.title=next==='rewinding'?'立即归零':'倒放归零';
    back.setAttribute('aria-label',back.title);
    if(next!=='running'&&next!=='rewinding')view.feed(-1);
    else $('turnHint').hidden=true;
  }
  // Use elapsed time, not callback count. A delayed frame never loses notes.
  function cursor(now){
    return Math.min(plan.notes,offset+(phase==='running'?Math.max(0,now-start)*rate/1000:0));
  }
  function clearStats(){
    $('bundleReadout').hidden=true;
    $('bundleCount').textContent=$('looseNotes').textContent='';
    gym.clear();
  }
  function paint(pos,force=false,live=false){
    const elapsed=Math.min(plan.notes,Math.floor(pos+1e-7));
    if(!force&&elapsed===lastPaint)return;
    lastPaint=elapsed;
    const complete=phase==='done'||(phase==='rewinding'&&elapsed===plan.notes);
    const balance=complete?plan.cents:elapsed*NOTE_CENTS;
    const value=privateMode?'••••••':money(balance);
    const number=privateMode?'':integer(elapsed);
    $('countValue').textContent=value;$('noteNumber').textContent=number;
    drawPanel(screen,value,number,phase,privateMode);
    if(privateMode){view.stack(0);clearStats();return;}
    const {bundles,loose}=splitNotes(elapsed);
    view.stack(loose);
    $('bundleReadout').hidden=false;
    $('bundleCount').textContent=integer(bundles);
    $('looseNotes').textContent=String(loose);
    if(phase!=='rewinding')gym.update(bundles,phase==='paused',live);
  }
  function refresh(){
    plan=short?lastMonth:full;
    const {notes,cents,extra}=plan;
    const since=lastMonth?.since;
    recent.disabled=!lastMonth;
    recent.title=since?'只点'+label(since)+'1日以来新增的金额':'暂无可用的月份';
    all.setAttribute('aria-pressed',String(!short));
    recent.setAttribute('aria-pressed',String(short));
    $('countAsOf').textContent=short?label(since)+'起新增':'本次点钞';
    $('countTarget').textContent=privateMode?'••••••':'¥'+money(cents);
    $('changeDue').hidden=privateMode||extra<=0;
    $('changeDue').textContent=privateMode?'':'含零头 ¥'+money(extra);
    $('noteBreakdown').textContent=privateMode?'':cents<0?'金额为负，暂无可点钞票。':
      integer(notes)+' 张 × ¥'+NOTE_YUAN+(extra?' + 零头 ¥'+money(extra):'')+' = ¥'+money(cents);
    for(const key of [press,back,speed,skip])key.disabled=privateMode||notes<=0;
    const reason=privateMode?'金额已隐藏':notes>0?'':cents<=0?'暂无可点金额':'金额不足一百元';
    $('unavailable').hidden=!reason;
    $('unavailable').textContent=reason;
    if(reason)press.title=reason;
    paint(cursor(performance.now()),true);
  }
  function cancelReverse(){
    if(!reverse)return;
    cancelAnimationFrame(raf);raf=0;reverse=null;
    engine.stop(false);
  }
  function finish(live=false){
    cancelReverse();
    cancelAnimationFrame(raf);raf=0;
    offset=plan.notes;
    engine.stop(true);setState('done');paint(offset,true,live);
  }
  function tick(now){
    if(phase!=='running')return;
    const current=cursor(now);
    if(current>=plan.notes){finish(true);return;}
    paint(current,false,true);
    // The view is a short loop of the feed mechanism. Sample motion at a
    // stable rate independently of skipped frames and the financial count.
    if(!quietMotion.matches){
      const cycle=rate===20?9.5:rate===40?11:12.5;
      view.feed(Math.floor(Math.max(0,now-start)*.012*cycle)%12);
    }
    raf=requestAnimationFrame(tick);
  }
  function pause(){
    if(phase==='rewinding'){reset();return;}
    if(phase!=='running')return;
    offset=cursor(performance.now());
    if(offset>=plan.notes){finish(true);return;}
    cancelAnimationFrame(raf);raf=0;
    engine.stop(false);setState('paused');paint(offset,true);
  }
  function run(){
    if(!plan.notes||privateMode)return;
    if(phase==='running'){pause();return;}
    if(reverse)cancelReverse();
    else if(phase!=='paused'||offset>=plan.notes)offset=0;
    setState('running');sound();
    start=performance.now();paint(offset,true);
    raf=requestAnimationFrame(tick);
  }
  function reset(){
    cancelAnimationFrame(raf);raf=0;engine.stop(false);
    reverse=null;offset=0;setState('ready');refresh();
  }
  function rewindTick(now){
    if(!reverse)return;
    const ms=Math.max(0,now-start);
    if(ms>=reverse.duration||quietMotion.matches){reset();return;}
    offset=reverse.remaining(ms);
    gym.rewind(reverse,ms);
    paint(offset,ms===0);
    view.feed(reverse.frame(ms));
    raf=requestAnimationFrame(rewindTick);
  }
  function rewind(){
    if(reverse||lastPaint<=0||privateMode||quietMotion.matches){reset();return;}
    cancelAnimationFrame(raf);
    reverse=rewindPlan(lastPaint,view.frame<0?11:view.frame);
    setState('rewinding');
    start=performance.now();
    if(enabled)sound();
    else engine.stop(false);
    // Cold audio setup can take a moment if the first action was a skip.
    start=performance.now();
    rewindTick(start);
  }
  function changeRate(){
    // Preserve the fractional note before changing the motor speed.
    if(phase==='running'){
      const now=performance.now();
      offset=cursor(now);start=now;
    }
    rate=rate===80?20:rate*2;
    const multiple=rate/20;
    speed.value=String(rate);
    speed.querySelector('text').textContent=multiple+'×';
    speed.setAttribute('aria-label','点钞速度 '+multiple+' 倍，点击切换为 '+(multiple===4?1:multiple*2)+' 倍');
    engine.rate(rate);
  }
  function choose(recentOnly){
    if(recentOnly&&!lastMonth)return;
    short=recentOnly;
    reset();
  }
  all.onclick=()=>choose(false);
  recent.onclick=()=>choose(true);
  press.onclick=run;
  back.onclick=rewind;
  skip.onclick=()=>finish();
  speed.onclick=changeRate;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  window.addEventListener('pagehide',pause);
  document.addEventListener('keydown',e=>{
    if(!e.repeat&&e.code==='Space'&&!$('book').open&&
       !['SELECT','INPUT','BUTTON','A','SUMMARY'].includes(e.target.tagName)){
      e.preventDefault();run();
    }
  });
  // Set up the stage before a cold summary request returns.
  gym.enter();
  drawPanel(screen,'0.00','0','ready');
  audioUI();
  return {
    setPeriod(point,points,masked,year){
      privateMode=masked;
      lastMonth=recentPlan(points,point,year);
      if(!lastMonth)short=false;
      full=cashPlan(point.total);
      reset();
    },
    mask(value){pause();privateMode=value;setState(phase);refresh();},
    toggleAudio,pause
  };
}
