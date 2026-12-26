import {project,HOME} from './orbit.js';
const homeTray=project(HOME).tray;
// Each side has a big foreground position for the newest arrival. The previous
// occupant takes its own fixed spot in the rows behind it. Even a long ledger
// only draws the closest 100 bundles. The numeric tally always includes them all.
const floorLimit=100;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,f)=>a+(b-a)*f;
const flight=720;

export function stageLayout(width,height){
  const wide=width>=height*1.25;
  const size=wide?Math.min(width*.428,height*1.045,905):Math.min(width*.87,height*.612,705);
  const y=wide?(height-size/1.12)*.48:Math.max(0,(height*.556-size/1.12)*.6);
  const room=wide?(width-size)*.5:width*.5;
  const top=wide?height*.028:y+size/1.12+height*.014;
  const bottom=height*.99;
  const space=bottom-top;
  const pitch=room*.934;
  const star=Math.min(pitch*.95,space*.408,298);
  const rankHeight=space-star*.755;
  const center=room*.519;
  const machine={x:(width-size)*.5,y,size};
  return {width,height,wide,machine,room,center,top,bottom,pitch,star,rankHeight};
}

export function positions(L,total){
  // Keep the column count stable until a new block of 40 is needed. Each
  // new row pushes the older ranks back without crossing other bundles.
  const rows=[],last=[];
  let cols=1,space=0;
  const capacity=Math.min(floorLimit/2,Math.ceil(Math.max(1,total)/40)*20)-1;
  for(let i=1;i<=capacity;i++){
    const size=Math.min(L.pitch/i,L.rankHeight/(Math.ceil(capacity/i)*.714),L.star*.73);
    if(size>space){cols=i;space=size;}
  }
  for(let side=0;side<2;side++){
    const n=Math.floor((total+1-side)/2);
    if(!n)continue;
    const x=side?L.width-L.center:L.center;
    const count=Math.min(floorLimit/2,n)-1;
    const below=L.bottom-L.star*.754;
    for(let j=0;j<count;j++){
      const group=Math.floor(j/cols),row=Math.ceil(count/cols)-1-group;
      const dx=(j%cols-(Math.min(count-group*cols,cols)-1)/2)*space;
      const scale=1-.017*row;
      rows.push({side,id:(n-1-count+j)*2+side,x:x+dx,y:below-(row+.5)*space*.712,w:space*scale});
    }
    last.push({side,id:(n-1)*2+side,x,y:L.bottom-L.star*.375,w:L.star,lead:true});
  }
  return rows.concat(last);
}

// A single feathered spotlight texture for both lead positions. Its footprint
// stays behind the floor shadow, fading as the first bundle lands or departs.
function spotlight(){
  const c=document.createElement('canvas');
  c.width=320;c.height=480;
  const g=c.getContext('2d'),px=g.createImageData(c.width,c.height);
  for(let y=0;y<c.height;y++){
    const t=y/420;
    for(let x=0;x<c.width;x++){
      const dx=x/160-1;
      const radius=Math.hypot(dx,(y-420)/52);
      const edge=clamp((1-radius)*4);
      const floor=(.24-.09*radius)*smooth(edge)+.13*Math.max(0,1-radius);
      const distance=Math.abs(dx)/(t*.78+.06);
      const beam=.114*smooth(clamp((1-distance)*3))*smooth(clamp(t*1.6))*clamp((1.05-t)*12);
      const idx=(y*c.width+x)*4;
      px.data[idx]=255;px.data[idx+1]=194+beam*296;
      px.data[idx+2]=122+beam*536;
      px.data[idx+3]=(beam+floor)*255;
    }
  }
  g.putImageData(px,0,0);
  return c;
}
function light(ctx,L,side,brightness){
  if(!L.spot||brightness<=0)return;
  const w=Math.min(1.31*L.star,L.room*.95);
  const h=Math.min(L.star*1.93,(L.bottom-L.top)*1.04);
  const x=side?L.width-L.center:L.center;
  ctx.globalAlpha=brightness;
  ctx.drawImage(L.spot,x-w*.5,L.bottom-L.star*.154-h*.875,w,h);
  ctx.globalAlpha=1;
}

function cell(ctx,atlas,index,x,y,w){
  ctx.drawImage(atlas,index%7*288,Math.floor(index/7)*216,288,216,x-w*.5,y-w*.375,w,w*.75);
}
// Reuse the same contact shadow at every size, including the bank of small rows.
function shadow(ctx,atlas,x,y,w,amount=1){
  ctx.globalAlpha=amount;
  ctx.drawImage(atlas,0,1080,288,72,x-w*.5,y-w*.125,w,w*.25);
  ctx.globalAlpha=1;
}
function effort(ctx,p,beat){
  // Two little beads of sweat at full contraction.
  const t=(beat%1720-349)/455;
  if(t<=0||t>=1)return;
  ctx.save();
  ctx.translate(p.x,p.y);ctx.scale(p.side?-p.w:p.w,p.w);
  ctx.globalAlpha=Math.sin(Math.PI*t);
  ctx.lineCap='round';ctx.strokeStyle='#ffdfaa';ctx.lineWidth=.018;
  for(const a of [.34,1.02]){
    const x=-.102-(.11+.101*t)*Math.cos(a);
    const y=-.158-(.085+.105*t)*Math.sin(a)+.077*t*t;
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.lineTo(x-.046*Math.cos(a),y-.046*Math.sin(a));ctx.stroke();
  }
  ctx.restore();
}

// The same 17 Blender poses run forward and back, with a held contraction
// and a slightly slower release. Shift the rows by fractions of a beat.
function rep(t){
  const p=(t%1720+1720)%1720;
  if(p<530)return smooth(p/530);
  if(p<670)return 1;
  if(p<1430)return 1-smooth((p-670)/760);
  return 0;
}
export function choreography(layout,number,previous=number){
  const cast=positions(layout,number);
  const before=new Map(positions(layout,previous).map(p=>[p.id,p]));
  const {width,height}=layout;
  return function draw(ctx,atlas,now,age=Infinity,still=false,tray=homeTray){
    const inFlight=age<flight;
    const progress=smooth(clamp(age/620));
    let target=null;
    ctx.clearRect(0,0,width,height);
    for(let i=0;i<Math.min(number,2);i++)
      light(ctx,layout,i,i<previous?1:smooth(clamp((age-180)/485)));
    for(const p of cast){
      const arriving=p.id===number-1;
      if(inFlight&&arriving){target=p;continue;}
      const old=inFlight&&before.get(p.id);
      const w=old?mix(old.w,p.w,progress):p.w;
      const x=old?mix(old.x,p.x,progress):p.x;
      let y=old?mix(old.y,p.y,progress):p.y;
      const landed=age-flight;
      if(arriving&&landed<225)y-=w*.065*Math.sin(Math.PI*landed/225);
      const time=p.lead?now+p.side*264:now-p.id*67-p.side*150;
      const beat=arriving&&Number.isFinite(age)?landed:time;
      const power=still?(p.side ? .22 : .81):rep(beat);
      shadow(ctx,atlas,x+w*.026*(p.side?-1:1),(old?y:p.y)+w*.228,w*.99);
      cell(ctx,atlas,p.side*17+Math.round(16*power),x,y,w);
      if(!still&&p.lead)effort(ctx,p,beat);
    }
    if(target)fly(ctx,atlas,layout,tray,target,age);
  };
}

function fly(ctx,atlas,layout,tray,target,age,remaining=Infinity,crowd=0){
  const {machine,height}=layout;
  const u=clamp((age-100)/(flight-100)),p=smooth(u);
  const arc=Math.sin(Math.PI*u);
  // Start the bundle on the visible tray, then level it as it lands.
  const w0=machine.size*(.75-.28*crowd);
  const w=mix(w0,target.w,p)*(1+.045*Math.sin(clamp(age/100)*Math.PI));
  const x=mix(machine.x+machine.size*tray.x,target.x,p);
  const slot=machine.y+machine.size*tray.y/1.12;
  // Bundles from the back rows come down the sides, clear of the display.
  const high=Number.isFinite(remaining)&&target.y<slot;
  const y=mix(slot,target.y,high?p*p*p:p)-arc*Math.min(height*(high ? .028 : .16),w0*.29);
  shadow(ctx,atlas,target.x,target.y+target.w*.228,target.w,clamp(2*u-1));
  ctx.save();ctx.translate(x,y);ctx.rotate(tray.tilt*(1-p)+(target.side?1:-1)*arc*.38);
  if(remaining<64){
    const intake=smooth(1-remaining/64);
    ctx.translate(0,-machine.size*.09*intake);
    ctx.scale(1-.2*intake,1-.86*intake);
    ctx.globalAlpha=1-intake;
  }
  cell(ctx,atlas,34,0,0,w);ctx.restore();
}

// The same banknotes go back in reverse order. Calculate paths once per
// rewind (or resize), even if there are more bundles than will fit on stage.
export function returnFlight(layout,plan,clock=0,age=Infinity){
  const n=plan.bundles;
  const cast=positions(layout,n).sort((a,b)=>a.id-b.id);
  const before=age<flight?new Map(positions(layout,n-1).map(p=>[p.id,p])):null;
  const crowd=clamp((n-3)/12);
  for(const p of cast){
    const k=n>floorLimit?1+Math.round((p.id-n+floorLimit)*(n-1)/(floorLimit-1)):p.id+1;
    p.end=plan.arrival(k);
    const old=before?.get(p.id);
    if(old){
      const t=smooth(clamp(age/620));
      for(const key of ['x','y','w'])p[key]=mix(old[key],p[key],t);
    }
  }
  const fades=[0,1].map(i=>i<n?plan.arrival(i+1):0);
  return (ctx,atlas,ms,tray=homeTray)=>{
    ctx.clearRect(0,0,layout.width,layout.height);
    for(let i=0;i<2;i++){
      const left=fades[i]-ms;
      const firstLaunch=n===i+1&&age<flight;
      light(ctx,layout,i,smooth(clamp(firstLaunch?(age*left/fades[i]-180)/485:left/320)));
    }
    // Draw the bundles nearest the intake last to preserve the overlap.
    for(const p of cast){
      const left=p.end-ms;
      if(left<=0)continue;
      const newest=p.id===n-1;
      if(newest&&age<flight){
        fly(ctx,atlas,layout,tray,p,age*left/p.end,left);
      }else if(left<=340){
        fly(ctx,atlas,layout,tray,p,flight*left/340,left,crowd);
      }else{
        const beat=newest&&Number.isFinite(age)?age-flight:
          (p.lead?clock+p.side*264:clock-p.id*67-p.side*150);
        const strength=rep(beat-ms*1.65)*smooth(clamp((left-340)/145));
        shadow(ctx,atlas,p.x+p.w*.026*(p.side?-1:1),p.y+p.w*.228,p.w*.99);
        cell(ctx,atlas,p.side*17+Math.round(16*strength),p.x,p.y,p.w);
      }
    }
  };
}

export function workout(canvas,machine,motion,engine){
  const ctx=canvas.getContext('2d'),spot=spotlight();
  let reverse=null,tray=homeTray,layout,draw,atlas,loaded=false,count=0,visible=false,frozen=false;
  let raf=0,changed=-Infinity,last=-Infinity,landing=false,now=0,previousTime=0;
  function stop(){
    cancelAnimationFrame(raf);raf=0;previousTime=0;
  }
  function render(t,force=false){
    raf=0;
    if(!visible||document.hidden||!draw||!loaded||!count)return;
    if(reverse){
      reverse.draw(ctx,atlas,reverse.elapsed,tray);
      return;
    }
    if(previousTime)now+=Math.max(0,t-previousTime);
    previousTime=t;
    const age=now-changed;
    if(landing&&age>=flight){landing=false;engine.land();}
    if(force||now-last>=(age<flight?15:40)){
      draw(ctx,atlas,now,age,motion.matches,tray);last=now;
    }
    if(!frozen&&!motion.matches)raf=requestAnimationFrame(render);
  }
  function restart(){
    stop();
    if(visible&&count)render(performance.now(),true);
    else if(layout)ctx.clearRect(0,0,layout.width,layout.height);
  }
  function resize(){
    if(!visible)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const d=Math.min(devicePixelRatio||1,2,Math.sqrt(1550000/(w*h)));
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    layout=stageLayout(w,h);
    layout.spot=spot;
    machine.style.width=layout.machine.size+'px';machine.style.top=layout.machine.y+'px';
    const rest=layout.wide?0:(h-layout.machine.size/1.12)/2-layout.machine.y;
    machine.style.setProperty('--at-rest',rest+'px');
    draw=choreography(layout,count);
    if(reverse)reverse.draw=returnFlight(layout,reverse.plan,now,reverse.age);
    restart();
  }
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener('visibilitychange',restart);
  motion.addEventListener?.('change',()=>{changed=-Infinity;landing=false;restart();});
  return {
    aim(next){
      tray=next;
      if(frozen&&now-changed<flight)restart();
    },
    enter(){
      visible=true;
      if(!atlas){
        atlas=new Image();
        atlas.onload=()=>{loaded=true;restart();};
        atlas.src='./assets/bundles.webp';
      }
      resize();
      requestAnimationFrame(()=>machine.classList.add('mounted'));
    },
    rewind(plan,elapsed){
      if(!layout||!plan.bundles)return;
      if(!reverse){
        stop();landing=false;
        const age=now-changed;
        reverse={plan,age,draw:returnFlight(layout,plan,now,age)};
      }
      reverse.elapsed=elapsed;
      if(loaded)reverse.draw(ctx,atlas,elapsed,tray);
    },
    update(n,paused,live=false){
      if(reverse){reverse=null;count=-1;}
      if(!visible)return;
      if(n===count&&paused===frozen)return;
      if(n!==count){
        const launch=live&&n===count+1&&loaded&&!motion.matches;
        changed=launch?now:-Infinity;landing=launch;
        if(launch)engine.band();
        if(layout)draw=choreography(layout,n,launch?count:n);
        count=n;
      }
      frozen=paused;
      restart();
    },
    clear(){
      reverse=null;count=0;changed=-Infinity;landing=false;restart();
    }
  };
}
