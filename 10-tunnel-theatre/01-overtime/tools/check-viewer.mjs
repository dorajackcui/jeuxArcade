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
  for(let i=0;i<=8;i++){
    await slider('#timeline',100*i);
    assert.deepEqual(await pose(),[true,9,368]);
    assert.equal(await page.locator('.stop strong').textContent(),'0'+(i+1));
  }
  await page.keyboard.press('ArrowLeft');
  await pose();
  assert.equal(await page.locator('.stop span').textContent(),'The Exit');
  await slider('#timeline',778);
  await click('#play');
  await page.waitForFunction(()=>document.querySelector('#timeline').value==='800');
  await page.waitForFunction(()=>document.querySelector('#score').ended,null,{timeout:5000});
  await click('#play');
  await page.waitForFunction(()=>document.querySelector('#score').currentTime<2&&!document.querySelector('#score').paused);
  await page.keyboard.press('Escape');
  assert(await page.evaluate(()=>document.querySelector('#score').paused));
  await click('#punch');
  assert.match(await page.locator('#announcement').textContent(),/22:00/);
  for(const [width,height] of [[390,844],[667,375],[820,1180],[1024,768]]){
    await page.setViewportSize({width,height});
    for(const view of ['front','parts','walk']){
      await click(view==='walk'?'#walk':'[data-view="'+view+'"]');
      const clipped=await page.evaluate(()=>Array.from(document.querySelectorAll('button,select,input'))
        .filter(el=>{
          const r=el.getBoundingClientRect();
          return r.width>0&&(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight);
        }).map(el=>el.id||el.innerText));
      assert.deepEqual(clipped,[],width+' '+view+' clipped controls');
      if(view==='walk')await click('#leave');
    }
  }
  assert.deepEqual(errors,[]);
  console.log('OK • nine leaves, binding, walkthrough, audio, keyboard, receipt, responsive controls');
} finally {await browser.close();}
