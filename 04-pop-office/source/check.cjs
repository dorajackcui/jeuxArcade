const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const assert = require('node:assert/strict');

const url = process.argv[2] || 'http://127.0.0.1:4397/04-pop-office/';
const errors = [];
const offline = url==='--offline' ? require('node:child_process').execFileSync(process.execPath,
  [require('node:path').resolve(__dirname,'standalone.cjs')],{encoding:'utf8',maxBuffer:14*1024*1024}) : null;
const number = (page, id) => page.locator('#' + id).evaluate(el => Number(el.textContent));
const until = (page, selector) => page.waitForSelector(selector, {timeout:3500});
const waitCount = (page, n) => page.waitForFunction(n => +document.querySelector('#count').textContent === n, n, {timeout:3000});

async function open(browser, width, height, reducedMotion = 'no-preference', clock = false, isMobile = false, init) {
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
  if (init) {
    if (offline) await page.evaluate(init);
    else await page.addInitScript(init);
  }
  // The offline file decodes all embedded texture atlases on initial load.
  if(offline)await page.setContent(offline,{timeout:20000});
  else await page.goto(url);
  await until(page, '.bubble');
  await page.locator('#domes').evaluate(image => image.decode());
  await page.waitForFunction(()=>document.getElementById('window-light').width!==300,null,{polling:50,timeout:5000});
  assert.equal(await page.locator('#domes').evaluate(image => image.naturalWidth), 1280);
  return page;
}

async function selectFilm(page, type) {
  await page.click('#book');
  await page.click('#options [data-type='+type+']');
  assert.equal(await page.locator('main').getAttribute('data-film'),type);
}

async function checkPattern(page) {
  const pattern=await page.locator('#grid').evaluate(grid=>{
    const cells=grid.querySelectorAll('.bubble');
    const cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const first=cells[0],next=cells[1],below=cells[cols];
    const dx=(below.offsetLeft-first.offsetLeft)/first.offsetWidth;
    const dy=(next.offsetTop-first.offsetTop)/first.offsetHeight;
    return {cols,rows:cells.length/cols,dx,dy};
  });
  const {cols,rows,dx,dy}=pattern;
  assert.ok(Math.abs(dx-(cols>rows ? .5 : 0))<.04 && Math.abs(dy-(cols<rows ? .5 : 0))<.04,
    'Unexpected stagger '+JSON.stringify(pattern));
}

async function sweep(page, cols) {
  await checkPattern(page);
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
  if(offline){await page.close();return}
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
  assert.equal(await page.locator('main.night').count(), 0, 'automatic refill changed time of day');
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
  assert.equal(await page.locator('.bubble[data-material=aqua]').count(),54);
  assert.equal(await page.locator('.star[data-material=aqua],.bolt[data-material=aqua]').count(),5);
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

async function hover(browser) {
  const page=await open(browser,1280,800,'no-preference',true);
  await page.locator('#press-poses').evaluate(img=>img.decode());
  await page.locator('#glove-art').evaluate(img=>img.decode());
  const glove=page.locator('#glove');
  const pose=()=>glove.evaluate(c=>c.toDataURL());
  assert.equal(await page.locator('#tools,#tool').count(),0,'no study controls in the game');
  assert.ok(await glove.isHidden());
  await page.clock.runFor(150);
  const cell=page.locator('.bubble').nth(21);
  const pressure=()=>cell.evaluate(el=>Number(el.style.getPropertyValue('--pressure')));
  const {x,y,width,height}=await cell.boundingBox();
  const enter=()=>page.mouse.move(x+width/2,y+height/2);
  const pixels=()=>page.locator('#surface').evaluate(canvas=>{
    if(canvas.dataset.renderer!=='canvas')return null;
    const cell=document.querySelectorAll('.bubble')[21];
    const x=(cell.offsetLeft+.5*cell.offsetWidth)*canvas.width/cell.parentElement.clientWidth;
    const y=(cell.offsetTop+.5*cell.offsetHeight)*canvas.height/cell.parentElement.clientHeight;
    return Array.from(canvas.getContext('2d').getImageData(x-6,y-6,12,12).data);
  });
  const rest=await pixels();
  await enter();
  await page.clock.runFor(32);
  assert.ok(await glove.isVisible());
  assert.equal(await cell.evaluate(el=>getComputedStyle(el).cursor),'none');
  assert.equal(await glove.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
  const wrist=await glove.evaluate((c,point)=>{
    const box=c.getBoundingClientRect();
    const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    let solid=0, trailing=0;
    for(let i=0;i<pixels.length;i+=4){
      if(pixels[i+3]<220)continue;
      const x=box.x+(i/4%c.width+.5)*box.width/c.width;
      const y=box.y+(Math.floor(i/4/c.width)+.5)*box.height/c.height;
      solid++;
      if(x>point.x && y>point.y)trailing++;
    }
    return trailing/solid;
  },{x:x+width/2,y:y+height/2});
  assert.ok(wrist>.9,'the glove should trail down-right from the tip');
  const hovering=await pose();
  assert.equal(await page.locator('.bubble[data-material=aqua]').count(),54);
  assert.equal(await page.locator('.star use[href="#lucky"]').count(),3);
  assert.equal(await page.locator('.bolt use[href="#bolt"]').count(),2);
  assert.equal(await page.locator('.bubble .pulse').count(),0);
  const partial=await pressure();
  assert.ok(partial>0 && partial<.8,'gradual contact');
  await page.clock.runFor(220);
  assert.ok(await pressure()>.77 && await pressure()<=1,'softly held');
  if(rest)assert.notDeepEqual(await pixels(),rest,'the actual surface must deform');
  assert.deepEqual(await cell.boundingBox(),{x,y,width,height},'seam stays put');
  await page.mouse.move(30,20);
  assert.ok(await glove.isHidden(),'glove should leave the sheet with the mouse');
  await page.clock.runFor(120);
  assert.ok(await pressure()<0,'spring past rest');
  await page.clock.runFor(450);
  assert.equal(await pressure(),0);
  if(rest)assert.deepEqual(await pixels(),rest,'no lingering depression');
  await enter();
  await page.clock.runFor(180);
  assert.equal(await number(page,'count'),0,'hover must never pop');
  await page.mouse.down();
  assert.equal(await number(page,'count'),1,'no delay on contact');
  await page.mouse.up();
  await page.clock.runFor(45);
  assert.notEqual(await pose(),hovering,'the glove should press into the pocket');
  await page.clock.runFor(220);
  assert.equal(await pose(),hovering,'the glove should return to the same hotspot');
  await enter();
  await page.clock.runFor(140);
  assert.equal(await pressure(),0,'spent membrane must stay flat');
  await page.locator('.bubble').nth(22).tap();
  assert.equal(await number(page,'count'),2);
  assert.ok(await glove.isVisible());
  await page.clock.runFor(280);
  assert.ok(await glove.isHidden(),'touch should not leave a cursor behind');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('.bubble').nth(23).hover();
  await page.mouse.down();
  await page.clock.runFor(50);
  assert.equal(await pose(),hovering,'no animated stroke in reduced motion');
  await page.mouse.up();
  await page.clock.runFor(140);
  assert.equal(await page.locator('.bubble[style*="--pressure"]').count(),0);
  await page.close();
}

async function checkPeek(browser) {
  const page=await open(browser,1080,720,'no-preference',true,true);
  await page.locator('.bubble').first().click();
  await page.clock.runFor(240);
  await selectFilm(page,'peek');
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
  // The clear patch transmits about 29% of the light. Slack film
  // keeps its coverage. Both are drawn at .978 opacity.
  assert.ok(await page.locator('#surface').evaluate(el=>{
    if (el.dataset.renderer!=='canvas') return true;
    const ctx=el.getContext('2d');
    for(let i=0;i<16;i++){
      const x=(i%4+.5)*el.width/4, y=(Math.floor(i/4)+.5)*el.height/4;
      const alpha=ctx.getImageData(x,y,1,1).data[3];
      const raised=document.querySelectorAll('.bubble')[i].classList.contains('raised');
      if (raised ? (alpha<167 || alpha>194) : Math.abs(alpha-249)>3) return false;
    }
    return true;
  }),'all sixteen cells retain a skin');
  // If the last two poses are identical the settling motion disappears.
  for (const id of ['peek-poses','refill-poses']) {
    const motion=await page.locator('#'+id).evaluate(async image=>{
      await image.decode();
      const unit=image.naturalWidth/peekFrames;
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=unit;
      const ctx=canvas.getContext('2d');
      const sample=col=>{
        ctx.clearRect(0,0,unit,unit);
        ctx.drawImage(image,col*unit,3*unit,unit,unit,0,0,unit,unit);
        return ctx.getImageData(.35*unit,.65*unit,.45*unit,.27*unit).data;
      };
      const a=sample(peekLevels-2),b=sample(peekLevels-1);
      return a.reduce((sum,v,i)=>sum+Math.abs(v-b[i]),0)/a.length;
    });
    assert.ok(motion>3,id+' bottom light should still move just before full inflation');
  }
  await page.locator('.bubble:not(.raised)').first().click({force:true});
  assert.equal(await up.count(),3);
  const hit=await up.first().elementHandle();
  const missed=await up.last().elementHandle();
  await hit.hover();
  await page.clock.runFor(120);
  assert.ok(await hit.evaluate(el=>Number(el.style.getPropertyValue('--pressure'))>.75));
  // A fourth target can finish rising during the hover. The tap should
  // remove exactly the chosen target and leave every other one in place.
  const others=await up.evaluateAll((nodes,hit)=>nodes.filter(n=>n!==hit)
    .map(n=>n.getAttribute('aria-label')).join(','),hit);
  await hit.click();
  assert.equal(await hit.getAttribute('aria-disabled'),'true');
  assert.equal(await positions(),others);
  const afterHit=await positions();
  await page.clock.runFor(80);
  assert.equal(await hit.evaluate(el=>el.style.getPropertyValue('--pressure')),'');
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
  assert.ok(await page.locator('#glove').isVisible(),'peek hit after rotation');
  await page.locator('#book').tap();
  assert.ok(await page.locator('#album').isVisible());
  assert.ok(await page.locator('#glove').isHidden(),'hide the glove while selecting a film');
  await page.locator('#options [data-type=classic]').tap();
  assert.equal(await page.locator('main').getAttribute('data-film'),'classic');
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
  assert.deepEqual(await page.locator('.actions button').evaluateAll(bs=>bs.map(b=>b.id)),['sound','book','night','fresh']);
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

async function lighting(browser) {
  const page=await open(browser,390,844,'no-preference',true,true);
  const lamp=page.locator('#night');
  const nightRows=new Set();
  assert.equal(await page.locator('#domes').evaluate(image=>image.naturalHeight),14*160);
  assert.equal(await page.locator('#press-poses').evaluate(async image=>{await image.decode();return image.naturalHeight}),14*144);
  const state=()=>page.locator('#grid .bubble').evaluateAll(nodes=>nodes.map(el=>
    [el.className,el.getAttribute('aria-disabled'),el.style.getPropertyValue('--lift')]));
  const sample=()=>page.evaluate(()=>{
    const c=document.getElementById('paper');
    const shade=c.getContext('2d').getImageData(c.width/2,c.height/2,1,1).data[1];
    const row=getComputedStyle(document.querySelector('.choice[aria-pressed=true] i')).backgroundPositionY;
    return [shade,row];
  });
  let night=false;
  for(const name of ['classic','jelly','giant','mini','gold','overtime','peek']) {
    await selectFilm(page,name);
    await page.clock.runFor(560);
    await checkPattern(page);
    assert.equal(await lamp.getAttribute('aria-pressed'),String(night),name+' changed the lighting');
    assert.equal(await page.locator('.choice[aria-pressed=true]').getAttribute('data-type'),name);
    if(name!=='peek')await page.locator('.bubble:not(.bolt,.star)').first().tap();
    await page.clock.runFor(name==='overtime' ? 780 : 50);
    const before=await state(),previous=await sample();
    await lamp.tap();
    night=!night;
    assert.deepEqual(await state(),before,name+' restarted when the lighting changed');
    assert.equal(await page.locator('main.night').count(),Number(night));
    assert.equal(await lamp.getAttribute('aria-pressed'),String(night));
    assert.ok(await lamp.locator(night?'.sun':'.moon').isVisible());
    await page.clock.runFor(38);
    const current=await sample();
    assert.notEqual(previous[0],current[0],name+' sheet was not relit');
    assert.notEqual(previous[1],current[1],name+' sample was not relit');
    nightRows.add(night ? current[1] : previous[1]);
    const matches=await page.evaluate(()=>{
      const active=document.querySelector('.choice[aria-pressed=true] i');
      const mat=domeNames.indexOf(document.querySelector('.bubble').dataset.material);
      const row=parseFloat(active.style.getPropertyValue('--night-row'))*.01*(2*domeCount-1);
      return mat>=0 && Math.round(row)===mat+domeCount;
    });
    assert.ok(matches,name+' uses a different material from its tray sample');
    if(name==='peek')assert.ok(await page.locator('.raised').count()>=2);
    if(name==='overtime') {
      await page.clock.runFor(355);
      assert.equal(await page.locator('.spent').count(),0,'refill did not resume');
    }
  }
  assert.equal(nightRows.size,7,'each mode should sample its own night dye');
  await page.click('#fresh');
  assert.equal(await page.locator('main.night[data-film=peek]').count(),1);
  await selectFilm(page,'classic');
  await page.click('#fresh');
  assert.equal(await page.locator('main.night').count(),1);
  if(!offline){
    await page.reload();
    await until(page,'main.night');
    await lamp.focus();
    await page.keyboard.press('Space');
    assert.equal(await lamp.getAttribute('aria-pressed'),'false');
  }
  await page.close();
}

async function splashes(browser) {
  const page=await open(browser,1080,720,'no-preference',true);
  const fx=page.locator('#fx');
  const hasPaint=()=>fx.evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height)
    .data.some((value,i)=>i%4===3 && value>30));
  const tile=i=>page.locator('.bubble').nth(i);
  await tile(0).hover();
  await page.mouse.down();
  await page.clock.runFor(95);
  assert.ok(await hasPaint(),'no splash on first press');
  const target=await tile(5).boundingBox();
  await page.mouse.move(target.x+target.width/2,target.y+target.height/2);
  await page.mouse.up();
  await page.clock.runFor(152);
  assert.equal(await page.locator('.bubble.spent').count(),6);
  assert.ok(await hasPaint(),'no splash on fast swipe');
  await page.clock.runFor(680);
  assert.ok(!await hasPaint(),'splash outlived the swipe');

  // Space pockets just far enough apart that only the travelling drop
  // can paint halfway between them. Test the pixels, not the drawing API.
  const probe=await page.evaluateHandle(()=>{
    const c=document.createElement('main').appendChild(document.createElement('canvas'));
    const g=c.getContext('2d',{willReadFrequently:true});
    const effects=makeEffects(c,matchMedia('(prefers-reduced-motion: reduce)'));
    effects.resize();
    const hit=i=>effects.burst({x:80+148*i,y:120,step:64,depth:60},1,false,'classic');
    // Pixel reads ignore the drawing transform on high-density screens.
    const scale=c.width/innerWidth;
    const wet=i=>g.getImageData((150+148*i)*scale,75*scale,8*scale,70*scale)
      .data.some((v,k)=>k%4===3 && v>60);
    return {hit,wet,clear:effects.clear};
  });
  await probe.evaluate(p=>{for(let i=0;i<6;i++)p.hit(i)});
  const hops=new Set();
  for(let i=0;i<13;i++){
    await page.clock.runFor(16);
    const visible=await probe.evaluate(p=>[0,1,2,3,4].filter(p.wet));
    visible.forEach(j=>hops.add(j));
  }
  assert.equal(hops.size,5,'fast swipe lost a hop');
  await page.clock.runFor(55);
  assert.deepEqual(await probe.evaluate(p=>[0,1,2,3,4].filter(p.wet)),[],'lingering trail');
  await page.clock.runFor(300);
  await probe.evaluate(p=>p.hit(4));
  await page.clock.runFor(80);
  assert.ok(!await probe.evaluate(p=>p.wet(4)),'late tap joined a stale splash');
  await probe.evaluate(p=>p.hit(3));
  await page.clock.runFor(80);
  assert.ok(await probe.evaluate(p=>p.wet(3)),'no hop on nearby taps');
  await probe.evaluate(p=>p.clear());
  await tile(6).tap();
  await tile(7).tap();
  await page.clock.runFor(80);
  assert.ok(await hasPaint());
  await page.click('#fresh');
  await page.clock.runFor(80);
  assert.ok(!await hasPaint(),'splash leaked to next sheet');
  await page.emulateMedia({reducedMotion:'reduce'});
  await tile(0).tap();
  await tile(1).tap();
  await page.clock.runFor(125);
  assert.ok(!await hasPaint(),'splash with reduced motion');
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
      // The light must end at the same soft corners as the plastic.
      const paper=document.getElementById('paper');
      const unlit=[c,paper].every(canvas=>{
        const g=canvas.getContext('2d');
        return [1,canvas.width-2].every(x=>[1,canvas.height-2].every(y=>
          g.getImageData(x,y,1,1).data[3]===0));
      });
      return unlit && light>100 && shade>100;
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
  await pick('classic');
  await page.locator('.bubble:not(.star,.bolt)').first().click();
  await page.clock.runFor(2100);
  assert.equal(await page.locator('.spent').count(),1,'regrowth crossed sheets');
  assert.equal(await page.locator('.bubble[style*="--lift"]').count(),0);
  await page.close();
}

async function recovery(browser) {
  const page = await open(browser,1280,800,'no-preference',true);
  await page.locator('#refill-poses').evaluate(img=>img.decode());
  await page.click('#book');
  const tray = await page.locator('#options .choice').evaluateAll(items=>items.map(i=>[i.dataset.type,i.offsetLeft,i.offsetTop]));
  assert.deepEqual(tray.map(c=>c[0]),['classic','jelly','giant','mini','gold','overtime','peek']);
  assert.equal(tray.filter(c=>c[2]===tray[0][2]).length,4);
  assert.equal(new Set(tray.map(c=>c[2])).size,2);
  await page.click('[data-type=overtime]');
  await page.clock.runFor(600);
  const target=page.locator('.bubble').nth(21);
  const lift=()=>target.evaluate(e=>Number(e.style.getPropertyValue('--lift')||1));
  const blocked=()=>target.getAttribute('aria-disabled');
  await target.click();
  await page.clock.runFor(250);
  assert.equal(await lift(),0);
  assert.equal(await blocked(),'true');
  await page.clock.runFor(530);
  assert.ok((await lift())>0 && (await lift())<.5);
  await target.evaluate(el=>el.click());
  assert.equal(await number(page,'count'),1,'too early for a second hit');
  const height=await lift();
  await selectFilm(page,'peek');
  await page.clock.runFor(1600);
  await selectFilm(page,'overtime');
  assert.ok(Math.abs((await lift())-height)<.05,'restore current inflation');
  await page.clock.runFor(350);
  assert.ok((await lift())>.5 && (await lift())<.9);
  assert.equal(await blocked(),null);
  const midway=await lift();
  await target.tap();
  await page.clock.runFor(25);
  assert.ok((await lift())<=midway,'no sudden jump to full height');
  assert.equal(await number(page,'count'),2);
  await page.clock.runFor(1550);
  assert.ok((await lift())>.9 && (await lift())<1,'soft rebound');
  await page.clock.runFor(235);
  assert.equal(await lift(),1);
  await target.hover();
  await page.mouse.down();
  await page.clock.runFor(1930);
  await page.mouse.up();
  assert.equal(await number(page,'count'),3,'holding still must not retrigger a pop');
  await page.emulateMedia({reducedMotion:'reduce'});
  await target.click();
  await page.clock.runFor(770);
  assert.equal(await lift(),0);
  await page.clock.runFor(305);
  assert.equal(await lift(),1);
  assert.equal(await blocked(),null);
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

async function firstSound(browser) {
  // Emulate a browser that grants audio only on touchend. Use real buffers
  // and nodes, with a frozen audio clock until the first gesture ends.
  const page = await open(browser, 916, 606, 'reduce', false, false, () => {
    const probe = window.soundProbe = {buffers:0, starts:0, unlocked:false};
    window.AudioContext = class extends OfflineAudioContext {
      constructor() { super(2, 48000, 48000); }
      get state() { return probe.unlocked ? 'running' : 'suspended'; }
      async resume() {
        if (window.event?.type !== 'touchend') throw new DOMException('Locked','NotAllowedError');
        probe.unlocked = true;
      }
      createBuffer(...args) {
        probe.buffers++;
        return super.createBuffer(...args);
      }
      createBufferSource() {
        const node = super.createBufferSource();
        const start = node.start.bind(node);
        node.start = (...args) => { probe.starts++; start(...args); };
        return node;
      }
    };
  });
  const probe = () => page.evaluate(() => window.soundProbe);
  const buffers = await page.evaluate(() => Object.keys(popRecordings).length);
  assert.deepEqual(await probe(), {buffers, starts:0, unlocked:false}, 'warm all clips silently');
  await page.locator('.bubble:not(.star):not(.bolt)').first().tap();
  assert.equal(await number(page,'count'),1);
  assert.deepEqual(await probe(), {buffers, starts:4, unlocked:true}, 'one four-layer pop, no new decoding or replay on release');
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
    for (const type of ['giant','jelly','mini','overtime','gold','peek']) {
      audio.play(1, 'star', type === 'gold', type);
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
  if(peek) await selectFilm(page,'peek');
  for (const [width,height] of [[320,568], [375,812], [390,844], [412,915], [768,1024], [568,320], [812,375], [640,580], [800,800], [1024,820], [1024,768], [1280,720], [1440,900], [1920,1080]]) {
    await page.setViewportSize({width,height});
    // Wait for the resize event to rotate the stagger and project the cells.
    await page.evaluate(()=>new Promise(requestAnimationFrame));
    const issues = await page.evaluate(() => {
      const rect = el => el.getBoundingClientRect();
      const errors = [];
      const rects = ['h1 img', '#book', '#sound', '#fresh', '#night', '.board'].map(s => rect(document.querySelector(s)));
      const board=rects.at(-1);
      if (innerWidth<=420 && board.width<innerWidth*.92) errors.push('phone sheet too narrow');
      if (innerWidth>innerHeight && innerHeight<=400 && board.height<innerHeight*.67) errors.push('landscape sheet too short');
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
      const dialog=document.querySelector('#album');
      dialog.showModal();
      if(dialog.scrollWidth>dialog.clientWidth || dialog.scrollHeight>dialog.clientHeight)errors.push('tray overflow');
      for(const el of dialog.querySelectorAll('button')){
        const {x,y,width,height}=rect(el);
        if (!el.contains(document.elementFromPoint(x+width/2,y+height/2))) errors.push(el.dataset.type||'close');
      }
      dialog.close();
      return errors;
    });
    assert.deepEqual(issues, [], width + 'x' + height + ': ' + JSON.stringify(issues));
  }
  await page.close();
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined, headless:true});
  try {
    await lighting(browser);
    console.log('OK  day/night across 6 films and peek without losing hits, refill or targets');
    await splashes(browser);
    console.log('OK  splash pixels, five hops on one swipe, timeout, sheet reset and reduced motion');
    await layout(browser);
    await layout(browser,true);
    console.log('OK  layout and hit targets for regular and 4x4 films at 14 viewport sizes');
    await hover(browser);
    console.log('OK  glove press and return, local deformation, touch and reduced motion');
    await checkPeek(browser);
    console.log('OK  random targets, silent retreat, tray pause, rotation and resume');
    await combos(browser);
    if(offline)console.log('OK  star and lightning chains, one hit per cell');
    if(!offline)console.log('OK  chains, no score overlay, mute, persistence and old saves');
    await caps(browser);
    console.log('OK  keycap depression and release, held selections and keyboard shortcuts');
    await recovery(browser);
    console.log('OK  seven samples, slow refill, half-height pop, holding, pause, reduced motion');
    await materials(browser);
    console.log('OK  6 films, regrowth, gold wave, changing layouts and desk reactions');
    await firstSound(browser);
    console.log('OK  silent preload, first tap and audio unlock on touch release');
    await listeningTest(browser);
    console.log('OK  13 distinct samples, stereo position, peak level and muting pending sounds');
    await input(browser);
    console.log('OK  tap, keyboard, rotation, reduced motion');
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})();
