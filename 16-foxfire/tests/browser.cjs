// Test production builds with real clicks. Runtime instrumentation only
// records audio and errors. Rule tests provide saved positions for edge cases.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { mkdir, readFile } = require('node:fs/promises');
const { spawn } = require('node:child_process');
const path = require('node:path');
const root=path.resolve(__dirname,'..');
const store='fox:night:1';
const device=process.env.CHROMIUM || '/usr/bin/chromium';
const port=Number(process.env.TEST_PORT || 4174);
const url='http://127.0.0.1:'+port+'/';
const messages=[], failures=[];
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function audit(page) {
  page.on('pageerror',err=>failures.push(err.message));
  page.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(0,200))});
  page.setDefaultTimeout(6500);
}
async function objects(page) {
  const press=async selector=>page.locator(selector).click();
  const snap=async name=>{
    await page.waitForTimeout(285);
    await page.screenshot({path:path.join(root,'reports',name+'.png'),animations:'disabled'});
  };
  const settled=async()=>page.waitForSelector('#keep:enabled,dialog[open].result',{timeout:18000});
  const read=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),store);
  const setup=async(state,extras={})=>{
    await page.evaluate(([key,state,extras])=>localStorage.setItem(key,JSON.stringify({state,prefs:{speed:2.6,reduce:true},...extras})),[store,state,extras]);
    await page.reload();await page.evaluate(()=>document.fonts.ready);
  };
  return {press,snap,settled,read,setup};
}
function monitorAudio() {
  window.audioDecoded=0;window.audioStarted=0;
  if(!window.AudioContext)return;
  const decode=AudioContext.prototype.decodeAudioData;
  AudioContext.prototype.decodeAudioData=async function(...args){
    const buffer=await decode.apply(this,args); if(buffer.duration>0)window.audioDecoded++;return buffer;
  };
  const play=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...args){window.audioStarted++;return play.apply(this,args)};
}
async function run() {
  await mkdir(path.join(root,'reports'),{recursive:true});
  const engine=await import('../src/game.js');
  const {newMatch,randomFrom,YOU,FOX,takeAction,proceed}=engine;
  const browser=await chromium.launch({headless:true,executablePath:device,args:['--no-sandbox','--disable-dev-shm-usage']});
  const server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','inherit']});
  try {
    await new Promise((resolve,reject)=>{
      server.stdout.once('data',resolve);
      server.once('exit',code=>reject(Error('Test server exit '+code)));
    });
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    audit(page);
    await page.addInitScript(monitorAudio);
    await page.goto(url);
    const {press,snap,settled,read,setup}=await objects(page);
    await setup(newMatch(randomFrom(8)),{prefs:{speed:2.6}});
    assert.equal(await page.locator('#cards .tile').count(),5);
    await snap('desktop');
    await press('#rules');
    await press('[data-tab="1"]');assert.match(await page.locator('.page-body').innerText(),/移到另一端/);
    await press('[data-tab="2"]');assert.match(await page.locator('.page-body').innerText(),/三阵/);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog').isVisible(),false);
    await page.waitForFunction(()=>window.audioDecoded===9 && window.audioStarted>=1);
    await press('#audio');assert.equal((await read()).prefs.muted,true);
    await press('#audio');
    await press('#prefs');
    await press('[data-level="expert"]');
    await page.locator('input[name="reduce"]').check();
    await press('dialog .close');
    assert.equal((await read()).prefs.level,'expert');
    assert.equal((await read()).prefs.reduce,true);
    await page.keyboard.press('ArrowRight');assert.match(await page.locator('#message').innerText(),/已选右签/);
    await press('#cards .edge:first-child');
    await press('#rival [data-key=mirror]');assert.equal(await page.locator('#tool-info [data-act=use]').count(),0);
    await page.keyboard.press('Escape');
    await press('#own [data-key=mirror]');await press('[data-act="use"]');await settled();
    assert.equal(await page.locator('.private').count(),1);
    await press('#own [data-key=fan]');await press('[data-act="use"]');await settled();
    assert.equal(await page.locator('#cards .tile:last-child.private').count(),1);
    await press('#own [data-key=bell]');await press('[data-act="use"]');
    assert.equal(await page.locator('#cards .selected').count(),2);
    await press('[data-act="disarm"]');
    assert.equal((await read()).state.items[YOU].bell,true);
    await press('#own [data-key=bell]');await press('[data-act="use"]');
    await snap('combo');
    await press('#give');
    const committed=await read();
    assert.equal(committed.state.tiles.length,3);assert.equal(committed.state.turn,FOX);
    assert.equal(committed.state.items[YOU].bell,false);
    assert.equal(committed.state.log.filter(e=>e.type==='draw').length,1);
    await press('#history');
    await delay(470);
    assert.equal((await read()).state.log.length,committed.state.log.length,'modal pauses game');
    await press('dialog .close');await settled();
    const snapshot=await read();
    await page.reload();await settled();
    assert.deepEqual((await read()).state,snapshot.state,'refresh must preserve progress');
    assert.equal(await page.locator('#own .spent').count(),3);
    await press('#prefs');await press('[data-act="restart"]');
    await press('dialog [data-act="prefs"]');await press('#dialog .close');
    assert.deepEqual((await read()).state,snapshot.state,'cancel restart');
    await press('#give');await press('#prefs');await press('[data-act="restart"]');
    await press('[data-act="new"]');await settled();await delay(1100);
    assert.equal((await read()).state.log.length,1,'old turn must not leak into a restart');
    console.log('Tools, audio, difficulty, pause/resume, refresh, interrupted turn and restart passed.');


    // A cancelled mouse drag changes the selection only. Dropping on a meter
    // commits exactly one move including a known sign. Check a touch drag too.
    const drag=async(from,to,drop=true)=>{
      const a=await page.locator(from).boundingBox();
      const b=await page.locator(to).boundingBox();
      await page.mouse.move(a.x+a.width/2,a.y+a.height/2);
      await page.mouse.down();
      await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:13});
      assert.equal(await page.locator('.drag-ghost').count(),1);
      if(drop) {
        assert.equal(await page.locator('.meter.drop-now').count(),1);
        await snap('drag');
      }
      await page.mouse.up();
    };
    await setup(newMatch(randomFrom(8)));
    await drag('#cards .edge:last-child','#stock',false);
    assert.equal((await read()).state.moves,0);
    await drag('#cards .edge:last-child','#human');
    assert.equal((await read()).state.moves,1);
    await settled();assert.equal((await read()).state.turn,YOU);
    const touchPage=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    audit(touchPage);
    const touch=await objects(touchPage);
    await touchPage.goto(url);
    await touch.setup(newMatch(randomFrom(8)));
    await touchPage.locator('#cards .tile:last-child').tap();
    assert.equal((await touch.read()).end,'right');
    const touchSession=await touchPage.context().newCDPSession(touchPage);
    const center=async selector=>{
      const b=await touchPage.locator(selector).boundingBox();
      return { x:b.x+b.width/2, y:b.y+b.height/2 };
    };
    const p1=await center('#cards .tile:last-child'), p2=await center('#keep');
    await touchSession.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p1]});
    for(let step=1;step<=8;step++) {
      await touchSession.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p1.x+(p2.x-p1.x)*step/8,y:p1.y+(p2.y-p1.y)*step/8}]});
    }
    await touchSession.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await touch.settled();
    assert.equal((await touch.read()).state.moves,1);
    assert.deepEqual((await touch.read()).state.lamps,[4,3]);
    await touchPage.close();
    console.log('Cancelled drag, mouse and tap, and touchscreen drag passed.');

    await setup(newMatch(randomFrom(8)));
    await press('#prefs');await page.locator('input[name="mental"]').check();
    await press('dialog .close');
    assert.match(await page.locator('#message').innerText(),/心算/);
    assert.doesNotMatch(await page.locator('#message').innerText(),/%/);
    assert.equal(await page.locator('#keep-help').textContent(),'');
    await press('#cards .edge:last-child');await press('#keep');
    await settled();await page.reload();
    assert.equal((await read()).prefs.mental,true);
    assert.match(await page.locator('#stock').innerText(),/初始/);
    assert.equal(await page.locator('#stock .good b').textContent(),'2');
    assert.equal((await read()).state.green,1);
    await press('#prefs');await page.locator('input[name="mental"]').uncheck();
    await press('dialog .close');assert.equal(await page.locator('#stock .good b').textContent(),'1');
    console.log('Mental mode conceals updated counts, forecasts and probability. Returning to normal restores all three.');

    // Deliberately start from normal saved late-game positions to exercise each
    // ending, control and replay branch with a known result.
    function lastAction(wantWinner) {
      for(let seed=1;seed<=1000;seed++){
        const rng=randomFrom(seed);
        let state=newMatch(rng);
        for(let guard=0;guard<110;guard++) {
          if(state.phase==='match') break;
          if(state.phase!=='play'){state=proceed(state,rng);continue;}
          const end=(state.tiles.length>1 && rng()<.5)?'right':'left';
          const type=rng()<.15?'fan':rng()<.15?'mirror':'draw';
          const target=rng()<.5?0:1;
          const move={type,target,end,double:type==='draw' && rng()<.09};
          const next=takeAction(state,move);
          if(state.turn===YOU && next.phase==='match' && next.winner===wantWinner && next.round===3) {
            return {state,move,next};
          }
          state=next;
        }
      }
      throw Error('Test setup did not find final move');
    }
    for(const winner of [YOU,FOX]) {
      const {state,move,next}=lastAction(winner);
      await page.setViewportSize(winner===YOU?{width:1280,height:800}:{width:390,height:844});
      await setup(state,{end:move.end,prefs:{speed:2.6}});
      if(move.double) {await press('#own [data-key=bell]');await press('[data-act="use"]');}
      await press(move.target===YOU?'#keep':'#give');
      if(winner===FOX)await page.reload();
      await page.waitForSelector('dialog.result[open]');
      assert.deepEqual((await read()).state,next);
      assert.equal((await read()).stats.matches,1);
      assert.equal((await read()).stats.wins,winner===YOU?1:0);
      await snap(winner===YOU?'victory':'lost');
      await press('dialog [data-act=replay]');
      await snap('replay'+winner);
      const counter=page.locator('.replay-meta');
      assert.match(await counter.innerText(),/1 \/ /);
      await press('[data-act=forward]');
      assert.match(await counter.innerText(),/2 \/ /);
      await press('[data-act=backward]');
      await press('[data-act="reveal"]');
      assert.equal(await page.locator('.replay-board .back').count(),0);
      await snap('reveal'+winner);
      await press('[data-round="1"]');
      assert.equal(await page.locator('.replay-board .back').count(),4);
      await page.locator('[name=step]').press('End');
      assert.equal(await page.locator('[data-act=forward]').isDisabled(),true);
      await press('[data-act=review]');
      assert.match(await page.locator('.journal').innerText(),/第一局/);
      await press('[data-act=result]');
      await press('[data-act=new]');await settled();
      assert.equal((await read()).stats.matches,1);
      assert.equal((await read()).state.round,1);
    }
    console.log('Win and loss, persistence while revealing, replay steps and repeated sessions passed.');
    await page.setViewportSize({width:390,height:844});
    await setup(newMatch(randomFrom(8)));
    await snap('mobile');
    await press('#own [data-key=bell]');await snap('phoneBell');await press('[data-act="use"]');await snap('phonePair');
    assert.equal(await page.locator('.selected').count(),2);
    await press('.selected:last-child');assert.equal(await page.locator('.selected').count(),1);

    const dims=[[320,568],[360,800],[375,667],[390,844],[414,896],[430,932],[540,720],[768,1024],[820,1180],[912,1368],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[2560,1080],[844,390],[667,375],[568,320]];
    for(const [width,height] of dims) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(100);
      const errors=await page.evaluate(()=>{
        const failures=[];
        const rect=s=>document.querySelector(s).getBoundingClientRect();
        for(const selector of ['#rules','#prefs','#history','#audio','.human','.spirit','.cards','#own','#rival','#message','.footnote','#give','#keep','.topbar h1']){
          const b=rect(selector);
          if(b.left<-.5 || b.top<-.5 || b.right>innerWidth+.5 || b.bottom>innerHeight+.5)failures.push('overflow '+selector);
        }
        for(const selector of ['#rules','#prefs','#history','#audio','#give','#keep','.tile.edge','.relic']){
          for(const el of document.querySelectorAll(selector)){
            const b=el.getBoundingClientRect();
            if(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.closest('button')!==el)failures.push('hit '+selector);
          }
        }
        for(const [a,b] of [['.cards','#own'],['.cards','#rival'],['.cards','#message'],['#message','.actions'],['#message','#rival'],['.actions','.footnote'],['.actions','#own'],['.topbar nav','.brand'],['.meter.human','.scene-state']]){
          const x=rect(a),y=rect(b);
          if(x.right>y.left+1 && y.right>x.left+1 && x.bottom>y.top+1 && y.bottom>x.top+1)failures.push('intersect '+a+' '+b);
        }
        return failures;
      });
      if(errors.length) {messages.push([width,height,errors]);await snap('issue-'+width+'x'+height);}
    }
    console.log('Layout sweeps',dims.length,JSON.stringify(messages));
    await page.close();

    // Parse the actual standalone HTML into a blank tab with networking turned
    // off. This checks there are no dependencies on HTTP, storage or file URLs.
    const context=await browser.newContext({offline:true,viewport:{width:1280,height:800}});
    const off=await context.newPage();
    audit(off);await off.evaluate(monitorAudio);
    const requests=[];
    off.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url());});
    const source=await readFile(path.join(root,'dist','狐火夜局.html'),'utf8');
    await off.setContent(source,{waitUntil:'load'});
    await off.evaluate(()=>document.fonts.ready);
    assert.deepEqual(await off.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).sort()),['Brush','Song']);
    assert.equal(await off.locator('.tile').count(),5);
    await off.locator('#cards .edge:last-child').click();
    await off.waitForFunction(()=>window.audioDecoded===9 && window.audioStarted>=1);
    await off.locator('#keep').click();
    await off.waitForSelector('#keep:enabled,dialog.result[open]',{timeout:23000});
    assert.deepEqual(requests,[]);
    await off.screenshot({path:path.join(root,'reports/offline.png')});
    console.log('Standalone HTML, images, fonts and all 9 audio clips passed without networking.');
    assert.deepEqual(failures,[]);assert.deepEqual(messages,[]);
  }finally{
    server.kill('SIGTERM');
    await browser.close();
  }
}
run().catch(e=>{console.error(e);console.error(failures);process.exitCode=1;});
