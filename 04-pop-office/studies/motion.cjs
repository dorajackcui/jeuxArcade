// Show the same three real pocket states in each material simultaneously.
// A straight-on view isolates the skin from the room, cursor and sparks.
const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const {mkdirSync,readFileSync,writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const dir=resolve(process.argv[2]||'studies/out');
mkdirSync(resolve(dir,'frames'),{recursive:true});
const app=readFileSync(resolve(dir,'Pop-Six.html'),'utf8')
 .replace("  const buttons=looks.map", "  window.proof={looks,imageAt,ids}; const buttons=looks.map")
 .replace('    render(data, cols, rows, tilt, pointer, dusk, !!peek || overtime, layout);',
   '    window.pockets=data;render(data, cols, rows, tilt, pointer, dusk, !!peek || overtime, layout);')
 .replace('function createSpriteRenderer(canvas, request) {','function createSpriteRenderer(canvas, request, source=document) {')
 .replace(/document\.getElementById\('(?:domes|peek-poses|refill-poses|press-poses)'\)/g,m=>m.replace('document.','source.'))
 .replace('new URLSearchParams(location.search)',"new URLSearchParams('mode=overtime&time=night')");
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1100,height:720}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.clock.install({time:new Date('2026-01-01T12:00:00Z')});
    await page.clock.pauseAt(new Date('2026-01-01T12:01:00Z'));
    await page.setContent(app);
    await page.clock.runFor(60);
    assert.equal(await page.locator('main.night').getAttribute('data-film'),'overtime');
    const coords=await page.evaluate(async()=>{
      const {looks,imageAt,ids}=window.proof;
      const w=108,h=102;
      const layout={points:[.5,.5,1.5,.5,2.5,.5],width:3,height:1};
      const out=document.createElement('canvas');
      out.width=1020;out.height=316;
      const ctx=out.getContext('2d');
      const pool=await Promise.all(looks.map(async({title,letter},i)=>{
        const c=document.createElement('canvas');
        c.width=3*w;c.height=w;
        const assets=ids.map((_,k)=>imageAt(i,k));
        await Promise.all(assets.map(x=>x.decode()));
        const render=createSpriteRenderer(c,()=>{},{getElementById:id=>assets[ids.indexOf(id)]});
        return {title,letter,c,render};
      }));
      await document.fonts.ready;
      window.shot=()=>{
        ctx.fillStyle='#fff3e3';ctx.fillRect(0,0,out.width,out.height);
        const state=window.pockets.slice(20*domeStride,23*domeStride);
        pool.forEach(({c,render,letter,title},i)=>{
          const x=10+(i%3)*338,y=40+Math.floor(i/3)*152;
          ctx.save();ctx.translate(x,y);
          ctx.fillStyle='#40284a';ctx.font='bold 19px "Noto Sans CJK SC"';ctx.textAlign='center';
          ctx.fillText(letter+'  '+title,c.width/2,-10);
          ctx.beginPath();ctx.roundRect(0,0,w*3,h,9);ctx.clip();
          const g=ctx.createLinearGradient(0,0,w*3,h);
          g.addColorStop(0,'#828bcd');g.addColorStop(1,'#7a87c5');ctx.fillStyle=g;ctx.fillRect(0,0,w*3,h);
          render(state,3,1,0,[-10,-10],true,true,layout);
          ctx.shadowBlur=i===4?6:2;ctx.shadowColor='#27256782';
          ctx.shadowOffsetX=i===1?1:2;ctx.shadowOffsetY=i===1?1:3;
          ctx.drawImage(c,0,0,3*w,h);ctx.restore();
        });
        return out.toDataURL().split(',')[1];
      };
      return [...document.querySelectorAll('.bubble')].slice(20,23).map(el=>{
        const b=el.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2];
      });
    });
    const [a,b,c]=coords;
    for(let n=0;n<96;n++){
      if(n===7)await page.mouse.move(...b);
      if(n===17)await page.mouse.move(2,2);
      if(n===26)await page.mouse.move(...a);
      if(n===31)await page.mouse.down();
      if(n>31&&n<=41)await page.mouse.move(...a.map((x,i)=>x+(c[i]-x)*(n-31)/10));
      if(n===42){await page.mouse.up();await page.mouse.move(1,1)}
      await page.clock.runFor(40);
      if(n===11)assert.ok(await page.evaluate(()=>window.pockets[21*domeStride+7]>.68));
      if(n===44)assert.equal(await page.locator('.spent').count(),3);
      if(n===95)assert.equal(await page.locator('.spent').count(),0);
      const file=resolve(dir,'frames',String(n).padStart(3,'0')+'.png');
      writeFileSync(file,Buffer.from(await page.evaluate(()=>window.shot()),'base64'));
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
  const encode=(...args)=>execFileSync('ffmpeg',['-v','error','-y','-framerate','25','-i','frames/%03d.png',...args],{cwd:dir});
  encode('-an','-c:v','libx264','-crf','14','-pix_fmt','yuv420p','-movflags','+faststart','Touch.mp4');
  encode('-filter_complex','[0:v]split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle','-loop','0','Touch.gif');
  console.log('OK: hover, release, 3 hits, reinflation');
})().catch(e=>{console.error(e);process.exitCode=1});
