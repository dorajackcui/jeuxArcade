(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const grid = $('grid');
  const count = $('count');
  const sound = $('sound');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  const board = grid.closest('.board');
  const room = document.querySelector('main');
  const entry = new URLSearchParams(location.search);
  const films = {
    classic: ['解压气泡膜', '清脆连响，星星和闪电接力', 'aqua'],
    jelly: ['果冻气泡膜', '软软压下，晃一晃再弹开', 'jelly'],
    giant: ['巨型气泡膜', '12 颗厚泡，低沉又解压', 'giant'],
    mini: ['迷你气泡膜', '96 颗小泡，一口气扫过去', 'mini'],
    gold: ['黄金摸鱼膜', '戳一颗，金色波纹传遍整张', 'amber'],
    overtime: ['无限加班膜', '原地慢慢充气，鼓到一半就能再戳', 'overtime'],
    peek: ['打地鼠', '四行四列，戳鼓起来的泡泡', 'peek']
  };
  let type = 'classic', total = 54;
  const specials = [];
  function drawFilm() {
    if (serial === 2) return 'jelly';
    if (serial === 3) return 'giant';
    if (serial % 2 === 0) return serial % 4 ? 'jelly' : 'classic';
    if (!specials.length) specials.push('mini', 'gold', 'overtime', 'giant');
    return specials.splice(Math.floor(Math.random()*specials.length), 1)[0];
  }
  const contacts = new Map();
  const cells = [];
  const pending = new Set();
  const animations = new WeakMap();
  const surface = makeSurface($('surface'), grid, still, regrow);
  const audio = makePopSound();
  const fx = makeEffects($('fx'), still);
  const glove = makeGlove(grid, still);
  const album = makeAlbum(read,save,films,selectFilm);
  let peek = null, saved = null;
  const desk = makeDesk(room, still);
  const queued = new Set();
  let serial = 1, sheetSpecial=[];
  let popped = 0;
  let chain = 0;
  let expires = 0;
  let focus = 0;
  let finishTimer, reactionTimer;
  let bounds, columns, rows, perspective, centers;
  let best = Number(read('best')) || 0;
  let audible = read('sound') !== 'off';

  function read(key) {
    try { return localStorage.getItem('pop-office.' + key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem('pop-office.' + key, value); } catch {}
  }
  // The tray samples the same baked domes as the low-power renderer.
  for (const modal of [$('album'), $('book')]) {
    modal.style.setProperty('--domes', 'url("' + $('domes').src + '")');
    modal.style.setProperty('--atlas', domeCount*200+'%');
  }
  const motes = document.querySelector('.motes');
  for (let i = 0; i < 16; i++) {
    const mote = document.createElement('i');
    const size = .21 + (i%5)*.067;
    const x = i%2 === 0 ? 2+(i*17)%16 : 82+(i*11)%16;
    const y = 8+(i*13)%88;
    Object.assign(mote.style, {
      width:size+'rem',height:size+'rem',left:x+'%',top:y+'%',
      animationDelay:-(i*.81)+'s'
    });
    motes.append(mote);
  }
  $('best').textContent = best;
  sound.setAttribute('aria-pressed', audible);
  if (audible) audio.prepare();

  // A touch or pen may grant audio activation only on release. Retry the
  // unlock there without triggering another pop or delaying the visual.
  function unlockSound() {
    if (audible) audio.prime();
  }
  document.addEventListener('pointerdown',unlockSound,true);
  document.addEventListener('keydown',unlockSound,true);
  document.addEventListener('pointerup',e=>{
    if(e.pointerType!=='mouse')unlockSound();
  },true);
  document.addEventListener('touchend',unlockSound,{capture:true,passive:true});

  // Lighting belongs to the desk. Do not reload a pocket, restart a timer
  // or advance the film when only the light has changed.
  function setNight(dark) {
    room.classList.toggle('night',dark);
    $('night').setAttribute('aria-pressed',dark);
    surface.relight(dark);
  }
  $('night').addEventListener('click', () => {
    const dark=!room.classList.contains('night');
    setNight(dark);
    save('time',dark ? 'night' : 'day');
  });

  function animate(el, frames, duration) {
    if (still.matches) return;
    animations.get(el)?.cancel();
    animations.set(el, el.animate(frames, {duration, easing:'ease-out'}));
  }

  // A single pattern in sheet coordinates for the WebGL surface, fallback canvas,
  // pressure targets, keyboard cells, light projection and particle origins.
  // Near square viewports fit more of the sheet with the other stagger.
  // Keep cell indices, hit targets and the 4 x 4 layout independent of it.
  let layout;
  function makePattern(columns,rows) {
    const turn=Number(getComputedStyle(board).getPropertyValue('--turn-stagger'))===1;
    const vertical=(rows>columns)!==turn;
    const shift=columns!==rows ? .50 : 0;
    const cross=Math.sqrt(1-shift*shift);
    const width=vertical ? 1+cross*(columns-1) : columns+shift;
    const height=vertical ? rows+shift : 1+cross*(rows-1);
    const points=new Float32Array(columns*rows*2);
    for(let i=0;i<columns*rows;i++){
      const col=i%columns,row=Math.floor(i/columns);
      points[2*i]=.5+(vertical?col*cross:col+(row&1)*shift);
      points[2*i+1]=.5+(vertical?row+(col&1)*shift:row*cross);
    }
    function nearest(x,y){
      let which=-1,best=.25;
      for(let j=0;j<points.length;j+=2){
        const d=(x-points[j])**2+(y-points[j+1])**2;
        if(d<best){which=j/2;best=d}
      }
      return which;
    }
    return {width,height,points,nearest};
  }
  function mountPattern(base){
    layout=makePattern(columns,rows);
    const {width,height,points}=layout;
    const unit=base*Math.min(columns/width,rows/height);
    board.style.setProperty('--cell',unit+'rem');
    board.style.setProperty('--long-span',Math.max(width,height));
    board.style.setProperty('--short-span',Math.min(width,height));
    board.classList.add('air-sheet');
    for(let i=0;i<cells.length;i++){
      const style=cells[i].style;
      style.position='absolute';
      style.left=(points[2*i]-.5)*100/width+'%';
      style.top=(points[2*i+1]-.5)*100/height+'%';
      style.width=100/width+'%';
      style.height=100/height+'%';
    }
  }
  function projectPattern(){
    const {width,height,points}=layout;
    const centers=[];
    for(let i=0;i<points.length;i+=2){
      const v=points[i+1]/height;
      const divisor=1+perspective-2*perspective*v;
      const w=(1-perspective)/divisor;
      const step=bounds.width*w/width;
      centers.push({
        x:bounds.left+bounds.width*.5+(points[i]-width*.5)*step,
        y:bounds.top+v*w*bounds.height,
        depth:bounds.height*(1-perspective**2)/(height*divisor**2),step
      });
    }
    return centers;
  }

  function measure() {
    const [wide, tall, pitch] = type === 'peek' ? [peekSide,peekSide,16.5] : type === 'giant' ? [4,3,22] : type === 'mini' ? [12,8,8.25] : [9,6,11];
    columns = portrait.matches ? tall : wide;
    rows = total / columns;
    // CSS switches the axes when the aspect ratio changes, even before
    // the first resize callback updates projected touch coordinates.
    board.style.setProperty('--wide-cells',wide);
    board.style.setProperty('--tall-cells',tall);
    board.style.setProperty('--step',pitch);
    mountPattern(pitch);
    bounds = grid.getBoundingClientRect();
    // CSS projects the film around its centre. Invert the same projection
    // when sampling strokes, and project the cell centres for burst effects.
    const matrix = new DOMMatrix(getComputedStyle(grid.closest('.board')).transform);
    perspective = -matrix.m24 * grid.clientHeight / 2;

    centers = projectPattern();
    surface.resize(columns, total, centers, layout);
    contacts.clear();
    fx.resize();
  }

  function coordinates(event) {
    const y = (event.clientY - bounds.top) / bounds.height;
    const correction = (1+perspective) / (1-perspective + 2*perspective*y);
    const x = (event.clientX - bounds.left)/bounds.width - .5;
    return {x:(x*correction+.5)*layout.width, y:y*correction*layout.height};
  }

  function setFocus(i) {
    cells[focus].tabIndex = -1;
    focus = i;
    cells[i].tabIndex = 0;
  }

  function stats() {
    count.textContent = popped;
    $('total').textContent = type === 'overtime' ? '∞' : total;
    $('readout').textContent = type==='peek' ? '打地鼠，戳鼓起来的泡泡' : films[type][0];
  }

  function calm() {
    chain = 0;
    expires = 0;
    desk.calm();

    stats();
  }

  function extend(duration) {
    clearTimeout(reactionTimer);
    expires = performance.now() + duration;
    reactionTimer = setTimeout(calm, duration);
  }

  function chooseSpecials() {
    if (['giant','gold','overtime'].includes(type)) return [];
    // Start with a lightning bolt on the same row as a star, for a chain reaction.
    if (serial === 1) return portrait.matches ? [8, 22, 43, 19, 33] : [11, 25, 40, 14, 28];
    const deck = Array.from({length:total}, (_, i) => i);
    for (let i = 0; i < 5; i++) {
      const j = i + Math.floor(Math.random() * (total - i));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck.slice(0, 5);
  }

  function loadSheet(carry, resume=null) {
    peek?.close();
    peek=null;
    clearTimeout(finishTimer);
    clearTimeout(reactionTimer);
    pending.forEach(clearTimeout);
    pending.clear();
    queued.clear();
    contacts.clear();
    fx.clear();

    popped = resume?.popped || 0;
    total = type === 'peek' ? peekSide*peekSide : type === 'giant' ? 12 : type === 'mini' ? 96 : 54;
    room.dataset.film = type;
    $('film-name').textContent = films[type][0];
    $('fresh').setAttribute('aria-label',type==='peek'?'重新排布冒泡位置':'换一张膜');
    grid.setAttribute('aria-label',type==='peek'?'打地鼠，四行四列，戳鼓起的泡泡':'气泡膜，点击或按住滑动。方向键选气泡，空格或回车戳破。');
    desk.reset();
    prepareCells();
    measure();
    if (carry) {
      extend(2300);
    } else calm();
    stats();
    if(type==='peek'){
      grid.classList.remove('refill');
      for(const cell of cells){
        cell.className='bubble';
        cell.dataset.material=films[type][2];
        cell.replaceChildren();
      }
      peek=makePeek(cells,surface,still);
      surface.load(cells,false,type,peek);
      album.refresh(type);
      return;
    }
    const special = resume?.special || chooseSpecials();
    sheetSpecial=special;
    const stars = special.slice(0, 3), bolts = special.slice(3);
    const theme = films[type][2];
    grid.classList.toggle('refill', serial > 1);
    cells.forEach((cell, i) => {
      const star = stars.includes(i);
      const bolt = bolts.includes(i);
      const diagonal = Math.floor(i / columns) + i % columns;
      cell.dataset.material = theme;
      const icon = star ? '<use href="#lucky"/>' : bolt ? '<use href="#bolt"/>' : '';
      cell.className = star ? 'bubble star' : bolt ? 'bubble bolt' : 'bubble';
      cell.style.setProperty('--delay', diagonal * 9 + 'ms');
      cell.removeAttribute('aria-disabled');
      cell.setAttribute('aria-label', (type==='gold' ? '黄金连锁泡' : star ? '星星泡，戳破四邻' : bolt ? '闪电泡，戳破整行' : '气泡') + ' ' + (i + 1));
      cell.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + icon + '</svg>';
    });
    for(const i of resume?.spent||[]){
      const cell=cells[i];
      cell.classList.add('spent');
      cell.setAttribute('aria-disabled','true');
      cell.setAttribute('aria-label','已戳破 '+(i+1));
      cell.firstChild.replaceChildren();
    }
    surface.load(cells, !resume && serial>1, type, null, resume?.refills);
    album.refresh(type);
  }

  function selectFilm(id) {
    if(id===type) return;
    if(id==='peek'){
      saved=popped===total && type!=='overtime'?null:{
        type,serial,popped,special:sheetSpecial,
        refills:type==='overtime' ? surface.saveRefills() : null,
        spent:cells.flatMap((cell,i)=>cell.classList.contains('spent')?[i]:[])
      };
      type='peek';
      loadSheet(false);
    }else if(peek && id===saved?.type){
      type=id;
      serial=saved.serial;
      loadSheet(false,saved);
      saved=null;
    }else next(id);
    if(audible)audio.change();
  }
  function next(selection) {
    if(peek&&!selection){loadSheet(false);return}
    saved=null;
    const carry = type !== 'overtime' && popped === total;
    serial++;
    type = selection || drawFilm();
    loadSheet(carry);
  }

  function after(delay, action) {
    const timer = setTimeout(() => {
      pending.delete(timer);
      action();
    },delay);
    pending.add(timer);
  }

  function regrow(i) {
    const cell = cells[i];
    cell.classList.remove('spent');
    cell.removeAttribute('aria-disabled');
    cell.setAttribute('aria-label', '气泡 ' + (i+1));
  }

  // The four adjacent domes recoil a little, even for a regular pop.
  function ripple(i, bonus, bolt) {
    const x = i % columns;
    const row = i - x;
    const interval = type === 'gold' ? 87 : 46;
    const later = (index, distance) => {
      if (index < 0 || index >= total || cells[index].classList.contains('spent')) return;
      if (queued.has(index)) return;
      queued.add(index);
      const from = bolt ? index-Math.sign(index-i) : i;
      fx.trace(centers[from], centers[index], (distance-1)*interval, interval, bolt);
      after(interval*distance, () => {
        queued.delete(index);
        pop(index,false);
      });
    };
    const neighbour = (index, dx, dy) => {
      const cell = cells[index];
      if (!cell || cell.classList.contains('spent')) return;
      surface.kick(index,dx,dy);
      if ((bonus && !bolt) || type === 'gold') later(index, 1);
      if (!cell.firstChild.childElementCount) return;
      animate(cell.firstChild, [
        {transform:'none'}, {transform:'translate(' + dx * 4 + '%, ' + dy * 4 + '%) scale(.97)'},
        {transform:'scale(1.025)'}, {transform:'none'}
      ], 190);
    };
    if (x) neighbour(i - 1, -1, 0);
    if (x < columns - 1) neighbour(i + 1, 1, 0);
    neighbour(i - columns, 0, -1);
    neighbour(i + columns, 0, 1);
    if (bolt) {
      for (let n = 0; n < columns; n++) later(row + n, Math.abs(n - x));
    }
  }

  // Send the reflection and the rebound across each seam at the same time.
  function pressureWave(origin) {
    const now = performance.now();
    centers.forEach((center,i) => {
      const dx = layout.points[i*2]-layout.points[origin*2];
      const dy = layout.points[i*2+1]-layout.points[origin*2+1];
      const arrival = now + Math.hypot(dx,dy)*47;
      surface.wave(i,arrival);
      fx.shimmer(center,arrival,Math.atan2(dy,dx),i%4===1);
    });
  }

  function pop(i,direct=true) {
    const cell = cells[i];
    if (!cell || cell.classList.contains('spent')) return;
    if(peek){
      if(!peek.pop(i))return;
      const spot=centers[i];
      if(audible)audio.play(1,null,false,'peek',(spot.x/innerWidth-.5)*1.1);
      fx.burst(spot,1,false,type,direct);
      desk.react(1,false);
      return true;
    }
    const bolt = cell.classList.contains('bolt');
    const bonus = bolt || cell.classList.contains('star');
    popped++;
    chain = performance.now() <= expires ? chain + 1 : 1;
    const complete = type !== 'overtime' && popped === total;
    // Schedule the crack before drawing the impact or writing a record.
    if (audible) {
      const pan = (centers[i].x / innerWidth - .5) * 1.1;
      audio.play(chain, bolt ? 'bolt' : bonus ? 'star' : null, complete, type, pan);
    }
    cell.classList.add('spent');
    surface.press(i);
    cell.setAttribute('aria-disabled', 'true');
    cell.setAttribute('aria-label', '已戳破 ' + (i + 1));
    cell.firstChild.replaceChildren();

    extend(1150);
    stats();
    if (chain > best) {
      best = chain;
      save('best', best);
      $('best').textContent = best;
    }
    desk.react(chain, complete);
    fx.burst(centers[i], chain, bonus, type, direct);

    ripple(i, bonus, bolt);
    if (!still.matches && (chain===10 || chain===30 || chain>=50 && chain%25===0)) {
      pressureWave(i);
    }
    // Retain the existing private album count without a finish cue on endless film.
    if (popped === total) album.complete(type);
    if (complete) {
      clearTimeout(reactionTimer);
      fx.celebrate();
      finishTimer = setTimeout(next,1450);
    }
    return true;
  }

  // Interpolate each stroke in board space, so fast flicks still hit every dome.
  function stroke(event) {
    const {pointerId:id} = event;
    const {x,y} = coordinates(event);
    const prev = contacts.get(id) || {x, y};
    const touch={x,y,over:prev.over};
    contacts.set(id,touch);
    const dx = x - prev.x, dy = y - prev.y;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) * 6));
    let hit=false;
    for (let t = 1; t <= steps; t++) {
      const a = prev.x + dx * t / steps;
      const b = prev.y + dy * t / steps;
      const index=layout.nearest(a,b);
      // A new stroke or re-entry is required to pop a returned bubble.
      if(index>=0 && index!==touch.over && pop(index,contacts.size===1))hit=true;
      touch.over=index;
    }
    // One physical stroke sample can cross several bubbles.
    if(hit && event.isPrimary)glove.press();
  }

  function prepareCells() {
    if (cells.length === total) return;
    const hadFocus = grid.contains(document.activeElement);
    cells.forEach(cell => cell.remove());
    cells.length = 0;
    focus = 0;
    for (let i = 0; i < total; i++) {
      const cell = document.createElement('button');
      cell.tabIndex = i === 0 ? 0 : -1;
      cell.addEventListener('keydown', e => {
        if(e.repeat && (e.key===' '||e.key==='Enter'))e.preventDefault();
      });
      cell.addEventListener('click', e => {
        if (e.detail) return;
        if (audible) audio.prime();
        pop(i);
      });
      grid.append(cell);
      cells.push(cell);
    }
    if (hadFocus) cells[0].focus({preventScroll:true});
  }

  grid.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    surface.release();
    if(contacts.size)fx.unlink();
    grid.setPointerCapture(e.pointerId);
    stroke(e);
  });
  grid.addEventListener('pointerleave', surface.release);
  grid.addEventListener('pointermove', e => {
    if (contacts.has(e.pointerId)) return stroke(e);
    // A touch has no hovering phase. Keep taps and sweeps immediate.
    if (e.pointerType==='touch' || e.buttons || contacts.size) return;
    const {x,y} = coordinates(e);
    surface.reflect(x,y);
  });
  grid.addEventListener('pointerup', e => {
    if (contacts.has(e.pointerId)) stroke(e);
    contacts.delete(e.pointerId);
  });
  for (const event of ['pointercancel', 'lostpointercapture']) {
    grid.addEventListener(event, e => contacts.delete(e.pointerId));
  }
  grid.addEventListener('keydown', e => {
    const deltas = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
    if (!(e.key in deltas)) return;
    e.preventDefault();
    setFocus((focus + deltas[e.key] + total) % total);
    cells[focus].focus({preventScroll:true});
  });

  $('fresh').addEventListener('click', () => {
    next();
    if (audible) audio.change();
  });
  sound.addEventListener('click', () => {
    audible = !audible;
    sound.setAttribute('aria-pressed', audible);
    save('sound', audible ? 'on' : 'off');
    if (!audible) audio.mute();
  });
  window.addEventListener('resize', measure);
  function pauseStroke() {
    contacts.clear();
    glove.hide();
    surface.release();
    fx.unlink();
  }
  window.addEventListener('blur',pauseStroke);
  $('book').addEventListener('click',pauseStroke);
  document.addEventListener('visibilitychange',pauseStroke);
  const requested=entry.get('mode');
  if(Object.hasOwn(films,requested))type=requested;
  const time=entry.get('time');
  setNight((time==='night'||time==='day' ? time : read('time'))==='night');
  bubbleKeys(still,() => { if (audible) audio.tap(); });
  loadSheet(false);
})();
