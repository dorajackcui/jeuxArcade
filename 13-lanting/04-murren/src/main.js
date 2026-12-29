import {engine} from './engine.js';
import {editor} from './editor.js';
import {panels,tip} from './panels.js';

const $=id=>document.getElementById(id);
const canvas=document.querySelector('canvas');
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
const deg=Math.PI/180;
const views=[
  [-0.8,1.13,0,43,31,46,0,0],
  [-1.8028,3.5803,0.784,-99,-4,8.85,1.15,0],
  [-5.29,3.14,0.87,60,26,17,0,0.2],
  [-0.65,3.65,-0.51,54,22.7,8.92,0,0.3],
  [-14.76,4.12,4,38,19,11,0,0.05],
  [-4.74,2.5,6.88,33,21,6.1,0,-0.35],
  [-6.28,2.65,1.52,-144,32,4.54,0,0]
];

function start() {
  const g=engine(canvas);
  const state=g.cameraState;
  const edit=editor(g,tip);
  const gl=g.renderer.getContext();
  const pointers=new Map();
  const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startView=Number(new URLSearchParams(location.search).get('view')??1);
  let paused=quiet, spinning=false, t=3.25, last=0, transition, ui;
  let preset=0, gesture, tap, resizeNext=false, previous='', sync;
  const actions={pause,orbit,view,zoom,time:()=>t,resize:()=>resizeNext=true};

  function select(i){
    preset=i;
    for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',i===+b.dataset.view);
  }
  function orbit(value=!spinning) {
    spinning=value;
    if(value){transition=null;select(null)}
    $('orbit').setAttribute('aria-pressed',spinning);
  }
  function pause(value=!paused) {
    paused=value;
    ui.pause(paused);
  }
  function cancel(){
    orbit(false);
    transition=null;
    select(null);
  }
  function moveTo(next,immediate=false){
    const end={...state,...next};
    const difference=end.yaw-state.yaw;
    end.yaw=state.yaw+(difference-360*Math.round(difference/360));
    if(immediate||quiet||window.__STILL__){
      Object.assign(state,end);
      transition=null;
    } else {
      transition={from:{...state},end,start:performance.now()};
    }
  }
  function view(i,immediate=false){
    orbit(false);
    if(!views[i])i=0;
    select(i);
    const ratio=innerWidth/innerHeight;
    // In portrait, aim between the bells and the Swiss flag from the
    // same corner. Widen the lens so the eastern ridge is still in view.
    const portrait=[-1.7026,3.7303,-.3695,-91,-4,10.85,1.41,0];
    const [x,y,z,yaw,alt,height,lens,focus]=i===1&&ratio<.87?portrait:views[i];
    const span=lens?height:i?height*Math.max(1,(i===2?1.2:1.04)/ratio):Math.max(height,62/ratio);
    moveTo({x,y,z,yaw,alt,span,lens,focus},immediate);
  }
  function pan(dx,dy){
    const a=state.yaw*deg, e=state.alt*deg;
    const u=dx*state.span/innerHeight,v=dy*state.span/innerHeight;
    state.x=clamp(state.x-u*Math.cos(a)-v*Math.sin(a)*Math.sin(e),-25,25);
    state.z=clamp(state.z+u*Math.sin(a)-v*Math.cos(a)*Math.sin(e),-25,25);
    state.y=clamp(state.y+v*Math.cos(e),-5,17);
  }
  function zoom(factor,x=innerWidth/2,y=innerHeight/2){
    cancel();
    const old=state.span;
    state.span=clamp(old*factor,3.3,Math.max(77,66*innerHeight/innerWidth));
    pan((x-innerWidth/2)*(1-old/state.span),(y-innerHeight/2)*(1-old/state.span));
  }
  function focus(x,y){
    const h=edit.hit(x,y);
    if(!h)return;
    cancel();
    moveTo({x:h.point.x,y:h.point.y,z:h.point.z,span:Math.max(3.3,state.span*.53),focus:0});
  }
  function single(e){
    if(ui.current()==='edit'){edit.place(e.clientX,e.clientY);return}
    const now=performance.now();
    if(tap && now-tap.time<430 && Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<32){
      tap=null;
      focus(e.clientX,e.clientY);
    } else tap={x:e.clientX,y:e.clientY,time:now};
  }
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    if(pointers.size>=2)return;
    if(ui.current()!=='edit')ui.open();
    document.activeElement?.blur();
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===1)gesture={x:e.clientX,y:e.clientY,pan:e.button!==0||e.shiftKey,drag:false};
    else gesture.drag=true;
  };
  canvas.onpointermove=e=>{
    const p=pointers.get(e.pointerId);
    if(!p)return;
    if(!gesture.drag && Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)<4)return;
    gesture.drag=true;
    cancel();
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(pointers.size===2){
      const q=Array.from(pointers.values()).find(item=>item!==p);
      const dist=Math.hypot(p.x-q.x,p.y-q.y);
      const now=Math.hypot(e.clientX-q.x,e.clientY-q.y);
      if(now>5&&dist>5)zoom(dist/now,(p.x+q.x)/2,(p.y+q.y)/2);
      pan(dx*.5,dy*.5);
    }else if(gesture.pan)pan(dx,dy);
    else {
      state.yaw-=dx*240/Math.min(930,innerWidth);
      state.alt=clamp(state.alt+dy*120/Math.max(innerHeight,440),state.lens>.2?-12:3,89);
    }
    p.x=e.clientX; p.y=e.clientY;
  };
  function release(e) {
    if(!pointers.delete(e.pointerId))return;
    if(pointers.size===1){
      const other=pointers.values().next().value;
      gesture={...other,pan:false,drag:false,suppressTap:true};
    } else {
      if(e.type==='pointerup'&&!gesture.drag&&!gesture.pan&&!gesture.suppressTap)single(e);
      else tap=null;
      gesture=null;
    }
  }
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=release;
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY*(e.deltaMode===1?.035:.00125),-.47,.47)),e.clientX,e.clientY);
  },{passive:false});
  window.addEventListener('keydown',e=>{
    const k=e.key.toLowerCase();
    if(k==='escape'){ui.hide(false);return}
    if(e.metaKey||e.ctrlKey){
      if(k==='z'&&ui.current()==='edit'){e.preventDefault();$('undo').click()}
      return;
    }
    if(e.altKey||e.target.tagName==='INPUT')return;
    if(k===' '&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target.id==='time')return;
    if(/^[0-6]$/.test(k)){ui.open();view(+k)}
    else if(k===' '){pause()}
    else if(k==='r')$('orbit').click();
    else if(k==='d'&&!e.repeat)$(g.cfg.sun>.72?'twilight':'daylight').click();
    else if(k==='h')ui.hide();
    else if(k==='?'||k==='/'){ui.hide(false);ui.open('help')}
    else if(k==='p')$('photo').click();
    else if(k==='+'||k==='=')zoom(.86);
    else if(k==='-')zoom(1.16);
    else if(k.startsWith('arrow')){
      cancel();
      state.yaw+=(k==='arrowleft'?-5:k==='arrowright'?5:0);
      state.alt=clamp(state.alt+(k==='arrowup'?4:k==='arrowdown'?-4:0),state.lens>.2?-12:3,89);
    }else return;
    e.preventDefault();
  });
  window.addEventListener('resize',()=>{
    if(preset!==null)view(preset,true);
    resizeNext=true;
  });
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    sync=null;
    tip('正在恢复图形环境…',30000);
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    edit.restore();
    resizeNext=true;
    tip('');
  });
  function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden||gl.isContextLost())return;
    // Limit outstanding GPU work on integrated GPUs and software renderers.
    if(sync){
      if(gl.clientWaitSync(sync,0,0)===gl.TIMEOUT_EXPIRED)return;
      gl.deleteSync(sync);sync=null;
    }
    const dt=clamp((now-last)/1000,0,.24);
    last=now;
    if(!paused)t+=dt;
    if(spinning){
      state.yaw+=dt*9;
      if(state.lens>.6 && state.alt<24)state.alt=Math.min(24,state.alt+dt*9);
    }
    if(transition) {
      const {from,end,start}=transition;
      const u=clamp((now-start)/1450,0,1);
      const f=u*u*(3-2*u);
      for(const key in from)state[key]=from[key]+(end[key]-from[key])*f;
      if(Math.abs(end.lens-from.lens)>.5)state.alt+=Math.sin(Math.PI*f)*13;
      if(u>=1)transition=null;
    }
    const key=[t,...Object.values(state),...Object.values(g.cfg),g.grove.geometry.id].join();
    if(!resizeNext && key===previous)return;
    previous=key;
    if(resizeNext){g.resize();resizeNext=false}
    g.draw(t);
    sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    gl.flush();
  }

  window.garden=Object.assign(g,{view,actions});
  ui=panels(g,actions);
  pause(quiet);
  view(startView,true);
  const recipe=window.__LANTING_ART__;
  if(recipe){
    cancel();
    Object.assign(state,recipe.camera);
    t=recipe.time;
  }
  g.resize();
  g.draw(t);
  $('loading').hidden=true;
  if(!window.__STILL__){
    last=performance.now();
    requestAnimationFrame(frame);

  }
}

try {start()}
catch(err) {
  $('loading').hidden=false;
  $('loading').textContent='无法启动 3D 场景，请使用支持 WebGL 2 的浏览器并开启硬件加速。';
  console.error(err);
}
