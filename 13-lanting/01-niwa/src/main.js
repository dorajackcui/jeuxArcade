import {engine} from './engine.js';
import {editor} from './editor.js';
import {panels,tip} from './panels.js';

const $=id=>document.getElementById(id);
const canvas=document.querySelector('canvas');
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
const deg=Math.PI/180;
const views=[
  // pivot (x,y,z), azimuth, elevation, frustum height
  [0,3.12,0,40,27,37.5],
  [-.51,4.73,.22,39,25,20.6],
  [3.18,3.58,.56,73,25,18.8],
  [6.04,1.28,.14,36,27,18.85],
  [4.55,1.69,6.96,49,26,16.35]
];

function start() {
  const g=engine(canvas);
  const state=g.cameraState;
  const edit=editor(g,tip);
  const gl=g.renderer.getContext();
  const pointers=new Map();
  const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startView=Number(new URLSearchParams(location.search).get('view'));
  let paused=quiet, spinning=false, t=2.08, last=0, transition, ui;
  let preset=0, gesture, tap, resizeNext=false, previous='', sync;
  const actions={pause,orbit,view,zoom,time:()=>t,resize:()=>resizeNext=true};

  function orbit(value=!spinning) {
    spinning=value;
    if(value){transition=null;preset=null}
    $('orbit').setAttribute('aria-pressed',spinning);
  }
  function pause(value=!paused) {
    paused=value;
    ui.pause(paused);
  }
  function cancel(){
    orbit(false);
    transition=null;
    preset=null;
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
    preset=i;
    const [x,y,z,yaw,alt,height]=views[i];
    const ratio=innerWidth/innerHeight;
    const span=i?height*clamp(.5625/ratio,.91,1.26):Math.max(height,36.2/ratio);
    moveTo({x,y,z,yaw,alt,span,focus:0},immediate);
  }
  function pan(dx,dy){
    const a=state.yaw*deg, e=state.alt*deg;
    const u=dx*state.span/innerHeight,v=dy*state.span/innerHeight;
    state.x=clamp(state.x-u*Math.cos(a)-v*Math.sin(a)*Math.sin(e),-18,18);
    state.z=clamp(state.z+u*Math.sin(a)-v*Math.cos(a)*Math.sin(e),-18,18);
    state.y=clamp(state.y+v*Math.cos(e),-5,17);
  }
  function zoom(factor,x=innerWidth/2,y=innerHeight/2){
    cancel();
    const old=state.span;
    state.span=clamp(old*factor,3.3,Math.max(61,48*innerHeight/innerWidth));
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
      state.alt=clamp(state.alt+dy*120/Math.max(innerHeight,440),3,89);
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
    if(/^[0-4]$/.test(k)){ui.open();view(+k)}
    else if(k===' '){pause()}
    else if(k==='r')$('orbit').click();
    else if(k==='h')ui.hide();
    else if(k==='?'||k==='/'){ui.hide(false);ui.open('help')}
    else if(k==='p')$('photo').click();
    else if(k==='+'||k==='=')zoom(.86);
    else if(k==='-')zoom(1.16);
    else if(k.startsWith('arrow')){
      cancel();
      state.yaw+=(k==='arrowleft'?-5:k==='arrowright'?5:0);
      state.alt=clamp(state.alt+(k==='arrowup'?4:k==='arrowdown'?-4:0),3,89);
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
    if(spinning)state.yaw+=dt*9;
    if(transition) {
      const {from,end,start}=transition;
      const u=clamp((now-start)/650,0,1);
      const f=u*u*(3-2*u);
      for(const key in from)state[key]=from[key]+(end[key]-from[key])*f;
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

  window.garden={...g,view,actions};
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
    tip(matchMedia('(pointer:coarse)').matches?'单指环绕 · 双指缩放及平移 · 双击对焦':'拖动环绕 · 滚轮缩放 · 右键平移 · 双击对焦',4600);
  }
}

try {start()}
catch(err) {
  $('loading').hidden=false;
  $('loading').textContent='无法启动 3D 场景，请使用支持 WebGL 2 的浏览器并开启硬件加速。';
  console.error(err);
}
