import {places,tickets,carriage,stationId,routeViews,fromChapter} from './places.js';
import {mod,min,max,clamp,deg,lerp} from '../core/math.js';
import {pose} from '../view/frames.js';
import {frameFor,handheld,windowSeat,shot} from '../view/rig.js';
import {orient,head,constrain,zoomAt,drag,refocus,stroll,changeLens} from '../view/navigation.js';
import {lightAt} from '../time/light.js';
import {throughTicket} from './encounters.js';

export function follow(body,air,look,aspect){
  const p=body.pose;
  const pin=air?p.local(0,2.343,0):p.center.at(0,2.237,0);
  const yaw=p.center.yaw/deg+(air?51:62)+look.yaw;
  const span=(air?34.6:43.6)*look.zoom*max(1,1.067/aspect);
  return pose(...pin,yaw,clamp(32+look.pitch,8,88),span);
}
function byTrack(body,air){
  if(body.place)return stationId[body.place];
  if(air)return 1;
  const s=body.chain;
  return s<292?2:s<1605?3:s<2130?4:s<3899?5:6;
}
function skyAt(shot,t){
  return Array.isArray(shot.sky)?shot.sky[+(t>shot.start+shot.length*.5)]:shot.sky;
}
const neutral=()=>({yaw:0,pitch:0,zoom:1});
export const rates=[.5,1,2,4,8,16];
export function controller(g,events={}){
  const state={
    mode:'free',place:0,view:0,mark:null,auto:false,aspect:16/9,
    paused:false,seconds:3.25,phase:-121,rate:1,weather:'clear',season:'grass',
    hour:places[0].hour,followHour:true,cycle:false,wind:1,light:null,
    elapsed:0,chapter:0,started:false,ride:null,look:neutral(),lookMode:false,
    spinning:false,dirty:true,focusShift:0
  };

  const camera=g.cameraState;
  const {film}=g;
  const emit=(name,arg)=>events[name]?.(arg);
  function dirty(){state.dirty=true;}
  function cut(){dirty();emit('cut',state.mode);}
  function reset(){
    state.mark=null;state.auto=false;
    state.ride=null;state.rate=1;state.look=neutral();
    state.spinning=false;state.lookMode=false;state.focusShift=0;
    camera.focus=0;
  }
  const byName=s=>places.findIndex(({id})=>id===s);
  function visit(stop=0,view=0,preserve=false){
    if(typeof stop==='string')stop=byName(stop);
    if(!places[stop])stop=0;
    const menu=routeViews(stop,state.season);
    if(typeof view==='string')view=menu.findIndex(c=>c[0]===view);
    if(!menu[view])view=0;
    const [name,,phase,time=3.25]=menu[view];
    reset();
    state.mode='free';state.place=stop;state.view=view;state.mark=name;
    if(!preserve){
      state.phase=phase;state.seconds=time;
      if(state.followHour)state.hour=places[stop].hour;
    }
    state.light=null;
    state.auto=name.includes('/')||name==='ride';
    prepare();
    cut();
  }
  function nextSpot(step=1){
    const n=routeViews(state.place,state.season).length;
    visit(state.place,mod(state.view+step,n));
  }
  function resetView(){
    if(state.mode==='ride')seat(state.ride.seat);
    else if(state.mode==='free')visit(state.place,state.view);
  }
  function resize(aspect){
    state.aspect=aspect;dirty();
    if(state.mode==='free'&&state.mark)applyMark();
  }
  function applyMark(){
    const travel=state.auto?g.service.at(state.phase,state.seconds,g.cfg.wind):null;
    const p=shot(g,state.mark,travel,state.seconds);
    Object.assign(camera,frameFor(p,state.aspect,state.mark));
    camera.focus+=state.focusShift*camera.span;
  }
  const gear=()=>lightAt(state.hour,state.weather,state.season);
  function prepare(){
    if(state.mode==='film'){
      const q=film.prepare(state.elapsed,state.aspect);
      if(state.shot?.id!==q.shot.id)state.focusShift=0;
      camera.focus+=state.focusShift*camera.span;
      state.chapter=q.shot.chapter;state.place=fromChapter[state.chapter];
      if(q.shot.id==='close')state.place=0;
      state.weather=skyAt(q.shot,state.elapsed);
      state.shot=q.shot;state.phase=q.phase;state.hour=q.hours;state.seconds=q.clock;
      state.light=q.gear;
      return;
    }
    const light=state.light||gear();
    Object.assign(g.cfg,light,{wind:light.wind*state.wind});
    g.minutes=mod(state.hour*60,1440);
    g.serviceTime=state.phase;
    if(state.mode==='ride'){
      const r=state.ride,{ticket,seat}=r;
      const travel=g.service.at(state.phase,state.seconds,g.cfg.wind);
      const air=ticket.id==='lift';
      const body=air?travel.lift:travel.cars[ticket.id];
      r.body=body;
      state.place=byTrack(body,air);
      const base=seat==='chase'?follow(body,air,state.look,state.aspect):null;
      if(base)Object.assign(camera,base);
      else{
        const view=air?windowSeat(body,seat,g.line.length,state.aspect):handheld(body,seat);
        const framed=frameFor(view,state.aspect,(air?'lift/':'car/')+seat);
        Object.assign(camera,head(framed,state.look.yaw,state.look.pitch,state.look.zoom));
      }
      camera.focus+=state.focusShift*camera.span;
    }else if(state.mark)applyMark();
  }
  function release(){
    state.mark=null;state.auto=false;state.spinning=false;dirty();
  }
  function pause(value=!state.paused){state.paused=value;dirty();}
  function speed(value){
    state.rate=clamp(+value,.25,state.mode==='film'?4:16);
    if(globalThis.__VALLEY_TRAVERSE__&&state.mode==='film')state.glideRate=state.rate;
    dirty();
  }
  function play(t=state.elapsed){
    const at=t>=film.duration-.005?0:clamp(+t,0,film.duration);
    reset();state.mode='film';state.view=0;state.elapsed=at;
    if(globalThis.__VALLEY_TRAVERSE__)state.rate=state.glideRate??1;
    state.started=true;state.paused=false;state.light=null;
    state.season='grass';state.weather='clear';state.wind=1;
    state.followHour=true;state.cycle=false;
    prepare();cut();
  }
  function chapter(i){
    play(film.chapters[clamp(i,0,film.chapters.length-1)]);
  }
  function scrub(value){
    const u=clamp(value);
    if(state.mode==='film')state.elapsed=u*film.duration;
    else if(state.mode==='ride'){
      const r=state.ride;
      state.phase=lerp(r.start,r.end,u);r.ended=false;
    }
    prepare();dirty();
  }
  function ride(index,options={}){
    const route=tickets[index];
    if(!route)return;
    const ticket=options.id==null?route:{...route,id:options.id};
    const {time=ticket.start-1,base=0,seat=carriage(ticket)[0][0],rate=1,paused=false}=options;
    const a=ticket.start+base,b=ticket.end+base;
    reset();
    state.mode='ride';state.place=stationId[ticket.from];state.view=0;
    state.phase=time+base;state.paused=paused;
    state.rate=rate;
    if(state.followHour&&!options.keepHour)state.hour=[7.45,9.57,16.47,18.31][index];
    state.ride={ticket,index,start:a-5,end:b+8,arrive:b,base,seat,ended:false};
    state.light=null;prepare();cut();
  }
  function board(id){
    const {index,time,base}=throughTicket(id,state.phase);
    ride(index,{time,base,id,keepHour:true});
  }
  function seat(key){
    const r=state.ride;
    if(!r)return;
    const list=carriage(r.ticket);
    const s=list.findIndex(q=>q[0]===r.seat);
    r.seat=key||list[(s+1)%list.length][0];
    state.look=neutral();state.focusShift=0;prepare();dirty();emit('cut','seat');
  }
  function nextStop(){
    const r=state.ride;
    if(!r)return;
    const {ticket,index,base,arrive}=r;
    const at=state.phase;
    if(at>=arrive-1){
      if(index===0||index===2)ride(index+1,{rate:state.rate,base:base+(index===2?900:0),id:index===0?mod(Math.round(base/900),2):'lift'});
      else alight();
      return;
    }
    const a=(index===1?629:649)+base,b=(index===1?678:690)+base;
    if(ticket.id!=='lift'&&at<a-9)state.phase=a-8;
    else if(ticket.id!=='lift'&&at<b-1)state.phase=b-1;
    else state.phase=at<arrive-14?arrive-13:arrive+1;
    state.paused=false;r.ended=false;prepare();cut();
  }
  function alight(){
    const r=state.ride;
    if(!r)return;
    const where=r.body.place;
    const stop=byTrack(r.body,r.ticket.id==='lift');
    const view=where?({village:'stepM',upper:'loggia',winter:'double',lower:'daybreak'}[where]):null;
    if(view){
      visit(stop,view,true);
    }else{
      const p=follow(r.body,r.ticket.id==='lift',neutral(),state.aspect);
      reset();state.mode='free';state.place=stop;state.view=0;
      Object.assign(camera,p);cut();
    }
    pause(false);
  }
  function stay(aboard=true){
    if(state.mode!=='film')return;
    const {shot:s,phase,paused}=state;
    const [vehicle,lens]=s.camera.split('/');
    const id=vehicle==='lift'?0:vehicle==='car'?1:null;
    if(aboard&&id!=null&&['platformHorizon','hats','viewGr','frontSeat','drive','sill','wideSill','family'].includes(lens)){
      ride(id,{time:phase,paused,keepHour:true,seat:lens==='frontSeat'?'drive':lens});
      return;
    }
    reset();
    state.view=max(0,routeViews(state.place,state.season).findIndex(q=>q[0]===s.camera));
    state.mode='free';dirty();emit('stay');
  }
  function end(){
    stay(false);
    if(!globalThis.__VALLEY_TRAVERSE__){state.place=0;state.view=4;}
    state.paused=false;state.light=null;
    emit('end');
  }
  function environment(values){
    stay();
    const selected=routeViews(state.place,state.season)[state.view]?.[0];
    Object.assign(state,values);
    state.light=null;
    if('hour' in values){state.followHour=false;state.cycle=false;}
    if('cycle' in values&&values.cycle)state.followHour=false;
    if(values.followHour){state.cycle=false;state.hour=places[state.place].hour;}
    if(values.season&&state.mode==='free'){
      const after=routeViews(state.place,values.season).findIndex(v=>v[0]===selected);
      if(after<0&&state.mark)visit(state.place);
      else state.view=max(after,0);
    }
    dirty();
  }
  function tick(dt){
    if(!state.paused){
      if(state.mode==='film'){
        state.elapsed=min(film.duration,state.elapsed+dt*state.rate);
        prepare();
        if(state.elapsed>=film.duration)end();
        dirty();
        return;
      }
      state.seconds+=dt;
      state.phase+=dt*state.rate;
      if(state.ride){
        const r=state.ride;
        if(state.phase>=r.end){
          state.phase=r.end;
          state.paused=true;r.ended=true;
          emit('arrival',r);
        }
      }else if(state.phase>5400)state.phase=mod(state.phase,1800);
      if(state.cycle)state.hour=mod(state.hour+dt/30,24);
      if(state.spinning)orient(camera,dt*4.3,0);
      dirty();
    }
    if(state.dirty)prepare();
  }
  function turn(x,y,move=false,invert=false){
    stay();
    if(state.ride){
      const r=state.look;
      if(state.ride.seat==='chase'){
        r.yaw-=x*147;r.pitch=clamp(r.pitch+y*113,-24,56);
      }else{
        r.yaw=mod(r.yaw+x*96+180,360)-180;r.pitch=clamp(r.pitch-y*84,-75,72);
      }
      dirty();return;
    }
    release();
    if(move)drag(g,camera,x,y);
    else if(camera.lens&&state.lookMode!==invert)Object.assign(camera,head(camera,x*102,-y*91));
    else{
      orient(camera,-x*128,y*113);
      constrain(g,camera);
    }
  }
  function zoom(factor,x=0,y=0){
    stay();
    if(state.ride){
      const look=state.look;
      look.zoom=clamp(look.zoom*factor,.29,3.064);
      dirty();return;
    }
    release();
    if(state.lookMode&&camera.lens)Object.assign(camera,head(camera,0,0,factor));
    else zoomAt(g,camera,factor,x,y);
  }
  function focus(hit){
    if(!hit||state.mode==='ride')return false;
    stay(false);release();
    return refocus(g,camera,hit);
  }
  function move(x,y,z,dt){
    stay(false);
    if(state.mode==='ride')return;
    release();stroll(g,camera,x,y,z,dt);
  }
  function lens(){
    if(state.mode!=='free')return;
    release();changeLens(g,camera);
  }
  function spin(){
    if(state.mode!=='free')return;
    const next=!state.spinning;
    if(next&&camera.lens&&camera.alt<12)lens();
    release();state.spinning=next;if(next)pause(false);
  }
  function bookmark(){
    const {place,view,hour,weather,season,phase,seconds,wind,rate,ride:r,look}=state;
    const offset=g.focusOffset||0;
    const saved={p:{...camera},place,view,hour,weather,season,phase,seconds,wind,
      aperture:g.cfg.aperture,shift:state.focusShift+offset};
    saved.p.focus+=offset*camera.span;
    if(r){
      // Preserve the passenger, not only the point in space. When the
      // player presses play again they should still be inside the car.
      saved.ride={index:r.index,base:r.base,id:r.ticket.id,seat:r.seat,look:{...look},rate};
    }else if(state.mode==='film')saved.film=state.elapsed;
    else if(state.auto)saved.auto=state.mark;
    return saved;
  }
  function restore(data){
    reset();state.mode='free';state.light=null;
    environment({hour:data.hour,season:data.season,weather:data.weather,wind:data.wind});
    const {place,view,seconds,phase,ride:r}=data;
    Object.assign(state,{place,view,seconds,phase,paused:true});
    if(data.aperture!=null)g.cfg.aperture=data.aperture;
    if(r){
      ride(r.index,{base:r.base,time:phase-r.base,paused:true,
        seat:r.seat,rate:r.rate,id:r.id,keepHour:true});
      state.look={...r.look};
      state.ride.ended=phase>=state.ride.end;
    }else if(data.film!=null){
      play(0);state.elapsed=clamp(data.film,0,film.duration);pause(true);prepare();
    }else if(data.auto){
      state.auto=true;state.mark=data.auto;
    }else Object.assign(camera,data.p);
    state.focusShift=data.shift||0;
    prepare();cut();
  }
  visit();
  return {g,state,camera,prepare,tick,resize,pause,speed,release,turn,zoom,focus,move,lens,spin,
    dirty,play,scrub,chapter,stay,visit,resetView,nextSpot,ride,board,seat,nextStop,alight,environment,bookmark,restore};
}
