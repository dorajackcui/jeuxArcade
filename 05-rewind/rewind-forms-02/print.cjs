const {chromium}=require('playwright'), fs=require('node:fs');
process.chdir(__dirname);
const read=x=>fs.readFileSync(x,'utf8');
let src=['art','graphics','motifs','bellows','bloom','medusa','scatter','moth','player','harps','phonograph','output'].map(s=>s+'.js').filter(x=>fs.existsSync(x)).map(read).join('\n');
const intro='<meta charset=utf-8><style>body{margin:0;background:#070606;display:grid;place-items:center;height:100vh}canvas{max-height:100vh;max-width:100vw}</style><canvas id=screen width=720 height=960></canvas><script type="x-shader/x-fragment" id="fragment">'+read('ink.frag')+'</script><script>'+src+'</script>';
const argv=process.argv.slice(2);
const order=argv.length?argv.map(Number):Array.from({length:10},(_,i)=>i+1);
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({offline:true});
  page.on('pageerror',e=>console.error(e));
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())});
  await page.setContent(intro);
  for(let quiet of (process.env.INK==='1'?[true]:process.env.INK==='both'?[false,true]:[false])){
    const folder=quiet?'ink':'plates';
    fs.mkdirSync(folder,{recursive:true});
    for(let n of order) {
     const png=await page.evaluate(([k,q])=>drawFrame(k,q).toDataURL('image/png').slice(22),[n,quiet]);
     fs.writeFileSync(folder+'/'+String(n).padStart(2,'0')+'.png', Buffer.from(png,'base64'));
     console.log(folder,n);
    }
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
