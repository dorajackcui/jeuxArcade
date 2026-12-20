// All clocks are in seconds. The locked centre section keeps the identical
// geometry, camera and paper treatment from the three-shot test.
function shot(t) {
  if(!gl)throw Error('WebGL 2 required');
  if(t>=596/60){
    gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return screenCanvas;
  }
  if(t>=4.80 && t<6.25)return drawAt(t);
  night(t);
  if(t<4.80)assemble(t);else tide(t);
  upload(0,front);
  gl.uniform2f(gl.getUniformLocation(program,'origin'),originX,originY);
  gl.uniform1i(gl.getUniformLocation(program,'pass'),3);
  for(const [k,v] of Object.entries(opts))gl.uniform1f(gl.getUniformLocation(program,k),v);
  gl.drawArrays(gl.TRIANGLES,0,3);
  return screenCanvas;
}
