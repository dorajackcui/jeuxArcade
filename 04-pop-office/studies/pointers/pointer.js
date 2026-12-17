// All shapes are 46-unit vector drawings. The origin is the actual input
// coordinate. Only the object above it moves, never the hit point.
const tools = [
  {label:'红头图钉', file:'pin', x:4, y:42, angle:-49},
  {label:'铅笔橡皮', file:'rubber', x:6, y:40, angle:-48},
  {label:'水滴', file:'drop', x:23, y:41, angle:-90}
];

function pose(ctx,i,t) {
  const item=tools[i];
  // A very short stroke, a longer recoil, then settle back into the hover.
  const ease=(from,to)=>Math.max(0,Math.min(1,(t-from)/(to-from)));
  const press=Math.sin(1.57*ease(0,38))*(1-ease(38,98))**2;
  const bounce=Math.sin(Math.PI*ease(38,235))*(1-ease(38,235))**1.4;
  const air=1-press+1.5*bounce;
  ctx.save();
  ctx.scale(1,.47);
  const r=[6.8,10,7][i]+air;
  const shadow=ctx.createRadialGradient(0,0,0,0,0,r);
  shadow.addColorStop(0,'rgba(57,25,86,'+(.63-.21*air)+')');
  shadow.addColorStop(1,'rgba(57,25,86,0)');
  ctx.fillStyle=shadow;
  ctx.fillRect(-r,-r,2*r,2*r);
  ctx.restore();

  ctx.save();
  const a=item.angle*Math.PI/180;
  const d=(i===2 ? 5.8 : 4)*air-1.2;
  ctx.rotate(a);
  ctx.translate(d,0);
  if(i===0) ctx.rotate(.15*bounce-.076*press);
  if(i===1) ctx.scale(1-.16*press+.066*bounce,1+.21*press-.05*bounce);
  if(i===2) ctx.scale(1-.42*press+.29*bounce,1+.32*press-.22*bounce);
  ctx.rotate(-a);
  ctx.shadowColor='#39215566';
  ctx.shadowOffsetY=1.65*ctx.getTransform().a;
  ctx.shadowBlur=1.85*ctx.getTransform().a;
  ctx.drawImage(item.image,-item.x,-item.y,46,46);
  ctx.restore();
}

async function mount() {
  const grid=document.getElementById('grid');
  const tray=document.createElement('nav');
  tray.setAttribute('aria-label','选择戳泡工具');
  tray.id='tools';
  const head=document.createElement('canvas');
  head.id='tool';
  head.setAttribute('aria-hidden','true');
  head.hidden=true;
  const ctx=head.getContext('2d');
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let choice=0, since=-Infinity, frame=0, dismiss, size;
  await Promise.all(tools.map(async(item,i)=>{
    const img=new Image();
    img.src=item.src;
    img.alt='';
    // Rasterise the small SVG once at high resolution, including for HiDPI.
    await img.decode();
    item.image=img;
  }));
  for(const [i,item] of tools.entries()){
    const b=document.createElement('button');
    b.type='button';
    b.title=item.label+' ('+(i+1)+')';
    b.setAttribute('aria-label',item.label);
    b.setAttribute('aria-keyshortcuts',String(i+1));
    b.append(item.image);
    b.onclick=()=>choose(i);
    tray.append(b);
  }
  function choose(index){
    choice=index;
    [...tray.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===choice)));
    since=-Infinity;
    draw();
  }
  function draw(){
    cancelAnimationFrame(frame);
    const t=still.matches ? Infinity : performance.now()-since;
    ctx.resetTransform();
    ctx.clearRect(0,0,head.width,head.height);
    ctx.translate(head.width/2,head.height*.75);
    ctx.scale(head.width/110,head.height/86);
    pose(ctx,choice,t);
    if(t<235 && !head.hidden)frame=requestAnimationFrame(draw);
  }
  function resize(){
    size=Math.min(48,Math.max(33,parseFloat(getComputedStyle(document.documentElement).fontSize)*5.3))/46;
    const dpr=Math.min(3,window.devicePixelRatio||1);
    head.width=Math.round(110*size*dpr);
    head.height=Math.round(86*size*dpr);
    head.style.width=(110*size)+'px';
    head.style.height=(86*size)+'px';
    hide();
  }
  function move(e){
    if(!e.isPrimary)return;
    clearTimeout(dismiss);
    head.style.transform='translate3d('+(e.clientX-size*55)+'px,'+(e.clientY-size*64.5)+'px,0)';
    if(head.hidden){
      head.hidden=false;
      draw();
    }
  }
  function hide(){
    head.hidden=true;
    cancelAnimationFrame(frame);
    since=-Infinity;
    clearTimeout(dismiss);
  }
  function leave(e){
    if(e.pointerType==='touch'){
      if(e.isPrimary)dismiss=setTimeout(hide,235);
    }else hide();
  }
  document.body.append(tray,head);
  resize();
  choose(0);
  addEventListener('resize',resize);
  addEventListener('blur',hide);
  addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||document.querySelector('dialog[open]'))return;
    if(/^[123]$/.test(e.key))choose(+e.key-1);
  });
  grid.addEventListener('pointermove',move,true);
  grid.addEventListener('pointerdown',move,true);
  grid.addEventListener('pointerenter',move);
  grid.addEventListener('pointerleave',leave);
  grid.addEventListener('pointercancel',hide);
  grid.addEventListener('pointerup',e=>{if(e.pointerType==='touch')leave(e)});
  grid.addEventListener('poke',()=>{
    if(head.hidden)return;
    since=performance.now();
    draw();
  });
  document.getElementById('book').addEventListener('click',hide);
  document.body.classList.add('picking');
}
mount();
