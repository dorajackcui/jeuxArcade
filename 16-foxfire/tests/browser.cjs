// Exercise the locally built standalone edition in an isolated browser context.
// Respond from the build directory without opening a port or contacting a server.
const { chromium }=require('playwright-core');
const assert=require('node:assert/strict');
const { readFile, mkdir }=require('node:fs/promises');
const path=require('node:path');

async function run(){
  const dist=path.join(__dirname,'..','dist');
  const html=await readFile(path.join(dist,'狐火夜局.html'),'utf8');
  const reports=path.join(__dirname,'..','reports');
  await mkdir(reports,{recursive:true});
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
    args:['--no-sandbox','--disable-dev-shm-usage']});
  const failures=[];
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const url='https://foxfire.test/';
  p.setDefaultTimeout(15000);
  p.on('pageerror',e=>failures.push(e.message));
  p.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(0,200));});
  await p.route('**/*',route=>{
    const src=route.request().url();
    if(src===url)return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:html});
    failures.push('Unexpected external request '+src.slice(0,75));
    return route.abort();
  });
  async function tap(sel){
    // A freshly opened panel unfolds before its controls settle.
    if(sel.startsWith('dialog ')){
      await p.locator('dialog[open]').waitFor();
      await p.locator('dialog').evaluate(d=>Promise.allSettled(d.getAnimations().map(a=>a.finished)));
    }
    await p.locator(sel).tap();
  }
  const act=key=>tap('[data-act="'+key+'"]');
  const pageAct=key=>tap('dialog [data-act="'+key+'"]');
  const ready=()=>p.waitForSelector('dialog.result[open],#keep:enabled',{timeout:45000});
  const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('fox:night:3')).state);
  const shot=name=>p.screenshot({path:path.join(reports,name+'.png')});
  try{
    await p.goto(url);
    await p.waitForSelector('#tally:visible');
    assert.match(await p.locator('#tally').textContent(),/吉 × [23]凶 × [23]/);
    await shot('opening');
    await ready();
    assert.equal(await p.locator('#tally').textContent(),'');
    assert.equal(await p.locator('.relic').count(),0);
    assert.equal(await p.locator('.tile').count(),5);
    assert.equal(await p.locator('#coach').isVisible(),true);
    const saved=await read();
    assert.equal(saved.shown,true);
    await p.reload();
    await ready();
    assert.deepEqual(await read(),saved);
    assert.equal(await p.locator('#tally').textContent(),'');
    await shot('teaching');
    await act('keep');await ready();
    assert.deepEqual((await read()).lamps,[4,3]);
    await tap('.edge[data-end=right]');await act('give');await ready();
    const draws=(await read()).log.filter(x=>x.type==='draw');
    assert.deepEqual(draws[1].lamps,[4,2]);
    for(let j=0;j<5&&!(await p.locator('dialog[open]').count());j++){
      await act('give');await ready();
    }
    assert.equal((await read()).phase,'match');
    await pageAct('lesson');
    await p.waitForSelector('#tally:visible');await tap('#cards');await ready();
    assert.equal(await p.locator('#own .relic').count(),3);
    await tap('#own [data-key=mirror]');await act('use');await ready();
    const s=await read();
    assert.equal(s.last.type,'mirror');
    assert.deepEqual(s.tiles[0].seen,[true,false]);
    await shot('private-mirror');
    await tap('#menu');await pageAct('settings');
    await tap('[data-which="speed"][data-value="2.6"]');await pageAct('menu');
    await pageAct('classic');await ready();
    const start=await read();
    assert.ok([5,7].includes(start.tiles.length));
    assert.equal(await p.locator('#own .relic').count(),3);
    assert.equal(await p.locator('#rival .relic').count(),3);
    assert.equal(await p.locator('#tally').textContent(),'');
    for(const [width,height] of [[320,568],[390,844],[667,375],[820,1024],[1366,768]]){
      await p.setViewportSize({width,height});
      await p.evaluate(()=>document.fonts.ready);
      const valid=await p.locator('#keep,#give,#cards .tile,#menu').evaluateAll(nodes=>nodes.every(node=>{
        const b=node.getBoundingClientRect();
        return b.width>0&&b.left>=-1&&b.top>=-1&&b.bottom<=innerHeight+1&&b.right<=innerWidth+1;
      }));
      assert.ok(valid,'Layout '+width+'x'+height);
      await shot('classic-'+width+'x'+height);
    }
    await tap('#menu');await pageAct('details');await pageAct('tools');
    assert.equal(await p.locator('dialog .equip').count(),9);
    await pageAct('details');await pageAct('menu');await pageAct('puzzles');
    assert.equal(await p.locator('dialog .number').count(),12);
    await tap('[data-act=puzzle][data-index="1"]');await ready();
    await tap('[data-act=card][data-end=right]');await act('give');await ready();
    const puzzle=await read();
    assert.equal(puzzle.index,1);assert.equal(puzzle.mode,'puzzle');
    assert.equal(puzzle.log[1].end,'right');assert.equal(puzzle.log[1].target,1);
    assert.deepEqual(failures,[]);
    console.log('Opening, save, two lessons, mirror, inventory, five viewports and puzzle passed.');
  }finally{await browser.close();}
}
run().catch(err=>{console.error(err);process.exitCode=1;});
