const palette=['#ff562d','#ffc746','#4dadff','#ff629d','#b294ff','#26ceb1','#c5ed71'];
function drawShard(p,t){
 const {i,x,y,r,lift}=p;
 local(100*x,100*y,r*D);ctx.translate(-100*ctrs[i][0],-100*ctrs[i][1]);
 const loop=paperEdge(p);
 const plate=new Path2D('M'+loop.join('L')+'Z');
 local(sin(r*D)*(4+lift*12),cos(r*D)*(4+lift*12));
 ctx.fillStyle='#00061199';ctx.fill(plate);end();
 if(!window.study){
   local(sin(r*D)*3,cos(r*D)*3);
   ctx.fillStyle='#8f532e';ctx.fill(plate);end();
 }
 ctx.save();ctx.clip(plate);
 if(window.study){
   ctx.fillStyle=palette[i];ctx.fill(plate);
   dot(...pivotMarks[i],4.5,'#131621');
   dot(...pivotMarks[i],1.8,'#fff6c7');
 }else paintBlock(i,t,plate);
 ctx.lineWidth=window.study?4.3:3.7;ctx.strokeStyle='#080c17';ctx.stroke(plate);
 end();end()
}
const proofSheet=newSheet(W,H);
function shot(t){
 if(window.study){
   ctx=proofSheet.getContext("2d",{alpha:false});ctx.setTransform(1,0,0,1,0,0);
   rect(0,0,W,H,t>=596/60?"#000000":"#101122");
   if(t>=596/60)return proofSheet;
   ctx.lineJoin="round";ctx.lineCap="round";
 }else{
 if(t>=596/60){gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return screenCanvas}
 environment(t);
 }
 const cam=camera(t);originX=cam[0];originY=cam[1];local(...cam);
 const blocks=ctrs.map((_,i)=>pieceAt(i,t)).sort((a,b)=>a.lift-b.lift||a.i-b.i);
 if(!window.study)under(t);
 for(const p of blocks)drawShard(p,t);
 if(!window.study)over(t);
 end();
 if(window.study)return proofSheet;
 upload(0,front);
 gl.uniform2f(gl.getUniformLocation(program,'origin'),originX,originY);
 gl.uniform1i(gl.getUniformLocation(program,'pass'),3);
 for(const [k,v] of Object.entries(opts))gl.uniform1f(gl.getUniformLocation(program,k),v);
 gl.drawArrays(gl.TRIANGLES,0,3);return screenCanvas
}
