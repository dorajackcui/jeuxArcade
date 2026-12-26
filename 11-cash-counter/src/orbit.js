import {transport} from './paper.js';
// Same orthographic camera as the Blender turntable. Work in fractions of
// the original photo so the display and buttons also scale on resize.
export const HOME=-10;
const LIMIT=16;
const rad=Math.PI/180, sa=Math.sin(23*rad), ca=Math.cos(23*rad);
const scale=9.715076722212816;
const clamp=n=>Math.max(-LIMIT,Math.min(LIMIT,n));

export function project(yaw){
  const s=Math.sin(yaw*rad),c=Math.cos(yaw*rad);
  function point(x,y,z){
    return {
      x:.5+(x*c+(y+.39)*s)/scale,
      y:.5+1.12*(2.354-sa*(-x*s+y*c)-ca*z)/scale
    };
  }
  const panel=(x,v,d)=>point(x,-1.218+sa*v-ca*d,3.686+ca*v+sa*d);
  const tilt=Math.atan2(sa*s,c);
  return {
    point,glass:panel(-5.591/2,1.538/2,.6115),
    matrix:[c,s*sa,-s*sa,ca*ca+c*sa*sa],
    press:panel(3.483,.438,.69),rewind:panel(3.483,-.434,.69),
    speed:panel(-3.483,.438,.69),skip:panel(-3.483,-.434,.69),
    shadow:point(0,-2.08,.16),
    tray:{...point(0,-2.098,1.065),tilt}
  };
}

// The quick sheet skips HOME, which has its own high-resolution render.
export function tile(yaw,quick){
  const i=yaw+LIMIT-(yaw>HOME?1:0);
  return quick
    ? {x:i%8*392,y:Math.floor(i/8)*350,w:392,h:350}
    : {x:0,y:0,w:840,h:750};
}

export function controls(el,change){
  let drag=null,tap=null;
  let yaw=HOME;
  function select(value,settled){
    yaw=clamp(Math.round(value));
    el.setAttribute('aria-valuenow',yaw);
    el.setAttribute('aria-valuetext',yaw===0?'正面':(yaw<0?'左侧':'右侧')+Math.abs(yaw)+' 度');
    change(yaw,settled);
  }
  el.addEventListener('pointerdown',e=>{
    if(drag||!e.isPrimary||e.button!==0)return;
    el.setPointerCapture(e.pointerId);
    const width=el.getBoundingClientRect().width;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:yaw,moved:false,
          pixels:Math.max(4,Math.min(10,width/52))};
    el.classList.add('holding');
  });
  function move(e){
    if(!drag||drag.id!==e.pointerId)return;
    const delta=e.clientX-drag.x;
    if(!drag.moved&&Math.abs(delta)<4)return;
    drag.moved=true;
    const value=drag.start-delta/drag.pixels;
    // Release the end stop immediately when the pointer reverses.
    if(Math.abs(value)>LIMIT){
      drag.x=e.clientX;drag.start=clamp(value);
    }
    if(yaw!==Math.round(clamp(value)))select(value,false);
  }
  el.addEventListener('pointermove',move);
  function release(e){
    if(!drag||drag.id!==e.pointerId)return;
    if(e.type==='pointerup')move(e);
    const touched=e.pointerType==='touch'&&e.type==='pointerup'&&!drag.moved&&
      Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10;
    const twice=touched&&tap&&e.timeStamp-tap.timeStamp<330&&
      Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)<26;
    tap=touched&&!twice?e:null;
    drag=null;
    el.classList.remove('holding');
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    select(twice?HOME:yaw,true);
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,release);
  el.addEventListener('dblclick',()=>select(HOME,true));
  el.addEventListener('keydown',e=>{
    const keys={ArrowLeft:yaw-1,ArrowDown:yaw-1,ArrowRight:yaw+1,ArrowUp:yaw+1,
                Home:-LIMIT,End:LIMIT,Enter:HOME};
    if(!Object.hasOwn(keys,e.key))return;
    e.preventDefault();
    select(keys[e.key],!e.key.startsWith('Arrow'));
  });
  el.addEventListener('keyup',e=>{
    if(e.key.startsWith('Arrow'))select(yaw,true);
  });
}

const $=id=>document.getElementById(id);
function place(el,p){
  el.style.left=p.x*100+'%';el.style.top=p.y*100+'%';
}

function loadImage(name,priority='auto'){
  const img=new Image();
  img.fetchPriority=priority;
  return new Promise((resolve,reject)=>{
    img.onload=()=>resolve(img);
    img.onerror=reject;
    img.src='./assets/'+name+'.webp';
  }).then(async img=>{await img.decode?.();return img;});
}

export function turntable(machine,gym,motion){
  const turn=$('turn'),photo=$('counterPhoto'),surface=$('turnView'),film=$('counterFilm');
  const view=surface.getContext('2d');
  const cache=new Map();
  let quick,requested=HOME,current=HOME,source;
  let raf=0,later,inProgress=false,queued;
  const paper=transport($('paperStack'),film,project(HOME).point,motion);
  loadImage('note','high').then(paper.texture).catch(()=>{});

  function paint(){
    raf=0;
    const home=requested===HOME;
    const img=home?null:cache.get(requested)||quick;
    if((!home&&!img)||(current===requested&&img===source))return;
    current=requested;source=img;
    photo.hidden=!home;surface.hidden=home;
    if(!home){
      const {x,y,w,h}=tile(current,img===quick);
      if(surface.width!==w){surface.width=w;surface.height=h;}
      else view.clearRect(0,0,w,h);
      view.drawImage(img,x,y,w,h,0,0,w,h);
    }
    const p=project(current);
    place($('led'),p.glass);
    machine.style.setProperty('--face','matrix('+p.matrix.join(',')+',0,0)');
    place($('press'),p.press);place($('rewind'),p.rewind);
    place($('countSpeed'),p.speed);place($('skipCount'),p.skip);
    machine.style.setProperty('--tilt',p.tray.tilt+'rad');
    machine.style.setProperty('--shadow-x',p.shadow.x*100+'%');
    gym.aim(p.tray);
    paper.camera(p.point);
  }
  function schedule(){
    if(!raf)raf=requestAnimationFrame(paint);
  }

  // A fast sweep needs one compact atlas, not 32 parallel downloads.
  // Upgrade only the settled angle, discarding obsolete requests in the queue.
  async function refine(){
    if(inProgress||queued==null||cache.has(queued))return;
    const yaw=queued;
    queued=null;inProgress=true;
    try{
      const img=await loadImage('turn'+yaw);
      cache.set(yaw,img);
      if(cache.size>3)cache.delete(cache.keys().next().value);
      if(requested===yaw)schedule();
    }catch{/* Keep the aligned quick view if the detail image is unavailable. */}
    finally{inProgress=false;refine();}
  }
  controls(turn,(yaw,settled)=>{
    $('turnHint').hidden=true;
    requested=yaw;
    schedule();
    clearTimeout(later);
    queued=null;
    if(yaw===HOME||cache.has(yaw))return;
    const upgrade=()=>{queued=yaw;refine();};
    if(settled)upgrade();
    else later=setTimeout(upgrade,quick?180:70);
  });
  loadImage('orbit','low').then(img=>{
    quick=img;
    if(requested!==HOME)schedule();
  }).catch(()=>{});
  motion.addEventListener?.('change',()=>paper.feed(-1));
  return paper;
}
