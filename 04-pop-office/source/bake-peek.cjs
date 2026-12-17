// Bake the same sealed, deforming mesh for devices without hardware WebGL.
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const { writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH, headless:true});
  try {
    const page = await browser.newPage();
    await page.addScriptTag({path:resolve(__dirname,'../surface.js')});
    const refill=process.argv.includes('--refill');
    const image = await page.evaluate(refill => {
      const canvas = document.createElement('canvas');
      const atlas = document.createElement('canvas');
      const cols = peekFrames, rows = 2*peekFolds, unit = refill ? 104 : 152;
      canvas.width = atlas.width = cols*unit;
      canvas.height = rows*unit;
      atlas.height = 2*canvas.height;
      const g = atlas.getContext('2d');
      const render = createDomeMesh(canvas,true);
      const data = new Float32Array(rows*cols*domeStride);
      for (let i=0; i<cols*rows; i++) {
        const col=i%cols, row=Math.floor(i/cols), k=domeStride*i;
        const press = col-peekLevels;
        data[k] = domeNames.indexOf(refill ? 'overtime' : 'peek');
        data[k+1] = press<0 ? col/(peekLevels-1) : pressAir[press];
        data[k+2] = press<0 ? 0 : [.56,.96,.96,.61][press];
        data[k+4] = .41+(row%peekFolds)*1.819;
        data[k+6] = Number(row>=peekFolds);
      }
      for (let n=0; n<2; n++) {
        render(data,cols,rows,.36,[-10,-10],!!n,true);
        g.drawImage(canvas,0,n*canvas.height);
      }
      return atlas.toDataURL('image/webp',.91).split(',')[1];
    },refill);
    const output=refill?'refill.webp':'peek.webp';
    writeFileSync(resolve(__dirname,'../art',output), Buffer.from(image,'base64'));
  } finally { await browser.close(); }
})();
