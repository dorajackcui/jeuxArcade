const { chromium }=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require("node:fs"),path=require("node:path");
const url=process.argv[2]||"http://127.0.0.1:4397/?level=3";
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});

const assert=require('node:assert/strict');
const errors=[];
async function launch(opts){
 const p=await b.newPage(opts);p.setDefaultTimeout(15000);
 p.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')errors.push(r.url()+' '+r.failure()?.errorText)});
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
 const response=await p.goto(url);assert.equal(response.status(),200);
 await ready(p);return p;
}
async function ready(p){await p.waitForFunction(()=>document.querySelector('#loading')?.hidden);await p.waitForTimeout(120)}
const getState=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('rainstop.museum.3')||'{}'));
const locate=async(p,selector)=>{
 const a=await p.locator(selector).boundingBox();assert.ok(a,'missing '+selector);
 return [a.x+a.width/2,a.y+a.height/2]
}
const ids=['echo','kettle','aviary','boot','diver'];
async function found(p,i,viaTouch=false){
 const s='[data-find="'+i+'"]';
 await p.locator(s).waitFor({state:'visible'});
 const [x,y]=await locate(p,s);
 if(viaTouch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
 const v=await getState(p);assert.ok(v.found?.includes(i),'missed '+s+' '+JSON.stringify({x,y,v}));
}
async function check(){
 const p=await launch({viewport:{width:1408,height:780}});
 console.log('Build',await p.title(),p.url());await p.screenshot({path:path.join(require('node:os').tmpdir(),'museum-front.png')});
 const info=await p.evaluate(()=>{
   const {W,H,specimens,places}=Gallery;
   const m=document.getElementById('map'),stage=document.getElementById('fittings'),ink=document.getElementById('ink');
   const preview=document.createElement('canvas');preview.width=W;preview.height=H;
   const c=preview.getContext('2d');c.drawImage(m,0,0,W,H);
   const d=c.getImageData(0,0,W,H).data;
   const gray=Uint8Array.from({length:W*H},(_,i)=>d[4*i]);
   let data='';for(let i=0;i<gray.length;i+=8192)data+=String.fromCharCode(...gray.subarray(i,i+8192));
   const state={found:new Set(),open:Array(5).fill(0),fx:new Map(),trips:new Map(),still:true};
   const cage=specimens[2];
   // Compare alpha in the vacated space between the bird and the raised cage.
   function sample(el){
     const q=el.getContext('2d').getImageData((cage.x-36)*2,(cage.anchor-79)*2,144,48).data;
     let occupied=0,hash=0;
     for(let i=3;i<q.length;i+=4){if(q[i])occupied++;hash=(hash*31+q[i-1]+q[i])>>>0}
     return {occupied,hash};
   }
   Market.frame(state,0);
   const before=sample(ink),table=sample(stage);
   state.open[2]=1;Market.frame(state,1);
   const raised=sample(ink),unchanged=sample(stage);
   // The raised ironwork extends past its original hit box.
   let liftedHits=0;
   for(let x=cage.x-28;x<cage.x+28;x+=2)for(let y=cage.anchor-215;y<cage.anchor-187;y+=2){
     if(Market.pick(x,y,null)?.i===2)liftedHits++;
   }
   const {reserve,architecture,clearance,cabinet}=Gallery;
   const [sx,sy]=architecture.suspension;
   let overlap=0;
   for(const [l,r,floor] of reserve.bands){
     const region=stage.getContext('2d').getImageData(2*(sx+l),0,2*(r-l),2*(sy+floor+reserve.gap)).data;
     for(let i=3;i<region.length;i+=4)if(region[i])overlap++;
   }
   const space=clearance(cabinet);
   state.open[2]=0;Market.frame(state,2);
   const closed=sample(ink);
   return {w:W,h:H,space,overlap,liftedHits,gray:btoa(data),before,raised,closed,table,unchanged,exhibits:specimens.length,count:places.length};
 });
 const axes=require('./align-floor.cjs').slopes(Buffer.from(info.gray,'base64'),info.w,info.h).map(q=>Math.atan(q)*180/Math.PI);
 console.log('Floor angles',axes,'Cage alpha pixels',info.before.occupied,info.raised.occupied,info.closed.occupied);
 assert.ok(axes.every((angle,i)=>Math.abs(angle-(i?30:-30))<.22));
 assert.equal(info.exhibits,12);assert.equal(info.count,33);
 console.log('Whale clearance in model',info.space,'covered pixels',info.overlap,'lifted cage hits',info.liftedHits);
 assert.ok(info.space>=30);assert.equal(info.overlap,0);assert.ok(info.liftedHits>10);
 assert.ok(info.before.occupied>200);assert.equal(info.raised.occupied,0);
 assert.deepEqual(info.before,info.closed);assert.deepEqual(info.table,info.unchanged);
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.__copied=v}}})});
 await p.locator('#copy').click();
 assert.equal(await p.evaluate(()=>window.__copied),'https://fishbone-lane.dorajackcui.chatgpt.site/market/?level=3');
 const loc=await p.evaluate(()=>Market.places.map(a=>a.id));
 const locX=p.locator('#fit');await locX.click();await p.waitForTimeout(540);
 for(let i=5;i<loc.length;i++){
   const xy=await locate(p,'[data-place="'+loc[i]+'"]');await p.mouse.click(...xy);await p.waitForTimeout(55);
   const seen=(await getState(p)).visited??[];
   assert.ok(seen.includes(i),loc[i]+' '+xy+' last seen '+loc[seen.at(-1)]);
 }
 console.log('Side actions',loc.length-5);
 await p.waitForTimeout(700);
 await p.mouse.click(...await locate(p,'[data-place=echo]'));
 await p.locator('[data-find="0"]').waitFor({state:'visible'});
 await p.reload();await ready(p);await found(p,0);
 for(let i of [1,2,3,4]){
   await p.mouse.click(...await locate(p,'[data-place='+ids[i]+']'));
   await p.waitForTimeout(60);
 }
 await p.waitForTimeout(2510);await p.screenshot({path:path.join(require('node:os').tmpdir(),'museum-reveals.png')});for(let i of [1,2,3,4])await found(p,i);
 const state=await getState(p);assert.equal(state.found.length,5);assert.equal(state.visited.length,loc.length);
 await p.waitForTimeout(2060);await p.screenshot({path:path.join(require('node:os').tmpdir(),'museum-titles.png')});
 await p.locator('#finish').waitFor({state:'visible'});await p.screenshot({path:path.join(require('node:os').tmpdir(),'museum-final.png')});
 await p.locator('#wander').click();await p.waitForTimeout(580);
 await p.reload();await ready(p);
 assert.equal(await p.locator('#count').textContent(),'5');
 await p.locator("#other").click();await ready(p);
 assert.equal(await p.locator('h1').textContent(),'雨停旧货市');assert.equal(await p.locator('#count').textContent(),'0');
 await p.locator("#extra").click();await ready(p);assert.equal(await p.locator('#count').textContent(),'5');
 console.log('Level switching, save separation passed.');
 await p.locator('#guide').click();await p.locator('#again').click();await p.locator('#restart').click();
 assert.equal((await getState(p)).found.length,0);
 console.log('Collected, saved, completed, restarted');
 const m=await launch({isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
 await m.screenshot({path:path.join(require('node:os').tmpdir(),'museum-phone.png')});
 const cd=await m.context().newCDPSession(m);
 const fire=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
 for(let i=0;i<5;i++){
   await m.locator('[data-id="'+i+'"]').tap();await m.locator('#point').tap();
   let [x,y]=await locate(m,'[data-place='+ids[i]+']');
   if(i===0||i===2){
     await fire('touchStart',[[x,y]]);
     for(let q=1;q<=5;q++)await fire('touchMove',[[x+q*(i===2?1:17),y-q*(i===2?17:3)]]);
     await fire('touchEnd',[]);
   }else await m.touchscreen.tap(x,y);
   await found(m,i,true);
 }
 console.log('Phone: clue, focus, physical drags, capture 5/5');
 await m.locator('#finish').waitFor({state:'visible'});await m.locator('#replay').tap();
 const scale=()=>m.locator('#world').evaluate(el=>el.getBoundingClientRect().width);
 const width=await scale();await fire('touchStart',[[140,200],[240,200]]);
 await fire('touchMove',[[85,200],[295,200]]);await fire('touchEnd',[]);await m.waitForTimeout(130);
 assert.ok(await scale()>width*1.4);
 const key=await launch({viewport:{width:1280,height:760},reducedMotion:'reduce'});
 await key.focus('[data-place=aviary]');await key.keyboard.press('Enter');await key.focus('[data-find="2"]');await key.keyboard.press('Space');
 assert.ok((await getState(key)).found.includes(2));
 assert.deepEqual(errors,[]);console.log('PASS real pinch, keyboard, error-free');
}
try{await check()}catch(e){console.error(e,errors);process.exitCode=1}finally{await b.close()}})()
