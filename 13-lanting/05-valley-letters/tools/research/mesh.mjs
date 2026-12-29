import Martini from '@mapbox/martini';
import Delatin from 'delatin';
import {readFileSync,writeFileSync} from 'node:fs';
const clock=()=>performance.now();
const rtin=new Martini(129), w=129;
const N=w*w;
const round=v=>Math.round(v*1000)/1000;
function check(data,verts,idx){
  const err=new Float32Array(N).fill(-1);
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i]*2,b=idx[i+1]*2,c=idx[i+2]*2;
    const ax=verts[a],ay=verts[a+1],bx=verts[b],by=verts[b+1],cx=verts[c],cy=verts[c+1];
    const low=Math.min(ax,bx,cx),up=Math.max(ax,bx,cx),y0=Math.min(ay,by,cy),y1=Math.max(ay,by,cy);
    const ah=data[ay*w+ax],bh=data[by*w+bx],ch=data[cy*w+cx];
    const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
    for(let j=y0;j<=y1;j++)for(let k=low;k<=up;k++){
      const r=((by-cy)*(k-cx)+(cx-bx)*(j-cy))/det;
      const s=((cy-ay)*(k-cx)+(ax-cx)*(j-cy))/det;
      if(r<-.00001||s<-.00001||r+s>1.00001) continue;
      err[j*w+k]=Math.abs(ah*r+bh*s+(1-r-s)*ch-data[j*w+k]);
    }
  }
  err.sort();
  if(err[0]<0)throw Error('hole');
  return {p95:round(err[Math.floor(N*.95)]),max:round(err[N-1]),avg:round(err.reduce((p,q)=>p+q,0)/N)};
}
const out=[];
for(const name of ['station','village','falls','pasture','forest','track']){
  const bytes=readFileSync(name+'.f32');
  const data=new Float32Array(bytes.buffer,bytes.byteOffset,N);
  const tile=rtin.createTile(data);
  for(const tol of [2,.55,.15,.04])for(const mode of ['delatin','martini']){
    let v,i;
    const runs=[];
    for(let j=0;j<4;j++){
      const st=clock();
      if(mode==='martini') ({vertices:v,triangles:i}=tile.getMesh(tol));
      else {let tin=new Delatin(data,w,w);tin.run(tol);({coords:v,triangles:i}=tin)}
      runs.push(clock()-st);
    }
    const time=round(Math.min(...runs));
    out.push({name,mode,tol,tris:i.length/3,ms:time,...check(data,v,i)});
  }
}
console.table(out.filter(o=>['falls','station','track'].includes(o.name)));
writeFileSync('methods.json',JSON.stringify(out,null,2))
