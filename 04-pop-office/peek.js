// Only the air moves. Every seal has a resting shape, even during a miss.
const peekSide = 4;
// The seal takes up slack while the dent holds, releases quickly and
// settles. Both curves meet at half height, when a refill can be tapped.
function inflatedHeight(t) {
  if (t<=0 || t>=1) return t<=0 ? 0 : 1;
  if (t<.38) {
    const u=t/.38;
    return u*(.35+.15*u);
  }
  if (t<.68) {
    const u=(t-.38)/.30;
    return .5+u*(.513+u*(.474-.487*u));
  }
  const u=(t-.68)/.32;
  return 1-.057*(1-.55*u)*Math.sin(Math.PI*u)**2;
}

function collapsePocket(level, t) {
  const ease = v => v*v*(3-2*v);
  return {
    air:level*(1-ease(Math.max(0,(t-.12)/.88))),
    dent:(.59+.41*Math.sin(t*Math.PI))*(1-ease(Math.max(0,(t-.56)/.44)))
  };
}

function makePeek(cells, surface, still) {
  const tray = document.getElementById('album');
  const rise = 465, retreat = 620, press = 146;
  const ease = t => t*t*(3-2*t);
  const state = cells.map((el,i) => ({
    el,i,air:0,dent:0,phase:'down',at:0,rest:0
  }));
  let time=0, last=null, next=0, frame, closed=false, previous=-1, starting=3;

  function ready(c) {
    return !!c && c.phase!=='pop' && c.air>.13;
  }
  function mark(c) {
    const up=ready(c);
    const height=still.matches ? Number(up) : c.air;
    if (height!==c.height) {
      c.height=height;
      c.el.style.setProperty('--lift',height.toFixed(3));
    }
    if (c.up===up) return;
    c.up=up;
    c.el.classList.toggle('raised',up);
    c.el.setAttribute('aria-disabled',String(!up));
    c.el.setAttribute('aria-label',(up?'鼓起的泡泡 ':'瘪泡泡 ')+(c.i+1));
  }

  function inflate() {
    const free=state.filter(c=>c.phase==='down' && time>=c.rest && c.i!==previous);
    const distant=free.filter(c=>!state.some(b=>{
      if (b.phase==='down'||b.phase==='pop') return false;
      const dx=b.i%peekSide-c.i%peekSide;
      const dy=Math.floor(b.i/peekSide)-Math.floor(c.i/peekSide);
      return Math.abs(dx)+Math.abs(dy)===1;
    }));
    const bag=distant.length?distant:free;
    const c=bag[Math.floor(Math.random()*bag.length)];
    if (!c) return;
    previous=c.i;
    c.at=time;
    c.end=time+rise+1310+860*Math.random();
    c.phase='rise';
    if (!still.matches) c.el.classList.add('rising');
  }

  function relax(c) {
    c.air=c.dent=0;
    c.phase='down';
    c.rest=time+950;
  }

  function tick(now) {
    if (closed) return;
    frame=requestAnimationFrame(tick);
    if (document.hidden || tray.open) {last=null;return}
    if (last!==null) time+=Math.max(0,Math.min(75,now-last));
    last=now;
    let active=0, changed=false;
    for (const c of state) {
      if (c.phase==='down') continue;
      if (c.phase==='rise') {
        // Lift the collapsed crown first, then stretch past the shoulder
        // and settle. Neither motion changes the size of the welded foot.
        const t=Math.min(1,(time-c.at)/rise);
        c.air=inflatedHeight(t);
        if (t>=1) {c.air=1;c.phase='full';c.el.classList.remove('rising')}
        changed=true;
      }
      if (c.phase==='full' && time>=c.end) c.phase='retreat';
      if (c.phase==='retreat') {
        const t=Math.min(1,(time-c.end)/retreat);
        c.air=1-ease(t);
        if (t>=1) relax(c);
        changed=true;
      }
      if (c.phase==='pop') {
        const t=Math.min(1,(time-c.at)/press);
        const shape=collapsePocket(c.level,t);
        c.air=shape.air;
        c.dent=shape.dent;
        if (t>=1) relax(c);
        changed=true;
      }
      mark(c);
      if (c.phase!=='down' && c.phase!=='pop') active++;
    }
    if (!active) next=Math.min(next,time+145);
    if (time>=next && active<4) {
      inflate();
      if(starting) starting--;
      next=time+(starting?176:520+330*Math.random());
    }
    if (changed) surface.refresh();
  }
  for (const c of state) mark(c);
  frame=requestAnimationFrame(tick);
  function pause(){last=null}
  document.addEventListener('visibilitychange',pause);
  return {
    cells:state,
    pop(i) {
      const c=state[i];
      if (!ready(c)||tray.open||document.hidden) return false;
      c.at=time;c.level=c.air;c.dent=.55;c.phase='pop';
      c.el.classList.remove('rising');
      mark(c);surface.refresh();
      next=Math.min(next,time+180+205*Math.random());
      return true;
    },
    close() {
      closed=true;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange',pause);
    }
  };
}
