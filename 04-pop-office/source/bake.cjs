// Only needed after changing dome geometry, lighting or colours.
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const { writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH, headless:true});
  try {
    const page = await browser.newPage();
    await page.addScriptTag({path:resolve(__dirname,'../surface.js')});
    const image = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      const cols = 8, colors = Object.keys(materials).length, rows = 2*colors;
      canvas.width = cols*160;
      canvas.height = rows*160;
      const render = createDomeMesh(canvas, true);
      const data = new Float32Array(rows*cols*7);
      for (let i=0; i<cols*rows; i++) {
        const col = i%cols;
        data[7*i] = Math.floor(i/cols)%colors;
        data[7*i+1] = col===7 ? 0 : col===6 ? .54 : 1;
        data[7*i+2] = col===5 ? .72 : col===6 ? .84 : 0;
      }
      render(data, cols, rows, .38, [-10,-10]);
      return canvas.toDataURL('image/webp',.96).split(',')[1];
    });
    writeFileSync(resolve(__dirname,'../art/domes.webp'), Buffer.from(image,'base64'));
  } finally { await browser.close(); }
})();
