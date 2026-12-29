import {$,show,text,setIcon,imageLabel,selected,selectedRange,tip,timer,store} from './dom.js';
import {ink,branding} from './icons.js';
import {content,qualityLevels} from './panels.js';
import {places,routeViews,carriage,localName} from './places.js';
import {chapters} from '../view/sequence.js';
import {clockTime} from '../time/light.js';
import {gestures} from './input.js';

export function controls(p,events,resize,quiet){
  const {state:s,g}=p,hud=$('hud');
  const saved=store.read('quality','auto');
  const ui={
    hidden:false,bar:false,action:'',panel:'',modal:false,keyboard:false,
    quality:qualityLevels.some(([v])=>v===saved)?saved:'auto',sections:{},handlers:{},inputs:{},
    act,open,close,refresh,escape,toggleHud,activity,beginDrag,togglePlayBar,draw,update
  };
  let mode='',lines='',slug='',lastMove=0,ready=0,lastPause=false,lastWork='',lastPanel='';
  let trigger=null,fader;
  const label=['I','II','III','IV','V','VI','VII','VIII'];
  const panelNames=new Set(['places','sky','more','tickets','index','chapters','speed','seat','help']);
  $('stamp').innerHTML=branding();ink();
  function activity(){
    lastMove=performance.now();ui.bar=true;
  }
  function togglePlayBar(){
    if(ui.bar){ui.bar=false;lastMove=-10000;}
    else activity();
  }
  function beginDrag(){
    if(ui.panel)close();
    activity();
  }
  function toggleHud(v=!ui.hidden){
    if(v){close();activity();tip('');}
    ui.hidden=v;if(!v)activity();draw();
  }
  function close(refocus=false){
    const name=ui.panel;
    ui.panel='';
    if(!name)return;
    show('pop',false);
    if(trigger)trigger.setAttribute('aria-expanded','false');
    if(refocus&&ui.keyboard&&trigger?.isConnected)trigger.focus({preventScroll:true});
    trigger=null;
    activity();ui.onClose?.(name);
  }
  function open(name,el,keepScroll=false){
    if(ui.modal)return;
    if(name==='sky'&&s.mode==='film')p.stay();
    if(ui.panel&&ui.panel!==name)close();
    const entry=content(name,p,ui);
    if(!entry)return;
    ui.hidden=false;ui.panel=name;activity();
    if(!keepScroll){
      trigger=el||document.querySelector('#hud [data-act="'+name+'"]');
      trigger?.setAttribute('aria-expanded','true');
    }
    const pos=$('pane').scrollTop;
    text('popTitle',entry.title);
    const pop=$('pop');pop.dataset.side=entry.side;pop.dataset.name=name;
    $('pane').innerHTML=entry.html;
    show(pop);
    for(const el of $('pane').querySelectorAll('input[type=range]'))selectedRange(el,+el.value);
    $('pane').scrollTop=keepScroll?pos:0;
    if(!keepScroll&&ui.keyboard)$('x').focus({preventScroll:true});
    if(name==='places'&&!keepScroll)$('pane').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
    ui.onOpen?.(name);
    draw();
  }
  function refresh(){if(ui.panel)open(ui.panel,null,true);}
  function escape(){
    if(ui.modal){ui.dismiss?.();return;}
    if(ui.hidden){toggleHud(false);return;}
    if(ui.panel){close(true);return;}
    if(ui.action){ui.finish?.();return;}
    if(s.mode!=='free'){act('exit');return;}
    tip('');activity();
  }
  function pulse(action){
    if(quiet||!ready||action==='seat')return;
    const curtain=$('curtain');
    fader?.cancel();
    show(curtain);
    fader=curtain.animate([{opacity:.47},{opacity:0}],{duration:393,easing:'ease-out'});
    fader.onfinish=()=>show(curtain,false);
  }
  events.cut=pulse;events.stay=()=>activity();
  events.end=()=>{tip(globalThis.__VALLEY_TRAVERSE__?'米伦到了。':'回信，明早再寄。',3700);activity();close();};
  events.arrival=({ticket,index})=>{
    activity();
    tip('到了'+localName[ticket.to]+(index===0||index===2?'，可继续换乘。':'。'));
  };
  function switchView(dir){
    if(s.mode==='film')p.chapter(s.chapter+dir);
    else if(s.ride){
      const keys=carriage(s.ride.ticket);
      const i=keys.findIndex(v=>v[0]===s.ride.seat);
      p.seat(keys[(i+dir+keys.length)%keys.length][0]);
    }else{
      p.nextSpot(dir);
      tip(routeViews(s.place,s.season)[s.view][1],1400);
    }
  }
  function halt(){
    if(s.ride?.ended){
      const {index,seat,base,ticket}=s.ride;
      p.ride(index,{seat,rate:s.rate,keepHour:true,id:ticket.id,base});return;
    }
    p.pause();
  }
  function act(action,id,el){
    const key=id,number=+id;
    activity();
    if(action==='hide'){toggleHud();return;}
    if(action==='close'){close(true);return;}
    if(ui.modal){ui.handlers[action]?.(key,el);return;}
    if(ui.hidden)ui.hidden=false;
    if(ui.action&&['place','home','start','ride','chapter','edit','photo','letters','workspace'].includes(action)){
      const current=ui.action;
      ui.finish?.();
      if(action===current)return;
    }
    if(panelNames.has(action)||ui.sections[action]){
      if(ui.panel===action)close();else open(action,el);
      return;
    }
    const stick=['hour','weather','wind','day','season','quality','spin','look','lens'].includes(action);
    if(!stick)close();
    switch(action){
      case 'exit':
        if(ui.action)ui.finish?.();
        else if(s.mode==='film')p.stay();
        else if(s.ride)p.alight();
        break;
      case 'pause':halt();break;
      case 'start':if(!ui.action)p.play();break;
      case 'home':p.visit(0);break;
      case 'place':
        p.visit(number);
        if((number===3||number===4)&&!ui.trainHint){
          ui.trainHint=true;tip('轻点一列车，坐到窗边去。');
        }
        break;
      case 'view':p.visit(s.place,number);break;
      case 'view-':switchView(-1);break;
      case 'view+':switchView(1);break;
      case 'chapter':p.chapter(number);break;
      case 'ride':p.ride(number);break;
      case 'chooseSeat':p.seat(key);break;
      case 'stay':{
        const r=s.ride;
        if(r&&r.seat!=='chase')p.seat('chase');
        if(r){s.mode='free';s.ride=null;s.mark=null;s.rate=1;s.paused=false;p.dirty();}
        break;
      }
      case 'rate':p.speed(number);break;
      case 'next':if(s.ride)p.nextStop();else if(s.chapter===7){p.scrub(1);p.pause(false);}else p.chapter(s.chapter+1);break;
      case 'prev':if(s.ride){p.scrub(0);p.pause(false);}else p.chapter(Math.max(s.chapter-1,0));break;
      case 'reset':p.resetView();break;
      case 'lens':p.lens();break;
      case 'look':if(s.mode==='free'&&p.camera.lens){s.lookMode=!s.lookMode;tip(s.lookMode?'原地环看':'围绕景物旋转');}break;
      case 'spin':p.spin();break;
      case 'quality':ui.quality=key;store.write('quality',key);resize(true);break;
      case 'hour':p.environment({hour:number});break;
      case 'weather':p.environment({weather:key});break;
      case 'season':p.environment({season:key});break;
      case 'day':p.environment({followHour:number===1,cycle:number===2});break;
      default:ui.handlers[action]?.(key,el);
    }
    if(stick)refresh();
    draw();
  }
  function update(dt){
    ui.keys(dt);p.tick(dt);
    ui.updateExtra?.(dt);
  }
  function progress(){
    const ride=s.ride;
    const r=ride?ride.end-ride.start:g.film.duration;
    const t=ride?Math.max(0,Math.min(r,s.phase-ride.start)):s.elapsed;
    if(lines!==(ride?'ride'+ride.index:'film')){
      lines=ride?'ride'+ride.index:'film';
      let marks=g.film.chapters.slice(1);
      if(ride)marks=ride.ticket.id==='lift'?[]:[(ride.index===1?629:649)-ride.start+ride.base];
      $('lines').innerHTML=marks.map(v=>'<i style="left:'+100*v/r+'%"></i>').join('');
    }
    text('timecode',timer(t)+' / '+timer(r));
    selectedRange($('scrub'),Math.round(10000*t/r));
    text('speed',s.rate+'×');
    setIcon('pause',s.paused?'play':'pause');
    imageLabel('pause',s.paused?'继续（空格）':'暂停（空格）');
    if(ride){
      const {ticket,seat,body}=ride;
      text('trackMark',ticket.id==='lift'?'01':body.service);
      const swap=ride.index===0||ride.index===2;
      text('trackName',ride.ended?(swap?'换乘':'下车'):ticket.title);
      text('nextStation',body.place?localName[body.place]:'前往 '+localName[body.next]);
      text('seatName',carriage(ticket).find(([v])=>v===seat)?.[1]||'随信上山');
      $('announce').dataset.act=ride.ended?'next':'index';
      imageLabel('announce',ride.ended?'抵达后继续':'更换车次');
    }else{
      text('trackMark',label[s.chapter]);text('trackName',chapters[s.chapter][0]);text('nextStation','');
      $('announce').dataset.act='index';imageLabel('announce','选择章节');
    }
  }
  function draw(){
    const now=performance.now();
    if(!ready){ready=now;activity();}
    if(s.mode!==mode||lastWork!==ui.action){
      mode=s.mode;lastWork=ui.action;
      const free=mode==='free'&&!ui.action,active=mode==='ride'||mode==='film';
      hud.dataset.mode=mode;
      show('spot',free);show('journey',free);
      show('transport',active&&!ui.action);
      show('changeSeat',mode==='ride');show('work',!!ui.action);
      show('brand',free);show('exit',!free);
      show('weather',mode!=='film');show('shutter',!ui.action);show('more',!ui.action);
      text('exitText',ui.action?'完成':mode==='film'?'留在这里':'下车');
      document.body.dataset.action=ui.action;
      activity();
    }
    if(s.paused!==lastPause){activity();lastPause=s.paused;}
    if(s.mode!=='free'&&now-lastMove>(s.ride?5300:3070))ui.bar=false;
    const minimal=!ui.action&&!s.paused&&!ui.bar&&!ui.panel&&s.mode!=='free';
    const away=ui.hidden||minimal||ui.modal;
    hud.classList.toggle('away',away);
    hud.inert=away;
    if(lastPanel!==ui.panel){hud.classList.toggle('has-pop',!!ui.panel);lastPanel=ui.panel;}
    if(s.mode==='film'&&minimal&&!ui.hidden&&!globalThis.__VALLEY_TRAVERSE__){
      const age=s.elapsed-g.film.chapters[s.chapter];
      if(slug!==s.chapter){
        const [title,latin]=chapters[s.chapter];slug=s.chapter;
        $('slug').innerHTML='<strong><b>'+label[s.chapter]+'</b>'+title+'</strong><small>'+latin+'</small>';
      }
      show('slug',age<4.14&&age>.1);
      $('slug').classList.toggle('out',age>3.6);
    }else show('slug',false);
    if(away)return;
    const place=places[s.place];
    text('placeName',place.name);text('local',place.local);
    text('startText',s.started&&s.elapsed<g.film.duration-.005?'继续旅程':s.started?'再走一次':'随信上山');
    show('still',s.paused&&s.mode==='free'&&!ui.action&&!ui.panel);
    const time=clockTime(s.hour*60);
    text('clock',time);
    setIcon('skyIcon',s.weather==='clear'?(s.hour>20.48||s.hour<5.51?'moon':'weather'):s.weather);
    if((s.mode==='film'||s.ride)&&!ui.action)progress();
    if(ui.panel==='sky'){
      text('actualHour',time);
      if(s.cycle)selectedRange($('hour'),Math.floor(s.hour*60));
    }
    ui.paint?.();
  }
  $('world').addEventListener('click',e=>{
    const b=e.target.closest('button[data-act]');
    if(!b||b.disabled)return;
    act(b.dataset.act,b.dataset.id,b);
    if(e.detail&&b.matches(':focus'))b.blur();
  });
  $('world').addEventListener('input',e=>{
    const el=e.target,key=el.id;
    if(el.type!=='range')return;
    activity();
    const n=+el.value;selectedRange(el,n);
    switch(key){
      case 'scrub':p.scrub(n/10000);break;
      case 'hour':
        p.environment({hour:n/60});
        for(const a of $('pane').querySelectorAll('[data-act=day]'))selected(a,a.dataset.id==='0');
        break;
      case 'wind':p.environment({wind:n/100});break;
      case 'blur':g.cfg.aperture=n/100;p.dirty();break;
      default:ui.inputs[key]?.(n);
    }
    draw();
  });
  $('world').addEventListener('focusin',activity);
  $('world').addEventListener('pointerdown',activityFromUI);
  function activityFromUI(e){if(e.target!==$('land'))activity();}
  ui.keys=gestures(p,ui);
  return ui;
}
