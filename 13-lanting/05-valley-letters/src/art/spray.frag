varying vec4 water;
varying vec3 offset;
uniform float fallWeight;
void main(){
  vec2 uv=gl_FragCoord.xy*texel;
  float z=-dot(frameAxes[2],offset);
  float soft=smoothstep(-.06,2.37,depthAt(uv)-z);
  if(soft<.003)discard;
  float seed=floor(water.w);
  float spray=step(30.,mod(seed,70.));
  float mainFall=step(70.,seed);
  float t=water.z;
  float seconds=water.y;
  float x=water.x;
  float a=clock*flow;
  // Time-of-flight coordinates stretch towards the base. A sheet of
  // falling water thins, frays, meets the wet rock and turns into spray.
  float q=fn(vec2(x*1.17+seed,(seconds-a*.813)*1.27+seed));
  float x0=x+.385*(q-.5);
  float radial=abs(x0);
  float middle=1.-smoothstep(.12,.94,radial);
  float mass=fn(vec2(x0*4.24+seed,(seconds-a)*3.43+seed));
  float strands=fn(vec2(x0*24.93+seed,(seconds-a*.937)*6.7)+mass*.89);
  float wisp=fn(vec2(x0*34.33+seed,(seconds-a*.973)*2.4)+.64*q);
  float foam=.44*mass+.29*strands+.216*wisp+.24*q;
  float diffuse=1.-smoothstep(.046,.97,abs(x));
  float silver=mix(.683,.941,foam);
  float alpha=middle*smoothstep(.21,.814,foam+.16*(1.-t));
  float breakUp=smoothstep(.387,.683,foam+.13*(q-.5));
  alpha*=(.69-.35*t)*(.36+.757*breakUp);
  if(spray>.5){
    float fog=clouds(vec2(3.76*x0+.34*a,.153*seconds-.11*a)+2.46*mass);
    float lift=smoothstep(.072,.86,t);
    alpha=diffuse*lift*(.14+.71*fog+.093*foam-.18);
    alpha*=.87;
    silver=.823+.11*mass;
  }
  float end=smoothstep(.872,1.012,t);
  alpha*=mix(1.,.713,end)*soft;
  vec3 p=eye+offset;
  float d=lens>0.?length(offset):max(0.,z-focus*.95);
  float day=daylight();
  float light=(1.-day)*mainFall;
  vec3 white=mix(vec3(.291,.392,.499),vec3(.954,.985,1.),day);
  white=mix(white,vec3(1.,.798,.482),light*.825);
  vec3 ink=white*silver*(1.+.058*strands);
  vec3 c=air(ink,p,normalize(offset),d);
  alpha*=(1.-smoothstep(1900.,6850.,d)*.82);
  gl_FragColor=vec4(c,min(.989,alpha*fallWeight));
}
