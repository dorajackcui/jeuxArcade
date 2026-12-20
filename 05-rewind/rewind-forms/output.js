function drawFrame(n,quiet=false){
  if(!gl)throw Error('WebGL 2 required');
  const times=[1.30,2.70,3.30,4.50,4.90,5.63,6.2,7.58,8.43,9.3];
  const t=times[n-1];
  originX=360;originY=453;
  if(quiet){
    deepSky(0,false);upload(1,back);backKey='';sheet(front,true)
  }else night(t);
  ctx.save();
  switch(n){
    case 1:scatter();break;
    case 2:player();break;
    case 3:harps();break;
    case 4:bellows();break;
    case 5:moth();break;
    case 6:bloom(false);break;
    case 7:bloom(true);break;
    case 8:case 9:case 10:medusa(n-8);break;
    default: throw Error('frame index must be 1–10')
  }
  ctx.restore();
  upload(0,front);
  gl.uniform2f(gl.getUniformLocation(program,'origin'),originX,originY);
  gl.uniform1i(gl.getUniformLocation(program,'pass'),3);
  for(let [k,v] of Object.entries(opts))gl.uniform1f(gl.getUniformLocation(program,k),v);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(gl.isContextLost())throw Error('WebGL context lost');
  return screenCanvas;
}
