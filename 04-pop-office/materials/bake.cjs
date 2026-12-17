// Evaluate the same cap geometry and film as the game. The contact sheet
// keeps view angle, exposure, colours and lamp position fixed in each row.
const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const {resolve}=require('node:path');
const fs=require('node:fs');
const {read,withStudy}=require('./shader.cjs');
const out=resolve(process.argv[2]||__dirname+'/proof');
fs.mkdirSync(out,{recursive:true});
const write=(name,url)=>fs.writeFileSync(resolve(out,name),Buffer.from(url.split(',')[1],'base64'));
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true});
  try{
    const page=await browser.newPage({offline:true});
    await page.addScriptTag({content:withStudy(read('v12/surface.js'))});
    await page.addScriptTag({content:read('../film.js')});
    await page.addScriptTag({content:read('atlas.js')});
    await page.exposeFunction('save',write);
    await page.evaluate(async all=>{
      const w=336,h=Math.round(w*Math.cos(22*Math.PI/180));
      const cv=(a,b)=>Object.assign(document.createElement('canvas'),{width:a,height:b});
      const cap=cv(w*2,w*2), draw=createDomeMesh(cap,true), gl=cap.getContext('webgl2');
      if(!draw)throw Error('WebGL2 unavailable for the atlas bake');
      const P=gl.getParameter(gl.CURRENT_PROGRAM);
      const baking=gl.getUniformLocation(P,'baking');
      gl.uniform1i(baking,0);

      const margin=42,label=86,row=h+80,W=w*4+margin*2;
      const proof=cv(W,label+row*2),ctx=proof.getContext('2d');
      ctx.fillStyle='#fff0dc';
      ctx.fillRect(0,0,W,label);
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      for(const [index,tag] of ['V12   原版','A   水膜','B   软冻','C   汽水冻'].entries()){
        ctx.font='bold 33px Arial, "Noto Sans CJK SC", sans-serif';
        ctx.fillStyle=index===0?'#845463':'#382650';
        ctx.fillText(tag,margin+(index+.5)*w,label*.50+1);
      }
      const film=cv(w*4+32,h+38),g=film.getContext('2d');
      const coats=paintFilm(g,film.width,film.height,15,4,1,false);
      for(let d=0;d<2;d++){
        ctx.save();
        ctx.translate(0,label+d*row);
        const desk=ctx.createLinearGradient(0,0,W*.5,row);
        desk.addColorStop(0,d?'#5d5596':'#ffb085');
        desk.addColorStop(1,d?'#413674':'#ed7f71');
        ctx.fillStyle=desk;
        ctx.fillRect(0,0,W,row);
        g.putImageData(coats[d],0,0);
        ctx.shadowColor=d?'#16123ed0':'#7e324f93';
        ctx.shadowOffsetY=7;ctx.shadowOffsetX=2;ctx.shadowBlur=12;
        ctx.drawImage(film,(W-film.width)/2,(row-film.height)/2);
        ctx.shadowBlur=ctx.shadowOffsetX=ctx.shadowOffsetY=0;ctx.shadowColor='transparent';
        for(let v=0;v<4;v++){
          window.finishID=v;
          const data = new Float32Array([d?domeNames.indexOf('overtime'):domeNames.indexOf('aqua'),1,0,0,0,0,1,0]);
          draw(data,1,1,.404,[-10,-10],!!d);
          ctx.save();
          ctx.translate(margin+v*w,(row-h)/2);
          ctx.save();
          // The outer shadow falls beyond the seal, never through the centre.
          ctx.beginPath();
          ctx.rect(0,0,w,h);
          ctx.ellipse(w/2,h/2,.407*w,.407*h,0,0,Math.PI*2);
          ctx.clip('evenodd');
          ctx.fillStyle=d?'#20326973':'#17456956';
          ctx.shadowColor='#102c5b88';ctx.shadowBlur=.037*w;
          ctx.beginPath();ctx.ellipse(.53*w,.557*h,.415*w,.41*h,0,0,Math.PI*2);ctx.fill();
          ctx.restore();
          ctx.save();
          ctx.translate(.65*w,.867*h);
          ctx.rotate(-.36);
          ctx.scale(.28*w,.087*h);
          const glow=ctx.createRadialGradient(0,0,0,0,0,1);
          glow.addColorStop(0,d?'#b4e2e699':'#f0ffded0');
          glow.addColorStop(1,d?'#88bcd800':'#9bfff200');
          ctx.fillStyle=glow;ctx.fillRect(-1,-1,2,2);
          ctx.restore();
          ctx.drawImage(cap,0,0,w,h);
          ctx.restore();
        }
        ctx.restore();
      }
      await save('compare.png',proof.toDataURL());
      if(!all)return;
      gl.uniform1i(baking,1);
      await bakeViews(cap,draw,[0,1,2,3]);
    },process.argv.includes('--all'));
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
