// These are the live mesh and normals viewed from two elevations. The tall
// offscreen canvas provides overscan for the lower camera. Only the final
// clip space and depth ranges change, not the cap proportions.
const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
const {mesh,read,replaceOne}=require('./shape.cjs');
const fs=require('node:fs');
const {resolve}=require('node:path');
const out=resolve(process.argv[2]||'proof');
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage({offline:true});
    const src=replaceOne(mesh(),'-.48*(height + xy.y*tilt), 1.);','-.085*(height + xy.y*tilt), 1.);gl_Position.y*=.2;');
    for(const content of [src,read('../film.js'),read('layout.js'),read('film.js')])await page.addScriptTag({content});
    await page.exposeFunction('save',(name,url)=>fs.writeFileSync(resolve(out,name),Buffer.from(url.split(',')[1],'base64')));
    await page.evaluate(async night=>{
      const cv=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
      const cap=cv(700,2100),draw=createDomeMesh(cap,true),gl=cap.getContext('webgl2');
      const pg=gl.getParameter(gl.CURRENT_PROGRAM);
      gl.uniform1i(gl.getUniformLocation(pg,'baking'),0);
      const frame=cv(1400,866),c=frame.getContext('2d');
      function drawGroup(cols,rows,angle,unit,cx,cy,up){
        const layout=makePattern(cols,rows,up===2);
        const {width,height,points}=layout;
        const scale=Math.cos(Math.PI/180*angle);
        const data=new Float32Array(cols*rows*domeStride);
        for(let i=0;i<cols*rows;i++){
          data[i*domeStride]=domeNames.indexOf(night?'overtime':'aqua');
          data[i*domeStride+1]=data[i*domeStride+6]=1;
        }
        const ratio=up===2?.934:.836;
        const pixel=cols===1?736:238;
        cap.width=Math.round(width*pixel);
        cap.height=Math.round(5*height*pixel);
        window.finishID=up===2?4:2;
        gl.uniform2f(gl.getUniformLocation(pg,'span'),width,height);
        gl.uniform2fv(gl.getUniformLocation(pg,'positionTable[0]'),points);
        draw(data,cols,rows,Math.tan(Math.PI/180*angle),[-10,-10],night);
        c.save();
        c.translate(cx,cy);
        c.scale(1,scale);
        c.translate(-unit*width/2,-unit*height/2);
        if(cols>1){
          const px=unit/11,film=cv(Math.round(width*unit+4*px),Math.round(height*unit+4*px));
          const g=film.getContext('2d');
          const make=up===2?drawWeb:paintFilm;
          g.putImageData(make(g,film.width,film.height,px,cols,rows,false,layout)[Number(night)],0,0);
          c.save();
          c.shadowBlur=9;c.shadowOffsetX=2;c.shadowOffsetY=6;
          c.shadowColor=night?'#140c48a1':'#8b295b72';
          c.drawImage(film,-px*2,-px*2);
          c.restore();
        }
        for(let i=0;i<cols*rows;i++){
          c.save();
          c.translate(unit*points[i*2],unit*points[i*2+1]);
          const radius=unit*ratio*.5;
          c.beginPath();c.rect(-unit*.6,-unit*.6,unit*1.2,unit*1.2);
          c.arc(0,0,radius*.986,0,Math.PI*2);
          c.clip('evenodd');
          c.beginPath();
          c.arc((up===2?.022:.038)*unit,(up===2?.027:.055)*unit,radius*.995,0,Math.PI*2);
          c.fillStyle=night?'#28225757':'#15537b48';
          c.shadowColor='#1227675d';c.shadowBlur=.025*unit;
          c.fill();
          c.restore();
        }
        c.drawImage(cap,0,-2*unit*height,unit*width,unit*height*5);
        c.restore();
      }
      const surface=c.createLinearGradient(0,70,0,380);
      surface.addColorStop(0,night?'#a7a6db':'#dbf3e3');
      surface.addColorStop(.62,night?'#888dcd':'#abdcd8');
      surface.addColorStop(1,night?'#6f78b5':'#85c6ce');
      c.fillStyle=surface;c.fillRect(0,0,1400,380);
      c.fillStyle=night?'#363462':'#ffeed8';c.fillRect(0,0,1400,76);
      c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=night?'#fff0e4':'#48294c';
      c.font='bold 33px Arial, "Noto Sans CJK SC",sans-serif';
      c.fillText('上轮圆顶',350,37);c.fillText('矮圆柱',1050,37);
      drawGroup(1,1,78,402/.836,350,301,0);
      drawGroup(1,1,78,402/.934,1050,301,2);
      const desk=c.createLinearGradient(0,380,1000,866);
      desk.addColorStop(0,night?'#575598':'#ffb282');
      desk.addColorStop(1,night?'#3e3474':'#ef7971');
      c.fillStyle=desk;c.fillRect(0,380,1400,486);
      drawGroup(4,3,22,134,350,624,0);
      drawGroup(4,3,22,134,1050,624,2);
      await save(night?'profile-night.png':'profile.png',frame.toDataURL());
      await save(night?'profile-night.webp':'profile.webp',frame.toDataURL('image/webp',.965));
    },process.argv.includes('--night'));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
