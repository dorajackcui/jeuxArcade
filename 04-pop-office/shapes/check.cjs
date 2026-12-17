const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {resolve}=require('node:path');
const sharp=require('sharp');
const out=resolve(process.argv[2]||__dirname+'/proof');
const html=fs.readFileSync(resolve(out,'POP-Wrap.html'),'utf8');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true});
  const issues=[];
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},offline:true,hasTouch:true});
    page.setDefaultTimeout(8000);
    page.on('pageerror',e=>issues.push(e.message));
    page.on('requestfailed',r=>issues.push(r.url().slice(0,60)));
    page.on('console',m=>{
      if(m.type()==='error'||m.text().includes('offline bubble artwork'))issues.push(m.text().slice(0,120));
    });
    await page.clock.install({time:new Date('2026-01-01T12:00Z')});
    await page.clock.pauseAt(new Date('2026-01-01T12:01Z'));
    await page.setContent(html);
    const ready=v=>page.waitForSelector('[data-shape="'+v+'"][aria-pressed=true]');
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
      const style=await page.addStyleTag({content:'#profiles{display:none} .marque h1{display:grid}'});
      await page.mouse.move(1,1);
      await wait(48);
      const png=await page.screenshot({animations:'disabled'});
      await sharp(png).webp({quality:94}).toFile(resolve(out,name+'.webp'));
      await style.evaluate(el=>el.remove());
    };
    const choose=async v=>{
      await page.click('[data-shape="'+v+'"]');
      await ready(v);
      await wait(48);
    };
    async function verifyCenters(){
      const misses=await page.evaluate(()=>{
        const grid=document.querySelector('#grid');
        const rect=grid.getBoundingClientRect();
        const transform=new DOMMatrix(getComputedStyle(grid.closest('.board')).transform);
        const p=-transform.m24*grid.clientHeight/2;
        return [...document.querySelectorAll('.bubble')].flatMap((item,i)=>{
          const box=item.getBoundingClientRect();
          const y=(box.y+.5*box.height-rect.y)/rect.height;
          const x=(box.x+.5*box.width-rect.x)/rect.width-.5;
          const unproject=(1+p)/(1-p+2*p*y);
          const nearest=wrapLayout.nearest((x*unproject+.5)*wrapLayout.width,y*unproject*wrapLayout.height);
          return nearest!==i||box.x<0||box.x+box.width>innerWidth+1||box.bottom>innerHeight||box.y<0?[i]:[];
        });
      });
      assert.deepEqual(misses,[]);
    }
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
      for(const v of [2,0,1]){
        await choose(v);
        await verifyCenters();
        await scene(time+v);
        renders.add(fs.statSync(resolve(out,time+v+'.webp')).size);
      }
      assert.equal(renders.size,3);
      console.log(time,'all three renderings distinct');
    }
    await choose(2);
    await shoot('controls');
    await page.setViewportSize({width:390,height:844});
    await wait(500);
    await choose(2);
    await shoot('portrait');
    await verifyCenters();
    // The refill sheet has no chain reactions. Hit and release a staggered
    // target near each edge, then confirm that all four have reinflated.
    for(const i of [0,5,48,53]){
      await page.locator('.bubble').nth(i).tap();
      assert.ok(await page.locator('.bubble').nth(i).evaluate(el=>el.classList.contains('spent')));
    }
    assert.equal(await page.locator('.spent').count(),4);
    await wait(1970);
    assert.equal(await page.locator('.spent').count(),0);
    for(const type of ['classic','giant','mini','gold','jelly','peek']){
      await select(type);
      await page.click('#night');
      await wait(300);
      await choose(1);
      await choose(2);
      await verifyCenters();
      if(type==='giant'||type==='peek')await shoot(type);
      if(type==='classic'){
        await page.locator('.bubble').first().click();
        await wait(550);
        await choose(0);
        assert.ok(await page.locator('.spent').count()>0);
      }
    }
    assert.equal(await page.locator('.bubble').count(),16);
    // A single straight pointer movement should still reach every bubble
    // in the second row of the staggered layout.
    await page.setViewportSize({width:1280,height:800});
    await wait(90);
    await select('overtime');
    await verifyCenters();
    const dots=await page.locator('.bubble').evaluateAll(list=>list.map(el=>{
      const rect=el.getBoundingClientRect();
      return [rect.left+.5*rect.width,rect.top+.5*rect.height];
    }));
    await page.mouse.move(...dots[9]);
    await page.mouse.down();
    await page.mouse.move(...dots[17]);
    await page.mouse.up();
    assert.deepEqual(await page.locator('.bubble').evaluateAll(list=>list.flatMap((el,i)=>
      el.classList.contains('spent')?[i]:[])),[9,10,11,12,13,14,15,16,17]);
    await wait(345);
    await shoot('spent');
    assert.deepEqual(issues,[]);
    console.log('All films, mode switching and mobile layout rendered offline.');
  }finally{
    if(issues.length)console.error(issues);
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
