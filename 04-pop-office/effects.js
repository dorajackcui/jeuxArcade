// A short wake of reflected window light, drawn in the sheet's perspective.
// Only the little air pockets that escape from the film rise in screen space.
function makeEffects(canvas, still) {
  const ctx = canvas.getContext('2d');
  const cream = '#fffde8';
  const star = new Path2D('M0 -1 Q.18 -.15 .84 0 Q.18 .15 0 1 Q-.18 .15 -.84 0 Q-.18 -.15 0 -1');
  const particles = [];
  const turn = Math.PI*2;
  let frame = 0;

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
      if (p.kind === 'wake') {
        // A travelling reflection clings to the circular heat seal. Its
        // centre stays transparent so the collapsed facets remain visible.
        ctx.scale(1,p.aspect);
        ctx.globalAlpha = Math.min(1,t*14)*(1-t*t);
        ctx.rotate(-.24+p.angle+t*1.45);
        const gloss = ctx.createConicGradient?.(0,0,0) || ctx.createLinearGradient(-.4,-.3,.4,.3);
        gloss.addColorStop(0,'#fffab4');
        gloss.addColorStop(.18,'#ffce97');
        gloss.addColorStop(.36,'#fff0cf');
        gloss.addColorStop(.52,'#a3fbf8');
        gloss.addColorStop(.74,'#a4ffe5');
        gloss.addColorStop(.94,'#fffedf');
        gloss.addColorStop(1,'#fffab4');
        const thickness = .053*(1-.68*t);
        arc(.401,0,turn,gloss,thickness);
        ctx.lineCap = 'round';
        arc(.378,3.42,4.12,cream,thickness*.62);
        arc(.416,.68,1.18,'#fffcea',thickness*.58);
        ctx.globalAlpha *= .22;
        arc(.369,0,turn,gloss,.12);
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
      } else if (p.kind === 'arc') {
        // A bright crease springs from one special pocket to the next.
        const head = Math.min(1,t*3);
        const tail = Math.max(0,(3*t-1)/2);
        const length = head-tail;
        ctx.rotate(p.angle);
        ctx.translate(p.distance*tail,0);
        ctx.scale(p.distance*length,length);
        ctx.globalAlpha = Math.min(1,1.6*(1-t));
        ctx.strokeStyle = p.color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.lineTo(.42,.054);
        ctx.lineTo(.58,-.065);
        ctx.lineTo(1,0);
        ctx.lineWidth = .116;
        ctx.stroke();
        ctx.lineWidth = .054;
        ctx.strokeStyle = cream;
        ctx.stroke();
        ctx.translate(1,0);
        ctx.scale(.14,.16);
        ctx.fillStyle = '#fff';
        ctx.fill(star);
      } else if (p.kind === 'snap') {
        ctx.scale(1,p.aspect);
        ctx.rotate(p.angle);
        ctx.lineCap = 'round';
        ctx.globalAlpha = 1 - t;
        const r=.26+.34*travel;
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

  function burst({x,y,step,depth}, streak, bonus, type) {
    if (still.matches) return;
    const start = performance.now();
    const level = streak>=50 ? 4 : streak>=30 ? 3 : streak>=10 ? 2 : streak>=3 ? 1 : 0;
    const unit = Math.min(step,innerHeight*.145);
    const n = type==='gold' ? 2 : bonus ? 9 : type==='giant' ? 7 : 2+level;
    const angle = Math.random()*turn;
    particles.push({x,y,unit:step,start,angle,aspect:depth/step,kind:'snap',duration:172});
    if (level) particles.push({x,y,unit:step,start:start+58,angle:angle*.24,
      aspect:depth/step,kind:'wake',duration:350+level*184});
    for (let i=0;i<n;i++) {
      const a=angle+i*turn/n;
      const speed = (bonus ? .76 : .36) + Math.random()*.22;
      particles.push({
        x,y,start,unit,angle:a,kind:i%3===2 ? 'star' : 'mist',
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
      kind:'arc', start:performance.now()+delay, duration:interval*3,
      x:from.x, y:from.y, unit:from.step, angle:Math.atan2(dy,dx),
      distance:Math.hypot(dx,dy)/from.step, color:bolt ? '#f69853' : '#ffc36d'
    });
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function celebrate(last) {
    if (still.matches) return;
    const unit = Math.min(innerHeight, innerWidth)/8;
    const start = performance.now();
    for (let i=0;i<(last?86:36);i++) {
      const side = i%2 ? -1 : 1;
      particles.push({
        kind:i%4===0 ? 'star' : 'mist',x:innerWidth*(.5-side*.46), y:innerHeight*.80,
        unit, start:start+Math.random()*(last ? 880 : 340),duration:896+Math.random()*482,
        dx:side*(.1+Math.random()*3),dy:-1-Math.random()*4.7,
        angle:Math.random()*turn,size:.045+Math.random()*.13
      });
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }
  return {burst,trace,shimmer,clear,resize,celebrate};
}
