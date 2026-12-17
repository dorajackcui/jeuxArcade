// Headless checks on the portable edition. The game has a separate check.cjs.
const {chromium}=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {resolve}=require('node:path');
const html=execFileSync(process.execPath,[resolve(__dirname,'studio.cjs')],
  {encoding:'utf8',maxBuffer:12*1024*1024});
const captures=process.argv[2];
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  const errors=[];
  try {
    const page=await browser.newPage({offline:true,hasTouch:true});
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>errors.push('External request '+request.url().slice(0,120)));
    page.setDefaultTimeout(5000);
    // Decode the embedded V7 atlases and stills before timing interactions.
    await page.setContent(html,{timeout:20000});
    await page.locator('img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
    assert.equal(await page.locator('#bank button').count(),7);
    assert.equal(await page.locator('#swatches span').count(),5);
    assert.equal(await page.locator('nav a').evaluateAll(links=>links.every(a=>document.querySelector(a.hash))),true);
    assert.equal(await page.locator('a[href]:not([href^="#"])').evaluateAll(links=>links.every(a=>a.protocol==='https:')),true);
    for (const width of [1440,1024,768,390,320]) {
      await page.setViewportSize({width,height:width===1440?960:844});
      const out=await page.evaluate(()=>[...document.querySelectorAll('button,canvas,a,input,h1,.hero,.timing')].filter(el=>{
        const box=el.getBoundingClientRect();return box.left<-.5 || box.right>innerWidth+.5;
      }).map(el=>el.outerHTML.slice(0,70)));
      assert.deepEqual(out,[],width+' screen: '+JSON.stringify(out));
      if(captures&&[1440,390].includes(width))await page.screenshot({path:resolve(captures,'studio-'+width+'.png'),fullPage:true});
    }
    console.log('OK  standalone media, links and 5 screen widths');
    await page.getByRole('button',{name:'夜班'}).click();
    assert.ok(await page.locator('.shots img').nth(1).isVisible());
    assert.match(await page.locator('#swatches').textContent(),/#5954BB/);
    await page.getByRole('button',{name:/4×4/}).click();
    assert.ok(await page.locator('video').isVisible());
    await page.waitForFunction(()=>document.querySelector('video').readyState>=2);
    await page.getByRole('button',{name:'日光'}).click();
    assert.ok(await page.locator('video').evaluate(v=>v.paused));
    for(let i=0;i<4;i++) {
      await page.locator('#compare button').nth(i).click();
      assert.equal(await page.locator('.pairs figure:visible').count(),2);
      assert.ok(await page.locator('.pairs figure').nth(i*2).isVisible());
    }
    console.log('OK  desk views, video playback source and 4 paired studies');
    const lift=page.locator('#lift');
    const pixels=()=>page.locator('.frames canvas').nth(1).evaluate(c=>c.toDataURL().length);
    await lift.focus();
    await page.keyboard.press('Home');
    assert.equal(await lift.inputValue(),'0');
    const empty=await pixels();
    assert.ok(empty>10000,'deflated skin still visible');
    await page.click('#rise');
    await page.waitForFunction(()=>document.querySelector('#lift').value==='15');
    assert.notEqual(empty,await pixels());
    await page.click('#rest');
    await page.waitForFunction(()=>document.querySelector('#lift').value==='0');
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.click('#rise');
    assert.equal(await lift.inputValue(),'15');
    await page.tap('#hit');
    assert.equal(await lift.inputValue(),'0');
    for(const button of await page.locator('#bank button').all()) {
      await button.tap();
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      assert.match(await page.locator('#hearing').textContent(),new RegExp(await button.textContent()));
    }
    assert.deepEqual(errors,[]);
    console.log('OK  keyboard scrub, animated and reduced motion, seven tap samples');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
