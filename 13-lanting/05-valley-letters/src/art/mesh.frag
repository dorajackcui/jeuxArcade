varying vec3 relativePos,paint;
varying float fx;
uniform float logRange,lens;
#ifdef GROUND
varying vec3 hillside;
#endif
layout(location = 1) out highp vec4 basis;
void main(){
  vec3 norm=normalize(cross(dFdx(relativePos),dFdy(relativePos)));
  #ifdef GROUND
    norm=normalize(mix(norm,normalize(hillside),.38));
  #else
    if(fx==4.&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)>.5)discard;
  #endif
  // A log-depth buffer spans a nearby cat's whiskers to 20 km ridges.
  gl_FragDepth=lens>0.?log2(1.+1./gl_FragCoord.w)/logRange:gl_FragCoord.z;
  vec3 dye=paint;
  #ifndef GROUND
    if(abs(fx-5.)<.01)dye=stream(paint);
  #endif
  gl_FragColor=vec4(dye,fx/255.);
  basis=vec4(.5+.5*norm,1.);
}
