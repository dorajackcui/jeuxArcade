'use strict';

const element=id=>document.getElementById(id);
const canvas=element('world'), play=trailPhysics(), hero=play.p, route=pathLayout;
const keys=new Set(),stick={x:0,y:0}, pad=element('pad'),leap=element('leap');
let running=false, changing=false, clock=0, heading=.46, facing=.46, steps=0;
let found=false, foundAt=0, moved=false, entrance='', jumpPose=0, squash=0;
let sounds=true, audio, padID=null;
const touchMode=()=>document.body.classList.add('touch');
if(matchMedia('(pointer:coarse)').matches) touchMode();

// Short, gently pitched cues. No network requests or audio before user input.
function readySound(){
  if(!sounds || !window.AudioContext)return;
  if(!audio) audio=new AudioContext();
  if(audio.state==='suspended')audio.resume();
}
function note(hz,end,duration,gain=.052,delay=0,type='sine'){
  if(!sounds || !audio)return;
  const voice=audio.createOscillator(), level=audio.createGain(), t=audio.currentTime+delay;
  voice.type=type;
  voice.frequency.setValueAtTime(hz,t);voice.frequency.exponentialRampToValueAtTime(end,t+duration);
  level.gain.setValueAtTime(0,t);level.gain.linearRampToValueAtTime(gain,t+.012);
  level.gain.exponentialRampToValueAtTime(.0001,t+duration);
  voice.connect(level);level.connect(audio.destination);voice.start(t);voice.stop(t+duration+.01);
}
function soundToggle(){
  sounds=!sounds;
  element('audio').setAttribute('aria-pressed',String(sounds));
  if(sounds){readySound();note(740,988,.21);}
  else audio?.suspend();
}
element('audio').onclick=soundToggle;
function jump(){
  if(running && !changing && !play.wet){play.jump();moved=true;}
}
function clearInput(){
  keys.clear();
  stick.x=stick.y=0;padID=null;
  pad.firstElementChild.style.transform='';
  leap.classList.remove('down');
}
function startInput(reset){
  element('home').onclick=reset;
  window.addEventListener('keydown',e=>{
    if(e.altKey || e.ctrlKey || e.metaKey)return;
    if(!['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyM','KeyR'].includes(e.code))return;
    if(e.code==='Space' && e.target.matches?.('button:focus-visible'))return;
    e.preventDefault();
    if(e.repeat)return;
    readySound();
    keys.add(e.code);
    if(e.code==='Space')jump();
    if(e.code==='KeyM')soundToggle();
    if(e.code==='KeyR')reset();
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',clearInput);
  document.addEventListener('visibilitychange',clearInput);
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch')touchMode();
    readySound();
  },{capture:true});
  function moveStick(e){
    if(e.pointerId!==padID)return;
    const box=pad.getBoundingClientRect(), x=e.clientX-box.left-box.width/2,z=e.clientY-box.top-box.height/2;
    const length=hypot(x,z), radius=box.width*.303, divisor=max(length,radius);
    stick.x=length<6?0:x/divisor;stick.y=length<6?0:z/divisor;
    if(abs(stick.x)<.13)stick.x=0;
    if(abs(stick.y)<.13)stick.y=0;
    pad.firstElementChild.style.transform='translate('+x*radius/divisor+'px,'+z*radius/divisor+'px)';
  }
  pad.onpointerdown=e=>{
    if(padID!==null)return;
    padID=e.pointerId;pad.setPointerCapture(padID);moveStick(e);
  };
  pad.onpointermove=moveStick;
  pad.onlostpointercapture=e=>{
    if(e.pointerId!==padID)return;
    padID=null;stick.x=stick.y=0;pad.firstElementChild.style.transform='';
  };
  leap.onpointerdown=e=>{
    leap.setPointerCapture(e.pointerId);leap.classList.add('down');jump();
  };
  leap.onlostpointercapture=()=>leap.classList.remove('down');
}
function trailView(renderer){
  const focus=vec(),desired=vec(),dir=vec(), yaw=35*PI/180;
  let span,width,aspect;
  function resize(){
    // Very wide displays are letterboxed to the width of the finished set.
    aspect=canvas.clientWidth/canvas.clientHeight;
    const h=Math.round(clamp(255*max(1,.92/aspect),226,416));
    resizePrint(renderer,Math.round(h*aspect),h);
    span=hero.inside?8.24:8.88;
    if(aspect<1) span*=min(1.48,Math.sqrt(1/aspect));
    width=span*aspect;
    camera.left=-width/2;camera.right=width/2;
    camera.top=span/2;camera.bottom=-span/2;
    camera.updateProjectionMatrix();
    uniforms.scale.value=h/(span*44);
  }
  function follow(dt,hard=false){
    if(hero.inside){
      // Keep the camera inside the two finished walls at wide aspect ratios.
      const margin=clamp((width-7)/8,0,1);
      desired.set(hero.x*(.89-margin*.38)-.29,1.14+.21*hero.y,hero.z*(.86-margin*.34)-.61);
      dir.set(sin(yaw)*cos(.646),sin(.646),cos(yaw)*cos(.646));
    }else{
      desired.set(hero.x+min(1.12,width*.094)*clamp((30-hero.x)/4,-.8,1),
        1.26+.22*hero.y,hero.z-1.44);
      dir.copy(outdoorEye);
    }
    const old=focus.clone();
    focus.lerp(desired,hard?1:1-Math.exp(-dt*10));
    if(focus.distanceToSquared(desired)<.000005)focus.copy(desired);
    if(hard || !focus.equals(old)){
      camera.position.copy(focus).addScaledVector(dir,26);
      camera.lookAt(focus);
      redraw=true;
    }
  }
  addEventListener('resize',resize);
  return {resize,follow};
}

// Keep the outdoor groups resident while the classroom is active and vice
// versa. Only the sun depth needs refreshing at a threshold.
function trailSets(renderer,kit){
  uniforms.trail.value=true;
  uniforms.overhead.value=true;
  uniforms.simplePrint.value=true;
  const crane=group(scene);
  const breeze=classroom(renderer,kit,crane);
  const mat=group(background,route.exit[0],.033,route.exit[1]);
  box(mat,0x913d27,0,0,0,1.15,.04,.771,.01,.69,5);
  for(const side of [-1,1])rod(mat,linen,[side*.26,.043,-.095],[0,.043,.145],.05);
  bake(mat);
  const indoors=[...background.children,...scene.children];
  const fieldTick=trailLandscape();
  const outdoors=[...background.children,...scene.children].filter(o=>!indoors.includes(o));
  // classroom() has already baked the sun before adding its painted sky.
  // Keep that depth separate, so the sky never casts a shadow through the window.
  const villageSun=buffer(1536,1536);
  function select(room){
    indoors.forEach(o=>o.visible=room);
    outdoors.forEach(o=>o.visible=!room);
    crane.visible=room && !found;
    const u=uniforms;
    u.study.value=room?2:0;
    u.evening.value=room?0:.12;
    u.raking.value=u.amberLight.value=room;
    u.courierScale.value=room?1.23:1.14;
    const size=room?12:23;
    sun.left=sun.bottom=-size;sun.top=sun.right=size;sun.updateProjectionMatrix();
    if(room) afternoon(vec(-20,15.1,-4.61));
    else{
      sun.position.set(-2,26,19);sun.lookAt(14,0,0);
      sun.updateMatrixWorld();
      u.sunMatrix.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
    }
    uniforms.solar.value=room?shadow.depthTexture:villageSun.depthTexture;
    redraw=true;
  }
  function update(t,dt){
    if(!hero.inside){fieldTick(t,dt,hero);return;}
    breeze(t);
    if(found){
      const elapsed=t-foundAt;
      crane.position.y=elapsed*2.28;
      crane.position.x=-.6*elapsed;
      crane.scale.setScalar(clamp((1-elapsed)*2,0,1));
      crane.visible=elapsed<1;
    }else{
      crane.scale.setScalar(1);crane.position.set(0,.037+.035*sin(t*3),0);
    }
  }
  select(false);
  bakeSun(renderer,villageSun);
  const scroll=scrollVillage(renderer);
  return {select,update,scroll};
}

function footfall(){
  const dust=group(scene);
  for(let i=0;i<9;i++){
    const chip=group(dust);
    box(chip,i%2?0xffefab:0xfffcde,0,0,0,1,1,1,0,0,10);
    bake(chip);
  }
  let then=0,splash=false;
  function burst(water){
    splash=water;then=clock;dust.visible=true;
    dust.position.set(hero.x,hero.y+.03,hero.z);
  }
  function update(){
    if(!dust.visible)return;
    const u=(clock-then)/(splash ? .36 : .25);
    if(u>=1){dust.visible=false;return;}
    dust.children.forEach((chip,i)=>{
      const rad=.27+u*(.46+.11*(i%3)),theta=TAU*i/9;
      const h=(splash ? .64 : .18)*(1+.21*(i%4))*4*u*(1-u);
      chip.position.set(rad*cos(theta),h,rad*sin(theta));
      chip.rotation.z=theta+u;
      chip.scale.setScalar((1-u)*(.087+.028*(i%3)));
    });
  }
  return {burst,update,hide(){dust.visible=false;}};
}

function guide(){
  const {inside,x,z}=hero;
  let title='',text='';
  if(inside){
    title='废校教室';
    if(found)text=clock-foundAt<3?'找到了红纸鹤！':'走到红色门垫离开教室';
    else text='走近窗光里的红纸鹤';
  }else if(x<6.31){
    title='溪畔邮局';
    text='沿小路向右，去旧校舍 →';
  }else if(x<15.65){
    title='风铃溪';
    text=z<1.38?'踩溪石跳过河，也可以走木桥':'过桥后继续向右 →';
  }else if(x<20.44){
    title='旧校道';text='沿校舍往右走 →';
  }else{
    title='旧校舍';
    text=x>27?'从亮灯的侧门往里走 ↑':'踩木箱跳上窗台，或走右侧门 →';
    if(hero.y>.83 && abs(x-route.crateX)<1.48 && z<3.35)text='向窗内跳 ↑';
  }
  if(!inside && found)text=x<2.7?'带着纸鹤回到了邮局':'带纸鹤回邮局 ←';
  if(play.wet)text='扑通！';
  const label=document.querySelector('h1'),hint=element('hint');
  if(label.textContent!==title)label.textContent=title;
  const touch=document.body.classList.contains('touch');
  if(!moved && !touch)text='';
  if(hint.textContent!==text)hint.textContent=text;
  document.body.classList.toggle('moving',moved);
}

async function startTrail(){
  if(!canvas.getContext('webgl2',{antialias:false}))throw Error('这个浏览器没有启用 WebGL 2，请换用支持 3D 的浏览器。');
  const renderer=new T.WebGLRenderer({canvas,antialias:false});
  const sets=trailSets(renderer,await schoolKit('reuse'));
  const kitty=makeCourier(true,true), view=trailView(renderer), marks=footfall();
  uniforms.courier.value=kitty.root.position;
  let previous=null, zone='',fadeTime=0;
  const fade=element('fade');
  function switchTo(where){
    entrance=where;
    const inside=where==='door'||where==='window';
    if(inside){
      if(where==='window'){play.placePlayer(-2.31,.58,1.29,true);hero.grounded=false;}
      else play.placePlayer(.04,2.36,0,true);
      facing=heading=where==='window'?1.36:.67;
    }else if(where==='return'){
      play.placePlayer(route.doorX,3.44);
      facing=heading=-.29;
    }else{
      found=moved=false;
      play.placePlayer(-1.26,3.62);
      heading=facing=.46;
    }
    jumpPose=squash=steps=0;
    marks.hide();
    sets.select(inside);
    view.resize();view.follow(1,true);
    kitty.root.scale.setScalar(uniforms.courierScale.value);
    changing=false;
    zone='';
    fade.style.opacity=0;
  }
  function change(where){
    if(changing)return;
    zone=where;fadeTime=0;changing=true;fade.style.opacity=1;
    note(415,622,.31,.038);
  }
  function action(dt){
    const held=(a,b)=>Number(keys.has(a)||keys.has(b));
    const dx=stick.x+held('KeyD','ArrowRight')-held('KeyA','ArrowLeft');
    const dz=stick.y+held('KeyS','ArrowDown')-held('KeyW','ArrowUp');
    const angle=hero.inside?35*PI/180:0;
    const x=dx*cos(angle)+dz*sin(angle), z=dz*cos(angle)-dx*sin(angle);
    if(hypot(x,z)>.1){
      moved=true;
      heading=Math.atan2(x,z);
    }
    for(const cue of play.step(x,z,dt)){
      if(cue==='jump'){note(321,812,.224,.055);note(654,1120,.12,.025);}
      if(cue==='land'){marks.burst(false);squash=.115;note(154,67,.106,.059,0,'triangle');}
      if(cue==='splash'){marks.burst(true);note(583,116,.334,.083);note(160,418,.19,.048,.128);}
    }
    if(hero.inside){
      if(!found && hero.y<.66 && hypot(hero.x-route.crane[0],hero.z-route.crane[1])<1.045){
        found=true;foundAt=clock;
        [523,659,784,1046].forEach((hz,i)=>note(hz,hz,.48,.063,i*.115));
      }
      if(hero.z>3.08 && abs(hero.x-route.exit[0])<.69 && hero.y<.44 && z>.04)change('return');
    }else if(z<-.04 && hero.grounded){
      if(abs(hero.x-route.doorX)<1.094 && hero.z<.854)change('door');
      if(abs(hero.x-route.crateX)<1.39 && hero.z<.81 && hero.y>=route.sill-.01)change('window');
    }
  }
  function frame(ms){
    const dt=previous===null?0:clamp((ms-previous)*.001,0,.098);
    previous=ms;clock+=dt;
    if(changing){
      fadeTime+=dt;
      if(fadeTime>.17)switchTo(zone);
    }else{
      for(let left=dt;left>0 && !changing;left-=1/120)action(min(left,1/120));
    }
    const moving=hypot(hero.vx,hero.vz)>.35 && hero.grounded;
    steps=moving?steps+dt:0;
    if(steps>.246){
      const wood=hero.inside || (hero.x>route.west && hero.x<route.east);
      note(wood?216:144,76,.075,wood ? .032 : .019,0,'triangle');
      steps=0;
    }
    const diff=heading-facing;
    facing+=Math.atan2(sin(diff),cos(diff))*(1-Math.exp(-18*dt));
    jumpPose=mix(jumpPose,hero.grounded?0:1,1-Math.exp(-19*dt));
    squash=max(0,squash-dt);
    const compress=.12*sin(PI*squash/.115);
    const size=uniforms.courierScale.value;
    kitty.root.scale.set(size*(1+compress*.6),size*(1-compress),size*(1+compress*.6));
    kitty.root.position.set(hero.x,hero.y,hero.z);
    kitty.root.rotation.y=facing;
    kitty.pose(clock,dt,moving,jumpPose*.71,-.33+.19*jumpPose);
    uniforms.clock.value=clock;
    marks.update();
    view.follow(dt);
    sets.update(clock,dt);
    guide();
    draw(renderer,camera,hero.inside?null:sets.scroll());
    if(!running){
      running=true;canvas.dataset.ready='true';element('loading').hidden=true;
    }
    requestAnimationFrame(frame);
  }
  startInput(()=>change('home'));
  switchTo('home');
  requestAnimationFrame(frame);
}
startTrail().catch(error=>{
  element('loading').textContent='无法打开小路。'+error.message;
  console.error(error);
});
