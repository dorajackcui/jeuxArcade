const { chromium }=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require("node:fs"),path=require("node:path");
const url=process.argv[2]||"http://127.0.0.1:4397/";
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});
 const assert=require("node:assert/strict");
 const p=await b.newPage({viewport:{width:1430,height:855}}),errors=[];
 const shot=async s=>p.screenshot({path:path.join(require('node:os').tmpdir(),'museum-plate-'+s+'.png')});
 try{
   p.on('pageerror',e=>errors.push(e.stack));
   p.on('response',r=>r.status()>=400&&errors.push(r.status()+' '+r.url()));
   await p.goto(new URL('studio.html',url).href);await p.waitForSelector('#plates button[aria-pressed="true"]',{timeout:8000});
   await shot('front');
   for(let i=0;i<6;i++){
     await p.locator('#plates button').nth(i).click();if(i===0||i===5)await shot(i);
     const visible=await p.evaluate(()=>[...document.querySelectorAll('#stack>*')].filter(el=>el.getBoundingClientRect().width>0).map(a=>a.id).join(','));
     assert.equal(visible,['model','map','map,fittings','ink','map,fittings,ink','map,fittings,ink,zones'][i]);
   }
   await p.locator('#plates button').nth(4).click();await p.locator('#zoom').click();await p.focus('#scrub');await p.keyboard.press('End');
   assert.equal(await p.locator('#value').textContent(),'100%');await shot('near');
   await p.locator('#reset').click();await p.locator('#zoom').click();
   const d=await p.locator('#stack').boundingBox();await p.mouse.click(d.x+d.width*.5,d.y+d.height*.54);
   assert.equal(await p.locator('#subject').inputValue(),'1');
   await p.waitForTimeout(430);await p.locator('#play').click();await p.setViewportSize({width:390,height:844});await shot('mobile');
   // A selected motion should move at least once, then return to the same pixels.
   const result=await p.evaluate(()=>{
     const el=document.getElementById('ink'),ctx=el.getContext('2d');
     const sample=document.createElement('canvas');sample.width=530;sample.height=331;
     const g=sample.getContext('2d',{willReadFrequently:true});
     const pixels=()=>{g.clearRect(0,0,530,331);g.drawImage(el,0,0,530,331);return new Uint32Array(g.getImageData(0,0,530,331).data.buffer)};
     const change=(a,b)=>a.reduce((s,v,j)=>s+(v!==b[j]),0);
     const select=document.querySelector('#subject'),range=document.querySelector('#scrub'),log=[];
     for(const [i,a] of Gallery.places.entries()){
       select.value=String(i);select.onchange();const base=pixels();
       range.value=45;range.oninput();const mid=pixels();
       range.value=0;range.oninput();
       const n=change(base,mid),m=change(base,pixels());
       log.push([a.id,n,m]);
     }
     return log;
   });
   console.log('view, single layer, number, select, zoom, progress, mobile; sample changes',result.length,result.filter(([_,n,m])=>n<10||m));
   assert.deepEqual(result.filter(([_,n,m])=>n<5||m),[]);
   assert.equal(await p.evaluate(()=>localStorage.length),0);
   assert.deepEqual(errors,[]);
 }catch(e){console.log(errors);throw e}finally{await b.close()}
})();
