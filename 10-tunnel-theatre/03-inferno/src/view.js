import {tour,duration,atCircle,openingSeconds} from './tour.js';
import {cinema} from '../../theatre.js';
import {names,notes,cantos,numerals} from './circles.js';
import {studio,clamp,ease} from './studio.js';
import {orchestra} from './score.js';
import {spark,printPlate,random,dot} from './ink.js';

const $=sel=>document.querySelector(sel);
const dialog=$('dialog'),canvas=$('#book'),rail=$('#rail');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const controls=cinema();
const score=orchestra();
function texture(){
  const tile=printPlate(()=>{
    for(let j=0;j<58;j++)dot(random()*536,random()*536,random()*2.3,'#fd9e4880');
    for(let j=0;j<9;j++)spark(random()*536,random()*536,4+random()*7,'#ffb866bb');
  },1,536,536);
  const grain=document.createElement('canvas');
  grain.width=grain.height=220;
  const ctx=grain.getContext('2d'),pix=ctx.createImageData(220,220);
  for(let j=0;j<pix.data.length;j+=4){
    const v=Math.floor(random()*256);pix.data.set([v,v,v,255],j);
  }
  ctx.putImageData(pix,0,0);
  for(const [name,map] of [['grain',grain],['stars',tile]])
    document.body.style.setProperty('--'+name,'url('+map.toDataURL()+')');
}
function flag(el,b,name){
  el.setAttribute('aria-pressed',b);
  if(name){el.title=name;el.setAttribute('aria-label',name);}
}
function start(){
  const scene=studio(canvas);
  texture();
  const modes=[...document.querySelectorAll('[data-view]')];
  let mode='read',playing=false,moving=!reduce.matches,sound=false;
  let time=.25,at=0,last=0,frame=0,timer=0,stop=0,stamp=0;
  let resumeFrom=null,shown='';
  function highlight(name){
    if(shown===name)return;
    shown=name;
    for(const b of modes)flag(b,b.dataset.view===name);
  }
  const state={p:1,yaw:0,tilt:.05,overview:0,abyss:0,fold:1,zoom:1,close:0};
  const target={...state};
  function request(){
    clearTimeout(timer);
    if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function mark(n){
    if(n===stop)return;
    score.setCircle(n);
    if(stop)score.bell();
    stop=n;
    [...rail.children].forEach((b,i)=>flag(b,i+1===stop));
    $('#chapter em').textContent=numerals[n];
    $('#chapter strong').textContent=names[n];
    $('#up').disabled=n===1;$('#down').disabled=n===9;
    $('.story h2').textContent=numerals[n]+' · '+names[n]+'  —  Canto'+(cantos[n].includes('–')?'s ':' ')+cantos[n];
    $('.story p').textContent=notes[n];
    $('#sky').style.filter=n===9?'hue-rotate(197deg)':n===8?'hue-rotate(-21deg)':'';
  }
  function tick(now){
    frame=0;
    const dt=clamp((now-last)/1000,0,.133);
    if(moving&&last)time+=dt;
    last=now;
    if(playing){
      const diving=mode==='well';
      const end=diving?32.9:duration;
      at=Math.min(at+dt,end);
      if(diving)target.p=1+clamp((at-1.2)/3.8,0,8);
      else{
        Object.assign(target,tour(at));
        highlight(target.abyss>.5?'well':target.overview>.5?'tower':'read');
      }
      // Camera keys are already eased. Pausing holds the exact frame.
      Object.assign(state,target);
      if(at>=end)play(false);
    }
    let changing=false;
    for(const k of Object.keys(target)){
      const diff=target[k]-state[k];
      if(Math.abs(diff)<.0003||reduce.matches){state[k]=target[k];continue}
      const inertia=(k==='overview'||k==='abyss')?.215:.132;
      state[k]+=diff*(1-Math.exp(-Math.max(.008,dt)/inertia));
      changing=true;
    }
    mark(clamp(Math.round(state.p),1,9));
    scene.render(state,time);
    if(playing||changing)request();
    else if(moving)timer=setTimeout(request,Math.max(2,1000/12-(performance.now()-now)-6));
  }
  function view(name){
    if(playing)play(false);
    resumeFrom=null;
    mode=name;
    const whole=name==='tower',shaft=name==='well';
    highlight(name);
    $('#binding').hidden=!whole;$('#stop').hidden=whole;
    Object.assign(target,{overview:+whole,abyss:+shaft,tilt:.05,yaw:0,zoom:1,close:0});
    if(shaft)target.p=1;
    request();
  }
  function play(b,dive=false){
    if(b){
      if(resumeFrom!==null)at=resumeFrom;
      else if(mode==='well'&&(dive||(target.p>1.001&&target.p<8.98))){
        at=target.p===1?0:1.2+(target.p-1)*3.8;
      }else{
        const fromStart=mode==='tower'||target.p<=1.001||target.p>8.98;
        view('read');
        at=fromStart?(reduce.matches?openingSeconds:0):atCircle(target.p);
        target.fold=1;$('#fold').value=100;$('output').textContent='100%';
      }
      last=performance.now();
    }else resumeFrom=at>=(mode==='well'?32.9:duration)?null:at;
    playing=b;
    controls(b);
    flag($('#play'),playing);
    $('#play span').textContent=b?'Pause':'Descend';
    request();
  }
  function seek(p){
    if(playing)play(false);
    if(mode==='tower'||(mode==='read'&&resumeFrom!==null&&at<openingSeconds))view('read');
    resumeFrom=null;
    target.p=clamp(p,1,9);
    request();
  }
  function jump(dir){
    seek(dir<0?Math.ceil(target.p-.035)-1:Math.floor(target.p+.035)+1);
  }
  function info(){
    if(playing)play(false);
    dialog.showModal();
  }
  for(let i=1;i<=9;i++){
    let b=document.createElement('button');
    b.textContent=numerals[i];b.dataset.name=names[i];
    b.setAttribute('aria-label','Circle '+i+' · '+names[i]);
    b.onclick=()=>seek(i);rail.append(b);
  }
  modes.forEach(b=>b.onclick=()=>view(b.dataset.view));
  $('#up').onclick=()=>jump(-1);$('#down').onclick=()=>jump(1);
  $('#notes').onclick=$('#chapter').onclick=info;
  $('#play').onclick=()=>play(!playing);
  $('#dive').onclick=()=>{dialog.close();view('well');play(true,true);};
  function motion(v){
    moving=v;
    flag($('#motion'),v,v?'Freeze cast':'Animate cast');
    request();
  }
  $('#motion').onclick=()=>motion(!moving);
  reduce.addEventListener('change',()=>motion(!reduce.matches));
  $('#sound').onclick=()=>{
    sound=!sound;score.enable(sound);
    flag($('#sound'),sound,sound?'Mute sound':'Turn sound on');
  };
  $('#fold').oninput=e=>{
    target.fold=e.target.value/100;
    $('output').textContent=e.target.value+'%';request();
  };
  canvas.onwheel=e=>{
    e.preventDefault();
    if(playing&&e.ctrlKey)play(false);
    if(mode==='tower'||e.ctrlKey){
      target.zoom=clamp(target.zoom*Math.exp(-.002*e.deltaY),.65,2.2);
    }else seek(target.p+clamp(e.deltaY*(e.deltaMode===1?.052:.0028),-.65,.65));
    request();
  };
  let drag=null;
  canvas.onpointerdown=e=>{
    if(e.button||!e.isPrimary)return;
    drag={x:e.clientX,y:e.clientY,dist:0};canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(drag.dist+Math.abs(dx)+Math.abs(dy)<5)return;
    drag.dist+=Math.abs(dx)+Math.abs(dy);
    if(playing)play(false);
    if(resumeFrom!==null&&at<openingSeconds&&mode==='read')view(shown);
    target.yaw-=dx*4/canvas.clientWidth;
    if(mode==='tower')target.tilt=clamp(target.tilt+dy*3/canvas.clientHeight,-.48,1.27);
    else seek(target.p-dy*2.5/canvas.clientHeight);
    drag.x=e.clientX;drag.y=e.clientY;request();
  };
  canvas.onpointerup=e=>{
    if(!drag||!e.isPrimary)return;
    if(drag.dist<6){
      if(mode==='tower'){
        const n=scene.pick(e.clientX,e.clientY);if(n)seek(n);
      }else if(e.timeStamp-stamp<315){
        view(mode);seek(1);
      }else if(playing||resumeFrom!==null||target.p>=8.98)play(!playing);
      else{
        const n=scene.pick(e.clientX,e.clientY);
        if(n&&n!==stop&&mode!=='well')seek(n);
      }
      stamp=e.timeStamp;
    }
    drag=null;
  };
  canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
  document.addEventListener('keydown',e=>{
    if(dialog.open||e.altKey||e.metaKey||e.ctrlKey)return;
    if(e.target.id==='fold'&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    if(playing&&['ArrowLeft','ArrowRight','+','=','-'].includes(e.key))play(false);
    switch(e.key){
      case 'ArrowDown':case 'PageDown':jump(1);break;
      case 'ArrowUp':case 'PageUp':jump(-1);break;
      case 'ArrowLeft':target.yaw+=.16;break;
      case 'ArrowRight':target.yaw-=.16;break;
      case 'Home':view('read');seek(1);break;
      case 'End':seek(9);break;
      case ' ':play(!playing);break;
      case 'Escape':view('read');break;
      case '=':case '+':target.zoom=clamp(target.zoom*1.14,.65,2.2);break;
      case '-':target.zoom=clamp(target.zoom/1.14,.65,2.2);break;
      default:return;
    }
    e.preventDefault();request();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      if(playing)play(false);
      cancelAnimationFrame(frame);frame=0;clearTimeout(timer);last=0;
    }else request();
  });
  window.addEventListener('resize',()=>{scene.resize();request()});
  canvas.addEventListener('webglcontextrestored',request);
  $('#loading').hidden=true;
  motion(moving);
  function route(){
    const hash=location.hash.slice(1);
    view(hash==='tower'?'tower':(hash==='abyss'||hash==='dive')?'well':'read');
    if(/^circle-[1-9]$/.test(hash))seek(+hash.at(-1));
    if(hash==='descend'||hash==='dive'){target.p=1;play(true,hash==='dive');}
  }
  window.onhashchange=route;route();
  Object.assign(state,target);

  // The same coordinate system is used in the interactive theatre and prints.
  window.theatre={scene,state,target,view,seek,play,motion};
}
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
dialog.onclick=e=>{
  const {left,right,top,bottom}=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom))dialog.close();
};
try{start()}catch(e){
  console.error(e);
  $('#paper').hidden=false;
  for(const el of [$('#book'),$('#loading'),$('footer'),$('.options')])el.hidden=true;
}
