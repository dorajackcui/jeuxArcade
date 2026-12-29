uniform float dropKind;
varying vec2 ribbon;
varying float rangeAlong,strength;
void main(){
  vec2 screen=gl_FragCoord.xy*texel;
  float surface=depthAt(screen);
  if(surface<=rangeAlong+.014)discard;
  float light=smoothstep(.023,.627,sun);
  float alpha;
  vec3 glow;
  if(dropKind>.5){
    alpha=(1.-smoothstep(.338,1.004,length(ribbon)))*.91;
    glow=mix(vec3(.712,.74,.827),vec3(1.,.981,.918),light);
  }else{
    float head=smoothstep(-1.,.891,ribbon.y);
    alpha=(1.-smoothstep(.2,1.,abs(ribbon.x)))*(.236+.606*head);
    glow=mix(vec3(.543,.636,.756),vec3(.753,.822,.875),light);
  }
  gl_FragColor=vec4(glow,alpha*strength);
}
