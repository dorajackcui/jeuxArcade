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
  const films = {
    classic: ['解压气泡膜', '清脆连响，星星和闪电接力', 'aqua'],
    jelly: ['果冻气泡膜', '软软压下，晃一晃再弹开', 'jelly'],
    giant: ['巨型气泡膜', '12 颗厚泡，低沉又解压', 'giant'],
    mini: ['迷你气泡膜', '96 颗小泡，一口气扫过去', 'mini'],
    gold: ['黄金摸鱼膜', '戳一颗，金色波纹传遍整张', 'amber'],
    overtime: ['无限加班膜', '自动鼓起，戳 54 次算一张', 'overtime'],
    finale: ['下班快乐膜', '最后一颗，办公室开派对', 'coral']
  };
  let type = 'classic', total = 54;
  const specials = [];
  function drawFilm() {
    if (serial === 2) return 'jelly';
    if (serial === 3) return 'giant';
    if (serial % 2 === 0) return serial % 4 ? 'jelly' : 'classic';
    if (!specials.length) specials.push('mini', 'gold', 'overtime', 'finale', 'giant');
    return specials.splice(Math.floor(Math.random()*specials.length), 1)[0];
  }
  const contacts = new Map();
  const cells = [];
  const pending = new Set();
  const animations = new WeakMap();
  const surface = makeSurface($('surface'), grid, still);
  const audio = makePopSound();
  const fx = makeEffects($('fx'), still);
  const album = makeAlbum(read,save,films,id => {
    next(id);
    if (audible) audio.change();
  });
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
  document.querySelectorAll('.cluster i').forEach(icon=>swatch(icon,'aqua'));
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

  function animate(el, frames, duration) {
    if (still.matches) return;
    animations.get(el)?.cancel();
    animations.set(el, el.animate(frames, {duration, easing:'ease-out'}));
  }

  function measure() {
    const [wide, tall, pitch] = type === 'peek' ? [peekSide,peekSide,16.5] : type === 'giant' ? [4,3,22] : type === 'mini' ? [12,8,8.25] : [9,6,11];
    columns = portrait.matches ? tall : wide;
    rows = total / columns;
    board.style.setProperty('--columns',columns);
    board.style.setProperty('--rows',rows);
    board.style.setProperty('--step',pitch);
    bounds = grid.getBoundingClientRect();
    // CSS projects the film around its centre. Invert the same projection
    // when sampling strokes, and project the cell centres for burst effects.
    const matrix = new DOMMatrix(getComputedStyle(grid.closest('.board')).transform);
    perspective = -matrix.m24 * grid.clientHeight / 2;

    centers = cells.map((cell, i) => {
      const v = (Math.floor(i/columns)+.5)/rows;
      const w = (1-perspective)/(1+perspective-2*perspective*v);
      const step = bounds.width * w / columns;
      const x = bounds.left + bounds.width/2 + (i%columns+.5-columns/2)*step;
      const y = bounds.top + v*w*bounds.height;
      const depth = bounds.height*(1-perspective*perspective) / (rows*(1+perspective-2*perspective*v)**2);
      return {x,y,step,depth};
    });
    surface.resize(columns, total, centers);
    contacts.clear();
    fx.resize();
  }

  function coordinates(event) {
    const y = (event.clientY - bounds.top) / bounds.height;
    const correction = (1+perspective) / (1-perspective + 2*perspective*y);
    const x = (event.clientX - bounds.left)/bounds.width - .5;
    return {x:(x*correction+.5)*columns, y:y*correction*rows};
  }

  function setFocus(i) {
    cells[focus].tabIndex = -1;
    focus = i;
    cells[i].tabIndex = 0;
  }

  function stats() {
    count.textContent = popped;
    $('total').textContent = type === 'overtime' && popped >= total ? '∞' : total;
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
    const night = serial % 2 === 0;
    room.classList.toggle('night', night);
    $('film-name').textContent = type==='peek'?'打地鼠':films[type][0];
    $('peek').setAttribute('aria-pressed',type==='peek');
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
        cell.dataset.material='aqua';
        cell.replaceChildren();
      }
      peek=makePeek(cells,surface,still);
      surface.load(cells,false,type,night,peek);
      album.refresh(type);
      return;
    }
    const special = resume?.special || chooseSpecials();
    sheetSpecial=special;
    const stars = special.slice(0, 3), bolts = special.slice(3);
    const theme = films[type][2];
    grid.classList.toggle('refill', serial > 1);
    const sparkle = '<g transform="translate(68 2) scale(.26)"><use class="pulse" href="#sparkle" fill="#fff"/></g>';
    cells.forEach((cell, i) => {
      const star = stars.includes(i);
      const bolt = bolts.includes(i);
      const diagonal = Math.floor(i / columns) + i % columns;
      cell.dataset.material = star || bolt ? 'amber' : theme;
      const icon = star ? '<use href="#lucky"/>' : bolt ? '<use href="#bolt"/>' : '';
      cell.className = star ? 'bubble star' : bolt ? 'bubble bolt' : 'bubble';
      cell.style.setProperty('--delay', diagonal * 9 + 'ms');
      cell.removeAttribute('aria-disabled');
      cell.setAttribute('aria-label', (type==='gold' ? '黄金连锁泡' : star ? '星星泡，戳破四邻' : bolt ? '闪电泡，戳破整行' : '气泡') + ' ' + (i + 1));
      cell.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true">' + icon + (icon ? sparkle : '') + '</svg>';
    });
    for(const i of resume?.spent||[]){
      const cell=cells[i];
      cell.classList.add('spent');
      cell.setAttribute('aria-disabled','true');
      cell.setAttribute('aria-label','已戳破 '+(i+1));
      cell.firstChild.replaceChildren();
      if(type==='overtime')after(1750,()=>regrow(i));
    }
    surface.load(cells, !resume && serial>1, type, night);
    album.refresh(type);
  }

  function togglePeek() {
    if(peek){
      type=saved?.type || 'classic';
      serial=saved?.serial || 1;
      loadSheet(false,saved);
      saved=null;
    }else{
      saved=popped===total && type!=='overtime'?null:{
        type,serial,popped,special:sheetSpecial,
        spent:cells.flatMap((cell,i)=>cell.classList.contains('spent')?[i]:[])
      };
      type='peek';
      loadSheet(false);
    }
    if(audible)audio.change();
  }
  $('peek').addEventListener('click',togglePeek);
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
    surface.restore(i);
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
        pop(index);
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
      const dx = i%columns-origin%columns;
      const dy = Math.floor(i/columns)-Math.floor(origin/columns);
      const arrival = now + Math.hypot(dx,dy)*47;
      surface.wave(i,arrival);
      fx.shimmer(center,arrival,Math.atan2(dy,dx),i%4===1);
    });
  }

  function pop(i) {
    const cell = cells[i];
    if (!cell || cell.classList.contains('spent')) return;
    if(peek){
      if(!peek.pop(i))return;
      const spot=centers[i];
      if(audible)audio.play(1,null,false,'peek',(spot.x/innerWidth-.5)*1.1);
      fx.burst(spot,1,false,type);
      desk.react(1,false,false);
      return;
    }
    const bolt = cell.classList.contains('bolt');
    const bonus = bolt || cell.classList.contains('star');
    cell.classList.add('spent');
    surface.press(i);
    cell.setAttribute('aria-disabled', 'true');
    cell.setAttribute('aria-label', '已戳破 ' + (i + 1));
    cell.firstChild.replaceChildren();
    popped++;
    chain = performance.now() <= expires ? chain + 1 : 1;

    extend(1150);
    stats();
    if (chain > best) {
      best = chain;
      save('best', best);
      $('best').textContent = best;
    }
    const complete = popped === total;
    const last = complete && type === 'finale';
    desk.react(chain, complete, last);
    const {x} = centers[i];
    if (audible) {
      const pan = (x / innerWidth - .5) * 1.1;
      audio.play(chain, bolt ? 'bolt' : bonus ? 'star' : null, complete, type, pan);
    }
    fx.burst(centers[i], chain, bonus, type);
    if (type === 'overtime') after(1750, () => regrow(i));

    ripple(i, bonus, bolt);
    if (!still.matches && (chain===10 || chain===30 || chain>=50 && chain%25===0)) {
      pressureWave(i);
    }
    if (complete) {
      if (type !== 'overtime') {
        clearTimeout(reactionTimer);
      }
      fx.celebrate(last);
      album.complete(type);
      if (type !== 'overtime') finishTimer = setTimeout(next,last ? 2280 : 1450);
    }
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
    for (let t = 1; t <= steps; t++) {
      const a = prev.x + dx * t / steps;
      const b = prev.y + dy * t / steps;
      const col = Math.floor(a), row = Math.floor(b);
      if (col < 0 || col >= columns || row < 0 || row >= rows) continue;
      const index=(a-col-.5)**2+(b-row-.5)**2<=.25 ? row*columns+col : -1;
      if(index>=0 && (!peek||index!==touch.over))pop(index);
      touch.over=index;
    }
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
    if (audible) audio.prime();
    grid.setPointerCapture(e.pointerId);
    stroke(e);
  });
  grid.addEventListener('pointerleave', () => surface.reflect(-10,-10));
  grid.addEventListener('pointermove', e => {
    const {x,y} = coordinates(e);
    surface.reflect(x,y);
    if (contacts.has(e.pointerId)) stroke(e);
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
  window.addEventListener('blur', () => contacts.clear());
  if(new URLSearchParams(location.search).get('mode')==='peek')type='peek';
  bubbleKeys(still,() => { if (audible) audio.tap(); });
  loadSheet(false);
})();
