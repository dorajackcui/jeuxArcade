import {buildBook} from './model.js';
import {studio} from './studio.js';
import {stations} from './scenery.js';
import {progress,travelSeconds} from './travel.js';

const $=s=>document.querySelector(s);
const canvas=$('#book'),fold=$('#fold'),sound=window.Foley;
const buttons=Array.from(document.querySelectorAll('[data-view]'));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=t=>t*t*(3-2*t);
const arc=a=>Math.atan2(Math.sin(a),Math.cos(a));
const poses={
  front:{yaw:0,pitch:0,apart:0,zoom:1},
  volume:{yaw:.72,pitch:.41,apart:0,zoom:1},
  parts:{yaw:.91,pitch:.44,apart:1,zoom:1}
};

function start(){
  const {scene,render,resize,issue}=studio(canvas);
  const {book,setPose,operate,leaves,binding}=window.tunnelBook=buildBook();
  scene.add(book);
  $('#notice').hidden=true;
  const state={...poses.front,open:1};
  const target={...state};
  let requested=0, last=0,dirty=true,drags=new Map(),since=null,count=0,ticked=false;
  let lastAngle=0,depth=368;
  const sheet=$('#sheet'),timeline=$('#timeline');
  const music=$('#score');
  music.volume=.65;
  function syncMusic(){
    if(playing&&$('#sound').getAttribute('aria-pressed')==='true'){
      music.currentTime=trip*travelSeconds/8;
      music.play().catch(()=>{ /* Browsers may suppress audio on local files. */ });
    } else music.pause();
  }
  $('#sound').addEventListener('click',syncMusic);
  stations.forEach((name,i)=>sheet.add(new Option('0'+(i+1)+'  '+name,i)));
  let solo=-1,trip=null,playing=false,previousStop=-1;
  function wake(){
    if(!requested)requested=requestAnimationFrame(draw);
  }
  function select(mode){
    buttons.forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===mode));
  }
  function setOpen(value) {
    target.open=value;fold.value=Math.round(value*100);
    $('output').textContent=fold.value+'%';
    fold.style.setProperty('--progress',fold.value+'%');
  }
  function interrupt(){
    if(since!==null) {
      since=null;operate(0,0);dirty=true;
    }
  }
  function go(mode,reset=false,index=-1){
    interrupt();
    solo=index;
    const layers=mode==='parts';
    const dest=solo>=0?poses.front:poses[mode];
    Object.assign(target,dest,{yaw:state.yaw+arc(dest.yaw-state.yaw)});
    if(reset||layers)setOpen(1);
    if(solo>=0)Object.assign(state,target);
    sheet.value=String(index);
    $('.sheets').hidden=!layers;
    $('.open').hidden=$('#punch').hidden=layers;
    select(mode);
    dirty=true;
    sound.click();wake();
  }
  sheet.onchange=()=>go('parts',true,+sheet.value);
  $('#leafPrev').onclick=()=>go('parts',true,(solo+10)%10-1);
  $('#leafNext').onclick=()=>go('parts',true,(solo+2)%10-1);
  function playerUI(show){
    $('#browse').hidden=$('#browseTips').hidden=show;
    $('#player').hidden=$('#walkTips').hidden=!show;
    document.body.classList.toggle('walking',show);
    drags.clear();
    resize();
  }
  function play(run,ringOut=false){
    if(run&&trip>=8)trip=0;
    playing=run;
    if(!ringOut)syncMusic();
    last=performance.now();
    label($('#play'),playing,playing?'Pause':trip===8?'Replay':'Play');
    wake();
  }
  function seek(value){
    trip=clamp(value,0,8);
    play(false);
  }
  function step(dir){
    seek(dir<0?Math.ceil(trip-.015)-1:Math.floor(trip+.015)+1);
    sound.click();
  }
  $('#walk').onclick=()=>{
    go('front',true);
    Object.assign(state,target);
    playerUI(true);
    trip=0;previousStop=-1;
    play(true);
    $('#play').focus({preventScroll:true});
  };
  function leave(){
    trip=null;playing=false;music.pause();
    playerUI(false);
    go('front',true);
    $('#walk').focus({preventScroll:true});
  }
  $('#leave').onclick=leave;
  $('#prev').onclick=()=>step(-1);
  $('#next').onclick=()=>step(1);
  $('#play').onclick=()=>play(!playing);
  timeline.oninput=()=>seek(+timeline.value/100);
  document.addEventListener('keydown',e=>{
    if(trip===null||$('dialog').open)return;
    if(e.key==='Escape')leave();
    else if(e.key===' ')play(!playing);
    else if(e.key==='ArrowLeft')step(-1);
    else if(e.key==='ArrowRight')step(1);
    else if(e.key==='Home')seek(0);
    else if(e.key==='End')seek(8);
    else return;
    e.preventDefault();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(playing)play(false);music.pause();}
  });
  $('#about').addEventListener('click',()=>{if(playing)play(false);});
  function draw(now) {
    requested=0;
    const elapsed=Math.max(0,now-last),dt=clamp(elapsed,1,55);last=now;
    if(trip!==null){
      if(playing){
        const delta=Math.min(250,elapsed)*.008/travelSeconds;
        trip=Math.min(8,trip+delta);
        if(!music.paused&&music.readyState>=3&&Math.abs(music.currentTime-trip*travelSeconds/8)>.18)
          trip=clamp(music.currentTime*8/travelSeconds,0,8);
        if(trip>=8)play(false,true);
      }
      timeline.value=Math.round(100*trip);
      timeline.style.setProperty('--progress',trip*12.5+'%');
      const n=Math.round(trip);
      if(previousStop!==n){
        $('.stop strong').textContent='0'+(n+1);
        $('.stop span').textContent=stations[n];
        timeline.setAttribute('aria-valuetext',stations[n]);
        if(previousStop>=0&&playing)sound.paper(.15);
        previousStop=n;
      }
    }
    let settling=false;
    for(const k in target){
      const diff=target[k]-state[k];
      if(!diff) continue;
      const t=reduced.matches?1:1-Math.exp(-dt/(k==='open'?52:drags.size?36:127));
      const amount=Math.abs(diff)<.0004?diff:diff*t;
      state[k]+=amount;
      if(k==='open'||k==='apart'){
        dirty=true;
        sound.paper(Math.abs(amount)*410/dt);
      }
      if(amount!==diff)settling=true;
    }
    let {yaw,pitch,zoom,open,apart}=state;
    let lift=0;
    if(since!==null){
      const ms=now-since;
      const just=reduced.matches;
      const blend=just?1:smooth(clamp(ms/405))*smooth(clamp((4450-ms)/500));
      const phase=just?0:smooth(clamp((ms-80)/180))*smooth(clamp((970-ms)/640));
      lift=just?1:smooth(clamp((ms-285)/540))*smooth(clamp((4200-ms)/490));
      yaw+=blend*arc(.009-yaw);pitch+=(.012-pitch)*blend;
      zoom+=(1-zoom)*blend;
      const a=just?0:smooth(clamp((ms-80)/740))*2*PI;
      if(a!==lastAngle){dirty=true;lastAngle=a;}
      operate(phase,a);
      if(!ticked&&ms>=200){sound.punch();ticked=true;}
      if(ms<4450)settling=true;
      else {interrupt();lift=0;({yaw,pitch,zoom}=state);}
    }
    if(dirty){
      depth=setPose(open,apart);
      leaves.forEach((leaf,i)=>{
        leaf.visible=solo<0||solo===i;
        if(solo===i)leaf.position.z=0;
      });
      if(solo>=0){binding.visible=false;depth=0;}
    }
    render({yaw,pitch,zoom,apart:solo>=0?1:apart,depth,lift,
      solo:solo>=0,trip:trip===null?null:progress(trip)},dirty);
    dirty=false;
    if(settling||playing)wake();
  }
  buttons.forEach(b=>b.onclick=()=>go(b.dataset.view));
  fold.oninput=()=>{
    interrupt();
    if(target.apart)go('volume');
    setOpen(+fold.value/100);
    wake();
  };
  $('#punch').onclick=()=>{
    if(since!==null && performance.now()-since<820)return;
    if(target.apart)go('volume');
    setOpen(1);
    issue(++count);
    $('#announcement').textContent='Overtime approved. Your shift now ends at '+String((21+count)%24).padStart(2,'0')+':00.';
    since=performance.now();ticked=false;lastAngle=0;dirty=true;
    wake();
  };
  function zoomBy(factor){
    interrupt();
    target.zoom=clamp(target.zoom*factor,.65,2.9);wake();
  }
  function turn(dx,dy){
    interrupt();target.yaw+=dx;target.pitch=clamp(target.pitch+dy,0,1.33);
    select(solo>=0||target.apart?'parts':'volume');wake();
  }
  canvas.onwheel=e=>{e.preventDefault();if(trip!==null)return seek(trip+e.deltaY*.0025);zoomBy(Math.exp(-clamp(e.deltaY,-150,150)*(e.ctrlKey ? .008 : .0016)));};
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    drags.set(e.pointerId,{x:e.clientX,y:e.clientY,s:e.timeStamp,d:0});
  };
  let tapped=-600;
  canvas.onpointermove=e=>{
    const p=drags.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    const other=[...drags.values()].find(q=>q!==p);
    if(trip!==null) {
      if(p.d+Math.hypot(dx,dy)>=6)seek(trip-(dx+dy)*3/innerWidth);
    } else if(other) {
      zoomBy(Math.hypot(other.x-e.clientX,other.y-e.clientY)/Math.max(1,Math.hypot(other.x-p.x,other.y-p.y)));
      other.d=p.d=50;
    } else if(dx||dy) {
      const speed=3.8/Math.min(innerWidth,innerHeight);
      turn(-dx*speed,dy*speed*.67);
    }
    p.d+=Math.hypot(dx,dy);p.x=e.clientX;p.y=e.clientY;
  };
  canvas.onpointerup=e=>{
    const p=drags.get(e.pointerId);drags.delete(e.pointerId);
    if(p&&p.d<6&&e.timeStamp-p.s<330) {
      if(trip!==null)play(!playing);
      else if(e.timeStamp-tapped<350){go('front',true);tapped=-600;}
      else tapped=e.timeStamp;
    }
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>drags.delete(e.pointerId);
  canvas.onkeydown=e=>{
    if(trip!==null)return;
    const moves={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};
    if(moves[e.key])turn(...moves[e.key]);
    else if(e.key==='+'||e.key==='=')zoomBy(1.13);
    else if(e.key==='-')zoomBy(1/1.13);
    else if(e.key==='Enter'||e.key==='Home')go('front',true);
    else return;
    e.preventDefault();
  };
  window.addEventListener('resize',()=>{resize();dirty=true;wake();});
  canvas.addEventListener('webglcontextrestored',()=>{dirty=true;wake();});
  draw(performance.now());
}
function label(button,pressed,title){
  button.setAttribute('aria-pressed',pressed);
  button.title=title;button.setAttribute('aria-label',title);
}
$('#about').onclick=()=>$('dialog').showModal();
$('dialog').onclick=e=>{
  const bounds=e.target.getBoundingClientRect();
  if(e.target===$('dialog')&&(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom))e.target.close();
};
$('#sound').onclick=()=>{
  const b=$('#sound'),on=b.getAttribute('aria-pressed')!=='true';
  sound.enable(on);label(b,on,on?'Mute sound':'Turn sound on');sound.click();
};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.addEventListener('fullscreenchange',()=>label($('#full'),!!document.fullscreenElement,document.fullscreenElement?'Exit full screen':'Full screen'));
try{start();}
catch(error){
  console.error(error);
  for(const el of [$('#notice'),canvas,$('footer'),$('#sound')]) el.hidden=true;
  $('#fallback').hidden=false;
}
