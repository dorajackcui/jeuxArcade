// Check main paper contours before adding decorative print and trailing ribbons.
'use strict';
const fs = require('node:fs');
const {chromium} = require('playwright');
process.chdir(__dirname);
async function check() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    headless: true,
    args: ['--no-sandbox','--disable-dev-shm-usage']
  });
  try {
    const page = await browser.newPage({offline:true});
    const src = ['art.js','geometry.js'].map(file=>fs.readFileSync(file,'utf8')).join('\n');
    await page.setContent('<script>'+src+'</script>');
    const report = await page.evaluate(()=>{
      let margin=Infinity, minArea=Infinity;
      const side=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
      for(let n=0;n<600;n++){
        const t=n/60, [x,y,r,z]=camera(t);
        for(let i=0;i<ctrs.length;i++){
          const p=pieceAt(i,t), offset=ctrs[i].map(v=>-100*v);
          const pts=paperEdge(p).map(v=>{
            const world=transform([100*p.x,100*p.y,p.r],add(v,offset));
            return transform([x,y,r/D],world.map(u=>u*z));
          });
          const N=pts.length;
          let twiceArea=0;
          for(let j=0;j<N;j++){
            const a=pts[j],b=pts[(j+1)%N];
            margin=Math.min(margin,a[0],W-a[0],a[1],H-a[1]);
            twiceArea+=cross(a,b);
            for(let k=j+2;k<N;k++){
              if(!j&&k===N-1) continue;
              const c=pts[k],d=pts[(k+1)%N];
              if(side(a,b,c)*side(a,b,d)<0 && side(c,d,a)*side(c,d,b)<0)
                throw Error('Self-intersection on piece '+i+' at frame '+n);
            }
          }
          minArea=Math.min(minArea,twiceArea/2);
        }
      }
      if(!(margin>=0 && minArea>0)) throw Error('Clipped or inverted contour');
      return {pieces:ctrs.length,frames:600,margin,minArea};
    });
    console.log(report);
  } finally {
    await browser.close();
  }
}
check().catch(error=>{console.error(error);process.exitCode=1});
