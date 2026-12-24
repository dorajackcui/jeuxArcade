// The physical book supplies attachment points. Each apron and balcony carries
// its own exposure sheet. The figures are redrawn from paths on twos.
import {CanvasTexture,SRGBColorSpace,DoubleSide,MeshStandardMaterial,Mesh,PlaneGeometry,LinearFilter} from 'three';
import {W,H,drawCast,recordCast,printPlate} from './ink.js';
import {section} from './panorama.js';
import {progress,travel} from './travel.js';

function extents(cast){
  let l=W,r=0,t=H,b=0;
  for(const {matrix:[xx,xy,yx,yy,dx,dy],bounds:[x0,y0,x1,y1]} of cast){
    for(const x of [x0,x1])for(const y of [y0,y1]){
      const u=xx*x+yx*y+dx,v=xy*x+yy*y+dy;
      l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v);
    }
  }
  l=Math.max(0,l-2);r=Math.min(W,r+2);t=Math.max(0,t-2);b=Math.min(H,b+2);
  return [l,t,r-l,b-t];
}
function attach(parent,cast,page,thickness,quality,index){
  const canvas=document.createElement('canvas');
  const [x,y,w,h]=extents(cast);
  const live=quality<=1;
  const ctx=canvas.getContext('2d',{alpha:true,willReadFrequently:!live});
  const map=new CanvasTexture(canvas);
  // Match the canvas's native orientation and premultiplied pixel format.
  // This lets browsers copy a GPU canvas directly, without a CPU readback
  // to flip and convert every row on every exposure.
  if(live){
    map.premultiplyAlpha=true;
    map.flipY=false;
    map.repeat.y=-1;
    map.offset.y=1;
  }else map.colorSpace=SRGBColorSpace;
  map.generateMipmaps=false;
  map.minFilter=LinearFilter;
  const mat=new MeshStandardMaterial({map,alphaTest:.28,roughness:1,side:DoubleSide});
  mat.onBeforeCompile=shader=>{
    if(live)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      diffuseColor.rgb=sRGBTransferEOTF(vec4(diffuseColor.rgb/max(.01,diffuseColor.a),1.)).rgb;
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      if(!gl_FrontFacing) diffuseColor.rgb=vec3(.82,.61,.34);
    `);
  };
  const obj=new Mesh(new PlaneGeometry(w/5,h/5),mat);
  obj.name=parent.name+' • live cast';
  obj.position.set((x+w/2-W/2)/5,(H/2-y-h/2)/5,thickness/2+.06);
  obj.receiveShadow=true;
  parent.add(obj);
  // Offset the exposure clocks, not the actor motion. The same pose never
  // needs uploading twice, and different rows no longer all change at once.
  const phase=live?((index*2)%5)/5:0;
  const full=(page===8?3.2:Math.min(2.6,1.23/.86**(page-1)))*quality;
  let frame=-1,res=0;
  function update(time,focus,refresh){
    const d=page-focus;
    const near=quality>1||d<=1.05;
    const detail=near?1:d<2.4?.66:.35;
    const rate=near?12:d<2.4?8:4;
    const f=Math.floor(time*rate+phase+.00001);
    if(!refresh&&frame===f&&res===detail)return;
    frame=f;
    if(detail!==res){
      res=detail;
      // Preserve the linework of the tiny rear chair at the end of the dolly.
      const factor=full*detail;
      canvas.width=Math.ceil(w*factor);
      canvas.height=Math.ceil(h*factor);
      ctx.lineJoin=ctx.lineCap='round';
      ctx.setTransform(canvas.width/w,0,0,canvas.height/h,-x*canvas.width/w,-y*canvas.height/h);
      map.dispose();
    }
    ctx.clearRect(x-2,y-2,w+4,h+4);
    drawCast(ctx,cast,live?Math.max(0,(f-phase)/rate):f/rate);
    map.needsUpdate=true;
  }
  return {page,cast,update};
}
export function performanceRig(quality){
  const groups=[];
  function register(parent,cast,page,thickness){
    if(cast.length)groups.push(attach(parent,cast,page,thickness,quality,groups.length));
  }
  function expose(time,focus=0,solo=-1,refresh=false){
    // Once the travelling eye has passed a desk, its continuing animation is
    // invisible. Leave the mesh in place and catch up by time on the way back.
    const eye=quality<=1&&focus>0&&solo===-1?travel(progress(focus))[0]:Infinity;
    for(const booth of groups){
      if(solo!==-1&&solo!==booth.page)continue;
      if(focus>3&&booth.page<focus-2.8)continue;
      if(eye<184-46*booth.page)continue;
      booth.update(time,Math.max(solo,focus),refresh);
    }
  }
  return {register,expose,groups};
}

// Only the visible span of the long frieze is painted. Both views call the
// very same character functions, with identical clocks and prop placement.
export function panoramaStage(canvas){
  const ctx=canvas.getContext('2d');
  const cache=new Map();
  function bay(i){
    if(!cache.has(i)){
      const cast=[],scale=1.12;
      const wall=recordCast(scale,cast,()=>printPlate(()=>section(i),scale));
      cache.set(i,{cast,wall});
    }
    return cache.get(i);
  }
  function draw(time,shift,width,height){
    const factor=Math.min(2,window.devicePixelRatio*1.24,3200/width);
    const iw=Math.round(factor*width),ih=Math.round(factor*height);
    if(canvas.width!==iw||canvas.height!==ih){
      canvas.width=iw;canvas.height=ih;
      ctx.lineJoin=ctx.lineCap='round';
    }
    const zoom=height/H;
    const start=shift/zoom,end=(shift+width)/zoom;
    const first=Math.max(1,Math.floor(start/W)+1),last=Math.min(8,Math.ceil(end/W));
    const px=canvas.height/H;
    for(let i=first;i<=last;i++){
      const {wall,cast}=bay(i);
      const left=Math.round(((i-1)*W-start)*px);
      ctx.setTransform(1,0,0,1,0,0);
      ctx.drawImage(wall,left,0,Math.ceil(W*px)+1,canvas.height);
      ctx.setTransform(px,0,0,px,left,0);
      drawCast(ctx,cast,Math.floor(time*12)/12);
    }
    for(const i of cache.keys())if(i<first-1||i>last+1)cache.delete(i);
  }
  return {draw,cache};
}
