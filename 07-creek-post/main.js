'use strict';

const $ = id=>document.getElementById(id);
const canvas=$('world'), notice=$('notice');
if(!canvas.getContext('webgl2',{antialias:false})) {
  document.body.innerHTML='<img style="width:100vw;height:100dvh;object-fit:cover" src="preview.webp" alt="溪畔邮局晴昼静帧"><div id="notice">实时漫游需要支持 WebGL 2 的浏览器</div>';
} else {
  start();
}
function start(){
  const renderer=new T.WebGLRenderer({canvas,antialias:false});
  const params=new URLSearchParams(location.search);
  if(params.get('view')==='cover') return cover(renderer);
  landscape(renderer);
  const kitty=makeCourier(), bird=bluebird(), dust=pollen();
  const player=kitty.root.position;
  kitty.root.scale.setScalar(1.048);
  uniforms.courier.value=player;
  const keys=new Set(), fingers=new Map(), waypoints=[];
  const controls=$('controls');
  let yaw,tilt,zoom,heading,aspect,hop=0,call=false,time=0,last=0,weather;
  const portrait=()=>zoom>1.95;
  function resize(){
    aspect=innerWidth/innerHeight;
    // Keep a stable pixel size relative to the scene, even on very wide displays.
    const rows=[600,455,320,240,188,148][$('grainSize').value];
    const h=Math.round(min(1024,1280/aspect,rows*max(1,.763/aspect))), w=max(1,Math.round(h*aspect));
    resizePrint(renderer,w,h);
  }
  function aim(){
    const h=max(6.89,4.81/aspect)/zoom;
    camera.top=h*.5;
    camera.bottom=-camera.top;
    camera.right=aspect*camera.top;
    camera.left=-camera.right;
    camera.updateProjectionMatrix();
    const offset=clamp((2.1-zoom)/1.1,0,1);
    const dx=.58*min(1,aspect)*offset;
    const back=.92*offset;
    const center=vec(player.x+cos(yaw)*dx-sin(yaw)*back,1.05+.37*offset,
                     player.z-sin(yaw)*dx-cos(yaw)*back);
    camera.position.set(sin(yaw)*cos(tilt),sin(tilt),cos(yaw)*cos(tilt)).multiplyScalar(26).add(center);
    camera.lookAt(center);
    uniforms.scale.value=page.height/h/44;
    $('portrait').textContent=portrait()?'回到全景':'角色特写';
  }
  function reset(){
    yaw=.515; tilt=.547; zoom=1;
    heading=kitty.root.rotation.y=.745;
    hop=0; call=false;
    player.set(.127,0,3.02);
    keys.clear();
    waypoints.length=0;
    redraw=true;
  }
  function focus(){
    zoom=portrait()?1:min(2.31,max(6.89,4.81/aspect)/2.917);
    tilt=portrait()?.382:.547;
    heading=yaw+.198;
    waypoints.length=0;
    redraw=true;
    setPanel(false);
  }
  function setPanel(open) {
    controls.hidden=!open;
    $('art').setAttribute('aria-expanded',String(open));
  }
  function selectTime(value){
    weather=['day','dusk','night'].includes(value)?value:'day';
    uniforms.evening.value=Number(weather==='dusk');
    uniforms.night.value=Number(weather==='night');
    for(const b of document.querySelectorAll('[data-time]'))
      b.setAttribute('aria-pressed',String(b.dataset.time===weather));
    redraw=true;
  }
  function filter(value){
    uniforms.tint.value=Number(value);
    for(const b of document.querySelectorAll('[data-filter]'))
      b.setAttribute('aria-pressed',String(b.dataset.filter===value));
  }
  function sliders(){
    for(const input of controls.querySelectorAll('input')){
      const grain=input.id==='grainSize';
      input.nextElementSibling.value=input.value+(grain?'':'%');
      if(!grain) uniforms[input.id].value=input.value/100;
    }
    redraw=true;
  }
  for(const b of document.querySelectorAll('[data-time]')) b.onclick=()=>selectTime(b.dataset.time);
  for(const b of document.querySelectorAll('[data-filter]')) b.onclick=()=>filter(b.dataset.filter);
  controls.oninput=e=>{sliders(); if(e.target.id==='grainSize') resize();};
  $('restore').onclick=()=>{
    for(const input of controls.querySelectorAll('input')) input.value=input.defaultValue;
    sliders(); resize(); filter('0');
  };
  $('art').onclick=()=>setPanel(controls.hidden);
  $('closeArt').onclick=()=>{setPanel(false);$('art').focus();};
  $('portrait').onclick=focus;
  $('reset').onclick=reset;
  let hideNotice;
  function photo(){
    if(redraw) aim();
    draw(renderer);
    const copy=document.createElement('canvas');
    const factor=Math.max(1,Math.round(1160/Math.max(canvas.width,canvas.height)));
    copy.width=canvas.width*factor;
    copy.height=canvas.height*factor;
    const brush=copy.getContext('2d');
    brush.imageSmoothingEnabled=false;
    brush.drawImage(canvas,0,0,copy.width,copy.height);
    const link=document.createElement('a');
    link.download='creek-post-'+weather+'.png';
    link.href=copy.toDataURL('image/png');
    link.click();
    notice.textContent='咔嚓！';
    notice.hidden=false;
    clearTimeout(hideNotice);
    hideNotice=setTimeout(()=>notice.hidden=true,1100);
  }
  $('snap').onclick=photo;
  function cheer(){hop=.64;call=true;heading=yaw+.062;}
  addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey) return;
    if(e.code==='Escape') setPanel(false);
    if(e.target.tagName==='INPUT' && e.code.startsWith('Arrow')) return;
    if(e.code==='Space' && e.target.tagName==='BUTTON') return;
    if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Space'].includes(e.code)) e.preventDefault();
    if(e.repeat) return;
    keys.add(e.code);
    const action={Digit1:()=>selectTime('day'),Digit2:()=>selectTime('dusk'),Digit3:()=>selectTime('night'),
      KeyR:reset,KeyF:()=>setPanel(controls.hidden),KeyP:photo,KeyC:focus,Space:cheer};
    action[e.code]?.();
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>{keys.clear();fingers.clear();});
  addEventListener('resize',resize);
  function magnify(factor) {
    zoom=clamp(zoom*factor,.786,2.63);
    redraw=true;
  }
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    magnify(Math.exp(-e.deltaY*.0012));
  },{passive:false});
  const span=()=>{
    const [a,b]=fingers.values();
    return max(1,hypot(a.x-b.x,a.y-b.y));
  };
  canvas.onpointerdown=e=>{
    if(!controls.hidden){setPanel(false);return;}
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,drag:0});
    if(fingers.size>1) for(const f of fingers.values()) f.drag=100;
  };
  canvas.onpointermove=e=>{
    const point=fingers.get(e.pointerId);
    if(!point) return;
    const dx=e.clientX-point.x, dy=e.clientY-point.y, distance=fingers.size===2?span():0;
    point.x=e.clientX; point.y=e.clientY; point.drag+=hypot(dx,dy);
    if(distance) magnify(span()/distance);
    else if(point.drag>4) {
      yaw=clamp(yaw-dx*.006,-.883,1.137);
      tilt=clamp(tilt+dy*.004,.334,1.003);
      redraw=true;
    }
  };
  canvas.onpointercancel=e=>fingers.delete(e.pointerId);
  canvas.onpointerup=e=>{
    const point=fingers.get(e.pointerId);
    fingers.delete(e.pointerId);
    if(point && point.drag<6) tap(e.clientX,e.clientY);
  };
  const ray=new T.Raycaster(), floor=new T.Plane(vec(0,1,0),0);
  function tap(x,y){
    const ndc=new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2);
    function near(p,w,h){
      p.project(camera);
      return abs(p.x-ndc.x)*camera.right<w && abs(p.y-ndc.y)*camera.top<h;
    }
    waypoints.length=0;
    if(near(player.clone().add(vec(0,1.05,0)),.719,1.08)||near(vec(2,1.13,1.46),.54,1.05)){
      cheer();
      return;
    }
    ray.setFromCamera(ndc,camera);
    const target=ray.ray.intersectPlane(floor,vec());
    target.x=clamp(target.x,-4.46,5.23);
    target.z=clamp(target.z,1.241,5.236);
    // Route around posts and the letterbox via the open lane.
    if(abs(target.x-player.x)>.364 && (target.z<2.45||player.z<2.45)) {
      waypoints.push(vec(player.x,0,2.546),vec(target.x,0,2.546));
    }
    waypoints.push(target);
  }
  function free(x,z){
    if(x<max(-4.51,bank(z)+.42)||x>5.24||z<1.18||z>5.283) return false;
    return hypot(x-2,z-1.46)>.743 && hypot(x+3.03,z-1.83)>.496 && hypot(x-3.812,z-1.519)>.513;
  }
  function walk(dt){
    const key=(a,b)=>Number(keys.has('Key'+a)||keys.has('Arrow'+b));
    const dx=key('D','Right')-key('A','Left'), dz=key('S','Down')-key('W','Up');
    let x=dx*cos(yaw)+dz*sin(yaw),z=dz*cos(yaw)-dx*sin(yaw);
    if(x||z) waypoints.length=0;
    else if(waypoints.length){
      x=waypoints[0].x-player.x;
      z=waypoints[0].z-player.z;
      if(hypot(x,z)<.046){waypoints.shift();return false;}
    } else return false;
    const step=min(1,dt*2.364/hypot(x,z));
    const ox=player.x, oz=player.z;
    if(free(ox+x*step,oz)) player.x+=x*step;
    if(free(player.x,oz+z*step)) player.z+=z*step;
    if(ox===player.x && oz===player.z){waypoints.length=0;return false;}
    heading=Math.atan2(x,z);
    redraw=true;
    return true;
  }
  function frame(now) {
    const dt=min(.086,(now-last)*.001);
    last=now;
    time+=dt;
    uniforms.clock.value=time;
    const moving=walk(dt);
    const diff=heading-kitty.root.rotation.y;
    kitty.root.rotation.y+=Math.atan2(sin(diff),cos(diff))*(1-Math.exp(-15*dt));
    hop=max(0,hop-dt);
    kitty.pose(time,dt,moving,sin(hop/.64*PI));
    bird(time,dt,hypot(player.x-2,player.z-1.46),call);
    dust(time);
    call=false;
    if(redraw) aim();
    draw(renderer);
    if(!canvas.dataset.ready){
      canvas.dataset.ready='yes';
      notice.hidden=true;
    }
    requestAnimationFrame(frame);
  }
  reset();
  selectTime(params.get('time'));
  sliders(); filter('0'); resize();
  if(params.get('view')==='portrait') focus();
  requestAnimationFrame(frame);
}
