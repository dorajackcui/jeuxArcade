import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs/promises';
const require=createRequire(import.meta.url);
const { chromium }=require('playwright');
const root=fileURLToPath(new URL('..',import.meta.url));
const deps=fileURLToPath(new URL('../../node_modules/',import.meta.url));
const {build}=require(deps+'esbuild');
const {outputFiles}=await build({stdin:{contents:`
  import {panorama} from './src/panorama.js';
  import {recordCast,drawCast} from './src/ink.js';
  import {staffTotal} from './src/scenery.js';
  window.proof=()=>{
    const cast=[];
    const canvas=recordCast(1.5,cast,()=>panorama(1.5));
    if(cast.length!==staffTotal+1 || new Set(cast.map(a=>a.seed)).size!==cast.length)
      throw new Error('Unexpected cast list');
    const proof=document.createElement('canvas');
    proof.width=proof.height=176;
    const ctx=proof.getContext('2d',{willReadFrequently:true});
    ctx.lineCap=ctx.lineJoin='round';
    for(const a of cast){
      const [x,y,r,b]=a.bounds;
      const s=166/Math.max(r-x,b-y);
      const solo={...a,matrix:[s,0,0,s,5-x*s,5-y*s]};
      const frames=new Set();
      for(const t of [0,.25,.5,.75,1.5,2.5,3.5,4.5]){
        ctx.clearRect(0,0,176,176);
        drawCast(ctx,[solo],t);
        frames.add(proof.toDataURL());
      }
      if(frames.size<3)throw new Error('Still actor '+a.role+' '+a.seed);
    }
    drawCast(canvas.getContext('2d'),cast,0);
    return {image:canvas.toDataURL('image/jpeg',.957).split(',')[1],headcount:staffTotal};
  };
`,resolveDir:root},nodePaths:[deps],bundle:true,format:'iife',write:false});
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
  const page=await browser.newPage();
  page.on('pageerror',console.error);
  await page.addScriptTag({content:outputFiles[0].text});
  const {image,headcount}=await page.evaluate(()=>window.proof());
  await writeFile(root+'/panorama.jpg',Buffer.from(image,'base64'));
  console.log(headcount,'employees and one chairman. Verified motion for every figure.');
}finally{await browser.close();}
