// Offline renderer for the game. Run with Node and playwright available.
// Source textures stay outside the playable bundle.
const {chromium}=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const {pathToFileURL}=require('node:url');
const museum=process.argv.includes('--museum');
const underground=process.argv.includes('--passage');
require(underground?'../passage-survey.js':'../survey.js');
const {W,H,column}=Survey, s=2;
const crc=Uint32Array.from({length:256},(_,i)=>{
  let v=i;for(let j=0;j<8;j++) v=v&1?(v>>>1)^0xedb88320:v>>>1;return v;
});
function chunk(name,data){
  const out=Buffer.alloc(data.length+12);
  out.writeUInt32BE(data.length);
  out.write(name,4);data.copy(out,8);
  let v=0xffffffff;for(let i=4;i<out.length-4;i++)v=crc[(v^out[i])&255]^(v>>>8);
  out.writeUInt32BE((~v)>>>0,out.length-4);return out;
}
function plate(gray) {
  const projection=museum?require("./align-floor.cjs").register(gray,W,H):column;
  const w=W*s,h=H*s,stride=Math.ceil(w/8)+1;
  const body=Buffer.alloc(stride*h);
  // A regular ink screen on half-pixel registration. Keep the light line work
  // around the eyes and faces when the paper is enlarged.
  const screen=[0,10,2,8, 12,5,14,7, 3,9,1,11, 15,6,13,4];
  let blacks=0;
  for(let x=0;x<w;x++) {
    const u=(x+.5)/s-.5,col=Math.max(0,Math.min(W-2,Math.floor(u)));
    const dx=Math.max(0,Math.min(1,u-col)), project=projection(u);
    let j=0,m=project(.5),n=project(1.5);
    for(let y=0;y<h;y++){
      const v=(y+.5)/s;
      while(v>n && j<H-2) {j++;m=n;n=project(j+1.5);}
      const dy=Math.min(1,Math.max(0,(v-m)/(n-m)));
      const p=j*W+col,q=p+W;
      const base=gray[p]*(1-dx)+gray[p+1]*dx;
      const val=base*(1-dy)+(gray[q]*(1-dx)+gray[q+1]*dx)*dy;
      const threshold=124+(screen[(x%4)+4*(y%4)]-7.5)*12.9;
      if(val>threshold)body[y*stride+1+(x>>3)]|=128>>(x&7);
      else blacks++;
    }
  }
  const header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=1;
  console.log('1-bit',w,h,'ink',Math.round(1000*blacks/(w*h))/10);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
    chunk('IDAT',zlib.deflateSync(body,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});
  try{
    const page=await b.newPage();
    await page.goto(pathToFileURL(path.join(__dirname,museum?'museum-original.png':underground?'passage-original.png':'after-rain.png')).href);
    const encoded=await page.evaluate(async ([w,h])=>{
      const img=document.querySelector('img');await img.decode();
      if(Math.abs(img.naturalWidth/img.naturalHeight-w/h)>.04)throw Error('Unregistered texture');
      const a=document.createElement('canvas');a.width=w;a.height=h;
      const c=a.getContext('2d');c.drawImage(img,0,0,w,h);
      const src=c.getImageData(0,0,w,h).data;
      const gray=Uint8Array.from({length:w*h},(_,i)=>src[4*i+1]);
      let out='';for(let i=0;i<gray.length;i+=8192)out+=String.fromCharCode(...gray.subarray(i,i+8192));
      return btoa(out);
    },[W,H]);
    fs.writeFileSync(path.join(__dirname,museum?'../art/museum.png':underground?'../art/passage.png':'../art/market.png'),plate(Buffer.from(encoded,'base64')));
  }finally{await b.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
