// Same capture function in the studio and in headless Chromium.
function capture(g, shot, values) {
  if (!g) throw Error('场景初始化失败。请检查浏览器的 WebGL 2 支持。');
  const canvas=g.renderer.domElement;
  const [width,height]=shot.size;
  const win=canvas.ownerDocument.defaultView;
  const density=width/win.innerWidth/Math.min(.66,790/Math.max(win.innerWidth,win.innerHeight));
  for (const key of Object.keys(values)) {
    if (!Object.hasOwn(g.cfg,key)) throw Error('场景没有实现参数 '+key);
  }
  Object.assign(g.cameraState,shot.camera);
  Object.assign(g.cfg,values,{density});
  g.stageProof?.(shot);
  if(canvas.width!==width || canvas.height!==height) {
    if(g.setFrameSize) g.setFrameSize(width,height);
    else g.resize();
  }
  if(canvas.width!==width || canvas.height!==height) throw Error('像素尺寸不符');
  g.draw(shot.time);
  const gl=g.renderer.getContext();
  if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR) throw Error('WebGL 绘制失败');
  return {url:canvas.toDataURL('image/png'),
    frame:!!g.stageProof,
    triangles:g.stageProof?g.stats.triangles:[g.base,g.grove].reduce((sum,m)=>sum+m.geometry.drawRange.count/3,0)};
}
