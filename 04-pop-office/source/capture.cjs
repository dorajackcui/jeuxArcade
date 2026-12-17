// Capture the running game outside process/. Curated V7 and V18 frames
// must survive the next round of art changes.
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const { mkdirSync } = require('node:fs');
const { execFileSync } = require('node:child_process');
const { resolve } = require('node:path');
const sharp = require('sharp');
const assert = require('node:assert/strict');

(async () => {
  const out=process.argv[2] ? resolve(process.argv[2]) : resolve(__dirname,'../out/frames');
  mkdirSync(out,{recursive:true});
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
      await sharp(png).webp({quality:92}).toFile(resolve(out,name+'.webp'));
    };
    const cells=page.locator('.bubble');
    await wait(420);
    await shoot('day');
    await cells.nth(22).hover();
    await wait(220);
    assert.ok(await page.locator('#glove').isVisible());
    await page.screenshot({path:resolve(out,'preview.png'),animations:'disabled'});
    await page.click('#book');
    await wait(220);
    await shoot('tray');
    await page.keyboard.press('Escape');
    // Re-use the first sweep across the desk without finishing the sheet.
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
    await page.click('#book');
    await page.click('[data-type=peek]');
    await wait(816);
    assert.equal(await page.locator('.bubble').count(),16);
    await shoot('four');
    await page.click('#book');
    await page.click('[data-type=overtime]');
    await page.click('#night');
    await wait(560);
    assert.equal(await page.locator('main.night').count(),1);
    await shoot('night');
    for (const index of [19,20,21,22,23,24]) {
      await cells.nth(index).click();
      await wait(43);
    }
    await shoot('relay');
    await wait(1900);
    await page.click('#book');
    await wait(430);
    await shoot('night-tray');
    await page.click('[data-type=peek]');
    await wait(810);
    await shoot('night-peek');
    await page.setViewportSize({width:390,height:844});
    await wait(210);
    await page.click('#book');
    await wait(430);
    await shoot('phone-tray');
    await page.click('[data-type=jelly]');
    await wait(560);
    await shoot('phone-jelly');
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
