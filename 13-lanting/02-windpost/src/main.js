import {engine,views,looks,islandViews,grassViews} from './engine.js';
import {Raycaster} from 'three';

const shapes={
  follow:'M3 7v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z M16 10l6-4v12l-6-4z',
  camera:'M8 6l1.5-2h5L16 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0z',
  tune:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9 M11 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M12 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0 M9.3 9a2.8 2.8 0 1 1 4.4 2.4Q12 12.3 12 14m0 2.7v.3',
  x:'M5 5l14 14M19 5 5 19', plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  home:'M2 11.2 12 3l10 8.2M5 10v10h5v-6h4v6h5V10',
  view:'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
  orbit:'M12 2v9m-4-4 4 4 4-4M5 9C-.8 12 2.4 17 12 17s12.8-5 7-8M12 14l3 3-3 3',
  pause:'M7.5 5h2v14h-2zm7 0h2v14h-2z',play:'M6.5 4.5 19 12 6.5 19.5z',

};
const $=id=>document.getElementById(id);
const openings=Array.from(document.querySelectorAll('[data-open]'));
function icon(el,name){
  const path=shapes[name];
  el.querySelector('svg')?.remove();
  el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>');
  el.setAttribute('aria-label',el.title);
}

const canvas=document.querySelector('canvas');
const hud=document.querySelector('main');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const query=new URLSearchParams(location.search);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function start(){
  const g=window.post=engine(canvas,query.get('style'));
  const {cfg,state}=g;
  if(query.get('roof')==='old')cfg.oldRoof=1;
  const gl=g.renderer.getContext(), ray=new Raycaster();
  const presets=()=>cfg.lantern===2?grassViews:cfg.lantern?islandViews:views;
  const look=id=>[looks.classic,looks.island,looks.prairie][id];
  let preset=0;
  const pointers=new Map();
  let playing=!reduce, orbiting=false, panel='',dirtySize=true;
  let tween,gesture,tap,previous='',sync=null;
  let t=1.34,distance=1.98*t,last=0;
  const startAt=distance;
  let lead=0;

  function toggle(name=''){
    panel=name===panel?'':name;
    document.querySelectorAll('aside').forEach(el=>el.hidden=el.id!==panel);
    openings.forEach(b=>b.setAttribute('aria-expanded',panel===b.dataset.open));
  }
  function show(visible){
    toggle();
    hud.hidden=!visible;
    $('restore').hidden=visible;
  }
  function playback(play=!playing){
    playing=play;
    $('play').title=play?'暂停时间（空格）':'继续行走（空格）';
    icon($('play'),play?'pause':'play');
  }
  function orbit(on=!orbiting){
    orbiting=on;
    if(on){preset=-1;tween=null}
    $('orbit').setAttribute('aria-pressed',on);
  }
  function cancel(){preset=-1;lead=0;orbit(false);tween=null}
  function to(goal,immediate=false){
    cancel();
    goal.yaw-=360*Math.round((goal.yaw-state.yaw)/360);
    if(immediate||reduce)Object.assign(state,goal);
    else tween={start:performance.now(),from:{...state},goal};
  }
  function pinCamera(pin){
    cfg.anchor=pin?distance:-1;
    const button=$('follow');
    button.title=pin?'恢复跟拍（F）':'把相机固定在这里（F）';
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',!pin);
    button.querySelector('span').textContent=pin?'定机':'跟拍';
  }
  function view(i,now=false){
    if(!presets()[i])i=0;
    let [x,y,z,yaw,alt,dist]=presets()[i];
    if(cfg.lantern===2&&i===5)x=clamp(12*innerWidth/innerHeight-7,3,9.3);
    pinCamera(cfg.lantern===2&&i===5);
    to({x,y,z,yaw,alt,dist},now);
    preset=i;
    toggle();
  }
  function download(){
    g.draw(t,distance);
    const link=document.createElement('a');
    link.download='Windpost-'+Date.now()+'.png';
    link.href=canvas.toDataURL('image/png');
    link.click();
  }
  for(const b of document.querySelectorAll('[data-icon]'))icon(b,b.dataset.icon);
  for(const b of openings){
    b.setAttribute('aria-controls',b.dataset.open);
    b.onclick=()=>toggle(b.dataset.open);
  }
  for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>toggle();
  for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>view(+b.dataset.view);
  $('play').onclick=()=>playback();
  $('home').onclick=()=>view(0);
  $('orbit').onclick=()=>orbit();
  $('follow').onclick=()=>{
    cancel();pinCamera(cfg.anchor<0);
  };
  $('in').onclick=()=>zoom(.84);
  $('out').onclick=()=>zoom(1.19);
  $('photo').onclick=download;
  $('hide').onclick=()=>show(false);
  $('restore').onclick=()=>show(true);
  const sliders=[];
  for(const [key,title,min,max] of [
    ['sun','天光',0,1],['speed','步速',0,1.8],['wind','风力',0,1.7],
    ['aperture','景深',0,1.55],['ink','描边',0,1.6],['density','精细度',.5,1.55]
  ]){
    const label=document.createElement('label');
    label.innerHTML='<span>'+title+'</span><input type="range" id="'+key+'" min="'+min+'" max="'+max+'" step=".01" aria-label="'+title+'"><output></output>';
    const input=label.querySelector('input');
    const update=()=>{
      input.value=cfg[key];
      label.querySelector('output').value=key==='speed'?(cfg[key].toFixed(2)+'×'):Math.round(100*cfg[key])+'%';
    };
    input.oninput=()=>{
      cfg[key]=+input.value;
      if(key==='density')dirtySize=true;
      update();
    };
    sliders.push(update);update();
    $('sliders').append(label);
  }
  function modeUI(){
    const small=!!cfg.lantern;
    document.body.classList.toggle('lantern',small);
    $('follow').hidden=cfg.lantern!==2;
    $('roof').hidden=!small;
    $('roof').textContent=cfg.oldRoof?'恢复瓦楼 · V':'对照旧建筑 · V';
    $('roof').setAttribute('aria-pressed',!!cfg.oldRoof);
    const title=small?'网点':'描边';
    $('ink').previousSibling.textContent=title;
    $('ink').setAttribute('aria-label',title);
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mode===cfg.lantern));
    document.querySelectorAll('[data-view]').forEach((b,i)=>{
      b.lastChild.nodeValue=' '+(cfg.lantern===2?['迎风','高原','足迹','钟楼','背影','定机']:small?['全岛','行驿','足迹','钟楼','背影','溪岸']:['迎风','高原','足迹','钟楼','背影'])[i];
      b.hidden=i>4&&!small;
    });
    document.querySelector('.choices').style.gridTemplateColumns=small?'repeat(3,1fr)':'';
    document.querySelector('[data-dusk]').dataset.sun=small?.51:.24;
    sliders.forEach(f=>f());dirtySize=true;
  }
  function style(next){
    if(next===cfg.lantern)return;
    const before=look(cfg.lantern);
    const after=look(next);
    for(const key of Object.keys(before))if(cfg[key]===before[key])cfg[key]=after[key];
    pinCamera(false);
    if(preset>=0)view(preset,true);
    else {
      cancel();
      if(next===1)state.alt=Math.max(3,state.alt);
      state.dist=Math.min(next===2?95:next===1?86:58,state.dist);
    }
    toggle();
    modeUI();
  }
  $('roof').onclick=()=>{
    cfg.oldRoof=1-cfg.oldRoof;
    modeUI();toggle();
  };
  for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>style(+b.dataset.mode);
  modeUI();
  $('reset').onclick=()=>{
    Object.assign(cfg,{speed:1,wind:1,density:1,oldRoof:0},look(cfg.lantern));
    modeUI();
  };
  for(const b of document.querySelectorAll('[data-sun]'))b.onclick=()=>{
    cfg.sun=+b.dataset.sun;sliders[0]();
  };
  if(query.get('light')==='night')cfg.sun=.01;
  if(query.get('light')==='dusk')cfg.sun=cfg.lantern?.51:.24;
  sliders[0]();

  // Screen-plane panning. Use the actual frustum width when in portrait.
  function pan(dx,dy){
    const yaw=state.yaw*Math.PI/180,e=state.alt*Math.PI/180;
    const open=cfg.lantern===2;
    const scale=2*Math.tan((open?32:37)*Math.PI/360)*state.dist*
      Math.max(1,(open?.83:cfg.lantern?1.12:.735)*innerHeight/innerWidth)/innerHeight;
    state.x=clamp(state.x-scale*(dx*Math.cos(yaw)+dy*Math.sin(yaw)*Math.sin(e)),-10,10);
    state.z=clamp(state.z+scale*(dx*Math.sin(yaw)-dy*Math.cos(yaw)*Math.sin(e)),-13,13);
    state.y=clamp(state.y+scale*dy*Math.cos(e),.85,19);
  }
  function zoom(factor,x=innerWidth/2,y=innerHeight/2){
    cancel();
    const old=state.dist;
    state.dist=clamp(old*factor,4,cfg.lantern===2?95:cfg.lantern?86:58);
    pan((x-innerWidth/2)*(1-old/state.dist),(y-innerHeight/2)*(1-old/state.dist));
  }
  function focus(x,y){
    g.updateCamera();
    ray.setFromCamera({x:x*2/innerWidth-1,y:1-y*2/innerHeight},g.camera);
    const hit=ray.intersectObjects(g.rig,true)[0];
    if(!hit)return;
    if(cfg.anchor>=0){pinCamera(false);g.updateCamera()}
    const p=hit.point.sub(g.offset);
    to({...state,x:p.x,y:p.y,z:p.z,dist:Math.max(4,state.dist*.45)});
  }
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    if(pointers.size>=2)return;
    toggle();
    document.activeElement?.blur();
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===1)gesture={x:e.clientX,y:e.clientY,pan:e.button!==0||e.shiftKey};
    else gesture.drag=true;
  };
  canvas.onpointermove=e=>{
    const p=pointers.get(e.pointerId);
    if(!p)return;
    const x=e.clientX,y=e.clientY;
    if(!gesture.drag&&Math.hypot(x-gesture.x,y-gesture.y)<4)return;
    gesture.drag=true;
    cancel();
    const dx=x-p.x,dy=y-p.y;
    if(pointers.size===2){
      const q=Array.from(pointers.values()).find(v=>v!==p);
      const d=Math.hypot(p.x-q.x,p.y-q.y),next=Math.hypot(x-q.x,y-q.y);
      if(d>5&&next>5)zoom(d/next,(p.x+q.x)/2,(p.y+q.y)/2);
      pan(dx*.5,dy*.5);
    }else if(gesture.pan)pan(dx,dy);
    else {
      state.yaw-=dx*238/Math.min(innerWidth,940);
      state.alt=clamp(state.alt+dy*107/Math.max(innerHeight,446),cfg.lantern===1?3:-22,88);
    }
    p.x=x;p.y=y;
  };
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
    if(!pointers.delete(e.pointerId))return;
    if(pointers.size===1){
      gesture={...pointers.values().next().value,suppress:true};
    }else{
      if(e.type==='pointerup'&&!gesture.drag&&!gesture.pan&&!gesture.suppress){
        const now=performance.now();
        if(tap&&now-tap.time<410&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<28){
          tap=null;focus(e.clientX,e.clientY);
        }else tap={x:e.clientX,y:e.clientY,time:now};
      }else tap=null;
      gesture=null;
    }
  };
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY*(e.deltaMode===1?.038:.0013),-.35,.35)),e.clientX,e.clientY);
  },{passive:false});
  addEventListener('resize',()=>{
    dirtySize=true;
    if(preset===5&&cfg.lantern===2){
      const x=clamp(12*innerWidth/innerHeight-7,3,9.3);
      if(tween)tween.goal.x=x;
      else state.x=x;
    }
  });
  addEventListener('keydown',e=>{
    const k=e.key.toLowerCase();
    if(k==='escape'){show(true);return}
    if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;
    if(k===' ' && e.target.id==='play')return;
    if(/^[1-6]$/.test(k)&&presets()[+k-1])view(+k-1);
    else if(k==='b')style((cfg.lantern+2)%3);
    else if(k==='f'&&cfg.lantern===2)$('follow').click();
    else if(k==='v'&&cfg.lantern)$('roof').click();
    else if(k==='0')view(0);
    else if(k==='h')show(hud.hidden);
    else if(k==='p')download();
    else if(k===' ')playback();
    else if(k==='r')orbit();
    else if(k==='='||k==='+')zoom(.865);
    else if(k==='-')zoom(1.16);
    else if(k==='?'||k==='/'){show(true);toggle('help')}
    else if(k.startsWith('arrow')){
      cancel();
      state.yaw+=k==='arrowleft'?-5:k==='arrowright'?5:0;
      state.alt=clamp(state.alt+(k==='arrowup'?4:k==='arrowdown'?-4:0),cfg.lantern===1?3:-22,88);
    }else return;
    e.preventDefault();
  });
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();sync=null});
  canvas.addEventListener('webglcontextrestored',()=>dirtySize=true);

  function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden||gl.isContextLost())return;
    if(sync){
      if(gl.clientWaitSync(sync,0,0)===gl.TIMEOUT_EXPIRED)return;
      gl.deleteSync(sync);sync=null;
    }
    const dt=clamp((now-last)/1000,0,.17);
    last=now;
    if(playing){t+=dt;distance+=dt*1.98*cfg.speed}
    // Start at rest by the post and gradually match the walker's speed.
    // Moving the camera by hand immediately takes over the framing.
    if(lead&&preset===0){
      const k=Math.max(0,1-(distance-startAt)/(2*lead));
      state.x=grassViews[0][0]+lead*k*k;
      if(!k)lead=0;
    }
    if(orbiting)state.yaw+=dt*9.5;
    if(tween){
      const {start,goal,from}=tween;
      const u=clamp((now-start)/720,0,1);
      for(const k in from)state[k]=from[k]+(goal[k]-from[k])*u*u*(3-2*u);
      if(u===1)tween=null;
    }
    const stamp=[t,...Object.values(state),...Object.values(cfg)].join();
    if(!dirtySize&&stamp===previous)return;
    previous=stamp;
    if(dirtySize){g.resize();dirtySize=false}
    g.draw(t,distance);
    sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    gl.flush();
  }
  g.position=()=>({t,distance,playing,orbiting});
  g.view=view;g.style=style;g.pinCamera=pinCamera;
  view(+query.get('view')-1,true);
  if(preset===0&&cfg.lantern===2&&!reduce&&!query.has('view')){
    lead=clamp((innerWidth/innerHeight-.78)*10,0,5);
    state.x+=lead;
  }
  orbit(false);playback(playing);
  g.resize();dirtySize=false;
  g.draw(t,distance);
  $('loading').hidden=true;
  show(true);
  last=performance.now();
  if(!window.__STILL__)requestAnimationFrame(frame);
}
try {start()}catch(error){
  $('loading').textContent='无法载入场景，请开启硬件加速，并使用支持 WebGL 2 的浏览器。';
  console.error(error);
}
