import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {strict as assert} from 'node:assert';
const {chromium}=createRequire(import.meta.url)('playwright');
const br=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
const url=process.argv[2]||new URL('../index.html',import.meta.url).href;
try{
  const p=await br.newPage({viewport:{width:1440,height:930},reducedMotion:'reduce'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const spin=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const click=x=>p.locator(x).click({timeout:4000});
  await p.goto(url);await spin();
  assert(await p.evaluate(()=>!!window.theatre));
  const structure=await p.evaluate(()=>{
    const {leaves}=theatre.scene.model;
    return leaves.map(({i,g,moving})=>[i,g.position.y,g.scale.x,moving?.length??0]);
  });
  assert.equal(structure.length,10);
  for(let i=1;i<=9;i++){
    assert(structure[i][1]<structure[i-1][1]&&structure[i][2]<structure[i-1][2]);
    assert(structure[i][3]>=4);
    await click('[data-name]:nth-child('+i+')');await spin();
    assert.equal(await p.evaluate(()=>theatre.state.p),i);
  }
  await click('#chapter');assert.match(await p.locator('dialog h2').innerText(),/Treachery/);
  await p.keyboard.press('Escape');
  await click('#sound');await click('#motion');
  const before=await p.evaluate(()=>theatre.scene.model.leaves[9].moving.map(x=>x.mesh.material.map.version));
  await p.waitForTimeout(550);
  assert(await p.evaluate(old=>theatre.scene.model.leaves[9].moving.every((x,i)=>x.mesh.material.map.version>old[i]),before));
  await click('#motion');await click('#sound');
  await click('[data-view=tower]');
  await p.locator('#fold').evaluate(el=>{el.value=20;el.dispatchEvent(new Event('input'))});await spin();
  assert(await p.evaluate(()=>Math.abs(theatre.scene.model.leaves[9].g.position.y)<850));
  await click('[data-view=well]');await spin();
  assert.equal(await p.evaluate(()=>theatre.state.abyss),1);
  await click('#play');
  await p.waitForFunction(()=>theatre.state.p>1.04,null,{timeout:5500});
  await p.keyboard.press('Space');await spin();
  const position=await p.evaluate(()=>theatre.state.p);await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>theatre.state.p),position);
  await p.keyboard.press('End');await spin();assert.equal(await p.evaluate(()=>theatre.state.p),9);
  await p.keyboard.press('Home');await spin();
  const layouts=[[320,568],[375,768],[390,844],[667,375],[768,1024],[1024,768],[1280,800],[1440,900]];
  async function controls(id){
    const bad=await p.evaluate(()=>{
      const result=[],buttons=[];
      for(const el of document.querySelectorAll('button,header a,header b,input,select')){
        const rect=el.getBoundingClientRect();if(!rect.width)continue;
        if(rect.left<-.6||rect.right>innerWidth+.6||rect.top<-.6||rect.bottom>innerHeight+.6)result.push(['overflow',el.id||el.innerText]);
        if(el.tagName==='B'&&el.closest('a'))continue;
        if(el.tagName==='BUTTON'&&el.closest('#rail'))continue;
        for(const [o,r]of buttons)if(Math.min(rect.right,r.right)-Math.max(rect.left,r.left)>2&&Math.min(rect.bottom,r.bottom)-Math.max(rect.top,r.top)>2)result.push([o,el.id||el.innerText]);
        buttons.push([el.id||el.innerText,rect]);
      }
      return result;
    });
    if(bad.length)errors.push([id,bad]);
  }
  for(const [width,height] of layouts){
    await p.setViewportSize({width,height});await spin();
    await controls('inf '+width);
    await click('[data-view=tower]');await controls('fold '+width);
    await click('[data-view=read]');
    if(width===375)await p.screenshot({path:join(tmpdir(),'ot-phone.png')});
  }
  await click('nav a');await p.waitForFunction(()=>!!window.tunnelBook);
  for(const [width,height] of layouts){
    await p.setViewportSize({width,height});await spin();await controls('office '+width);
    if(width===1440)await p.screenshot({path:join(tmpdir(),'ot-companion.png')});
  }
  await click('#unroll');await spin();assert(await p.locator('#pan').isVisible());
  await click('.books a');await p.waitForFunction(()=>!!window.theatre);await spin();
  await p.screenshot({path:join(tmpdir(),'ot-homeproof.png')});
  await p.emulateMedia({reducedMotion:'no-preference'});
  await click('#play');
  await p.waitForFunction(()=>theatre.state.abyss===1);
  await p.waitForFunction(()=>document.body.classList.contains('quiet'));
  await p.waitForFunction(()=>theatre.state.abyss===0 && theatre.state.overview===1);
  await p.keyboard.press('Space');
  const tower=await p.evaluate(()=>({...theatre.state}));
  await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(()=>theatre.state),tower);
  assert.equal(await p.locator('footer').evaluate(e=>getComputedStyle(e).opacity),'1');
  await p.keyboard.press('Space');
  await p.waitForFunction(()=>theatre.state.overview===0 && theatre.state.p>1.01);
  await p.keyboard.press('Space');
  await click('#notes');await click('#dive');
  await p.waitForFunction(()=>theatre.state.abyss===1 && theatre.state.p>1.01);
  console.log('Layout, keyboard, cast, tower, shaft, audio and book switcher',JSON.stringify(errors));
  assert.deepEqual(errors,[]);
}finally{await br.close()}
