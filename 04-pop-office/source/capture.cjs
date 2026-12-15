// Current game views for the making-of. Historical studies are left intact.
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const { execFileSync } = require('node:child_process');
const { resolve } = require('node:path');
const sharp = require('sharp');
const assert = require('node:assert/strict');

(async () => {
  const html=execFileSync(process.execPath,[resolve(__dirname,'standalone.cjs')],
    {encoding:'utf8',maxBuffer:12*1024*1024});
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:800},offline:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.clock.install({time:new Date('2026-01-01T12:00Z')});
    await page.clock.pauseAt(new Date('2026-01-01T12:01Z'));
    await page.setContent(html);
    await page.locator('img').evaluateAll(nodes=>Promise.all(nodes.map(i=>i.decode())));
    const wait=n=>page.clock.runFor(n);
    const shoot=async name=>{
      await page.mouse.move(2,2);
      await wait(40);
      const png=await page.screenshot({animations:'disabled'});
      await sharp(png).webp({quality:92}).toFile(resolve(__dirname,'../process/'+name+'.webp'));
    };
    await wait(420);
    await shoot('day');
    await page.click('#book');
    await wait(220);
    await shoot('tray');
    await page.keyboard.press('Escape');
    // Re-use the first sweep across the desk without finishing the sheet.
    const cells=page.locator('.bubble');
    for (const index of [0,8,17,9,18,26,35,32]) {
      const box=await cells.nth(index).boundingBox();
      await page.mouse.move(box.x+box.width/2,box.y+box.height/2,{steps:5});
      if(index===0) await page.mouse.down();
      await wait(85);
    }
    await page.mouse.up();
    await wait(155);
    assert.ok(await page.locator('.spent').count()>=30);
    await shoot('wave');
    // Stabilise the drawing of the targets for this capture only.
    await page.evaluate(()=>{let seed=5465;Math.random=()=>(seed=16807*seed%2147483647)/2147483647});
    await page.click('#peek');
    await wait(816);
    assert.equal(await page.locator('.bubble').count(),16);
    await shoot('four');
    await page.click('#book');
    await page.click('[data-type=classic]');
    await wait(560);
    assert.equal(await page.locator('main.night').count(),1);
    await shoot('night');
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
