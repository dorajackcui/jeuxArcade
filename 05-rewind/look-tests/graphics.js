const screenCanvas=document.querySelector('#screen');
const gl=screenCanvas.getContext('webgl2',{preserveDrawingBuffer:true,alpha:false,antialias:false});
const patch=document.getElementById('fragment').textContent.trim();
const opts={paper:1.08,edge:.72,pigment:.95,drift:1.02};
let useSky=true,backKey='',program;
function init(){
  const vert='#version 300 es\nvoid main(){vec2 verts[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));gl_Position=vec4(verts[gl_VertexID],0.,1.);}';
  program=gl.createProgram();
  for(const [type,code] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,patch]]){
    let s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s)
  }
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
  for(let i=0;i<3;i++){
    gl.activeTexture(gl.TEXTURE0+i);const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,i==2?gl.REPEAT:gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program,['art','sky','grain'][i]),i);
    if(i===2){let r=seed(193),data=new Uint8Array(512*512*4);for(let j=0;j<data.length;j++)data[j]=256*r();
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
    }else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,front.width,front.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  }
}
function upload(layer,image){gl.activeTexture(gl.TEXTURE0+layer);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,image)}
if(gl)init();
window.shot=function(id,pass,t){
  const key=id+'|'+useSky;
  if(backKey!==key){
    deepSky(id,useSky);if(gl)upload(1,back);backKey=key;
  }
  sheet(front,true);shades=pass>=1;
  if(useSky)accents(id,t);
  [fish,umbrella,jelly][id](t);
  if(gl){
    upload(0,front);
    gl.uniform2f(gl.getUniformLocation(program,'origin'),originX,originY);gl.uniform1i(gl.getUniformLocation(program,'pass'),pass);
    for(let [k,v] of Object.entries(opts))gl.uniform1f(gl.getUniformLocation(program,k),v);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }else{
    const fallback=screenCanvas.getContext('2d');fallback.drawImage(back,0,0,W,H);fallback.drawImage(front,0,0,W,H);
  }
  return screenCanvas
}
