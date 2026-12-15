// Bake the three stages of the round key (inflated, depressed, held) with
// the same two panes, stippled terminator and coloured rim as the game.
const {chromium} = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const {writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await b.newPage();
    const result=await page.evaluate(()=>{
      const canvas=document.createElement('canvas');
      const W=176, H=176, cvs=canvas.getContext('2d');
      canvas.width=W*3;
      canvas.height=H;
      const {min,max,abs,sqrt,exp,pow}=Math;
      const clamp=x=>min(1,max(0,x));
      const smooth=(a,b,x)=>{const s=clamp((x-a)/(b-a));return s*s*(3-2*s)};
      const mix=(a,b,p)=>a.map((x,j)=>x*(1-p)+b[j]*p);
      let seed=31224;
      const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5);
      for (let mode=0;mode<3;mode++) {
        const data=cvs.createImageData(W,H);
        const aspect=1;
        const [shade,mid,lit]=[[153,102,106],[253,215,174],[255,248,223]];
        for(let i=0;i<W*H;i++){
          const x=((i%W+.5)*2/W-1)*aspect, y=((i/W|0)+.5)*2/H-1;
          const a=max(0,abs(x)-aspect+1)*Math.sign(x);
          const d=a*a+y*y, r=sqrt(d);
          if(r>1) continue;
          const z=sqrt(1-d), n=rnd();
          const invert=mode===0 ? 1 : mode===1 ? 1-3*exp(-d*2.5) : -1;
          const l=(z*.72-invert*(a*.45+y*.56)) + .06*x/-aspect;
          const band=.64*smooth(-.4,.82,l)+.36*smooth(.06,.11,l+.14*n);
          const c=mix(mix(shade,mid,smooth(-.55,.13,l)),lit,band);
          const v=mode===0?1:-1;
          const p=x+aspect-.60, q=y*v+.62;
          const u=.81*p-.58*q, w=.58*p+.81*q;
          const pane=smooth(.8,1.1,u*u/.048+w*w/.012);
          const spot=exp(-180*((p-.29)**2+(q+.123)**2));
          const glow=exp(-13*(p*p+q*q));
          const edge=smooth(.86,.98,r)*(.8-.4*y*v);
          const sheen=(1-pane)*.86+glow*.37+spot+edge*.6;
          const caustic=exp(-240*(r-.87)**2)*smooth(.35,.78,y*v);
          const base=mix(c,[255,255,248],clamp(sheen));
          const rgb=mix(base,[255,221,189],caustic*.61);
          for(let k=0;k<3;k++) data.data[i*4+k]=rgb[k]+3.6*n;
          data.data[i*4+3]=255*clamp((1-r)*H*.55);
        }
        cvs.putImageData(data,W*mode,0);
      }
      return canvas.toDataURL('image/webp',.95).split(',')[1];
    });
    writeFileSync(resolve(__dirname,'../art/keys.webp'), Buffer.from(result,'base64'));
  } finally {await b.close()}
})();
