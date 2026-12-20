const {chromium}=require('playwright'), fs=require('node:fs');
process.chdir(__dirname);
const read=x=>fs.readFileSync(x,'utf8');
let src=['art','graphics','motifs','bellows','bloom','medusa','scatter','moth','player','harps','vinyl','output','hinge'].map(s=>s+'.js').filter(x=>fs.existsSync(x)).map(read).join('\n');
const intro='<meta charset=utf-8><style>body{margin:0;background:#070606;display:grid;place-items:center;height:100vh}canvas{max-height:100vh;max-width:100vw}</style><canvas id=screen width=720 height=960></canvas><script type="x-shader/x-fragment" id="fragment">'+read('ink.frag')+'</script><script>'+src+'</script>';
const {execFileSync}=require('node:child_process');
const dir='.render/motion', count=120, fps=60, start=4.5;
const argv=process.argv.slice(2);

async function open(browser){
  const page=await browser.newPage({offline:true});
  page.on('pageerror',e=>console.error(e));
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())});
  await page.setContent(intro);
  if(!await page.evaluate(()=>typeof drawAt==='function'))throw Error('Missing drawAt(t) in hinge.js');
  await page.evaluate(()=>document.fonts.ready.then(()=>true));
  return page;
}

async function save(page,n){
  const data=await page.evaluate(t=>{
    const canvas=drawAt(t);
    if(!(canvas instanceof HTMLCanvasElement)||canvas.width!==720||canvas.height!==960)
      throw Error('Expected a 720 × 960 canvas at '+t);
    const gl=canvas.getContext('webgl2');
    if(gl&&gl.isContextLost())throw Error('WebGL2 context lost at '+t);
    const png=canvas.toDataURL('image/png');
    if(!png.startsWith('data:image/png;base64,'))throw Error('PNG export failed at '+t);
    return png.slice(22);
  },start+n/fps);
  const name=dir+'/'+String(n).padStart(3,'0')+'.png';
  await fs.promises.writeFile(name,Buffer.from(data,'base64'));
  if(argv.length)console.log(name);
}

function encode(rate,film,sound){
  const duration=String(count/rate);
  const fade='atrim=start=4.5:end=6.5,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.012,afade=t=out:st=1.935:d=0.065';
  execFileSync('ffmpeg',[
    '-v','error','-y','-framerate',String(rate),'-start_number','0','-t',duration,'-i',dir+'/%03d.png',
    ...(sound?['-i','audio.m4a','-map','0:v:0','-map','1:a:0','-af',fade,'-c:a','aac','-b:a','256k']:['-an']),
    '-t',duration,'-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-c:v','libx264','-threads','4','-preset','fast','-crf','12','-colorspace','bt709',
    '-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',film
  ],{stdio:'inherit'});
  console.log(film);
}

// With arguments only capture the requested zero-based frames. Both edits
// use exactly the same 120 source frames, with no optical-flow interpolation.
(async()=>{
  if(argv.length===1&&argv[0]==="--encode"){encode(60,"passage.mp4",true);encode(24,"passage-slow.mp4",false);return;}
  if(argv.some(v=>!/^\d+$/.test(v)||+v>=count))throw Error('Use frame numbers 0 through 119.');
  const ids=argv.length?[...new Set(argv.map(Number))]:Array.from({length:count},(_,i)=>i);
  if(!argv.length)fs.accessSync('audio.m4a',fs.constants.R_OK);
  fs.mkdirSync(dir,{recursive:true});
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const workers=Math.min(ids.length,process.env.REWIND_WORKERS==='1'?1:2);
    let cursor=0,done=0;
    await Promise.all(Array.from({length:workers},async()=>{
      const page=await open(browser);
      while(cursor<ids.length){
        await save(page,ids[cursor++]);
        if(!argv.length&&++done%20===0)console.log(done+'/'+count);
      }
    }));
  }finally{await browser.close()}
  if(!argv.length){
    encode(fps,'passage.mp4',true);
    encode(24,'passage-slow.mp4',false);
  }
})().catch(e=>{console.error(e);process.exitCode=1});
