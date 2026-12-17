// A short wake of reflected window light, drawn in the sheet's perspective.
// Droplets leave the plane of the film as the pocket opens.
function makeEffects(canvas, still) {
  const ctx = canvas.getContext('2d');
  const cream = '#fffde8';
  const star = new Path2D('M0 -1 Q.18 -.15 .84 0 Q.18 .15 0 1 Q-.18 .15 -.84 0 Q-.18 -.15 0 -1');
  const particles = [];
  const turn = Math.PI*2;
  let frame = 0;
  let lastBurst = 0, density = 0;
  let lastHit = null;
  still.addEventListener('change',clear);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clear();
  }

  function clear() {
    ctx.clearRect(0,0,innerWidth,innerHeight);
    particles.length = 0;
    density = 0;
    lastHit = null;
  }

  // Bake an airy, see-through version of a dome once. The double reflection
  // and the crescent at the foot of the bubble match the big plastic caps.
  function makeBead() {
    const img = document.createElement('canvas');
    img.width = img.height = 80;
    const c = img.getContext('2d');
    const gloss = c.createRadialGradient(40,40,10,40,40,38);
    gloss.addColorStop(0,'#ddffff2a');
    gloss.addColorStop(.68,'#80eaff40');
    gloss.addColorStop(.8,'#8d85ff83');
    gloss.addColorStop(.91,'#6cfff4dc');
    gloss.addColorStop(1,cream);
    c.beginPath();
    c.arc(40,40,38,0,turn);
    c.fillStyle=gloss;
    c.fill();
    c.strokeStyle='#eaffff';
    c.lineWidth=3;
    c.stroke();
    c.lineCap='round';
    c.lineWidth=5;
    c.beginPath();
    c.arc(40,40,32,.16,1.74);
    c.strokeStyle='#fff0cc';
    c.stroke();
    c.fillStyle=cream;
    c.beginPath();
    c.ellipse(23,20,11,6,-.73,0,turn);
    c.moveTo(42,11);
    c.arc(39,11,3.4,0,turn);
    c.fill();
    return img;
  }
  const bead = makeBead();

  // The colour lives in the liquid, under a reflection of the window.
  // Share the small shaded discs and their glow across the whole sheet.
  const inks = ['#ff477e','#ffb525','#17ebd2','#b189ff','#ff805b'].map(color=>{
    const img=document.createElement('canvas');
    img.width=img.height=80;
    const c=img.getContext('2d');
    const body=c.createRadialGradient(50,55,1,40,40,39);
    body.addColorStop(0,'#fff9c9');
    body.addColorStop(.39,color+'da');
    body.addColorStop(1,color);
    c.fillStyle=body;
    c.beginPath();
    c.arc(40,40,39,0,turn);
    c.fill();
    c.fillStyle=cream;
    c.beginPath();
    c.ellipse(26,21,14,8,-.58,0,turn);
    c.fill();
    c.beginPath();
    c.arc(40,40,34,.28,1.28);
    c.lineCap='round';
    c.lineWidth=5;
    c.strokeStyle='#fffbd7da';
    c.stroke();
    const halo=document.createElement('canvas');
    halo.width=halo.height=48;
    const g=halo.getContext('2d');
    const light=g.createRadialGradient(24,24,0,24,24,24);
    light.addColorStop(0,color);
    light.addColorStop(.3,color+'90');
    light.addColorStop(1,color+'00');
    g.fillStyle=light;
    g.fillRect(0,0,48,48);
    return {color,img,halo};
  });
  const nightInks=[[0,1,2],[1,3,4],[2,0,4]];
  const dayInks=[[2,1,0],[0,2,3]];
  const room=canvas.closest('main');
  // A short meniscus between the opening seam and the drop. Its neck
  // pinches off early, leaving just the round head to fall back down.
  const neck=new Path2D('M0 -.93 C-1.12 -1 -1.41 .08 -2.78 .17 Q-3.24 .28 -2.73 .39 C-1.32 .34 -1.13 1.12 0 .96Z');

  function drop(ink,x,y,r,angle,stretch,pull,night) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(r,r);
    if(night)ctx.drawImage(ink.halo,-3.1,-3.1,6.2,6.2);
    if(pull>0) {
      ctx.save();
      ctx.scale(pull,1);
      ctx.fillStyle=ink.color;
      ctx.fill(neck);
      ctx.restore();
    }
    ctx.drawImage(ink.img,-stretch,-1,stretch*2,2);
    ctx.restore();
  }

  function scatter(hit,angle,bonus,crowded) {
    const {spot:{x,y,step,depth},open,night,palette,index}=hit;
    const count=crowded ? 3 : bonus ? 6 : 4;
    const jets=[];
    for(let i=0;i<count;i++) {
      // Unequal lobes, with one lobe continuing the direction of the swipe.
      const a=(hit.direction ?? angle)+turn*(i+.42*(Math.random()-.5))/count;
      const reach=(crowded ? .58 : .70)+.21*Math.random();
      const ink=inks[palette[(index+i)%3]];
      const size=(.069+.029*Math.random())*(crowded ? .78 : 1);
      const delay=Math.random()*.065;
      const lift=.13+Math.random()*.21;
      const add=(dir,distance,height,r,wait,life)=>jets.push({
        x:Math.cos(dir)*distance,y:Math.sin(dir)*distance*depth/step,
        height,ink,size:r,delay:wait,life
      });
      add(a,reach,lift,size,delay,.77+Math.random()*.15);
      // A smaller bead tears away from the same lobe at a different speed.
      if(!crowded || i===0) add(a+(i%2 ? .32 : -.29),reach*.78,lift*1.24,
        size*.47,delay+.075,.60+Math.random()*.19);
    }
    particles.push({kind:'splash',x,y,start:open,unit:step,jets,night,
      duration:crowded?320:bonus?530:460});
  }

  function drawSplash(p,t) {
    for(const jet of p.jets) {
      const u=(t-jet.delay)/jet.life;
      if(u<=0 || u>=1)continue;
      // The head slows horizontally while it rises, then tips down.
      const reach=1-.78*(1-u)**3;
      const speed=2.34*(1-u)**2;
      const x=jet.x*reach;
      const y=jet.y*reach-4*jet.height*u*(1-u)+.23*u*u;
      const dir=Math.atan2(jet.y*speed-4*jet.height*(1-2*u)+.46*u,jet.x*speed);
      const r=jet.size*Math.min(1,.46+9*u)*(1-.78*u*u);
      const pull=Math.max(0,1-u/.37);
      ctx.globalAlpha=Math.min(1,16*u,(1-u)*3.1);
      drop(jet.ink,x,y,r,dir,1+.61*pull+.26*u*u,1.43*pull,p.night);
    }
  }

  // Only direct hits hand a coloured drop to the next pop. Several hits
  // sampled together each get a short hop, without queuing the actual pops.
  function link(hit,type) {
    const prev=lastHit;
    lastHit=hit;
    const peek=type==='peek';
    if(!prev || hit.night!==prev.night || hit.at-prev.at>(peek ? 680 : 460))return;
    const {x,y,step}=prev.spot;
    const dx=hit.spot.x-x,dy=hit.spot.y-y;
    const unit=(step+hit.spot.step)*.5;
    const length=Math.hypot(dx,dy)/unit;
    if(length<.35 || length>(peek ? 4.6 : 2.4))return;
    const start=Math.min(hit.at+64,Math.max(hit.at,prev.open-18));
    hit.open=start+55;
    hit.palette=prev.palette;
    hit.index=prev.index+1;
    hit.direction=Math.atan2(dy,dx);
    particles.push({
      kind:'hop',x,y,unit,start,dx:dx/unit,dy:dy/unit,night:hit.night,
      duration:128+Math.min(62,Math.max(0,length-1)*28),
      ink:inks[hit.palette[hit.index%3]]
    });
  }

  function drawHop(p,t) {
    // A pair of droplets follow a ballistic path. Never draw the path itself.
    const lift=p.auto ? .11 : .21;
    const lead=p.auto ? .069 : .091;
    const hop=(u,r)=>{
      if(u<=0 || u>=1)return;
      const k=.15+.74*u;
      const x=p.dx*k,y=p.dy*k-4*lift*u*(1-u);
      const angle=Math.atan2(.74*p.dy-4*lift*(1-2*u),.74*p.dx);
      ctx.globalAlpha=Math.min(1,8*u,4*(1-u));
      drop(p.ink,x,y,r,angle,1.36,.76,p.night);
    };
    if(!p.auto)hop(t-.18,lead*.48);
    hop(t,lead);
  }

  function arc(r,from,to,color,width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(0,0,r,from,to);
    ctx.stroke();
  }

  function draw(now) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const t = (now - p.start) / p.duration;
      if (t >= 1) {
        particles.splice(i, 1);
        continue;
      }
      if (t < 0) continue;
      const travel = 1 - (1 - t) ** 3;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(p.unit, p.unit);
      if (p.kind === 'splash') {
        drawSplash(p,t);
      } else if (p.kind === 'hop') {
        drawHop(p,t);
      } else if (p.kind === 'wake') {
        // Light skims the weld instead of circling the spent pocket.
        ctx.scale(1,p.aspect);
        ctx.globalAlpha=.83*Math.sin(Math.PI*t);
        ctx.rotate(p.angle+t*.92);
        ctx.lineCap='round';
        arc(.408,.4,1.62,cream,.032*(1-.6*t));
        arc(.398,3.3,3.93,'#cdfffa',.023);
      } else if (p.kind === 'shimmer') {
        ctx.scale(1,p.aspect);
        ctx.globalAlpha = .72*Math.sin(t*Math.PI);
        ctx.rotate(p.angle-1.52+1.42*t);
        ctx.lineCap = 'round';
        arc(.39,0,1.36,'#d4fff2',.034);
        arc(.416,.12,1.1,'#fffbbe',.018);
        if (p.star) {
          ctx.translate(.37,.16);
          ctx.scale(.102,.116);
          ctx.fillStyle=cream;
          ctx.fill(star);
        }
      } else if (p.kind === 'snap') {
        ctx.scale(1,p.aspect);
        ctx.lineCap = 'round';
        ctx.globalAlpha = 1 - t;
        // The light compressed into the lower lip escapes as the seam opens.
        const r=.16+.337*travel;
        arc(r,.53,1.56,cream,.085*(1-t)**3);
        ctx.rotate(p.angle);
        arc(r,.16,2.4,cream,.052*(1-t));
        arc(r,2.8,3.23,'#edffff',.031*(1-t));
        arc(r,3.82,5.96,'#edffff',.044*(1-t));
      } else {
        const rise = p.kind==='mist' ? t*1.16 : t*.5;
        ctx.translate(p.dx*travel+Math.sin(t*5+p.angle)*t*.071,p.dy*travel-rise);
        ctx.globalAlpha = Math.min(1,(1-t)*3.2);
        const size=p.size*Math.min(1,t*12+.18)*(1-.38*t);
        if (p.kind === 'star') {
          ctx.rotate(.3*Math.sin(t*7));
          ctx.scale(size,size);
          ctx.fillStyle = cream;
          ctx.fill(star);
        } else {
          ctx.drawImage(bead,-size,-size,2*size,2*size);
        }
      }
      ctx.restore();
    }
    frame = particles.length ? requestAnimationFrame(draw) : 0;
  }

  function burst(spot, streak, bonus, type, direct=true) {
    if (still.matches) return;
    const {x,y,step,depth}=spot;
    const start = performance.now();
    const level = streak>=50 ? 4 : streak>=30 ? 3 : streak>=10 ? 2 : streak>=3 ? 1 : 0;
    const unit = Math.min(step,innerHeight*.145);
    // Stay legible through fast drags, a full gold wave or multi-touch.
    density=1+density*Math.exp(-(start-lastBurst)/120);
    lastBurst=start;
    const crowded=density>2.65 || (type==='gold' && streak>1);
    const n=crowded ? 0 : bonus || type==='giant' ? 2 : 1;
    const angle = Math.random()*turn;
    const open = start+(type==='mini' ? 19 : type==='giant' || type==='jelly' ? 37 : 28);
    const night=room.classList.contains('night');
    const groups=night?nightInks:dayInks;
    const palette=type==='gold'?[1,4,0]:groups[Math.floor(Math.random()*groups.length)];
    const hit={spot,at:start,open,night,palette,index:0};
    if(direct) link(hit,type);
    scatter(hit,angle,bonus,crowded);
    particles.push({x,y,unit:step,start:open,angle,aspect:depth/step,kind:'snap',duration:162});
    if (level && !(crowded && hit.index)) particles.push({x,y,unit:step,start:start+58,angle:angle*.24,
      aspect:depth/step,kind:'wake',duration:208+level*32});
    for (let i=0;i<n;i++) {
      const a=angle+i*turn/n;
      const speed = (bonus ? .76 : .36) + Math.random()*.22;
      particles.push({
        x,y,start:open,unit,angle:a,kind:'mist',
        dx:Math.cos(a)*speed,dy:Math.sin(a)*speed*.68-.14,
        duration:295+Math.random()*238+level*34,size:.035+Math.random()*.061
      });
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function shimmer({x,y,step,depth},start,angle,glint) {
    particles.push({kind:'shimmer', x,y,unit:step,aspect:depth/step,star:glint,angle,start,duration:264});
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function trace(from, to, delay, interval, bolt) {
    if (still.matches) return;
    const dx = to.x - from.x, dy = to.y - from.y;
    particles.push({
      kind:'hop',auto:true,start:performance.now()+delay,duration:interval+22,
      x:from.x,y:from.y,unit:from.step,dx:dx/from.step,dy:dy/from.step,
      ink:inks[bolt?4:1],night:room.classList.contains('night')
    });
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function celebrate() {
    if (still.matches) return;
    const unit = Math.min(innerHeight, innerWidth)/8;
    const start = performance.now();
    for (let i=0;i<36;i++) {
      const side = i%2 ? -1 : 1;
      particles.push({
        kind:i%4===0 ? 'star' : 'mist',x:innerWidth*(.5-side*.46), y:innerHeight*.80,
        unit, start:start+Math.random()*340,duration:896+Math.random()*482,
        dx:side*(.1+Math.random()*3),dy:-1-Math.random()*4.7,
        angle:Math.random()*turn,size:.045+Math.random()*.13
      });
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }
  return {burst,trace,shimmer,clear,resize,celebrate,unlink(){lastHit=null}};
}
