// Export normal, popped and loaded views from a single mesh and light rig.
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const { writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH, headless:true});
  try {
    const page = await browser.newPage();
    await page.addScriptTag({path:resolve(__dirname,'../surface.js')});
    const images = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      const render = createDomeMesh(canvas, true);
      function bake(press) {
        const cols = press ? 4 : 8, rows = 2*domeCount;
        const unit=press ? 144 : 160;
        canvas.width = cols*unit;
        canvas.height = rows*unit;
        const data = new Float32Array(rows*cols*domeStride);
        for (let i=0; i<cols*rows; i++) {
          const col=i%cols, k=i*domeStride;
          data[k]=Math.floor(i/cols)%domeCount;
          data[k+1]=col===7 ? 0 : col===6 ? .54 : 1;
          data[k+2]=col===5 ? .72 : col===6 ? .84 : 0;
          if(press) data[k+7]=(1+col%2)*.5;
        }
        render(data,cols,rows,.38,[-10,-10]);
        return canvas.toDataURL('image/webp',press ? .92 : .96).split(',')[1];
      }
      return {domes:bake(false),press:bake(true)};
    });
    for (const [name,image] of Object.entries(images)) {
      writeFileSync(resolve(__dirname,'../art/'+name+'.webp'),Buffer.from(image,'base64'));
    }
  } finally { await browser.close(); }
})();
