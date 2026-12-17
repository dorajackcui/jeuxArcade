// Real frames from capture.cjs. No rescaling or retouching in the detail proof.
const sharp=require('sharp');
const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const {resolve}=require('node:path');
const dir=resolve(process.argv[2]||'studies/out');
const {titles}=require('./lib.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    for(const variant of ['Six','Day','Peach','Giant']){
      const full=variant!=='Six';
      const w=full?748:406,cols=full?2:3;
      const page=await browser.newPage({offline:true,viewport:{width:w*cols+16*(cols-1)+40,height:600}});
      let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{background:#fff3e3;color:#3c2849;display:grid;grid-template-columns:repeat('+cols+','+w+'px);gap:10px 16px;padding:6px 20px 20px}h2{height:54px;font:700 23px/1 "Noto Sans CJK SC",sans-serif;display:flex;justify-content:center;align-items:center;gap:10px;letter-spacing:1px}b{font:900 20px/31px Arial,sans-serif;letter-spacing:0;width:31px;border-radius:50%;text-align:center;color:#fff0d4;background:#51324f}figure{display:grid;gap:3px;border-radius:10px;overflow:hidden}img{width:100%;display:block}</style>';
      for(const [i,title] of titles.entries()){
        const code='ABCDEF'[i];
        html+='<section><h2><b>'+code+'</b>'+title+'</h2><figure>';
        const shots=full?[[{Day:'day',Peach:'peach',Giant:'large'}[variant]]]:
          [['day',419,227,94],['large',550,235,171],['peach',419,227,94]];
        for(const [name,left,top,height] of shots){
          const raw=sharp(resolve(dir,'shots',code+'-'+name+'.png'));
          const slice=full?raw.resize(w):raw.extract({left,top,width:w,height});
          html+='<img src="data:image/png;base64,'+(await slice.png().toBuffer()).toString('base64')+'">';
        }
        html+='</figure></section>';
      }
      await page.setContent(html);
      await page.locator('img').evaluateAll(list=>Promise.all(list.map(im=>im.decode())));
      await page.evaluate(()=>document.fonts.ready);
      await page.locator('body').screenshot({path:resolve(dir,variant+'.png')});
      console.log(variant);
      await page.close();
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
