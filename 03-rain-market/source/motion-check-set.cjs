// Usage: node source/motion-check-set.cjs
// Compare decoded pixels, including the cropped originals and the pauses
// between panel movements. Also verify infinite loops and 50 ms per frame.
const {plates}=require('./motion-shots.cjs');
const path=require('node:path'),fs=require('node:fs');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'../motion-set');
function decode(file,w,h){
  const src=path.join(root,file),gif=fs.readFileSync(src);
  assert.ok(gif.subarray(0,6).toString()==='GIF89a',file);
  assert.equal(gif.readUInt16LE(6),w);assert.equal(gif.readUInt16LE(8),h);
  const ext=gif.indexOf('NETSCAPE2.0');
  assert.ok(ext>0&&gif.readUInt16LE(ext+13)===0,file+' does not loop');
  let pos=13+((gif[10]&128)?3*(2<<(gif[10]&7)):0),frames=0;
  while(pos<gif.length){
    const tag=gif[pos++];
    if(tag===59)break;
    if(tag===33){
      if(gif[pos++]===249){
        assert.equal(gif.readUInt16LE(pos+2),5,file+' frame delay');frames++;
      }
    }else if(tag===44){
      const pack=gif[pos+8];pos+=9;
      if(pack&128)pos+=3*(2<<(pack&7));
      pos++;
    }else throw Error(file+' invalid record '+tag);
    while(gif[pos])pos+=1+gif[pos];pos++;
  }
  const raw=spawnSync('ffmpeg',['-nostdin','-v','error','-xerror','-threads','1','-i',src,'-fps_mode','passthrough','-pix_fmt','gray','-f','rawvideo','pipe:1'],{maxBuffer:110*1024*1024});
  if(raw.error)throw raw.error;
  assert.equal(raw.status,0,file+' '+raw.stderr.toString());
  assert.equal(raw.stdout.length,w*h*frames,file+' decoded frames');
  return {data:raw.stdout,frames};
}
const n=420*336;
let motions=0,total=0,minimum=Infinity,maximum=0;
for(const group of plates){
  if(process.argv.length>2&&!process.argv.includes(group.no))continue;
  const quad=decode(group.file,866,698);
  assert.equal(quad.frames,134);total+=quad.frames;
  const singles=group.shots.map(a=>decode(a.file,420,336));
  const delays=singles.map((r,j)=>Math.min(134-r.frames,[0,26,53,80][j]));
  if(group.no!=='01')for(let i=2;i>0;i--)delays[i]=Math.min(delays[i],delays[i+1]-13);
  for(let j=0;j<4;j++){
    const {data,frames}=singles[j],{key,id,file}=group.shots[j];
    const x=9+(j%2)*428,y=9+Math.floor(j/2)*344;
    let most=0,seam=0,edges=0;
    for(let f=0;f<frames;f++){
      let diff=0,edge=0;
      for(let k=0;k<n;k++)if(Math.abs(data[k]-data[k+f*n])>36){
        diff++;if(k<420||k>=n-420||k%420===0||k%420===419)edge++;
      }
      most=Math.max(most,diff);edges=Math.max(edges,edge);
      if(f===frames-1)seam=diff;
    }
    assert.ok(most>50,file+' has no motion');
    if(seam>50||edges>5)console.log(key,id,'max',most,'edge',edges,'seam',seam);
    for(let f=0;f<quad.frames;f++){
      const s=n*Math.max(0,Math.min(frames-1,f-delays[j]));
      const q=f*866*698+y*866+x;
      for(let row=0;row<336;row++){
        const a=s+row*420,b=q+row*866;
        if(quad.data.compare(data,a,a+420,b,b+420)!==0)throw Error(file+' differs from its grid at '+f+' row '+row);
      }
    }
    total+=frames;motions++;minimum=Math.min(minimum,frames);maximum=Math.max(maximum,frames);
  }
}
console.log({motions,grids:motions/4,decodedFrames:total,shortestSeconds:minimum/20,longestSeconds:maximum/20});
