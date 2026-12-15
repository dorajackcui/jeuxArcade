// Street lights and desk props share the orthographic projection in office.py.
// The worker's feet stay fixed in the atlas while the joints change pose.
function makeDesk(room, still) {
  const parcel = document.getElementById('parcel');
  const fizz = room.querySelector('.fizz');
  const keys = room.querySelector('.keys');
  for (let i=0;i<12;i++) {
    const bubble = document.createElement('i');
    bubble.style.setProperty('--x', (Math.sin(i*37)*57)+'%');
    bubble.style.setProperty('--r', (.43 + i%4*.21));
    bubble.style.animationDelay = -i*.156+'s';
    fizz.append(bubble);
  }
  for (let i=0;i<60;i++) {
    if (i>=51 && i<=56) continue;
    const key = document.createElement('i');
    key.style.setProperty('--color',['#fff6d4','#ffdcab','#fff5b8','#ffcca1'][(i+Math.floor(i/12))%4]);
    key.style.animationDelay = (i%12)*-.063+'s';
    keys.append(key);
  }
  let cycle, snooze, state, frame;
  function pose(index) {
    parcel.style.setProperty('--x', index%4*100/3+'%');
    parcel.style.setProperty('--y', Math.floor(index/4)*100/3+'%');
  }
  function act(next) {
    if (state===next) return;
    state=next;
    clearTimeout(cycle);
    parcel.classList.toggle('asleep',state==='nap');
    frame=0;
    if (still.matches) return pose(0);
    function tick() {
      let delay;
      switch (state) {
        case 'nap': pose(2); return;
        case 'idle': pose(frame%2); delay=frame%2 ? 110 : 3700; break;
        case 'hop':
          if (frame===2) return act('idle');
          pose(3+frame); delay=100; break;
        case 'dance': pose(5+frame%8); delay=92; break;
        case 'cheer': pose(13+frame%2); delay=162; break;
      }
      frame++;
      cycle=setTimeout(tick,delay);
    }
    tick();
  }
  function awake() {
    clearTimeout(snooze);
    if (!still.matches) snooze=setTimeout(() => act('nap'),16000);
  }
  function calm() {
    room.classList.remove('soda','charged','party','last-call');
    act('idle');
  }
  function reset() {
    calm();
    awake();
  }
  function react(chain, complete, last) {
    if (still.matches) return;
    awake();
    if (chain>=30 || complete) room.classList.add('soda');
    if (chain>=50 || complete) room.classList.add('charged');
    if (complete) {
      room.classList.add('party');
      room.classList.toggle('last-call',last);
      act('cheer');
    } else if (chain>=10) act('dance');
    else if (chain===1 || chain%3===0) act('hop');
  }
  still.addEventListener('change', () => { state=null; reset(); });
  return {react,calm,reset};
}
