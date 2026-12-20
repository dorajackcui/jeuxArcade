// Run offline. With an output directory, also build a self-contained editor and proofs.
const fs = require('node:fs');
const {resolve} = require('node:path');
const assert = require('node:assert/strict');
const {chromium} = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const read = file => fs.readFileSync(resolve(__dirname,file));
const font = read('Rill-Regular.ttf');
const data = 'data:font/ttf;base64,'+font.toString('base64');
const library = ['glyphs.js','skeleton.js','rill.js'].map(name=>read(name)).join('\n');
const standalone = file => read(file).toString()
  .replace("url('Rill-Regular.ttf')","url('"+data+"')")
  .replace('href="Rill-Regular.ttf"', 'href="'+data+'"')
  .replace(/<script src="([\w.-]+)"><\/script>/g, (_,name)=>'<script>\n'+read(name)+'\n</script>');
const html = standalone('index.html');
const out = process.argv[2];
const save = (file,content) => fs.writeFileSync(resolve(out,file),content);

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page = await browser.newPage({offline:true});
    const errors = [];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('request', r=>{if (r.url().startsWith('http')) errors.push(r.url());});
    page.setDefaultTimeout(8000);
    await page.setContent(html);
    await page.waitForSelector('#art svg');
    await page.evaluate(()=>document.fonts.ready);
    const paint = () => page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    const art = async () => {await paint();return page.locator('#art').innerHTML();};
    const click = selector=>page.locator(selector).click();
    const download = async selector=>{
      const ready = page.waitForEvent('download');
      await click(selector);
      const file = await ready;
      return fs.readFileSync(await file.path());
    };
    if (out) {
      fs.mkdirSync(out,{recursive:true});
      save('Rill.html', html);
      save('Rill-Pose.html', standalone('pose.html'));
      save('Rill.bundle.js', library);
      save('Rill-Regular.ttf',font);
    }
    assert.deepEqual(await download('a[download]'),font);
    for (const width of [320,390,768,940,1440]) {
      await page.setViewportSize({width,height:880});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    const ids = ['ocean','space','radio','breeze'];
    for (const id of ids) {
      await click('[data-id='+id+']');
      const screen = await art();
      assert.doesNotMatch(screen,/NaN|undefined|Infinity/);
      await click('#flat');
      assert.notEqual(await art(),screen);
      await click('#native');
      assert.equal(await art(),screen);
      const svg = await download('#svg');
      const png = await download('#png');
      assert.equal(png.readUInt32BE(16),1600);
      assert.equal(png.readUInt32BE(20),1600);
      const same = await page.evaluate(async ([src,png])=>{
        const image = new Image();
        image.src='data:image/svg+xml,'+encodeURIComponent(src);
        await image.decode();
        const canvas=document.createElement('canvas');
        canvas.width=canvas.height=1600;
        canvas.getContext('2d').drawImage(image,0,0);
        return canvas.toDataURL().split(',')[1]===png;
      },[svg.toString(),png.toString('base64')]);
      assert(same);
      if (out) { save(id+'.svg',svg); save(id+'.png',png); }
    }
    const original = await art();
    await page.locator('#padding').press('Home');
    assert.notEqual(await art(),original);
    await click('#reset');
    assert.equal(await art(),original);
    const result = await page.evaluate(()=>{
      const svg='<svg viewBox="0 0 100 100"><g transform="translate(10 20)"><path d="m0 0h10m10-5v25"/><circle cx="20" cy="30" r="10"/></g></svg>';
      const lines=Rill.readSVG(svg,[0,0,100,100]);
      const letters=Rill.typeset(Object.keys(RillGlyphs).join(''),[[0,0],[9999,0]]);
      return [lines.length, lines[0][0], lines[1][0], letters.length, RillSkeleton('风').length>0];
    });
    assert.deepEqual(result,[3,[10,20],[30,15],95,true]);

    // External geometric input without a registered scene.
    const source='<svg viewBox="0 0 120 90"><g transform="translate(5 5)"><rect x="0" y="0" width="110" height="80" rx="9"/><circle cx="55" cy="40" r="26"/><path d="M44 40 L53 49 L68 31"/><line x1="91" y1="10" x2="100" y2="10"/></g></svg>';
    await page.setInputFiles('#file',{name:'camera.svg',mimeType:'image/svg+xml',buffer:Buffer.from(source)});
    await page.waitForFunction(()=>document.querySelector('#notice').textContent.includes('已提取'));
    const imported = await art();
    await page.fill('#title','相机 / Click 24');
    assert.notEqual(await art(),imported);
    await click('[data-id=blank]');
    const blank = await art();
    const rect = await page.locator('#board').boundingBox();
    const drag = async (x1,y1,x2,y2)=>{
      await page.mouse.move(rect.x+x1,rect.y+y1);
      await page.mouse.down();
      await page.mouse.move(rect.x+x2,rect.y+y2,{steps:12});
      await page.mouse.up();
    };
    await drag(40,60,210,160);
    const drawn = await art();
    assert.notEqual(drawn,blank);
    await click('[data-tool=erase]');
    await drag(120,60,120,160);
    assert.equal(await art(),blank);
    await click('#undo');
    assert.equal(await art(),drawn);
    await click('#redo');
    assert.equal(await art(),blank);
    await page.fill('#title','Hello');
    const center = await art();
    await click('[data-tool=track]');
    await drag(40,200,330,260);
    assert.notEqual(await art(),center);
    if (out) {
      const preview=await page.evaluate(async ids=>{
        const canvas=document.createElement('canvas');
        canvas.width=canvas.height=1600;
        for (const [i,id] of ids.entries()) {
          const image = new Image(), scene=RillExamples[id];
          image.src='data:image/svg+xml,'+encodeURIComponent(Rill.render(scene,scene));
          await image.decode();
          canvas.getContext('2d').drawImage(image,(i%2)*800,Math.floor(i/2)*800,800,800);
        }
        return canvas.toDataURL().split(',')[1];
      },ids);
      save('preview.png', Buffer.from(preview,'base64'));
    }
    await page.goto('about:blank');
    await page.setContent(standalone('pose.html'));
    const pair = page.locator('#pair');
    const poses = new Set();
    for (const button of await page.locator('nav button').all()) {
      await button.click();
      assert.equal(await pair.locator('svg').count(),2);
      poses.add(await pair.innerHTML());
    }
    assert.equal(poses.size,3);
    await click('#solid');
    assert.equal(await pair.locator('path').count(),5);
    assert.doesNotMatch((await download('#save')).toString(),/undefined|NaN|var\(/);
    assert.deepEqual(errors,[]);
    console.log('OK · offline, font, layouts, SVG geometry, freehand, lettering, history and 4 export pairs');
  } finally {
    await browser.close();
  }
})();
