const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const assert = require('node:assert/strict');

const url = process.argv[2] || 'http://127.0.0.1:4397/04-pop-office/';
const errors = [];
const offline = url==='--offline' ? require('node:child_process').execFileSync(process.execPath,
  [require('node:path').resolve(__dirname,'standalone.cjs')],{encoding:'utf8',maxBuffer:8*1024*1024}) : null;
const number = (page, id) => page.locator('#' + id).evaluate(el => Number(el.textContent));
const until = (page, selector) => page.waitForSelector(selector, {timeout:3500});
const waitCount = (page, n) => page.waitForFunction(n => +document.querySelector('#count').textContent === n, n, {timeout:3000});

async function open(browser, width, height, reducedMotion = 'no-preference', clock = false, isMobile = false) {
  const page = await browser.newPage({ viewport:{width, height}, hasTouch:true, reducedMotion, isMobile });
  page.setDefaultTimeout(5000);
  page.on('pageerror', err => {console.error(err.message);errors.push(err.message)});
  page.on('console',msg=>{if(msg.type()==='warning'&&msg.text().includes('shader'))console.warn(msg.text())});
  page.on('requestfailed', r => errors.push([r.url(), r.failure()]));
  // A conditional GET on reload can reuse a validated local response.
  page.on('response', r => {
    if (!r.ok() && r.status() !== 304) errors.push([r.url(), r.status()]);
  });
  if (clock) {
    await page.clock.install({time:new Date('2026-01-01T12:00Z')});
    await page.clock.pauseAt(new Date('2026-01-01T12:01Z'));
  }
  if(offline)await page.setContent(offline);
  else await page.goto(url);
  await until(page, '.bubble');
  await page.locator('#domes').evaluate(image => image.decode());
  await page.waitForFunction(()=>document.getElementById('window-light').width!==300,null,{polling:50,timeout:5000});
  assert.equal(await page.locator('#domes').evaluate(image => image.naturalWidth), 1280);
  return page;
}

async function sweep(page, cols) {
  const centers = await page.locator('.bubble').evaluateAll(cells => cells.map(cell => {
    const { x,y,width,height } = cell.getBoundingClientRect();
    return [x + width/2, y + height/2];
  }));
  const mouse = page.mouse;
  await mouse.move(...centers[0]);
  await mouse.down();
  // Traverse each projected row, sending just its endpoints.
  for (let row = 0; row < centers.length / cols; row++) {
    const left = centers[row*cols], right = centers[row*cols+cols-1];
    if (row) await mouse.move(...(row % 2 ? right : left));
    await mouse.move(...(row % 2 ? left : right));
    if (!row) assert.equal(await number(page, 'count'), cols);
  }
  await mouse.up();
  await waitCount(page,centers.length);
  assert.equal(await number(page, 'count'), centers.length);
  assert.equal(await page.locator('.spent').count(), centers.length);
}

async function combos(browser) {
  const page = await open(browser, 1366, 768, 'no-preference', true);
  const tiles = page.locator('.bubble');
  assert.equal(await tiles.count(), 54);
  await tiles.nth(14).click(); // lightning, plus the star's vertical neighbours
  await page.clock.runFor(400);
  await waitCount(page, 11);
  assert.equal(await page.locator('.spent').count(),11);
  assert.equal(await page.locator('#imprint').count(),0,'there should be no score overlay');
  assert.ok(await page.locator('h1 img').isVisible());
  await page.setViewportSize({width:390,height:844});
  await page.clock.runFor(42);
  assert.equal(await page.locator('.spent').count(),11,'dents lost on rotation');
  await page.setViewportSize({width:1366,height:768});
  await page.clock.runFor(42);
  await tiles.nth(14).click({force:true});
  assert.equal(await number(page, 'count'), 11, 'double-counted the same bubble');
  await tiles.nth(40).click();
  await page.clock.runFor(120);
  await waitCount(page, 16);
  await page.clock.runFor(180);
  await page.clock.runFor(1250);
  await tiles.first().click();
  await page.locator('#sound').click();
  await page.reload();
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'), 'false');
  assert.equal(await number(page, 'best'), 16);
  await page.evaluate(() => {
    document.querySelector('.bolt').click();
    document.querySelector('#fresh').click();
  });
  await page.clock.runFor(450);
  assert.equal(await number(page, 'count'), 0, 'old wave leaked into new sheet');
  await page.click('#book');
  assert.equal(await number(page,'completed'), 0, 'skip must not count as a completed film');
  await page.keyboard.press('Escape');
  await page.reload();
  await sweep(page, 9);
  assert.equal(await number(page, 'best'), 54);
  await page.clock.runFor(1600);
  await page.waitForFunction(() => document.querySelector('main').dataset.film === 'jelly');
  assert.equal(await page.locator('main.night').count(), 1);
  await page.locator('.bubble:not(.bolt, .star)').first().click();
  assert.equal(await number(page, 'best'), 55, 'combo did not cross sheets');
  await page.clock.runFor(230);
  await page.click('#book');
  assert.equal(await number(page,'completed'),1);
  assert.equal(await page.locator('#options .choice:enabled').count(),7);
  assert.match(await page.locator('[data-type=classic]').getAttribute('aria-label'),/已完成 1 张/);
  await page.locator('#album .close').click();
  await page.evaluate(() => {
    localStorage.setItem('pop-office.finish','prism');
    localStorage.setItem('pop-office.badge','boss');
    localStorage.setItem('pop-office.cleared','27');
  });
  await page.reload();
  assert.equal(await number(page,'completed'),27);
  assert.equal(await number(page,'best'),55);
  assert.equal(await page.locator('.bubble[data-material=aqua]').count(),49);
  assert.equal(await page.locator('.star[data-material=amber],.bolt[data-material=amber]').count(),5);
  assert.equal(await page.locator('[data-finish],#looks,#shelf').count(),0);
  assert.equal(await page.locator('.star use[href="#lucky"]').count(),3);
  await page.clock.runFor(110);
  const pixels = () => page.locator('#surface').evaluate(c => c.toDataURL().slice(0,140000));
  const before = await pixels();
  await tiles.first().click();
  await page.clock.runFor(420);
  assert.notEqual(before,await pixels(),'first cell has to change after pop');
  await page.click('#book');
  await page.click('[data-type=giant]');
  await page.clock.runFor(350);
  await sweep(page,4);
  await page.reload();
  assert.equal(await number(page,'completed'),28);
  assert.match(await page.locator('[data-type=giant]').getAttribute('aria-label'),/已完成 1 张/);
  assert.match(await page.locator('[data-type=classic]').getAttribute('aria-label'),/已完成 1 张/);
  await page.close();
}

async function checkPeek(browser) {
  const page=await open(browser,1080,720,'no-preference',true,true);
  await page.locator('.bubble').first().click();
  await page.clock.runFor(240);
  await page.click('#peek');
  const up=page.locator('.bubble.raised');
  const positions=()=>up.evaluateAll(nodes=>nodes.map(c=>c.getAttribute('aria-label')).join(','));
  const lift=target=>target.evaluate(el=>Number(el.style.getPropertyValue('--lift')));
  const square=async()=>{
    assert.equal(await page.locator('.bubble').count(),16);
    assert.deepEqual(await page.locator('#grid').evaluate(el=>{
      const style=getComputedStyle(el);
      return [style.gridTemplateColumns,style.gridTemplateRows].map(s=>s.split(' ').length);
    }),[4,4]);
  };
  await page.locator('#peek-poses').evaluate(image=>image.decode());
  await square();
  await page.clock.runFor(170);
  const crown=await up.first().elementHandle();
  const rising=await lift(crown);
  assert.ok(rising>0 && rising<1,'the crown inflates progressively');
  await page.clock.runFor(675);
  assert.equal(await lift(crown),1);
  assert.equal(await up.count(),3);
  // On the fallback path, nearly all the pixels at each pocket centre
  // must still be covered by film. A hidden or fading target fails here.
  assert.ok(await page.locator('#surface').evaluate(el=>{
    if (el.dataset.renderer!=='canvas') return true;
    const ctx=el.getContext('2d');
    for(let i=0;i<16;i++){
      const x=(i%4+.5)*el.width/4, y=(Math.floor(i/4)+.5)*el.height/4;
      if(ctx.getImageData(x,y,1,1).data[3]<235)return false;
    }
    return true;
  }),'all sixteen cells retain a skin');
  await page.locator('.bubble:not(.raised)').first().click({force:true});
  assert.equal(await up.count(),3);
  const hit=await up.first().elementHandle();
  const missed=await up.last().elementHandle();
  await hit.click();
  assert.equal(await hit.getAttribute('aria-disabled'),'true');
  assert.equal(await up.count(),2);
  const afterHit=await positions();
  await page.clock.runFor(80);
  const denting=await lift(hit);
  assert.ok(denting>0 && denting<1,'a hit presses the pocket in');
  await page.clock.runFor(100);
  assert.equal(await lift(hit),0);
  await page.click('#book');
  const paused=await positions();
  await page.clock.fastForward(7000);
  assert.equal(await positions(),paused);
  await page.keyboard.press('Escape');
  await page.clock.runFor(650);
  let lowering=0;
  for (let tick=0;tick<22;tick++) {
    await page.clock.runFor(105);
    const height=await lift(missed);
    if(height===0)break;
    if(height<1)lowering++;
  }
  assert.ok(lowering>=4,'a missed bubble must deflate more slowly than a hit');
  assert.equal(await lift(missed),0);
  assert.equal(await missed.getAttribute('aria-disabled'),'true');
  assert.notEqual(await positions(),afterHit);
  assert.ok(await up.count()>=1&&await up.count()<=4);
  assert.equal(await number(page,'count'),0);
  assert.equal(await number(page,'completed'),0);
  await page.setViewportSize({width:390,height:844});
  await page.clock.runFor(120);
  await square();
  for (const [width,height] of [[844,390],[390,844]]) {
    await page.setViewportSize({width,height});
    await page.clock.runFor(140);
    await square();
    const visible=await page.locator('.board').evaluate(board=>{
      const rect=board.getBoundingClientRect();
      return rect.left>=0 && rect.top>=0 && rect.right<=visualViewport.width &&
        rect.bottom<=visualViewport.height && visualViewport.scale===1;
    });
    assert.ok(visible,'all sixteen pockets must stay on screen after rotation');
  }
  const rotatedTarget=await up.first().elementHandle();
  await rotatedTarget.tap();
  assert.equal(await rotatedTarget.getAttribute('aria-disabled'),'true');
  await page.click('#peek');
  await page.clock.runFor(430);
  assert.equal(await page.locator('.bubble').count(),54);
  assert.equal(await page.locator('.bubble.spent').count(),1);
  assert.equal(await page.locator('.raised').count(),0);
  await page.close();
}

async function caps(browser) {
  const page = await open(browser,390,844);
  assert.equal(await page.locator('button:not(.bubble,.cap)').count(),0,'missing bubble cap');
  assert.ok(await page.locator('#best').isHidden());
  assert.equal(await page.locator('main .actions button').count(),4);
  assert.equal(await page.locator('main .actions').evaluate(el=>el.innerText.trim()),'');
  const press = async selector => {
    const button=page.locator(selector);
    const box=await button.boundingBox();
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
    await page.mouse.down();
    assert.ok(await button.evaluate(b => b.classList.contains('squash')));
    await page.mouse.up();
    assert.ok(await button.evaluate(b => !b.classList.contains('squash')));
  };
  await press('#book');
  assert.ok(await page.locator('#best').isHidden());
  assert.equal(await page.locator('#options .choice').count(),7);
  assert.equal(await page.locator('.choice[aria-pressed=true]').getAttribute('data-type'),'classic');
  assert.equal(await page.locator('#options').evaluate(d=>d.innerText.trim()),'');
  await press('[data-type=giant]');
  assert.equal(await page.locator('.bubble').count(),12);
  await page.locator('#book').focus();
  await page.keyboard.down('Space');
  assert.equal(await page.locator('#book.squash').count(),1);
  await page.keyboard.up('Space');
  await until(page,'#album');
  assert.equal(await page.locator('.choice[aria-pressed=true]').getAttribute('data-type'),'giant');
  await press('#album .close');
  await page.locator('#book').tap();
  await page.touchscreen.tap(16,30);
  assert.ok(await page.locator('#album').isHidden(),'tapping outside should resume play');
  await page.waitForFunction(()=>!document.querySelector('.release-ring,.release-drop,.squash'),null,{timeout:2500});
  await page.close();
}

async function materials(browser) {
  const page = await open(browser, 1280, 800, 'no-preference', true);
  const tiles = page.locator('.bubble');
  const pick = async (name, count = 54) => {
    await page.click('#book');
    await page.click('[data-type=' + name + ']');
    assert.equal(await page.locator('main').getAttribute('data-film'), name);
    assert.equal(await tiles.count(), count);
    assert.equal(await tiles.evaluateAll(els=>new Set(els.filter(el=>!el.matches('.star,.bolt')).map(el=>el.dataset.material)).size),1);
    assert.ok(await page.locator('#window-light').evaluate(c=>{
      const bytes=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      let light=0,shade=0;
      for(let i=3;i<bytes.length;i+=32) {
        if(bytes[i]===0) light++;
        if(bytes[i]>45) shade++;
      }
      return light>100 && shade>100;
    }),'missing projected window light');
    assert.equal(await number(page, 'count'), 0);
    await page.clock.runFor(610);
  };
  const fill = async n => tiles.evaluateAll((items,n) => items.slice(0,n).forEach(c => c.click()),n);
  await page.clock.fastForward(16100);
  assert.equal(await page.locator('#parcel.asleep').count(), 1);
  await tiles.first().click();
  assert.equal(await page.locator('#parcel.asleep').count(), 0);
  await pick('jelly');
  await pick('giant',12);
  await sweep(page,4);
  await pick('mini',96);
  await page.setViewportSize({width:390,height:844});
  await page.clock.runFor(120);
  await tiles.last().tap();
  assert.equal(await tiles.last().getAttribute('aria-disabled'), 'true');
  await page.setViewportSize({width:1280,height:800});
  await page.clock.runFor(120);
  await pick('gold');
  await tiles.nth(22).click();
  await page.clock.runFor(99);
  assert.equal(await number(page,'count'),5);
  await pick('classic');
  assert.equal(await number(page,'count'),0,'gold wave crossed sheets');
  await pick('gold');
  await tiles.first().click();
  await page.clock.runFor(1200);
  assert.equal(await page.locator('.spent').count(),54);
  await pick('overtime');
  await tiles.first().click();
  await page.clock.runFor(1800);
  assert.equal(await page.locator('.spent').count(),0);
  await fill(30);
  assert.equal(await page.locator('main.soda:not(.charged)').count(),1);
  await fill(50);
  assert.equal(await page.locator('main.charged').count(),1);
  await fill(54);
  assert.equal(await number(page,'count'),55);
  assert.equal(await page.locator('#total').textContent(),'∞');
  await page.clock.runFor(1950);
  await tiles.first().click();
  assert.equal(await number(page,'count'),56);
  await page.click('#book');
  assert.equal(await number(page,'completed'),3);
  await page.keyboard.press('Escape');
  await pick('finale');
  await fill(54);
  assert.equal(await page.locator('main.party.last-call').count(),1);
  await page.clock.runFor(1750);
  assert.equal(await page.locator('.spent').count(),54,'regrowth crossed sheets');
  await page.clock.runFor(600);
  assert.equal(await number(page,'count'),0);
  assert.equal(await page.locator('main.party').count(),0);
  await page.close();
}

async function input(browser) {
  const page = await open(browser, 390, 844, 'reduce');
  await page.locator('.bubble').first().tap();
  await page.locator('.bubble').first().tap({force:true});
  assert.equal(await number(page, 'count'), 1);
  await page.locator('.bubble').first().focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.bubble').nth(6).getAttribute('aria-disabled'), 'true');
  await page.setViewportSize({width:844, height:390});
  await page.locator('.bubble').last().tap();
  assert.equal(await number(page, 'count'), 3);
  await page.click('#book');
  await page.keyboard.press('Escape');
  assert.equal(await number(page, 'count'), 3);
  await page.setViewportSize({width:390, height:844});
  if(offline)await page.click('#fresh');
  else await page.reload();
  await sweep(page, 6);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.close();
}

async function listeningTest(browser) {
  const page = await open(browser, 1024, 768, 'reduce');
  const result = await page.evaluate(async () => {
    // Exercise the actual sample player in a stereo, 48 kHz browser mix.
    // Advance the input timestamps independently of the machine's audio device.
    const render = new OfflineAudioContext(2, 48000 * 5, 48000);
    const clips = [];
    let time = 0;
    window.AudioContext = class {
      get currentTime() { return time; }
      get destination() { return render.destination; }
      createBuffer(...args) { return render.createBuffer(...args); }
      createBufferSource() {
        const sample = render.createBufferSource();
        clips.push(sample);
        return sample;
      }
      createStereoPanner() { return render.createStereoPanner(); }
      createGain() { return render.createGain(); }
      createDynamicsCompressor() { return render.createDynamicsCompressor(); }
    };
    const audio = makePopSound();
    audio.prime();
    const takes = new Set();
    for (let i = 0; i < 13; i++) {
      time = i * .18;
      const first = clips.length;
      audio.play(i+1, null, false, 'classic', i === 0 ? -.4 : .4);
      takes.add(clips[first].buffer);
    }
    time = 2.4;
    for (const type of ['giant','jelly','mini','overtime','finale','peek']) {
      audio.play(1, 'star', type === 'finale', type);
      time += .17;
    }
    for (let i = 0; i < 54; i++) {
      time = 3.4 + Math.floor(i/9) * .087;
      audio.play(i+1, null, i === 53, 'gold');
    }
    time = 3.91;
    audio.mute();
    const track = await render.startRendering();
    function peak(side, start = 0, end = 5) {
      const data = track.getChannelData(side);
      let max = 0;
      for (let i = Math.round(start*48000); i < end*48000; i++) max = Math.max(max, Math.abs(data[i]));
      return max;
    }
    return {unique:takes.size, max:Math.max(peak(0),peak(1)), muted:peak(0,4.1),
      pans:peak(0,0,.07) > peak(1,0,.07) && peak(1,.18,.25) > peak(0,.18,.25)};
  });
  assert.equal(result.unique,13);
  assert.ok(result.max > .25 && result.max < 1, 'missing audio or clipping: '+result.max);
  assert.ok(result.muted < .00001, 'delayed voices after mute');
  assert.ok(result.pans, 'left and right positions');
  await page.close();
}

async function layout(browser,peek=false) {
  const page = await open(browser, 1440, 900);
  if(peek) await page.click('#peek');
  for (const [width,height] of [[320,568], [375,812], [412,915], [768,1024], [812,375], [800,800], [1024,820], [1024,768], [1280,720], [1440,900], [1920,1080]]) {
    await page.setViewportSize({width,height});
    const issues = await page.evaluate(() => {
      const rect = el => el.getBoundingClientRect();
      const errors = [];
      const rects = ['h1 img', '#book', '#sound', '#fresh', '#peek', '.board'].map(s => rect(document.querySelector(s)));
      for (let i = 0; i < rects.length; i++) {
        for (const b of rects.slice(i+1)) {
          const a = rects[i];
          if (a.right>b.left && a.left<b.right && a.top<b.bottom && a.bottom>b.top) {
            errors.push('overlapping controls: ' + i + ' and ' + rects.indexOf(b));
          }
        }
      }
      const nodes = document.querySelectorAll('.board, h1 img, .actions');
      for (const el of nodes) {
        const box = rect(el);
        if (box.left < 0 || box.top < 0 || box.bottom > innerHeight || box.right > innerWidth) errors.push(el.tagName + '.' + el.className);
      }
      for (const el of document.querySelectorAll('main button')) {
        const {x,y,width,height} = rect(el);
        if (!el.contains(document.elementFromPoint(x + width / 2, y + height / 2))) errors.push(el.outerHTML.slice(0, 90));
      }
      return errors;
    });
    assert.deepEqual(issues, [], width + 'x' + height + ': ' + JSON.stringify(issues));
  }
  await page.close();
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined, headless:true});
  try {
    await layout(browser);
    await layout(browser,true);
    console.log('OK  layout and hit targets for regular and 4x4 films at 11 viewport sizes');
    await checkPeek(browser);
    console.log('OK  random targets, silent retreat, tray pause, rotation and resume');
    if(!offline)await combos(browser);
    if(!offline)console.log('OK  chains, no score overlay, mute, persistence and old saves');
    await caps(browser);
    console.log('OK  keycap depression and release, held selections and keyboard shortcuts');
    await materials(browser);
    console.log('OK  7 films, regrowth, gold wave, changing layouts, desk reactions and finale');
    await listeningTest(browser);
    console.log('OK  13 distinct samples, stereo position, peak level and muting pending sounds');
    await input(browser);
    console.log('OK  tap, keyboard, rotation, reduced motion');
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})();
