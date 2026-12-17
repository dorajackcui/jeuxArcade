// The comparison uses two atlases. Both arrangements use the same new one.
const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const {mesh,read}=require('./shape.cjs');
const fs=require('node:fs');
const {resolve}=require('node:path');
const out=resolve(process.argv[2]||'proof');
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage({offline:true});
    await page.addScriptTag({content:mesh()});
    await page.addScriptTag({content:read('../materials/atlas.js')});
    await page.exposeFunction('save',(name,url)=>{
      fs.writeFileSync(resolve(out,name),Buffer.from(url.split(',')[1],'base64'));
      console.log(name);
    });
    await page.evaluate(async views=>{
      const cap=document.createElement('canvas');
      const draw=createDomeMesh(cap,true);
      if(!draw)throw Error('Need WebGL2 to bake the pocket profiles');
      await bakeViews(cap,draw,views);
    },process.argv.includes('--new')?[4]:[4,2]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
