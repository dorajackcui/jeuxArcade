const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const {resolve}=require('node:path');
const {mkdirSync,readFileSync}=require('node:fs');
const assert=require('node:assert/strict');
const folder=resolve(process.argv[2]||'studies/out');
const dest=resolve(folder,'shots');
const html=readFileSync(resolve(folder,'Pop-Six.html'),'utf8');
mkdirSync(dest,{recursive:true});

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const page=await browser.newPage({viewport:{width:1600,height:1000},offline:true,hasTouch:true});
  const err=[];
  page.on('pageerror',e=>{err.push(e.message);console.error(e.message)});
  page.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(0,200))});
  await page.clock.install({time:new Date('2026-01-02T12:00:00Z')});
  await page.clock.pauseAt(new Date('2026-01-02T12:01:00Z'));
  await page.setContent(html);
  const wait=n=>page.clock.runFor(n);
  const cells=page.locator('.bubble');
  const img=()=>page.locator('img').evaluateAll(ims=>Promise.all(ims.map(el=>el.decode())));
  const pick=async (code,mouse=false)=>{
    if(mouse)await page.locator('[data-look='+code+']').click();
    else await page.keyboard.press(code.toLowerCase());
    await page.waitForSelector('#print-strip[data-current='+code+']:not([aria-busy])',{state:'attached',timeout:6500});
    await wait(48);
    assert.equal(await page.locator('#print-strip button[aria-pressed=true]').getAttribute('data-look'),code);
  };
  const select=async mode=>{
    await page.click('#book');
    await page.click('[data-type='+mode+']');
    await page.mouse.move(1,1);
    await wait(730);
    assert.equal(await page.locator('main').getAttribute('data-film'),mode);
  };
  await img();
  await wait(192);
  assert.equal(await cells.count(),54);
  assert.equal(await page.locator('#print-strip button').count(),6);
  const shot=async (name,opts={})=>page.screenshot({animations:'disabled',path:resolve(dest,name+'.png'),...opts});
  // The controls can be hidden for the full-desk proofs without changing scale.
  await shot('desktop');
  const style=await page.addStyleTag({content:'#print-strip{visibility:hidden}.proof .marque{visibility:visible}'});
  for(const [name,film,time] of [['day','classic','day'],['large','giant','day'],['peach','overtime','night']]){
    if(film!=='classic')await select(film);
    if(time==='night'){
      await page.click('#night');await page.mouse.move(1,1);await wait(505);
    }
    const checks=new Set();
    for(const code of 'ABCDEF'){
      await pick(code);
      assert.equal(await page.locator('.spent').count(),0);
      const hash=await page.evaluate(()=>{
        const c=document.querySelector('#surface'), pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        let check=0;for(let i=0;i<pixels.length;i+=41)check=Math.imul(31,check)+pixels[i]|0;
        return check;
      });
      checks.add(hash);
      await shot(code+'-'+name);
    }
    assert.equal(checks.size,6);
    console.log(name,'6 different sheets');
  }
  await style.evaluate(e=>e.remove());
  await page.setViewportSize({width:390,height:844});await wait(240);
  await pick('D',true);await shot('portrait');
  await pick('B',true);await page.click('#book');await wait(410);await shot('tray');
  await page.keyboard.press('Escape');
  assert.deepEqual(err,[]);
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
