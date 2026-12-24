// One continuous dolly shot using the actual cut-outs, pleat geometry
// and light rig. Only needed to regenerate the still and the short film.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const require=createRequire(import.meta.url);
const { chromium }=require('playwright');
const root=fileURLToPath(new URL('..',import.meta.url));
const deps=fileURLToPath(new URL('../../node_modules/',import.meta.url));
const { build }=require(deps+'esbuild');
const { outputFiles }=await build({
  stdin:{contents:`
    import {buildBook} from './src/model.js';
    import {studio} from './src/studio.js';
    import {progress,travelSeconds} from './src/travel.js';
    const screen=document.querySelector('#screen');
    const {book,setPose,leaves,binding}=buildBook();
    const {scene,render}=studio(screen);
    scene.add(book);
    window.lengthInSeconds=8+travelSeconds;
    const out=document.createElement('canvas');
    out.width=1440;out.height=960;
    const ctx=out.getContext('2d');
    const bg=ctx.createRadialGradient(652,327,18,720,400,1000);
    bg.addColorStop(0,'#fffcf4');bg.addColorStop(1,'#eae0cc');
    const smooth=x=>x*x*x*(x*(x*6-15)+10);
    window.proof=()=>{
      const proof=document.createElement('canvas');
      proof.width=2160;proof.height=1500;
      const g=proof.getContext('2d');
      const paper=g.createRadialGradient(935,450,70,1080,732,1590);
      paper.addColorStop(0,'#fffdf5');paper.addColorStop(1,'#e9ddc6');
      g.fillStyle=paper;g.fillRect(0,0,proof.width,proof.height);
      binding.visible=false;
      leaves.forEach((leaf,i)=>{
        leaves.forEach(l=>l.visible=l===leaf);
        leaf.position.z=0;
        render({depth:0,apart:1,solo:true,yaw:.04,pitch:.032,zoom:1.079},true);
        g.drawImage(screen,15+(i%3)*710,30+Math.floor(i/3)*480,710,473);
      });
      leaves.forEach(l=>l.visible=true);
      setPose(1,0);
      return proof.toDataURL('image/jpeg',.961).split(',')[1];
    };
    window.frame=(t,still)=>{
      const move=(a,b)=>smooth(Math.min(1,Math.max(0,(t-a)/(b-a))));
      const open=.08+.92*move(.16,2.16);
      const apart=move(2.19,3.58)-move(4.03,5.42);
      const yaw=(.54+.36*move(0,3.86))*(1-move(4.03,6.36));
      const pitch=(.26+.205*move(0,3.54))*(1-move(3.92,6.24));
      const zoom=1-.019*move(5,6.34);
      const depth=setPose(open,apart);
      const trip=t<6.5?null:progress(Math.min(8,8*(t-6.5)/travelSeconds));
      render({yaw,pitch,zoom,depth,apart,trip},t<=6.5||still);
      ctx.fillStyle=bg;ctx.fillRect(0,0,1440,960);
      ctx.drawImage(screen,0,0,1440,960);
      return out.toDataURL(still?'image/png':'image/jpeg',.945).split(',')[1];
    };
  `,resolveDir:root},nodePaths:[deps],bundle:true,format:'iife',write:false
});
const scratch=await mkdtemp(join(tmpdir(),'overtime-'));
const audio=join(scratch,'score.wav');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage({viewport:{width:1440,height:960}});
  page.on('pageerror',console.error);
  await page.setContent('<style>*{margin:0}canvas{width:100%;height:100%}#safe{position:fixed;inset:60px 76px 76px}</style><div id="safe"></div><canvas id="screen"></canvas>');
  await page.addScriptTag({content:outputFiles[0].text});
  const jpg=await page.evaluate(()=>window.proof());
  await writeFile(root+'/leaves.jpg',Buffer.from(jpg,'base64'));
  execFileSync('python3',[root+'/tools/score.py',audio]);
  execFileSync('ffmpeg',['-loglevel','error','-y','-ss','6.5','-i',audio,
    '-c:a','aac','-b:a','160k','-movflags','+faststart',root+'/walk.m4a']);
  for(const [time,name] of [[6.45,'preview'],[2.15,'structure'],[3.83,'layers']]){
    const png=await page.evaluate(t=>window.frame(t,true),time);
    await writeFile(root+'/'+name+'.png',Buffer.from(png,'base64'));
  }
  const seconds=await page.evaluate(()=>window.lengthInSeconds);
  const fps=24;
  const ff=spawn('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-i',audio,'-c:a','aac','-b:a','192k','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',root+'/overtime.mp4'],{stdio:['pipe','inherit','inherit']});
  const complete=once(ff,'exit');
  for(let i=0;i<seconds*fps;i++){
    if(i%fps===0)console.log(i/fps,'/',seconds,'s');
    const frame=Buffer.from(await page.evaluate(t=>window.frame(t,false),i/fps),'base64');
    if(!ff.stdin.write(frame))await once(ff.stdin,'drain');
  }
  ff.stdin.end();
  const [status]=await complete;
  if(status!==0)throw new Error('ffmpeg exited with '+status);
}finally{await browser.close();await rm(scratch,{recursive:true,force:true});}
