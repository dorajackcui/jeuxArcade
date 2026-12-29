import * as T from 'three';
import {passVS} from '../art/shaders.js';
import {clamp} from '../core/math.js';

// Read just the pixel the player pointed at. The logarithmic z and the
// material id belong to the last rendered frame, including moving trains,
// wind-tossed foliage and scenery made by instancing or batching.
export function reader(ctx,screen,quad,screenCamera){
  const {renderer,uniforms:u}=ctx;
  const buffer=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const uv=new T.Vector2(),rgba=new Uint8Array(4);
  const pick=new T.ShaderMaterial({
    vertexShader:passVS,depthTest:false,depthWrite:false,
    uniforms:{albedo:u.albedo,depth:u.depth,where:{value:uv}},
    fragmentShader:`
    uniform sampler2D depth,albedo;
    uniform vec2 where;
    void main(){
      float z=floor(texture2D(depth,where).r*16777215.+.5);
      vec3 data=mod(floor(z/vec3(1.,256.,65536.)),256.);
      gl_FragColor=vec4(data/255.,texture2D(albedo,where).a);
    }`
  });
  return function read(clientX,clientY){
    const canvas=renderer.domElement,bounds=canvas.getBoundingClientRect();
    const {width:w,height:h}=canvas;
    if(!w||!h||!bounds.width||!bounds.height)return null;
    const i=clamp(Math.floor((clientX-bounds.left)*w/bounds.width),0,w-1);
    const j=clamp(Math.floor((clientY-bounds.top)*h/bounds.height),0,h-1);
    uv.set((i+.5)/w,1-(j+.5)/h);
    const prev=quad.material;
    try{
      quad.material=pick;
      renderer.setRenderTarget(buffer);
      renderer.render(screen,screenCamera);
      renderer.readRenderTargetPixels(buffer,0,0,1,1,rgba);
    }finally{
      renderer.setRenderTarget(null);
      quad.material=prev;
    }
    const a=(rgba[0]+256*rgba[1]+65536*rgba[2])/16777215;
    if(a>=.9999999||a<=0)return null;
    const l=u.lens.value>0,r=u.range.value;
    const d=l?2**(a*u.logRange.value)-1:r.x+a*(r.y-r.x);
    const {x,y}=u.extent.value;
    const point=new T.Vector3(x*(uv.x*2-1)*(l?d:1),y*(uv.y*2-1)*(l?d:1),-d);
    point.applyMatrix3(u.frameAxes.value).add(u.eye.value);
    return {point,fx:rgba[3],depth:d};
  };
}
