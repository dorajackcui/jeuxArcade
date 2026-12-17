const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {resolve}=require('node:path');
const sharp=require('sharp');
const out=resolve(process.argv[2]||__dirname+'/proof');
const html=fs.readFileSync(resolve(out,'POP-Materials.html'),'utf8');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true});
  const issues=[];
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},offline:true});
    page.setDefaultTimeout(8000);
    page.on('pageerror',e=>issues.push(e.message));
    page.on('requestfailed',r=>issues.push(r.url().slice(0,60)));
    page.on('console',m=>{
      if(m.type()==='error'||m.text().includes('offline bubble artwork'))issues.push(m.text().slice(0,120));
    });
    await page.clock.install({time:new Date('2026-01-01T12:00Z')});
    await page.clock.pauseAt(new Date('2026-01-01T12:01Z'));
    await page.setContent(html);
    const ready=v=>page.waitForSelector('[data-opt="'+v+'"][aria-pressed=true]');
    await ready(2);
    await page.locator('img').evaluateAll(nodes=>Promise.all(nodes.map(i=>i.decode())));
    const wait=n=>page.clock.runFor(n);
    const shoot=async name=>{
      await page.mouse.move(1,1);
      await wait(50);
      await page.screenshot({path:resolve(out,name+'.png'),animations:'disabled'});
    };
    const scene=async name=>{
      // Proof only. Keep the camera, logo and four original controls visible.
      const style=await page.addStyleTag({content:'#finishes{display:none} .marque h1{display:grid}'});
      await page.mouse.move(1,1);
      await wait(48);
      const png=await page.screenshot({animations:'disabled'});
      await sharp(png).webp({quality:94}).toFile(resolve(out,name+'.webp'));
      await style.evaluate(el=>el.remove());
    };
    const choose=async v=>{
      await page.click('[data-opt="'+v+'"]');
      await ready(v);
      await wait(48);
    };
    const select=async type=>{
      await page.click('#book');
      await page.click('#options [data-type='+type+']');
      await wait(570);
      assert.equal(await page.locator('main').getAttribute('data-film'),type);
    };
    await wait(360);
    console.log('Renderer',await page.locator('#surface').getAttribute('data-renderer'));
    assert.equal(await page.locator('.bubble').count(),54);
    for(const time of ['day','night']){
      if(time==='night'){
        await select('overtime');
        await page.click('#night');
        await wait(700);
      }
      const renders=new Set();
      for(const v of [2,0,1,3]){
        await choose(v);
        await scene(time+v);
        renders.add(fs.statSync(resolve(out,time+v+'.webp')).size);
      }
      assert.equal(renders.size,4);
      console.log(time,'all four renderings distinct');
    }
    await choose(2);
    await shoot('controls');
    await page.setViewportSize({width:390,height:844});
    await wait(500);
    await choose(2);
    await shoot('portrait');
    for(const type of ['classic','giant','mini','gold','jelly','peek']){
      await select(type);
      await page.click('#night');
      await wait(300);
      await choose(1);
      await choose(2);
      if(type==='giant'||type==='peek')await shoot(type);
      if(type==='classic'){
        await page.locator('.bubble').first().click();
        await wait(550);
        await choose(3);
        assert.ok(await page.locator('.spent').count()>0);
      }
    }
    assert.equal(await page.locator('.bubble').count(),16);
    await sharp(resolve(out,'compare.png')).webp({quality:96}).toFile(resolve(out,'compare.webp'));
    assert.deepEqual(issues,[]);
    console.log('All films, mode switching and mobile layout rendered offline.');
  }finally{
    if(issues.length)console.error(issues);
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
