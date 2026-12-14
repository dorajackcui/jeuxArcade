(() => {
  'use strict';
  const $=id=>document.getElementById(id),view=$('window'),world=$('world'),dialog=$('note');
  const {W,H}=Survey,{riders,places,stops,windows}=Market;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cinema=window.underground,museum=window.museum;
  const key=museum?'rainstop.museum.3':cinema?'rainstop.cinema.2':'rainstop.flea.1';
  const action=museum?'归位':cinema?'回到胶片':'上车';
  const findText=museum?'找标本':cinema?'找演员':'找乘客';
  const placeName=museum?'博物馆':cinema?'地下街':'市集';
  const next=cinema?'?level=1':'?level=2';
  if(cinema){
    document.body.classList.add('cinema');
    document.title='暗店街 · 午夜放映';
    document.querySelector('meta[name=description]').content='地下电影院就要开场了。找出五名溜出胶片的演员，让电影重新动起来。';
    document.querySelector('h1').textContent='暗店街';
    document.querySelectorAll('img[src="art/walker.svg"]').forEach(img=>img.src='art/projectionist.svg');
    document.querySelector('link[rel=icon]').href='art/projectionist.svg';
    document.querySelector('#loading span').textContent='检票中，请稍候。';
    $('other').href=next;$('other').textContent='01 雨停旧货市';
    $('next').href='?level=3';$('next').textContent='下一站　怪奇博物馆';
    $('map').alt='地下街的猫睡在电影院上，五个空画格挂在拉面铺上方，自动扶梯通往下一层。';
    view.setAttribute('aria-label','暗店街。拖动或点按地下通道里的东西，找回五名演员。方向键移动，Tab 选物，回车互动。');
    $('portraits').setAttribute('aria-label','找出五名演员，点画像看线索');
    document.querySelector('#how h2').textContent='午夜场怎么还没开？';
    document.querySelector('#how p').textContent='电影院的胶片断了，五名演员溜进了地下街。试着拨动通道里的东西，再点一下露面的演员。每找回一名，拉面铺上方的胶片就亮一格。';
    document.querySelector('#ask p').textContent='演员们会回到藏身处，地下街里的机关也会复原。';
    document.querySelector('#finish h2').textContent='午夜场，开映。';
    document.querySelector('#finish p').textContent='银幕上放的是一只猫睡觉的电影。放映员说，猫醒了才会有下半场。';
    $('wander').textContent='再逛逛';
    $('car').setAttribute('aria-label','五名小演员回到胶片，电影开场了');
  }
  if(museum){
    document.body.classList.add('museum');
    document.title='怪奇博物馆 · 闭馆后的点名';
    document.querySelector('meta[name=description]').content='闭馆后，有五件小标本混进了别的展品。拨动博物馆里的物件，请它们回到标本柜。';
    document.querySelector('h1').textContent='怪奇博物馆';
    document.querySelectorAll('img[src="art/walker.svg"]').forEach(img=>img.src='art/curator.svg');
    document.querySelector('link[rel=icon]').href='art/curator.svg';
    document.querySelector('#loading span').textContent='馆长在找钥匙……';
    $('other').href='?level=1';$('other').textContent='01 雨停旧货市';
    $('extra').href='?level=2';$('extra').textContent='02 暗店街';
    $('next').href='?level=1';$('next').textContent='回到雨停旧货市';
    $('map').alt='鲸骨悬在古老的展馆上方。馆里收藏着会喷水的茶壶、长出森林的鞋子和许多古怪的东西。';
    view.setAttribute('aria-label','怪奇博物馆。拖动或点击展品，找回五件标本。方向键移动，Tab 选物，回车互动。');
    $('portraits').setAttribute('aria-label','找出五件标本，点画像看线索');
    document.querySelector('#how h2').textContent='闭馆后的点名';
    document.querySelector('#how p').textContent='鲸骨下面，有五格标本柜空了。馆长说，它们只是去别人的展台玩了。点点展品，也可以亲手摇唱机、提鸟笼。点一下露面的小家伙，请它归位。';
    document.querySelector('#ask p').textContent='标本会重新溜出去，馆里的机关也会复原。';
    document.querySelector('#finish h2').textContent='五件标本都到了。';
    document.querySelector('#finish p').textContent='馆长关好玻璃门，数了两遍。奇怪，柜子里面怎么还多了一个拿放大镜的自己？';
    $('wander').textContent='再逛逛';
    $('car').setAttribute('aria-label','五件标本挤了挤，给拿放大镜的馆长也腾了个位子');
  }
  $('map').src=museum?'art/museum.png':cinema?'art/passage.png':'art/market.png';
  const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
  const stamp=()=>performance.now();
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
  const valid=(a,n)=>new Set((Array.isArray(a)?a:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<n));
  const state={found:valid(saved.found,5),visited:valid(saved.visited,places.length),open:riders.map((_,i)=>saved.open?.[i]?1:0),fx:new Map(),trips:new Map(),still:reduced.matches};
  let sound=!!saved.sound,audio,chosen=-1,countdown,closePost,timer,drawID=0,centerMotion=null;
  const steps=new Map(),points=new Map(),btns=[],faces=[], targets=[];
  const cam={x:0,y:0,scale:1,w:0,h:0,min:0,max:0,home:1};
  function store(){
    try{localStorage.setItem(key,JSON.stringify({found:[...state.found],visited:[...state.visited],open:state.open.map((x,i)=>(steps.get(i)?.to??x)>.55),sound}))}catch{}
  }
  function post(text,delay=1850){
    clearTimeout(closePost);$('post').textContent=text;$('post').hidden=false;
    closePost=setTimeout(()=>$('post').hidden=true,delay);
  }
  function tune(notes,length=.105,wave='sine'){
    if(!sound||!window.AudioContext)return;
    try{
      audio??=new AudioContext();if(audio.state==='suspended')audio.resume();
      notes.forEach((hz,i)=>{
        const t=audio.currentTime+i*length, q=audio.createOscillator(),g=audio.createGain();
        q.type=wave;q.frequency.value=hz;g.gain.setValueAtTime(.0001,t);
        g.gain.exponentialRampToValueAtTime(.057,t+.012);
        g.gain.exponentialRampToValueAtTime(.0001,t+length*2.8);
        q.connect(g).connect(audio.destination);q.start(t);q.stop(t+length*3);
      });
    }catch{}
  }
  const sounds={leaves:[350,520,440],lid:[113,73,187],tv:[1320,330,660],pages:[640,760,850],pool:[260,440,710],
    bell:[988,1318,988],phone:[1180,1070,1180,1070,1180],record:[349,440,523,659,587,522,440],lamp:[720],pigeon:[1440,1109,1320],cat:[350,462,310],fan:[126,160,214,304]};
  function play(i){tune(Market.voices?.[places[i].id]||sounds[places[i].id]||[205+i*16,370+i*11],i===7?.2:.1,i%3?'sine':'triangle')}
  function limit(x,y,s){
    return {scale:s,x:W*s<=cam.w?(cam.w-W*s)/2:clamp(x,cam.w-W*s,0),y:H*s<=cam.h?(cam.h-H*s)/2:clamp(y,cam.h-H*s,0)}
  }
  function paintCamera(){
    world.style.transform='translate3d('+cam.x+'px,'+cam.y+'px,0) scale('+cam.scale+')';
    $('out').disabled=cam.scale<=cam.min+.001;$('in').disabled=cam.scale>=cam.max-.001;
  }
  function move(to,animate=false){
    centerMotion=null;
    if(animate&&!state.still){centerMotion={from:{...cam},to,t:stamp()};request()}
    else{Object.assign(cam,to);paintCamera()}
  }
  function home(animate=true){
    const s=cam.home;
    move(limit(cam.w*.5-W*(cam.w>cam.h ? .5 : .46)*s,(cam.h-H*s)*.145,s),animate);
  }
  function zoom(s,x=cam.w/2,y=cam.h/2,animate=false){
    s=clamp(s,cam.min,cam.max);
    move(limit(x-(x-cam.x)*s/cam.scale,y-(y-cam.y)*s/cam.scale,s),animate);
  }
  function focusOn(x,y,s=cam.scale,animate=true){
    s=clamp(s,cam.min,cam.max);move(limit(cam.w/2-x*s,cam.h/2-y*s,s),animate)
  }
  function resize(){
    const old=cam.w, oldS=cam.scale,wasHome=Math.abs(oldS-cam.home)<.001;
    const x=(cam.w/2-cam.x)/oldS,y=(cam.h/2-cam.y)/oldS;
    cam.w=view.clientWidth;cam.h=view.clientHeight;
    cam.min=Math.min(cam.w/W,cam.h/H);
    cam.home=Math.max(cam.w/W,cam.h/H);
    cam.max=Math.max(cam.home*3.4,2.3);
    if(!old||wasHome)home(false);else focusOn(x,y,oldS,false);
  }
  function finalView(){
    if(museum){focusOn(...windows[2],Math.max(cam.home,Math.min(cam.w/385,cam.h/275)));return}
    if(cinema){focusOn(371,243,Math.max(cam.home,Math.min(cam.w/415,cam.h/336)));return}
    const first=windows[0],last=windows[4],s=Math.min(cam.w/520,cam.h/340);
    focusOn((first[0]+last[0])/2-38,(first[1]+last[1])/2+23,Math.max(cam.home,s));
  }
  function request(){
    if(drawID)return;clearTimeout(timer);drawID=requestAnimationFrame(frame)
  }
  function frame(now){
    drawID=0;
    if(centerMotion){
      const {from,to,t}=centerMotion,u=1-(1-clamp((now-t)/440,0,1))**3;
      for(let k of ['x','y','scale'])cam[k]=from[k]+(to[k]-from[k])*u;
      paintCamera();if(u===1)centerMotion=null;
    }
    for(const [i,a] of steps){
      const u=clamp((now-a.t)/a.ms,0,1);
      state.open[i]=a.from+u*(a.to-a.from);
      if(u===1){steps.delete(i);syncTargets()}
    }
    Market.frame(state,now);
    if(steps.size||state.fx.size||state.trips.size||state.pulse||state.lastDrop||centerMotion)request();
    else if(!state.still&&!document.hidden)timer=setTimeout(request,85);
  }
  function syncTargets(){
    for(let i=0;i<5;i++)targets[i].hidden=state.open[i]<.98||state.found.has(i)||steps.has(i);
  }
  function paintList(){
    $('count').textContent=state.found.size;
    $('verb').textContent=state.found.size===5?'已到齐':findText;
    for(let i=0;i<5;i++){
      let f=faces[i],v=state.found.has(i);
      f.classList.toggle('found',v);
      f.setAttribute('aria-label',riders[i][0]+(v?'已'+action:'的线索'));
      f.setAttribute('aria-expanded',String(chosen===i));
    }
    syncTargets();
  }
  function clue(i){
    chosen=i;$('clue').hidden=i===-1;
    $('post').hidden=true;state.pulse=null;
    if(i!==-1){
      const yes=state.found.has(i);
      $('who').textContent=riders[i][0];
      $('words').textContent=yes?riders[i][2]:state.open[i]>.9?'已经露面了，点一下就能请他'+action+'。':riders[i][1];
      $('point').textContent=yes?(museum?'看标本柜':cinema?'看胶片':'看车窗'):'指个方向';
    }
    paintList();request();
  }
  function point(){
    const i=chosen,a=places[i],seat=state.found.has(i);
    let [x,y]=seat?windows[i]:state.open[i]>.9?stops[i]:[a.x,a.y];
    clue(-1);focusOn(x,y,Math.max(cam.home*1.42,1.12));
    state.pulse={x,y,begin:stamp()+280,radius:seat?34:i===0?78:62};
    request();
  }
  function advance(i,to){
    const from=state.open[i];
    if(state.still||from===to){state.open[i]=to;syncTargets()}
    else steps.set(i,{from,to,t:stamp(),ms:Math.max(120,places[i].ms*Math.abs(to-from))});
    store();request();
  }
  function touch(i){
    // A second tap must not replace a pose mid-turn with its first frame.
    if(steps.has(i)||state.fx.has(i))return;
    clue(-1);let a=places[i];state.visited.add(i);play(i);
    if(i<5){
      if(!museum&&state.found.has(i)&&i>1){
        focusOn(...windows[i],Math.max(cam.scale,cam.home*1.3));post(riders[i][0]+'已经'+action+'了。');store();return
      }
      advance(i,+(state.open[i]<.5));
    }else if(!state.still)state.fx.set(i,stamp());
    else post(a.label+' · '+['窸窣','叮','咔嗒','扑通'][i%4],900);
    if(a.id==='bell'||a.id==='film'||a.id==='catalog'){
      if(state.found.size===5)dialogPage('finish');
      else post(museum?'馆长数了数，还有 '+(5-state.found.size)+' 格是空的。':cinema?'放映员数了数，还差 '+(5-state.found.size)+' 名演员。':'司机看了看表。还差 '+(5-state.found.size)+' 位。');
    }
    store();request()
  }
  function collect(i){
    if(state.found.has(i)||targets[i].hidden)return;
    clue(-1);state.found.add(i);if(!state.still)state.trips.set(i,stamp());
    if(museum||i<=1)advance(i,0);
    tune([523,660,784,1046],.09);paintList();store();request();
    post(riders[i][0]+action+'了。',1250);
    if(state.found.size===5) {
      clearTimeout(countdown);countdown=setTimeout(()=>{
        if(dialog.open)return;
        finalView();tune([988,740,988,1318],.148);
        if(!state.still){state.lastDrop=stamp()+420;request()}
        countdown=setTimeout(()=>dialogPage('finish'),state.still?600:2220)
      },state.still?500:1280);
    }
  }
  function hotspot(label,x,y,w,h,fn){
    const b=document.createElement('button');b.className='place';b.setAttribute('aria-label',label);
    Object.assign(b.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
    b.addEventListener('focus',()=>{
      if(!b.matches(':focus-visible'))return;
      const l=cam.x+x*cam.scale,t=cam.y+y*cam.scale;
      if(l<45||l>cam.w-45||t<45||t>cam.h-45)focusOn(x,y,cam.scale,false)
    });
    b.addEventListener('click',fn);$('places').append(b);return b
  }
  for(const [i,a] of places.entries()){
    const b=hotspot(a.label,a.x,a.y,a.w,a.h,()=>touch(i));b.dataset.place=a.id;btns.push(b)
  }
  for(const [i,[name]] of riders.entries()){
    let b=hotspot('请'+name+action,...stops[i],60,58,()=>collect(i));b.dataset.find=i;targets.push(b);
    const f=document.createElement('button');f.className='face';f.dataset.id=i;
    f.innerHTML='<canvas width="270" height="234" aria-hidden="true"></canvas><span>'+name+'</span><i></i>';
    Ink.portrait(f.firstElementChild,i,Market.actor);
    f.onclick=()=>clue(i===chosen?-1:i);$('portraits').append(f);faces.push(f)
  }
  (Market.ending||Ink.car)($('car'));
  $('point').onclick=point;$('shut').onclick=()=>clue(-1);
  $('out').onclick=()=>zoom(cam.scale/1.4,undefined,undefined,true);
  $('in').onclick=()=>zoom(cam.scale*1.4,undefined,undefined,true);
  $('fit').onclick=()=>Math.abs(cam.scale-cam.min)<.002?home():focusOn(W/2,H/2,cam.min);
  $('sound').setAttribute('aria-pressed',sound);
  $('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);tune([523,784]);store()};
  function dialogPage(id){
    clue(-1);$('meter').textContent=placeName+'里试过的机关　'+state.visited.size+' / '+places.length;
    for(let el of dialog.querySelectorAll('section'))el.hidden=el.id!==id;
    if(!dialog.open)dialog.showModal();
    if(id==='finish'&&Market.ending&&!state.still){
      const playMovie=()=>{
        if(!dialog.open||$('finish').hidden)return;
        Market.ending($('car'),stamp()/530);
        setTimeout(playMovie,84);
      };
      playMovie();
    }
  }
  $('guide').onclick=()=>dialogPage('how');
  $('close').onclick=()=>dialog.close();
  $('again').onclick=()=>dialogPage('ask');$('stay').onclick=()=>dialogPage('how');
  $('wander').onclick=()=>{dialog.close();home()};
  dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
  dialog.addEventListener('close',()=>{if(!$('finish').hidden)home()});
  $('restart').onclick=$('replay').onclick=()=>{
    clearTimeout(countdown);state.lastDrop=null;dialog.close();steps.clear();state.open.fill(0);state.visited.clear();
    state.trips.clear();state.fx.clear();state.found.clear();clue(-1);store();home();request()
  };
  $('copy').onclick=$('share').onclick=async()=>{
    const root=location.hostname.endsWith('.chatgpt.site')?location.origin+location.pathname:'https://fishbone-lane.dorajackcui.chatgpt.site/market/';
    const link=root+(museum?'?level=3':cinema?'?level=2':'');
    try{await navigator.clipboard.writeText(link);if(!dialog.open)post('试玩链接已复制');$('share').textContent='已复制';setTimeout(()=>$('share').textContent='复制试玩链接',1700)}
    catch{window.prompt('复制试玩链接',link)}
  };
  const xy=e=>{
    const box=view.getBoundingClientRect();return [e.clientX-box.left,e.clientY-box.top]
  };
  function pick(x,y){
    const u=(x-cam.x)/cam.scale,v=(y-cam.y)/cam.scale;
    const pad=Math.min(64,21/cam.scale);
    if(u<0||u>W||v<0||v>H)return null;
    for(let i=0;i<5;i++)if(!targets[i].hidden&&Math.hypot(u-stops[i][0],v-stops[i][1])<Math.max(36,pad))return {target:i};
    const result=Motion.nearest(places,u,v,pad);
    if(Market.pick)return Market.pick(u,v,result,state);
    if(state.open[1]>.9&&Math.hypot(u-650,v-556)<45)return {i:1};
    // The book spines and the topmost leaves also respond outside the oval.
    if(!result&&u>1250&&u<1580&&v>1151-.48*u&&v<1315-.48*u)return {i:3};
    if(!result&&u>95&&u<434&&v>67&&v<294)return {i:0};
    return result
  }
  let gesture=null;
  function span(){
    const [[x,y],[u,v]]=[...points.values()];
    return {x:(x+u)/2,y:(y+v)/2,d:Math.max(8,Math.hypot(x-u,y-v))}
  }
  function releasePart(cancel=false){
    if(gesture?.mode!=='part')return;
    const i=gesture.hit.i,to=cancel?gesture.before:+(state.open[i]>.32);
    if(!cancel){state.visited.add(i);play(i)}
    advance(i,to)
  }
  view.addEventListener('pointerdown',e=>{
    if(e.button||points.size>=2)return;
    e.preventDefault();const [x,y]=xy(e);points.set(e.pointerId,[x,y]);view.setPointerCapture(e.pointerId);
    centerMotion=null;clue(-1);
    if(points.size===2){releasePart(true);gesture={mode:'pinch',...span(),cam:{...cam}};return}
    gesture={mode:'tap',x,y,cam:{...cam},hit:pick(x,y)}
  });
  view.addEventListener('pointermove',e=>{
    const [x,y]=xy(e);
    if(!points.has(e.pointerId)||!gesture){
      if(e.pointerType==='mouse'&&!points.size)view.style.cursor=pick(x,y)?'pointer':'grab';
      return;
    }
    points.set(e.pointerId,[x,y]);
    const g=gesture,m=g.cam;
    if(g.mode==='pinch'&&points.size>1){
      const v=span(),s=clamp(m.scale*v.d/g.d,cam.min,cam.max);
      move(limit(v.x-(g.x-m.x)*s/m.scale,v.y-(g.y-m.y)*s/m.scale,s));return;
    }
    const dx=x-g.x,dy=y-g.y,i=g.hit?.i;
    if(g.mode==='tap'&&Math.hypot(dx,dy)>6){
      g.mode=!!places[i]?.ax&&!steps.has(i)&&!state.found.has(i)&&state.open[i]<.1?'part':'pan';
      g.before=state.open[i];view.style.cursor='grabbing';
    }
    if(g.mode==='part'){state.open[i]=Math.min(1,Math.hypot(dx,dy)/clamp(places[i].ax*m.scale,36,110));request()}
    if(g.mode==='pan')move(limit(m.x+dx,m.y+dy,m.scale))
  });
  function release(e){
    if(!points.has(e.pointerId))return;
    const g=gesture;points.delete(e.pointerId);const cancel=e.type!=='pointerup';
    if(g?.mode==='tap'&&!cancel&&g.hit){
      if(g.hit.target!=null)collect(g.hit.target);else touch(g.hit.i)
    }
    releasePart(cancel);
    if(points.size){const [[x,y]]=[...points.values()];gesture={mode:'pan',x,y,cam:{...cam}}}
    else{gesture=null;view.style.cursor='grab'}
  }
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(evt,release);
  view.addEventListener('wheel',e=>{
    e.preventDefault();
    const rate=e.deltaMode===1?25:1;
    zoom(cam.scale*Math.exp(-e.deltaY*rate*(e.ctrlKey ? .009 : .0019)),...xy(e));
  },{passive:false});
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||dialog.open)return;
    if(e.key==='Escape'){clue(-1);return}
    if(['+','=','-'].includes(e.key)){zoom(cam.scale*(e.key==='-'?.83:1.2));e.preventDefault()}
    const d={ArrowLeft:[90,0],ArrowRight:[-90,0],ArrowUp:[0,90],ArrowDown:[0,-90]}[e.key];
    if(d){move(limit(cam.x+d[0],cam.y+d[1],cam.scale));e.preventDefault()}
  });
  reduced.addEventListener('change',()=>{
    state.still=reduced.matches;
    if(state.still){
      for(const [i,a] of steps)state.open[i]=a.to;
      steps.clear();state.fx.clear();state.trips.clear();state.lastDrop=null;
      syncTargets();
    }
    request();
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)request()});
  new ResizeObserver(resize).observe(view);
  resize();paintList();
  Promise.all([$('map').decode(),Market.ready]).then(()=>{$('loading').hidden=true;request();if(cam.w<610&&!state.visited.size)post('拖动画面'+findText+'，点画像看线索。',4100)}).catch(()=>{$('loading').textContent='画面没能加载，请刷新后再试。'});
})();
