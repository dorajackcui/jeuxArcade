import baseVertex from './mesh.vert';
import wipers from './wipers.glsl';
const meshVS=wipers+baseVertex;
import meshBase from './mesh.frag';
import water from './water.glsl';
const meshFS=water+meshBase;
import common from './shared.glsl';
import sky from './sky.glsl';
import relief from './relief.glsl';
import weather from './weather.glsl';
import light from './light.glsl';
import lens from './lens.glsl';
export {meshVS,meshFS};
export const lightFS=common+sky+'uniform float foliageValue;\n'+relief+weather+light;
export const lensFS=common+lens;
export const passVS='varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}';
export const bloomFS=`
varying vec2 uv0;
uniform sampler2D picture;
uniform vec2 texel;
void main(){
  vec3 accum=vec3(0.);
  for(int i=0;i<4;i++)for(int j=0;j<4;j++){
    vec3 c=texture2D(picture,uv0+(vec2(float(i),float(j))-1.5)*texel).rgb;
    accum+=c*smoothstep(.58,.92,c.r*.51+c.g*.49)*.0625;
  }
  gl_FragColor=vec4(accum,1.);
}`;
