const { chromium }=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require("node:fs"),path=require("node:path");
const url=process.argv[2]||"http://127.0.0.1:4397/?level=2";
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});

const assert=require('node:assert/strict');
const errors=[];
async function launch(opts){
 const p=await b.newPage(opts);p.setDefaultTimeout(5800);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
 const response=await p.goto(url);assert.equal(response.status(),200);
 await ready(p);return p;
}
async function ready(p){await p.waitForFunction(()=>document.querySelector('#loading')?.hidden);await p.waitForTimeout(120)}
const getState=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('rainstop.cinema.2')||'{}'));
const locate=async(p,selector)=>{
 const a=await p.locator(selector).boundingBox();assert.ok(a,'missing '+selector);
 return [a.x+a.width/2,a.y+a.height/2]
}
const ids=['booth','claw','soup','steps','arch'];
async function found(p,i,viaTouch=false){
 const s='[data-find="'+i+'"]';
 await p.locator(s).waitFor({state:'visible'});
 const [x,y]=await locate(p,s);
 if(viaTouch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
 const v=await getState(p);assert.ok(v.found?.includes(i),'missed '+s+' '+JSON.stringify({x,y,v}));
}
async function check(){
 const p=await launch({viewport:{width:1408,height:780}});
 console.log('Build',await p.title(),p.url());await p.screenshot({path:path.join(require('node:os').tmpdir(),'passage-front.png')});
 const checks=await p.evaluate(()=>{
   const W=Survey.W,H=Survey.H,img=document.querySelector('#map');
   const a=document.createElement('canvas');a.width=W*2;a.height=H*2;
   const c=a.getContext('2d');c.drawImage(img,0,0);const d=c.getImageData(0,0,a.width,a.height).data;
   const lines=[[244,318.06,487,-.438],[562,171.5,894,.366],[562,407.24,721,.368],[305,568.023,592,.501],[668,734.52,890,-.528],[1347,798,1550,.428]];
   let list=[];
   for(let [x,y,end,s] of lines){
     const pts=[];let m1=0,m2=0;
     for(let i=x;i<end;i++){
       const base=2*Survey.y(i,y+(i-x)*s);
       let strongest=0,delta;
       for(let k=-5;k<=5;k++){
         const at=(Math.round(base)+k)*a.width+i*2;
         let grad=0;
         for(let j=1;j<=2;j++)grad+=d[4*(at+j*a.width)]-d[4*(at-j*a.width)];
         const score=Math.abs(grad)-2*Math.abs(k);
         if(score>strongest){strongest=score;delta=k}
       }
       if(strongest>220){const h=(Math.round(base)+delta)/2;pts.push([i,h]);m1+=i;m2+=h}
     }
     const l=pts.length;m1/=l;m2/=l;
     const slope=pts.reduce((r,[x,y])=>r+(x-m1)*(y-m2),0)/pts.reduce((r,[x])=>r+(x-m1)**2,0);
     list.push({span:[x,end],angle:+(Math.atan(slope)*180/Math.PI).toFixed(3),n:l});
   }
   return list;
 });
 console.log('Structure',checks);
 assert.ok(checks.every(x=>x.n>100 && Math.abs(Math.abs(x.angle)-30)<.35));
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.__copied=v}}})});
 await p.locator('#copy').click();
 assert.equal(await p.evaluate(()=>window.__copied),'https://fishbone-lane.dorajackcui.chatgpt.site/market/?level=2');
 const loc=await p.evaluate(()=>Market.places.map(a=>a.id));
 const locX=p.locator('#fit');await locX.click();await p.waitForTimeout(540);
 for(let i=5;i<loc.length;i++){
   const xy=await locate(p,'[data-place="'+loc[i]+'"]');await p.mouse.click(...xy);await p.waitForTimeout(55);
   const seen=(await getState(p)).visited??[];
   assert.ok(seen.includes(i),loc[i]+' '+xy+' last seen '+loc[seen.at(-1)]);
 }
 console.log('Side actions',loc.length-5);
 await p.waitForTimeout(700);
 await p.mouse.click(...await locate(p,'[data-place=booth]'));
 await p.locator('[data-find="0"]').waitFor({state:'visible'});
 await p.reload();await ready(p);await found(p,0);
 for(let i of [1,2,3,4]){
   await p.mouse.click(...await locate(p,'[data-place='+ids[i]+']'));
   await p.waitForTimeout(60);
 }
 await p.waitForTimeout(2510);await p.screenshot({path:path.join(require('node:os').tmpdir(),'passage-reveals.png')});for(let i of [1,2,3,4])await found(p,i);
 const state=await getState(p);assert.equal(state.found.length,5);assert.equal(state.visited.length,loc.length);
 await p.waitForTimeout(2060);await p.screenshot({path:path.join(require('node:os').tmpdir(),'passage-titles.png')});
 await p.locator('#finish').waitFor({state:'visible'});await p.screenshot({path:path.join(require('node:os').tmpdir(),'passage-final.png')});
 await p.locator('#wander').click();await p.waitForTimeout(580);
 await p.reload();await ready(p);
 assert.equal(await p.locator('#count').textContent(),'5');
 await p.locator("#other").click();await ready(p);
 assert.equal(await p.locator('h1').textContent(),'雨停旧货市');assert.equal(await p.locator('#count').textContent(),'0');
 await p.locator("#other").click();await ready(p);assert.equal(await p.locator('#count').textContent(),'5');
 console.log('Level switching, save separation passed.');
 await p.locator('#guide').click();await p.locator('#again').click();await p.locator('#restart').click();
 assert.equal((await getState(p)).found.length,0);
 console.log('Collected, saved, completed, restarted');
 const m=await launch({isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
 const cd=await m.context().newCDPSession(m);
 const fire=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
 for(let i=0;i<5;i++){
   await m.locator('[data-id="'+i+'"]').tap();await m.locator('#point').tap();
   let [x,y]=await locate(m,'[data-place='+ids[i]+']');
   if(i<2){
     await fire('touchStart',[[x,y]]);
     for(let q=1;q<=5;q++)await fire('touchMove',[[x+q*16,y-q*4]]);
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
 await key.focus('[data-place=soup]');await key.keyboard.press('Enter');await key.focus('[data-find="2"]');await key.keyboard.press('Space');
 assert.ok((await getState(key)).found.includes(2));
 assert.deepEqual(errors,[]);console.log('PASS real pinch, keyboard, error-free');
}
try{await check()}catch(e){console.error(e,errors);process.exitCode=1}finally{await b.close()}})()
