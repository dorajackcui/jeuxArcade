// Exercise the built study without a server. A switch must keep the dent,
// current mode and light, even when later taps overtake an image decode.
const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const assert=require('node:assert/strict');
const folder=resolve(process.argv[2]||'studies/out');
const html=readFileSync(resolve(folder,'Pop-Six.html'),'utf8');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
   const page=await browser.newPage({viewport:{width:1280,height:800},hasTouch:true,offline:true});
   const errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,200))});
   await page.setContent(html);
   const strip=page.locator('#print-strip');
   const grid=page.locator('.bubble');
   const wait=letter=>page.waitForSelector('#print-strip[data-current='+letter+']:not([aria-busy])',{timeout:8000});
   await wait('A');
   await grid.nth(3).tap();
   for(const code of 'BCDEFA'){
     const start=Date.now();
     await page.locator('[data-look='+code+']').click();
     await wait(code);
     assert.equal(await page.locator('.spent').count(),1);
     assert.equal(await grid.nth(3).getAttribute('aria-disabled'),'true');
     console.log(code,'switch',Date.now()-start,'ms');
   }
   await page.evaluate(()=>{for(const key of 'BCFCAFD')document.querySelector('[data-look='+key+']').click()});
   await wait('D');
   await page.click('#night');
   await page.keyboard.press(']');
   await wait('E');
   assert.equal(await page.locator('main.night .spent').count(),1);
   for(const [width,height] of [[320,568],[390,844],[768,1024],[960,960],[932,430],[640,320],[1440,900]]){
     await page.setViewportSize({width,height});
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
     const bar=await strip.boundingBox(),board=await page.locator('.board').boundingBox();
     assert.ok(bar.x>=0&&bar.x+bar.width<=width+.25&&bar.y>=0&&bar.y+bar.height<board.y,
       JSON.stringify({width,height,bar,board}));
     await page.locator('[data-look=F]').tap();
     await wait('F');
   }
   for(const [i,key] of ['giant','overtime','mini','jelly','gold','classic','peek'].entries()){
     await page.click('#book');
     await page.click('[data-type='+key+']');
     await page.keyboard.press(String(i%6+1));
     await wait('ABCDEF'[i%6]);
     assert.equal(await page.locator('main').getAttribute('data-film'),key);
     assert.equal(await grid.count(),({giant:12,mini:96,peek:16})[key]||54);
     await page.click('#night');
   }
   await page.locator('.bubble.raised').first().click();
   assert.equal(await page.locator('.bubble').count(),16);
   assert.deepEqual(errors,[]);
   console.log('OK: marks, input races, responsive layout, night, seven films, keyboard, touch');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
