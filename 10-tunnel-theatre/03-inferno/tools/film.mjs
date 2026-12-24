// node 03-inferno/tools/film.mjs              writes inferno.mp4
// node 03-inferno/tools/film.mjs --proof /tmp/frames.jpg
// Requires Playwright, Chrome, FFmpeg and the same build dependencies as the book.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {readFile,writeFile,mkdtemp,rename,rm} from 'node:fs/promises';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const root=fileURLToPath(new URL('..',import.meta.url));
const deps=fileURLToPath(new URL('../../node_modules/',import.meta.url));
const {build}=require(deps+'esbuild');
const width=1600,height=900,fps=24,seconds=48,rate=48000;

// Feed the film clock into the score's own beat scheduler, bypassing the
// real-time UI and visibility timers. Render stereo audio faster than real time.
const score=await readFile(join(root,'src/score.js'),'utf8');
const clock=score.indexOf('  function pump()');
if(clock<0)throw new Error('Score scheduler not found');
const orchestra=score.slice(0,clock).replace('export function orchestra()', 'async function record()')
  .replace('const Audio=window.AudioContext||window.webkitAudioContext;',
    'const Audio=function(){return new OfflineAudioContext(2,'+rate*seconds+','+rate+')};');
const {outputFiles}=await build({stdin:{resolveDir:root,contents:orchestra+`
  create();master.gain.value=1.45;
  next=.12;
  while(next<46.95){
    target=next<openingSeconds?0:Math.round(descent(next+.36));
    beat(next);
  }
  peal(.05,67,.07);peal(3.32,71,.046);peal(6.42,74,.058);
  // One bell for each arrival. The last chime hangs over the frozen lake.
  for(let i=1;i<=8;i++){
    const start=openingSeconds+4.75*(i-.33);
    peal(start,roots[i+1]+12,.033);
  }
  peal(46.12,69,.042);
  master.gain.setValueAtTime(1.45,47);
  master.gain.linearRampToValueAtTime(0,48);
  const sound=await ctx.startRendering();
  const left=sound.getChannelData(0),right=sound.getChannelData(1);
  const pcm=new Int16Array(2*left.length);
  const sample=v=>Math.round(Math.min(1,Math.max(-1,v))*32767);
  for(let i=0;i<left.length;i++){
    pcm[2*i]=sample(left[i]);pcm[2*i+1]=sample(right[i]);
  }
  return url(new Blob([pcm]));
}
function url(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);
    reader.onerror=reject;reader.readAsDataURL(blob);
  });
}
window.sound=record;

import {studio,clamp} from './src/studio.js';
import {tour,descent,openingSeconds} from './src/tour.js';
const screen=document.getElementById('book');
const {render}=studio(screen,{film:true});
const w=innerWidth,h=innerHeight;
function canvas(width,height){
  const el=document.createElement('canvas');el.width=width;el.height=height;
  return el;
}
const film=canvas(w,h),ctx=film.getContext('2d');
const back=canvas(w,h),g=back.getContext('2d');
const bg=g.createRadialGradient(w*.49,h*.39,0,w*.49,h*.43,w*.61);
bg.addColorStop(0,'#792529');bg.addColorStop(.52,'#421421');
bg.addColorStop(.84,'#210e19');bg.addColorStop(1,'#100916');
g.fillStyle=bg;g.fillRect(0,0,w,h);
const grain=g.getImageData(0,0,w,h);
for(let j=0;j<grain.data.length;j+=4){
  const d=(Math.random()-.5)*9;
  for(let k=0;k<3;k++)grain.data[j+k]+=d;
}
g.putImageData(grain,0,0);
const smooth=t=>t*t*t*(t*(6*t-15)+10);
const fade=(t,a,b)=>smooth(clamp((t-a)/(b-a),0,1));
function expose(t){
  // The first view looks down through the apertures. Keep one continuous
  // camera path as the tower turns upright and the lift descends past it.
  const shot=tour(t);
  render(shot,t);
  ctx.drawImage(back,0,0);
  const iris=fade(t,0,.27);
  ctx.globalAlpha=iris;ctx.drawImage(screen,0,0,w,h);ctx.globalAlpha=1;
  if(t>47.5){ctx.globalAlpha=fade(t,47.5,48);ctx.fillStyle='#110917';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;}
}
window.frame=t=>{expose(t);return film.toDataURL('image/jpeg',.943).split(',')[1]};
window.proof=()=>{
  const sheet=canvas(1440,1350),s=sheet.getContext('2d');
  const frames=[.5,1.95,3.45,5.1,6.5,11.25,16,20.75,25.5,30.25,35,39.75,42,44.5,47.34];
  for(let i=0;i<frames.length;i++){
    expose(frames[i]);s.drawImage(film,i%3*480,Math.floor(i/3)*270,480,270);
  }
  return sheet.toDataURL('image/jpeg',.96).split(',')[1];
};
`},nodePaths:[deps],bundle:true,format:'iife',write:false});
const scratch=await mkdtemp(join(tmpdir(),'inferno-'));
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage({viewport:{width,height}});
  page.on('pageerror',console.error);
  await page.setContent('<style>*{margin:0}canvas{width:100vw;height:100vh}#safe{position:fixed;inset:3%}</style><div id="safe"></div><canvas id="book"></canvas>');
  await page.addScriptTag({content:outputFiles[0].text});
  if(process.argv[2]==='--proof'){
    await writeFile(process.argv[3],Buffer.from(await page.evaluate(()=>window.proof()),'base64'));
  }else{
    const audio=join(scratch,'music.pcm'),movie=join(scratch,'inferno.mp4');
    await writeFile(audio,Buffer.from(await page.evaluate(()=>window.sound()),'base64'));
    const ff=spawn('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-f','image2pipe',
      '-framerate',String(fps),'-c:v','mjpeg','-i','-','-f','s16le','-ar',String(rate),'-ac','2','-i',audio,
      '-c:v','libx264','-preset','veryfast','-crf','23','-vf','scale=in_range=full:out_range=limited',
      '-color_range','tv','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',movie],
      {stdio:['pipe','inherit','inherit']});
    const done=once(ff,'exit');
    try{
      for(let n=0;n<seconds*fps;n++){
        if(n%fps===0)console.log(n/fps,'/',seconds);
        const bytes=Buffer.from(await page.evaluate(t=>window.frame(t),n/fps),'base64');
        if(!ff.stdin.write(bytes))await once(ff.stdin,'drain');
      }
    }finally{ff.stdin.end()}
    if((await done)[0]!==0)throw new Error('Encoding failed');
    await rename(movie,join(root,'inferno.mp4'));
  }
}finally{
  await browser.close();
  await rm(scratch,{recursive:true,force:true});
}
