// Smoke test the bundled viewer offline, including the real camera path.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try {
  const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure().errorText));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
  await page.goto(new URL('../index.html',import.meta.url).href);
  const click=selector=>page.locator(selector).click();
  const slider=(sel,value)=>page.locator(sel).evaluate((el,v)=>{
    el.value=v;el.dispatchEvent(new Event('input'));
  },value);
  const pose=()=>page.evaluate(async()=>{
    await new Promise(requestAnimationFrame);
    const {leaves,binding}=window.tunnelBook;
    return [binding.visible,leaves.filter(l=>l.visible).length,
      Math.round(10*(leaves[0].position.z-leaves[8].position.z))/10];
  });
  assert.deepEqual(await pose(),[true,9,368]);
  const actors=await page.evaluate(()=>window.tunnelBook.cast.flatMap(b=>b.cast.map(a=>a.seed)));
  assert.equal(actors.length,83);
  assert.equal(new Set(actors).size,83);
  assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'false');
  const versions=()=>page.evaluate(()=>{
    const list=[];
    window.tunnelBook.book.traverse(o=>{
      if(o.name.endsWith('• live cast'))list.push(o.material.map.version);
    });
    return list;
  });
  await click('#motion');
  const startVersions=await versions();
  assert(startVersions.length>7);
  await page.waitForTimeout(820);
  assert((await versions()).every((v,i)=>v>startVersions[i]));
  await click('#motion');
  await pose();
  const stopped=await versions();
  await page.waitForTimeout(350);
  assert.deepEqual(await versions(),stopped);
  await click('[data-view="volume"]');
  await slider('#fold',0);
  assert.deepEqual(await pose(),[true,9,33.6]);
  await click('[data-view="parts"]');
  assert.deepEqual(await pose(),[false,9,800]);
  for(let i=0;i<9;i++){
    await click('#leafNext');
    assert.equal((await pose())[1],1);
    assert(await page.evaluate(n=>window.tunnelBook.leaves[n].visible,i));
  }
  await click('#sound');
  await click('#walk');
  await page.waitForFunction(()=>document.querySelector('#score')?.currentTime>.18,null,{timeout:6000});
  await page.keyboard.press('Space');
  assert(await page.evaluate(()=>document.querySelector('#score').paused));
  await page.keyboard.press('Home');
  assert.deepEqual(await pose(),[false,9,800]);
  assert.equal(await page.locator('.stop span').textContent(),'Layers');
  await page.keyboard.press('ArrowRight');
  assert.deepEqual(await pose(),[true,9,368]);
  assert.equal(await page.locator('.stop span').textContent(),'Orbit');
  await slider('#timeline',-8);
  await pose();
  assert.equal(await page.locator('.stop span').textContent(),'Front');
  for(let i=0;i<=8;i++){
    await slider('#timeline',100*i);
    assert.deepEqual(await pose(),[true,9,368]);
    assert.equal(await page.locator('.stop strong').textContent(),'0'+(i+1));
  }
  await page.keyboard.press('ArrowLeft');
  await pose();
  assert.equal(await page.locator('.stop span').textContent(),'The Assistants');
  await slider('#timeline',778);
  await click('#play');
  await page.waitForFunction(()=>document.querySelector('#timeline').value==='800');
  await page.waitForFunction(()=>document.querySelector('#score').ended,null,{timeout:5000});
  await click('#play');
  await page.waitForFunction(()=>document.querySelector('#score').currentTime<2&&!document.querySelector('#score').paused);
  await page.keyboard.press('Escape');
  assert(await page.evaluate(()=>document.querySelector('#score').paused));
  await click('#punch');
  assert.match(await page.locator('#announcement').textContent(),/waitlisted/);
  await click('#unroll');
  await pose();
  assert(await page.locator('#pan').evaluate(el=>el.width>=el.clientWidth&&el.height>=el.clientHeight));
  const panFrame=()=>page.locator('#pan').evaluate(el=>{
    const reduced=document.createElement('canvas');
    reduced.getContext('2d').drawImage(el,0,0,300,150);
    return reduced.toDataURL();
  });
  const still=await panFrame();
  await click('#motion');
  await page.waitForTimeout(500);
  assert.notEqual(await panFrame(),still);
  assert.equal(await page.locator('#timeline').inputValue(),'0');
  await click('#motion');
  await pose();
  const held=await panFrame();
  await page.waitForTimeout(330);
  assert.equal(await panFrame(),held);
  for(let i=1;i<=8;i++){
    await pose();
    assert.equal(await page.locator('.stop strong').textContent(),'0'+i);
    if(i<8)await click('#next');
  }
  await page.keyboard.press('Home');
  await pose();
  assert.equal(await page.locator('.stop span').textContent(),'Mailroom');
  await click('#leave');
  for(const [width,height] of [[320,580],[375,667],[390,844],[667,375],[820,1180],[1024,768]]){
    await page.setViewportSize({width,height});
    for(const view of ['front','parts','walk','unroll']){
      await click(['walk','unroll'].includes(view)?'#'+view:'[data-view="'+view+'"]');
      const clipped=await page.evaluate(()=>Array.from(document.querySelectorAll('button,select,input'))
        .filter(el=>{
          const r=el.getBoundingClientRect();
          return r.width>0&&(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight);
        }).map(el=>el.id||el.innerText));
      assert.deepEqual(clipped,[],width+' '+view+' clipped controls');
      if(['walk','unroll'].includes(view))await click('#leave');
    }
  }
  assert.deepEqual(errors,[]);
  console.log('OK • 83 actors, freeze, nine leaves, binding, walkthrough, panorama, audio, keyboard, receipt, responsive controls');
} finally {await browser.close();}
