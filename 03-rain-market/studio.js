// The production viewer is a second client of the game's renderer. It never
// loads game.js, advances a save, or keeps a second set of animation frames.
(async()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const {W,H,objects,places}=Gallery;
  const buttons=[...$('plates').children],stage=$('stack'),range=$('scrub'),selector=$('subject');
  const labels=[
    '先定地面坐标、展位大小和遮挡顺序。编号跟随物件，改动位置后仍能对上。',
    '生成原画时只交出建筑白模。地板留空，换展品时可以继续用这张底图。',
    '按白模画展台、标本柜和后排栏杆。移开任何一件藏品，台面都完整。',
    '单看透明画层。展品、影子、来访者和挡在前面的栏杆都能单独绘制。',
    '点图中的物件播放动作。拖动进度条，可以逐帧查看物件移开后的台面。',
    '圈出 '+places.length+' 个基础点击范围。点编号可试动作，游戏里还会检查台沿和触屏容差。'
  ];
  const pad=n=>String(n).padStart(2,'0');
  const state={open:Market.riders.map(()=>0),found:new Set(),fx:new Map(),trips:new Map(),still:false};
  let plate=4,index=2,zoom=false,progress=0,raf=0;
  // Positive time is supplied only to the selected joint. Background life is
  // frozen, so two passes through the same pose can be compared pixel for pixel.
  function render(t){
    progress=t;
    const a=objects[index];
    range.value=Math.round(t*100);$('value').value=range.value+'%';
    state.open.fill(0);state.fx.clear();
    if(index<state.open.length)state.open[index]=t;
    else if(t>0&&t<1)state.fx.set(index,-a.ms*t);
    Market.frame(state,0);
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;$('play').textContent='播放动作';
  }
  function view(n){
    plate=n;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
    $('model').hidden=n!==0;
    $('map').hidden=n===0||n===3;
    $('fittings').hidden=n<2||n===3;
    $('ink').hidden=n<3;$('zones').toggleAttribute('hidden',n!==5);
    $('plate').textContent='图 '+pad(n+1);
    $('caption').textContent=labels[n];
    if(n<3)stop();
  }
  function focus(){
    const a=places[index],s=Math.max(1.35,Math.min(3.05,W/(a.w*1.4),H/(a.h*1.6)));
    const position=(v,size)=>Math.max(1-s,Math.min(0,.5-s*v/size))*100;
    stage.style.transformOrigin='0 0';
    stage.style.transform=zoom?'translate('+position(a.x,W)+'%,'+position(a.y-(a.id==='aviary'?35:0),H)+'%) scale('+s+')':'none';
    $('zoom').setAttribute('aria-pressed',zoom);$('zoom').textContent=zoom?'看全图':'放大看';
  }
  function choose(i){
    stop();index=i;selector.value=String(i);focus();render(0);
  }
  function play(){
    if(raf){stop();return}
    if(plate<3)view(4);
    if(progress>=1)render(0);
    const ms=places[index].ms,start=performance.now()-progress*ms;
    $('play').textContent='暂停';
    function frame(now){
      render(Math.max(0,Math.min(1,(now-start)/ms)));
      if(progress<1)raf=requestAnimationFrame(frame);
      else stop()
    }
    raf=requestAnimationFrame(frame)
  }
  try{
    await Promise.all([Market.ready,$('map').decode(),$('model').decode()]);
  }catch{
    $('caption').textContent='有一张图未能载入，请刷新重试。';return
  }
  const svg=$('zones');svg.setAttribute('viewBox','0 0 '+W+' '+H);
  function draw(tag,attrs){
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
    svg.append(el);return el
  }
  for(const [i,a] of places.entries()){
    selector.add(new Option(pad(i+1)+'　'+a.label,String(i)));
    const dims={cx:a.x,cy:a.y,rx:a.w/2,ry:a.h/2};
    draw('ellipse',{...dims,class:'halo'});draw('ellipse',dims);
  }
  for(const [i,a] of places.entries()){
    draw('circle',{cx:a.x,cy:a.y,r:16.5});
    draw('text',{x:a.x,y:a.y+6}).textContent=pad(i+1);
  }
  buttons.forEach((el,i)=>el.onclick=()=>view(i));
  range.oninput=()=>{stop();if(plate<3)view(4);render(Number(range.value)/100)};
  selector.onchange=()=>{choose(+selector.value);if(plate<3)view(4)};
  $('reset').onclick=()=>choose(index);
  $('play').onclick=play;
  $('zoom').onclick=()=>{zoom=!zoom;focus()};
  function locate(e){
    const r=stage.getBoundingClientRect();
    const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    return Market.pick(x,y,Motion.nearest(places,x,y),state);
  }
  stage.onpointermove=e=>stage.style.cursor=locate(e)?'pointer':'default';
  stage.onclick=e=>{
    const hit=locate(e);if(!hit)return;
    choose(hit.i);play();
  };
  choose(index);view(4);
})();
