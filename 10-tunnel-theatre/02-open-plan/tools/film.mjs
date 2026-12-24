// One continuous dolly shot using the actual cut-outs, pleat geometry
// and light rig. Only needed to regenerate the still and the short film.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { writeFile, mkdtemp, rename, rm } from 'node:fs/promises';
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
    import {opening,openingSeconds,progress,travelSeconds} from './src/travel.js';
    const screen=document.querySelector('#screen');
    const {book,setPose,leaves,binding,animate}=buildBook({quality:1.12});
    const {scene,render}=studio(screen,{film:true});
    scene.add(book);
    window.lengthInSeconds=openingSeconds+travelSeconds+1.5;
    const out=document.createElement('canvas');
    out.width=1920;out.height=1080;
    const ctx=out.getContext('2d');
    const bg=ctx.createRadialGradient(846,418,18,950,490,1320);
    bg.addColorStop(0,'#fffcf4');bg.addColorStop(1,'#eae0cc');
    window.proof=()=>{
      const proof=document.createElement('canvas');
      proof.width=2490;proof.height=1392;
      const g=proof.getContext('2d');
      const paper=g.createRadialGradient(935,450,70,1080,732,1790);
      paper.addColorStop(0,'#fffdf5');paper.addColorStop(1,'#e9ddc6');
      g.fillStyle=paper;g.fillRect(0,0,proof.width,proof.height);
      binding.visible=false;
      leaves.forEach((leaf,i)=>{
        leaves.forEach(l=>l.visible=l===leaf);
        leaf.position.z=0;
        render({depth:0,apart:1,solo:true,yaw:.04,pitch:.032,zoom:1.04},true);
        g.drawImage(screen,16+(i%3)*819,12+Math.floor(i/3)*456,819,461);
      });
      leaves.forEach(l=>l.visible=true);
      setPose(1,0);
      return proof.toDataURL('image/jpeg',.961).split(',')[1];
    };
    window.frame=(t,still)=>{
      // The page and the film share one opening from Layers to Orbit to Front.
      const {yaw,pitch,apart,zoom}=opening(Math.min(t,openingSeconds));
      const depth=setPose(1,apart);
      const trip=t<openingSeconds?null:progress(Math.min(8,8*(t-openingSeconds)/travelSeconds));
      animate(t,trip||0);
      render({yaw,pitch,zoom,depth,apart,trip},t<=openingSeconds||still);
      ctx.fillStyle=bg;ctx.fillRect(0,0,1920,1080);
      ctx.drawImage(screen,0,0,1920,1080);
      return out.toDataURL(still?'image/png':'image/jpeg',.945).split(',')[1];
    };
  `,resolveDir:root},nodePaths:[deps],bundle:true,format:'iife',write:false
});
const scratch=await mkdtemp(join(tmpdir(),'open-plan-'));
const audio=join(scratch,'score.wav'),movie=join(scratch,'open-plan.mp4');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage({viewport:{width:1920,height:1080}});
  page.on('pageerror',console.error);
  await page.setContent('<style>*{margin:0}canvas{width:100%;height:100%}#safe{position:fixed;inset:44px 37px 44px}</style><div id="safe"></div><canvas id="screen"></canvas>');
  await page.addScriptTag({content:outputFiles[0].text});
  const jpg=await page.evaluate(()=>window.proof());
  await writeFile(root+'/leaves.jpg',Buffer.from(jpg,'base64'));
  execFileSync('python3',[root+'/tools/score.py',audio]);
  execFileSync('ffmpeg',['-loglevel','error','-y','-i',audio,
    '-c:a','aac','-b:a','160k','-movflags','+faststart',root+'/walk.m4a']);
  for(const [time,name] of [[6.46,'preview'],[3.4,'structure'],[.6,'layers']]){
    const png=await page.evaluate(t=>window.frame(t,true),time);
    await writeFile(root+'/'+name+'.png',Buffer.from(png,'base64'));
  }
  const seconds=await page.evaluate(()=>window.lengthInSeconds);
  const fps=24;
  const ff=spawn('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-i',audio,'-c:a','aac','-b:a','192k','-c:v','libx264','-preset','medium','-crf','22','-vf','scale=in_range=full:out_range=limited','-color_range','tv','-pix_fmt','yuv420p','-movflags','+faststart',movie],{stdio:['pipe','inherit','inherit']});
  const complete=once(ff,'exit');
  for(let i=0;i<seconds*fps;i++){
    if(i%fps===0)console.log(i/fps,'/',seconds,'s');
    const frame=Buffer.from(await page.evaluate(t=>window.frame(t,false),i/fps),'base64');
    if(!ff.stdin.write(frame))await once(ff.stdin,'drain');
  }
  ff.stdin.end();
  const [status]=await complete;
  if(status!==0)throw new Error('ffmpeg exited with '+status);
  await rename(movie,join(root,'open-plan.mp4'));
}finally{await browser.close();await rm(scratch,{recursive:true,force:true});}
