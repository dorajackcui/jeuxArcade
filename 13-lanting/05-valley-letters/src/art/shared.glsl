// Pigments live in display space, as in 岚汀 and 米伦.
varying vec2 uv0;
uniform float sun, clock, flow, wind, storm, mist, morning;
uniform float lens, focus, logRange;
uniform vec2 texel, extent, range;
uniform mat3 frameAxes;
uniform vec3 eye, sunDir;
uniform sampler2D depth;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float halftone(vec2 p){
  vec2 a=mod(floor(p),2.);
  return mod(a.x+a.y,2.)*.5+a.y*.25;
}
float fn(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float clouds(vec2 p){
  return fn(p)*.544+fn(p*2.1+4.)*.263+fn(p*4.3+5.)*.129+fn(p*8.71+6.)*.064;
}
float unpackDepth(float v){
  return lens>0.?exp2(v*logRange)-1.:mix(range.x,range.y,v);
}
float depthAt(vec2 uv){return unpackDepth(texture2D(depth,uv).r);}
vec3 direction(vec2 uv){
  vec2 view=extent*(uv*2.-1.);
  return frameAxes*vec3(lens>0.?view:vec2(0.),-1.);
}
vec3 offsetAt(vec2 uv,float d){
  return frameAxes*vec3(extent*(uv*2.-1.)*(lens>0.?d:1.),-d);
}
