// A shallow pocket above a print on the desk. The desk supplies its own
// diffuse colour; only occlusion and reflections belong in the texture.
const {chromium} = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const {writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await b.newPage();
    const result=await page.evaluate(()=>{
      const canvas=document.createElement('canvas');
      const W=192, g=canvas.getContext('2d');
      canvas.width=W*3;
      canvas.height=W*2;
      const {min,max,sqrt,exp}=Math;
      const clamp=x=>min(1,max(0,x));
      const smooth=(a,b,x)=>{const s=clamp((x-a)/(b-a));return s*s*(3-2*s)};
      let seed=31224;
      const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5);
      for (const night of [0,1]) for(let mode=0;mode<3;mode++){
        const data=g.createImageData(W,W);
        const key=night?[181,205,255]:[255,223,175];
        const shade=night?[23,19,88]:[162,28,68];
        const hot=night?[218,251,255]:[255,250,228];
        for(let i=0;i<W*W;i++){
          const x=(i%W+.5)*2/W-1, y=((i/W|0)+.5)*2/W-1;
          const r=sqrt(x*x+y*y);
          if (r>=1) continue;
          const n=rnd(), z=sqrt(1-r*r);
          const axis=(.52*x+.84*y)*(mode===0?1:-1);
          const l=.42*z-axis;
          const light=.25*smooth(-.44,.9,l)+.75*smooth(.03,.17,l+n*.106);
          const edge=smooth(.81,.979,r);
          const rim=smooth(.92,.976,r);
          const fold=mode===1?exp(-52*(r-.72)**2):0;
          const lip=exp(-630*(r-.84)**2)*smooth(.36,.86,axis);
          const p=x*(mode===0?1:-1)+.52, q=y*(mode===0?1:-1)+.63;
          const u=.8*p-.60*q, v=.60*p+.8*q;
          const fleck=1-smooth(.68,1.35,u*u/.036+v*v/.0028+n*.082);
          const point=exp(-490*((p-.261)**2+(q+.127)**2));
          const low=(night?.19:.075)+edge*.12+fold*.3+(1-light)*(.13+.25*edge);
          const hi=(night?.023:.083)+light*.15+lip*.27+rim*light*.51;
          const spot=.65*fleck+.48*point;
          const opacity=clamp(low+hi+spot);
          for (let j=0;j<3;j++) {
            data.data[4*i+j]=(shade[j]*low+key[j]*hi+hot[j]*spot)/(low+hi+spot)+n*8;
          }
          data.data[4*i+3]=255*opacity*clamp((1-r)*W*.5);
        }
        g.putImageData(data,W*mode,W*night);
      }
      return canvas.toDataURL('image/webp',.96).split(',')[1];
    });
    writeFileSync(resolve(__dirname,'../art/keys.webp'), Buffer.from(result,'base64'));
  } finally {await b.close()}
})();
