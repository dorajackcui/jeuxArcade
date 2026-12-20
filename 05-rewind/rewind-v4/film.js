function puzzle(frame,t){
  const [root,...parts]=poses[frame];
  [originX,originY]=project(root);
  let hit=pulse(t,2.52,.093),u=smooth(2.396,2.55,t)*(1-smooth(2.79,2.96,t));
  const z=rise(t);
  deckBehind(root,u);
  if(z>.005){
    for(let n of [3,4])finTail(n,t,parts[n]);
  }
  if(t>4.58)kiteTail(root,t);
  const order=parts.map((M,n)=>{
    const ts=t-.039*sin(1.97*n);
    let phase=ts<2.334?0:ts<2.948?1:ts<3.477?2:ts<4.59?3:4;
    let depth=M[0][2];
    if(phase===3)depth+=[20,18,-100,0,0,86,-100][n]*z;
    return {M,n,depth,phase}
  }).sort((a,b)=>a.depth-b.depth);
  for(const {M,n,phase} of order){
    const P=pieces[n];
    drawFlanks(M,P,[navy,claret,claret,navy,navy][phase],phase===4?3:5);
    onPlane(M,P);[opening,deck,arrows,swimmer,kite][phase](n,P,t);end();
    if(n===2&&z>0)lightHouse(t,M)
  }
  deckFront(root,u,t,hit);
  fishLife(t,root);
  if(hit>.05)for(let k=0;k<7;k++) {
    let a=TAU*k/7+.54;
    star(360+cos(a)*(272+22*hit),480+sin(a)*(278+24*hit),hit*(7+k%3*4),milk,1.46)
  }
  if(t<2.22){
    for(let i=0;i<4;i++){
      let k=[0,2,6,5][i],q=pulse(t,.24+i*.477,.115),v=project(parts[k],...pieces[k][1]);
      if(q>.023)star(...v,9*q,cream)
    }
  }
}
window.shot=function(frame){
  if(!gl)throw Error('WebGL 2 required');
  if(frame>=298){gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return screenCanvas}
  const t=frame/30;night(t);
  if(frame<158)puzzle(frame,t);else sea(t);
  upload(0,front);
  gl.uniform2f(gl.getUniformLocation(program,'origin'),originX,originY);gl.uniform1i(gl.getUniformLocation(program,'pass'),3);
  for(let [k,v] of Object.entries(opts))gl.uniform1f(gl.getUniformLocation(program,k),v);
  gl.drawArrays(gl.TRIANGLES,0,3);
  return screenCanvas;
}
if(!window.captureMode)window.shot(121);
