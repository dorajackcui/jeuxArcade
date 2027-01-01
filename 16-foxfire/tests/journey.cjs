// Full human-facing campaign, endgame and daily flow in the built page.
// We fix the random source for repeatability, but interact through buttons,
// touch and reload only. No internal hooks or injected wins.
const { chromium }=require('playwright-core');
const { spawn }=require('node:child_process');
const { mkdir,readFile }=require('node:fs/promises');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const port=process.env.JOURNEY_PORT||4175, url='http://127.0.0.1:'+port+'/';
const store='fox:night:1';
const failures=[];
const act=key=>'dialog[open] [data-act="'+key+'"]';
const num=(key,i)=>act(key)+'[data-idx="'+i+'"]';
const shelf=i=>act('shelf')+'[data-tab="'+i+'"]';
const edge=end=>'#cards .edge[data-end="'+end+'"]';
function track(p) {
  p.on('pageerror',e=>failures.push(e.stack||e.message));
  p.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(0,240))});
  p.setDefaultTimeout(8500);
}
async function scenario(browser){
  const {observe}=await import('../src/game.js');
  const {choose,solve}=await import('../src/ai.js');
  const p=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true,reducedMotion:'reduce'});
  track(p);
  try{
    await p.addInitScript(key=>{
      if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({prefs:{muted:true,speed:2.6,reduce:true}}));
    },store);
    const press=sel=>p.locator(sel).click();
    const touch=sel=>p.locator(sel).tap();
    const snap=async name=>{
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:path.join(root,'reports/'+name+'.png'),animations:'disabled'});
    };
    const read=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),store);
    const ready=async()=>{await p.waitForSelector('#keep:enabled, dialog.result[open]',{timeout:24000});return (await read()).state;};
    const random=async k=>p.evaluate(v=>{ Math.random=()=>v; },k*.618033988749895%1);
    async function tool(key,hit) {
      await hit('#own button[data-key="'+key+'"]');
      await hit('#tool-info [data-act=use][data-key="'+key+'"]');
    }
    const hit=async move=>{
      const play=(await p.viewportSize()).width<=430?touch:press;
      if(!move.double) {
        const pick=edge(move.end);
        if(await p.locator(pick).getAttribute('aria-pressed')!=='true')await play(pick);
      }
      if(move.type==='draw'){
        if(move.double)await tool('bell',play);
        await play(move.target?'#give':'#keep');
      } else await tool(move.type,play);
      return ready();
    };
    const finish=async()=>{
      let s=await ready();
      for(let i=0;i<20 && s.phase!=='match';i++){
        assert.equal(s.turn,0);
        const v=observe(s,0);
        const choice=s.mode==='puzzle'?solve(v).move:choose(v,'normal',()=>.472);
        s=await hit(choice);
      }
      assert.equal(s.phase,'match');
      assert.match(await p.locator('#dialog').getAttribute('class'),/result/);
      return s;
    };
    await p.goto(url+'?mode=road');
    assert.equal(p.url(),url);
    assert.equal(await p.locator('.point:disabled').count(),4);
    await snap('journey-map');
    await press('.atlas .close');
    await press(edge('right'));
    const initial=await read();
    await press('#atlas');
    await press('.go');
    await press(act('back-atlas'));
    await press('.go');
    const seeds=[21,15,16,19,16];
    for(let i=0;i<5;i++){
      await random(seeds[i]);
      assert.equal(await p.locator(act('enter')).getAttribute('data-idx'),String(i));
      await press(act('enter'));
      const start=await ready();
      assert.equal(start.index,i);assert.equal(start.mode,'road');
      if(i===0){
        await tool('fan',press);
        await ready();
        const fan=await read();
        assert.equal(fan.state.tiles[0].sign,1);
        await press('#atlas');
        await press(act('classic'));
        const copy=await read();
        assert.deepEqual(copy.state,initial.state);assert.equal(copy.end,'right');
        await press('#atlas');await press('.go');await press(act('enter'));
        await p.reload();await random(seeds[i]);await ready();
        assert.deepEqual((await read()).state,fan.state);
        assert.equal((await hit({type:'draw',end:'left',target:0})).chain,true);
      }
      if(i===1){await press('#purpose');await p.keyboard.press('Escape');}
      if(i===2)await p.setViewportSize({width:390,height:844});
      if(i===3){
        await p.setViewportSize({width:667,height:375});
        await press('#rules');await press(act('tab')+'[data-tab="2"]');
        await p.keyboard.press('Escape');
      }
      if(i===4)await p.setViewportSize({width:1366,height:768});
      if(i>0)await snap('journey-table-'+i);
      const win=await finish();
      assert.equal(win.winner,0,'chapter '+i);
      assert.equal((await read()).profile.road[i],true);
      console.log('Story',i+1,win.rule,win.moves,'draws');
      if(i===2){
        await press(act('replay'));await press(act('forward'));await press(act('reveal'));
        await snap('journey-replay');await press(act('result'));
      }
      if(i<4)await press(act('next-road'));
    }
    await press(act('atlas'));await press(act('classic'));
    await press('#atlas');await press(act('finish-road'));
    await snap('journey-decide');await press(num('epilogue',0));
    await snap('journey-ending');
    await press(act('album'));await press(num('style',2));
    await press(num('read-ending',0));await press(act('back-atlas'));
    await press(act('classic'));
    assert.equal(await p.locator('body').getAttribute('data-suit'),'2');
    assert.deepEqual((await read()).state,initial.state);
    await press('#atlas');await press(num('point',4));await press('.go');await random(16);await press(act('enter'));
    assert.equal((await finish()).winner,0);
    await press(act('decide'));await press(num('epilogue',1));
    await p.reload();await press(act('decide'));await press(act('album'));
    assert.equal(await p.locator('.story-link:enabled').count(),2);
    assert.deepEqual((await read()).profile.endings,[true,true]);
    console.log('Both endings, chapter progression, replay, classic slot, skin and reload passed.');
await p.setViewportSize({width:390,height:844});
    await touch(shelf(1));await touch(num('problem',0));await touch(act('enter'));await ready();
    await touch('#hint');await touch(act('answer'));await snap('journey-hint');await touch('.hint .close');
    await hit({type:'draw',end:'right',target:1});
    await p.reload();await ready();
    await touch('#undo:enabled, .result [data-act=undo]');
    assert.equal((await ready()).log.length,1);
    await hit({type:'draw',end:'left',target:0});
    const forkPos=await ready();
    await hit({type:'draw',end:'left',target:1});
    assert.equal((await finish()).winner,1);
    await touch(act('fork'));
    assert.match(await p.locator('.fork-body').innerText(),/第二次选择/);
    await snap('journey-mistake');
    await touch(act('rewind'));
    assert.deepEqual(await ready(),forkPos);
    assert.equal((await finish()).winner,0);
    assert.equal((await read()).profile.pure[0],false);
    await touch(act('retry'));
    for(let i=0;i<12;i++){
      let s=await ready();assert.equal(s.index,i);assert.equal(s.mode,'puzzle');
      if(i===2){
        await touch('#atlas');await touch(num('problem',6));await touch(act('enter'));await ready();
        await hit({type:'fan',end:'right'});
        const current=await read();await p.reload();await ready();
        assert.deepEqual((await read()).state,current.state);
        await touch('#atlas');await touch(num('problem',2));await touch(act('enter'));
        assert.deepEqual(await ready(),s);
      }
      if(i===3)await p.setViewportSize({width:320,height:568});
      if(i===6)await p.setViewportSize({width:1280,height:820});
      if(i===9){
        await p.setViewportSize({width:390,height:844});
        s=await hit({type:'draw',target:0,end:'left'});
        assert.equal(s.lock,'left');
        assert.equal(await p.locator(edge('left')).isDisabled(),true);
        await snap('journey-frost');
      }
      const win=await finish();
      assert.equal(win.winner,0,'puzzle '+i);
      assert.equal((await read()).profile.pure[i],true);
      await touch(act('fork'));
      assert.equal(await p.locator('.fork-line.correct em').count(),1);
      assert.ok(await p.locator('dialog').evaluate(n=>n.scrollWidth<=n.clientWidth+2));
      if(i===1 || i===4 || i===8)await snap('journey-analysis-'+(i+1));
      await p.keyboard.press('Escape');
      if(i===9){
        await touch(act('replay'));await touch(act('forward'));
        assert.equal(await p.locator(act('reveal')).count(),0);
        await touch(act('result'));
      }
      if(i<11){await touch(act('next-problem'));await touch(act('enter'));}
    }
    await touch('.result .primary');
    await p.setViewportSize({width:1440,height:900});
    assert.equal(await p.locator('.problem.pure').count(),12);
    await snap('journey-puzzles');
    console.log('12/12 puzzles completed with UI actions, correct hint and undo status, locked end and bell passed.');
    await press(shelf(2));await press(act('today'));const first=await ready();
    await press('#atlas');await press(act('classic'));await p.reload();await press('#atlas');
    await press(shelf(2));await press(act('today'));
    assert.deepEqual(await ready(),first);
    const a=await finish();
    await p.reload();await ready();
    assert.equal((await read()).profile.days[a.day].attempts,1);
    await press(act('retry'));assert.deepEqual(await ready(),first);
    const b=await finish();assert.deepEqual(b.log,a.log);
    const data=await read();
    assert.equal(data.profile.days[b.day].attempts,2);
    assert.equal(data.profile.days[b.day].first,a.winner===0);
    assert.equal(data.stats.matches,0);
    assert.deepEqual(data.slots.classic.state,initial.state);
    await press(act('atlas'));await snap('journey-daily');
    console.log('Daily switch, retry and reload produced identical logs with no double scoring.');
    assert.deepEqual(failures,[]);
  }catch(e){
    await p.screenshot({path:path.join(root,'reports/journey-error.png')});
    console.error('Error at',await p.evaluate(key=>{
      const state=JSON.parse(localStorage.getItem(key))?.state;
      return [state?.mode,state?.index,state?.moves,document.querySelector('dialog[open]')?.innerText.slice(0,135)];
    },store));
    throw e;
  }finally{await p.close();}
}
async function run(){
  await mkdir(path.join(root,'reports'),{recursive:true});
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
  const server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)}});
  try{
    await new Promise((resolve,reject)=>{
      server.stdout.once('data',resolve);server.once('error',reject);
      server.once('exit',c=>reject(Error('test server stopped '+c)));
    });
    if(process.argv[2]!=='--sweep')await scenario(browser);
    await sweep(browser);
    assert.deepEqual(failures,[]);
  }finally{server.kill('SIGTERM');await browser.close();}
}
run().catch(e=>{console.error(e);console.error(failures);process.exitCode=1;});
// Validate buttons with hit-testing, including those reached by scrolling.
// A dialog that looks fine in a screenshot can still block the close button.
async function sweep(browser){
  const page=await browser.newPage({viewport:{width:1024,height:768},reducedMotion:'reduce'});
  track(page);
  await page.goto(url);
  await page.evaluate(key=>{
    const data=JSON.parse(localStorage.getItem(key));
    data.prefs.muted=true;data.prefs.speed=2.6;
    data.profile.road.fill(true);data.profile.pure.fill(true);
    data.profile.puzzles.fill(true);data.profile.endings.fill(true);
    localStorage.setItem(key,JSON.stringify(data));
  },store);
  await page.goto(url+'?mode=puzzles');
  assert.equal(await page.locator(shelf(1)+'[aria-pressed=true]').count(),1);
  await page.goto(url+'?mode=day');
  assert.equal(await page.locator(shelf(2)+'[aria-pressed=true]').count(),1);
  await page.goto(url+'?mode=album');
  assert.equal(await page.locator(shelf(3)+'[aria-pressed=true]').count(),1);
  await page.evaluate(()=>document.fonts.ready);
  const sizes=[[320,568],[360,640],[375,667],[390,844],[430,932],[540,720],[768,1024],[820,1180],
    [568,320],[667,375],[844,390],[915,412],[1024,690],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[2560,1440]];
  const issues=[];
  for(const [width,height] of sizes){
    await page.setViewportSize({width,height});
    for(let tab=0;tab<4;tab++){
      await page.locator(shelf(tab)).click();
      const checks=await page.evaluate(()=>{
        const panel=document.querySelector('dialog[open]');
        const problems=[];
        const label=b=>[b.className,b.dataset.act,b.dataset.idx,b.innerText.slice(0,7)].join('/');
        const box=panel.getBoundingClientRect();
        if(box.x<0 || box.y<0 || box.right>innerWidth+1 || box.bottom>innerHeight+1)problems.push('dialog escapes screen');
        for(const node of panel.querySelectorAll('.atlas-header,.mountain,.shelf-content,.chosen-stop,.problem,.skin-option,.day-copy')){
          if(node.scrollWidth>node.clientWidth+2)problems.push('horizontal scroll '+label(node));
        }
        for(const b of panel.querySelectorAll('button:enabled')){
          b.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
          const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
          const receiver=document.elementFromPoint(x,y);
          if(!b.contains(receiver))problems.push('hit '+label(b)+' got '+(receiver&&label(receiver)));
        }
        return [...new Set(problems)];
      });
      if(checks.length)issues.push({width,height,tab,checks});
    }
  }
  await page.close();
  console.log('Map, puzzle, daily, album accessibility sweeps',sizes.length,JSON.stringify(issues).slice(0,1500));
  assert.equal(issues.length,0);
  const offline=await browser.newPage({offline:true,viewport:{width:375,height:667},hasTouch:true,reducedMotion:'reduce'});
  track(offline);
  const network=[];
  offline.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
  await offline.setContent(await readFile(path.join(root,'dist','狐火夜局.html'),'utf8'));
  await offline.locator('#atlas').tap();
  assert.equal(await offline.locator('.storage-warn').count(),1);
  assert.ok(await offline.locator('.map-sky').evaluate(e=>getComputedStyle(e).backgroundImage.includes('data:image/webp')));
  await offline.locator(shelf(1)).tap();
  await offline.locator(num('problem',9)).tap();
  await offline.locator(act('enter')).tap();
  await offline.waitForSelector('#keep:enabled');
  assert.ok(await offline.locator('.painting').evaluate(e=>getComputedStyle(e).backgroundImage.includes('data:image/webp')));
  await offline.locator('#keep').tap();
  await offline.waitForSelector('.frozen');
  await offline.locator('#own button[data-key=bell]').tap();
  await offline.locator('#tool-info [data-act=use]').tap();
  await offline.locator('#give').tap();
  await offline.waitForSelector('dialog.result[open]');
  assert.match(await offline.locator('#dialog-title').innerText(),/独解/);
  await offline.close();assert.deepEqual(network,[]);
  console.log('Offline map, new art and touchscreen puzzle completion passed.');
}
