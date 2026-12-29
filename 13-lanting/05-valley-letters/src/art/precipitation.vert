// World-space ribbons. A moving train looks through a fixed volume.
// Only particles near the far boundary recycle, out of view in the mist.
attribute vec4 seed;
uniform float clock,wind,rain,snow;
uniform vec3 dropOrigin,eye,fallVector;
uniform float dropRadius,dropKind,focus,lens;
uniform vec2 texel,extent;
uniform mat4 roofVP;
uniform sampler2D roofMap;
varying vec2 ribbon;
varying float rangeAlong,strength;
void main(){
  bool flake=dropKind>.5;
  float velocity=flake?.82+.634*seed.w:11.7+5.28*seed.w;
  float k=clock*velocity;
  vec3 velocityVector=fallVector;
  vec3 offset=k*velocityVector;
  if(flake){
    vec2 phase=clock*vec2(1.117,1.644)+seed.wx*95.518;
    offset.xz+=.334*vec2(sin(phase.x),cos(phase.y))+.211*wind*clock*vec2(1.,-.541);
  }
  float width=dropRadius*2.;
  vec3 pos=mod(seed.xyz*width+offset-dropOrigin+dropRadius,width)-dropRadius;
  vec3 p=pos+dropOrigin;
  vec3 vp=mat3(viewMatrix)*(p-eye);
  rangeAlong=-vp.z;
  float d=length(pos);
  float nearField=lens>0.?rangeAlong:focus;
  float density=flake?snow:rain;
  float fraction=fract(seed.z*81.381+seed.x*114.321);
  float weight=smoothstep(fraction-.384,fraction+.089,density);
  float fade=(1.-smoothstep(.636,.989,d/dropRadius))*smoothstep(.212,1.063,nearField);
  if(fade*weight<.004||rangeAlong<=.121){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  // Test against the actual roofs, including the moving train, cable
  // car, church eaves and the restaurant umbrellas.
  vec3 covered=(roofVP*vec4(p,1.)).xyz*.5+.5;
  if(texture2D(roofMap,covered.xy).r<covered.z-.000046){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  float metresPerPixel=extent.y*texel.y*2.*(lens>0.?rangeAlong:1.);
  float nearSize=flake?.0091+.013*seed.w:.0021+.002*seed.w;
  float halfWidth=clamp(nearSize/metresPerPixel,flake?.712:.565,flake?2.4:1.04);
  float tail=flake?halfWidth:clamp(velocity*.0095/metresPerPixel,1.883,17.);
  vec2 down=(mat3(viewMatrix)*velocityVector).xy;
  float projected=length(down);
  if(!flake&&projected>.001)down/=projected;
  else down=vec2(0.,-1.);
  vec2 across=vec2(down.y,-down.x);
  vp.xy+=metresPerPixel*(across*position.x*halfWidth+down*position.y*tail*(flake?1.:max(.29,projected)));
  ribbon=position.xy;
  float coverage=clamp(sqrt(nearSize/metresPerPixel),.266,1.);
  strength=fade*weight*coverage*(.563+.494*seed.x);
  gl_Position=projectionMatrix*vec4(vp,1.);
}
