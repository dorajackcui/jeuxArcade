const { chromium }=require('playwright-core');
const { readFile,mkdir }=require('node:fs/promises');
const assert=require('node:assert/strict');
async function run(){
  await mkdir('reports',{recursive:true});
  const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
  const errors=[];
  try{
    const p=await b.newPage({offline:true,viewport:{width:1280,height:840},hasTouch:true});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('request',r=>{if(r.url().startsWith('http'))errors.push(r.url());});
    await p.setContent(await readFile('dist/comparison.html','utf8'));
    await p.evaluate(()=>document.fonts.ready);
    async function snap(name) {
      await p.screenshot({path:'reports/report-'+name+'.png'});
    }
    const press=sel=>p.locator(sel).tap();
    await snap('top');
    assert.equal(await p.locator('#screening li').count(),142);
    assert.deepEqual(await p.evaluate(()=>[...document.links].map(a=>a.getAttribute('href')).filter(v=>v.startsWith('#')?!document.getElementById(v.slice(1)):!/^https?:/.test(v))),[]);
    await press('nav [href="#compare"]');
    assert.equal(await p.locator('#row .piece').count(),5);
    for(let i=0;i<3;i++)for(const end of ['left','right']){
      await press('[data-rule="'+i+'"]');
      await press('[data-side="'+end+'"]');
      assert.equal(await p.locator('#row .piece').count(),4);
      const player=(i===0)===(end==='right');
      assert.equal(await p.locator('#outcome').getAttribute('data-who'),player?'0':'1');
      if(i===2)assert.equal(await p.locator('#row em').count(),1);
      if(i===1 && end==='left')await snap('demo');
      for(let k=0;k<4;k++)await press('#next');
      assert.equal(await p.locator('#next').isDisabled(),true);
      assert.equal(await p.locator('#row .piece').count(),0);
      const lamps=await p.locator('.info b').allInnerTexts();
      assert.equal(+lamps[0]>+lamps[1],player);
      await press('#previous');assert.equal(await p.locator('#row .piece').count(),1);
      await press('#reset');assert.equal(await p.locator('#row .piece').count(),5);
    }
    await press('nav [href="#screening"]');
    await p.locator('#query').fill('Marlow');
    assert.equal(await p.locator('#screening li:visible').count(),2);
    await p.locator('#query').fill('Magic card roulette');
    assert.equal(await p.locator('#screening li:visible').count(),1);
    await p.locator('#query').fill('');
    for(const [width,height] of [[320,568],[390,844],[667,375],[820,1180],[1400,780]]){
      await p.setViewportSize({width,height});
      await press('nav [href="#compare"]');
      await press('[data-side=left]');
      if(width===390)await snap('phone');
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width);
      assert.equal(await p.locator('#found').innerText(),'142 / 142 页');
    }
    assert.deepEqual(errors,[]);
    console.log('Six worked lines, 142 public pages, local navigation, filtering, offline assets and mobile layouts passed.');
  }finally{await b.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
