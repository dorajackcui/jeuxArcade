'use strict';
// node render.cjs                  render all 600 frames and encode
// node render.cjs 0 100 120        render only those frames
// node render.cjs --range 0 180    render frames 000–179 (end exclusive)
// node render.cjs --encode         encode existing frames without Chromium
// Add --study to any command to work with the independent, silent 30 fps study.
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
process.chdir(__dirname);
const argv=process.argv.slice(2), study=argv.includes('--study');
const args=argv.filter(arg=>arg!=='--study');
const dir=study?'.render/study':'.render/frames', count=600, fps=60, audio='audio.m4a';
const target=study?'STUDY-v7.mp4':'REWIND-v7.mp4';
// Both renders sample the same moments. Only the rate of playback changes.
const playback=study?30:fps, duration=String(count/playback);
const name=n=>dir+'/'+String(n).padStart(3,'0')+'.png';
const range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);

function frameList(){
  if(!args.length)return range(0,count);
  if(args[0]==='--range'){
    const [a,b]=args.slice(1).map(Number);
    if(args.length!==3||!Number.isInteger(a)||!Number.isInteger(b)||a<0||a>=b||b>count)
      throw Error('Expected --range START END with 0 <= START < END <= 600 (end exclusive)');
    return range(a,b);
  }
  if(args.some(v=>!/^\d+$/.test(v)||+v>=count))throw Error('Use frame numbers 0 through 599, --range START END, or --encode');
  return [...new Set(args.map(Number))];
}

function film(){
  const read=x=>fs.readFileSync(x,'utf8');
  const src=['art','graphics','geometry','paint','sea','film']
    .map(s=>s+'.js').filter(x=>fs.existsSync(x)).map(read).join('\n');
  return '<meta charset=utf-8><style>body{margin:0;background:#070606;display:grid;place-items:center;height:100vh}canvas{max-height:100vh;max-width:100vw}</style><canvas id=screen width=720 height=960></canvas><script type="x-shader/x-fragment" id="fragment">'+read('ink.frag')+'</script><script>'+src+'</script>';
}

async function open(browser,html){
  const page=await browser.newPage({offline:true});
  page.on('pageerror',e=>console.error(e));
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())});
  await page.evaluate(flag=>{window.captureMode=true;window.study=flag},study);
  await page.setContent(html);
  if(!await page.evaluate(flag=>{window.study=flag;return typeof shot==='function'},study))throw Error('Missing shot(t) in film.js');
  await page.evaluate(()=>document.fonts.ready.then(()=>true));
  return page;
}

async function save(page,n){
  // PNG readback avoids transferring an uncompressed RGBA buffer over the protocol.
  const data=await page.evaluate(t=>{
    const c=shot(t);
    if(!(c instanceof HTMLCanvasElement)||c.width!==720||c.height!==960)
      throw Error('Expected 720 × 960 canvas at '+t);
    const gl=c.getContext('webgl2');
    if(gl&&gl.isContextLost())throw Error('WebGL2 context lost at '+t);
    const png=c.toDataURL('image/png');
    if(!png.startsWith('data:image/png;base64,'))throw Error('PNG export failed at '+t);
    return png.slice(22);
  },n/fps);
  const file=name(n),tmp=file+'.'+process.pid+'.part';
  await fs.promises.writeFile(tmp,Buffer.from(data,'base64'));
  await fs.promises.rename(tmp,file);
}

async function render(ids){
  const html=film(),{chromium}=require('playwright');
  fs.mkdirSync(dir,{recursive:true});
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const workers=Math.min(ids.length,process.env.REWIND_WORKERS==='1'?1:2);
    const start=Date.now();
    let cursor=0,done=0;
    // Bound pending PNGs to one per worker. Each worker keeps its WebGL context.
    await Promise.all(Array.from({length:workers},async()=>{
      const page=await open(browser,html);
      while(cursor<ids.length){
        const n=ids[cursor++];
        try{await save(page,n)}catch(e){throw Error('Frame '+n+' failed: '+e.message,{cause:e})}
        done++;
        if(ids.length<=20)console.log(name(n));
        else if(done%30===0||done===ids.length)console.log(done+'/'+ids.length,((Date.now()-start)/1000).toFixed(1)+'s');
      }
    }));
  }finally{await browser.close()}
}

function encode(){
  if(!study)fs.accessSync(audio,fs.constants.R_OK);
  for(let n=0;n<count;n++){
    const file=name(n);
    if(!fs.existsSync(file)||!fs.statSync(file).size)throw Error('Missing '+file);
  }
  const tmp=dir+'/video-'+process.pid+'.mp4';
  execFileSync('ffmpeg',[
    '-v','error','-xerror','-y','-framerate',String(playback),'-start_number','0','-t',duration,'-i',dir+'/%03d.png',
    ...(study?['-an']:['-i',audio,'-map','0:v:0','-map','1:a:0','-c:a','copy']),'-t',duration,
    '-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-c:v','libx264','-threads','4','-preset','fast','-crf','12','-colorspace','bt709',
    '-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',tmp
  ],{stdio:'inherit'});
  fs.renameSync(tmp,target);
  console.log(target);
}

(async()=>{
  if(args.length===1&&args[0]==='--encode')return encode();
  if(!args.length&&!study)fs.accessSync(audio,fs.constants.R_OK);
  await render(frameList());
  if(!args.length)encode();
})().catch(e=>{console.error(e);process.exitCode=1});
