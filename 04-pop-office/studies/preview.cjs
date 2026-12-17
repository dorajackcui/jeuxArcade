// Quick material proof. Columns show two shade positions, a sunlit pocket,
// one under pressure, and a sunlit pocket at the opposite side of the sheet.
const {chromium}=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const {mkdirSync,writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
const {script}=require('./lib.cjs');
const id=process.argv[2]||'ink';
const directory=resolve(process.argv[3]||'studies/out/'+id);
(async()=>{
  const source=script(id);
  mkdirSync(directory,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage();
    page.on('pageerror',e=>console.error(e.message));
    await page.addScriptTag({content:source});
    const pixels=await page.evaluate(()=>{
      const c=document.createElement('canvas'), out=document.createElement('canvas');
      const n=140,rows=domeCount*2,cols=5;
      const draw=createDomeMesh(c,true);
      c.width=cols*n; c.height=rows*n;
      const a=new Float32Array(rows*cols*domeStride);
      for(let i=0;i<rows*cols;i++){
        const k=i*domeStride;
        a[k]=Math.floor(i/cols)%domeCount;
        a[k+1]=1;
        a[k+7]=i%cols===3?.89:0;
      }
      draw(a,cols,rows,.38,[-10,-10]);
      out.width=c.width;out.height=4*n+6*74;
      const ctx=out.getContext('2d');
      let y=0;
      for(const [row,h] of [[0,n],[12,n],[2,n],[7,n],[1,74],[3,74],[4,74],[5,74],[8,74],[13,74]]){
        const g=ctx.createLinearGradient(1.75*n,0,2.1*n,0);
        g.addColorStop(0,row<7?'#7999b0':'#505aa4');
        g.addColorStop(1,row<7?'#bcdaca':'#868ace');
        ctx.fillStyle=g;
        ctx.fillRect(0,y,out.width,h);
        ctx.shadowColor='#17365b55';ctx.shadowOffsetY=3;ctx.shadowOffsetX=2;ctx.shadowBlur=2;
        ctx.drawImage(c,0,row*n,c.width,n,0,y,h*5,h);
        ctx.shadowColor='transparent';
        if(h!==n)ctx.drawImage(c,n*2,row*n,n*3,n,h*5,y,h*3,h);
        y+=h;
      }
      return out.toDataURL().split(',')[1];
    });
    const output=resolve(directory,'preview.png');
    writeFileSync(output,Buffer.from(pixels,'base64'));
    console.log(output);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
