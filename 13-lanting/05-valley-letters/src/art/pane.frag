varying vec3 p;
varying vec3 windowPoint;
uniform float wet;
// Beads live on the moving glass in its own coordinates. A few slide
// down the window, leaving quiet stretches to look through.
vec2 bead(vec2 uv,float age,float skip){
  vec2 id=floor(uv);
  float chance=hash(id+3.89);
  if(chance<skip)return vec2(0.);
  float speed=hash(id+14.3);
  float fall=fract(age*(.18+.106*speed)+chance*15.31);
  float interval=smoothstep(.19,.49,fall)*(1.-smoothstep(.92,1.,fall));
  float scale=(.45+.66*speed)*interval;
  vec2 pos=vec2(.24+.528*hash(id+4.),.69-.487*smoothstep(.612,1.,fall));
  vec2 q=fract(uv)-pos;
  float lengthen=1.-.45*smoothstep(.67,.86,fall);
  float d=length(q*vec2(1.,.611*lengthen));
  float a=(1.-smoothstep(.047,.131,d/max(.01,scale)));
  float spec=1.-smoothstep(.001,.085,length(q+vec2(.017,.048)*scale));
  return vec2(a,spec*a);
}
// Windows are real openings. Draw the tint after the opaque pass, so the
// roof, the seat backs, and the mountain behind them keep their own depth.
void main(){
  vec2 uv=gl_FragCoord.xy*texel;
  float d=-dot(frameAxes[2],p);
  float edge=depthAt(uv)-d;
  if(edge<-.001)discard;
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  vec3 dir=lens==0.?-frameAxes[2]:normalize(p);
  vec3 r=reflect(dir,n);
  float inner=lens==0.?0.:1.-smoothstep(2.4,5.63,length(p));
  float day=daylight();
  float fresnel=pow(1.-abs(dot(dir,n)),3.);
  float ridge=fn(r.xz*9.+r.y*4.)*.37+.015;
  float band=smoothstep(ridge-.02,ridge+.01,r.y);
  vec3 lower=mix(vec3(.083,.097,.157),vec3(.11,.213,.257),day);
  vec3 upper=mix(vec3(.147,.199,.29),vec3(.42,.614,.754),day);
  float vapour=fn(r.xz*10.5-r.y*3.+clock*.0021);
  vec3 reflectance=mix(lower,upper,band*(.617+.381*vapour));
  float glint=pow(max(0.,dot(sunDir,r)),133.)*(1.-storm);
  reflectance+=vec3(1.,.853,.612)*glint*1.16*day;
  float evening=1.-smoothstep(.24,.64,sun);
  vec3 colour=mix(reflectance,vec3(.956,.668,.342),evening*.36);
  float away=lens>0.?length(p):max(0.,d-focus);
  colour=mix(colour,vec3(.48,.569,.6)*day,.66*smoothstep(125.,1325.,away));
  float opacity=(.54+.337*fresnel+.216*glint-.15*evening)*(1.-inner*.901);
  float water=max(rain,.52*wet);
  if(water>.03&&away<11.&&lens>0.){
    vec2 local=vec2(windowPoint.x+windowPoint.z,windowPoint.y);
    vec2 large=bead(local*vec2(13.82,8.884),clock,.782);
    vec2 fine=bead(local*vec2(36.532,24.26)+5.7,clock*.456,.616);
    vec2 drops=(large+fine*.73)*water*(1.-smoothstep(1.2,8.503,away));
    if(windowPoint.z>13.81&&abs(windowPoint.x)<1.01&&rain>.151){
      // Evaluate the most recent pass at this point on the window, so
      // a still frame or a reverse seek has the same short clear trail.
      float u=abs(windowPoint.x);
      float x=.831+.093*(windowPoint.y-2.05)-u;
      float h=windowPoint.y-wiperLift(clamp(x,.0,.716));
      float band=smoothstep(-.019,.008,x)*(1.-smoothstep(.697,.745,x));
      band*=smoothstep(1.548,1.612,h)*(1.-smoothstep(2.547,2.628,h));
      float age=mod(wiperCycle(clock)-.337-.288*smoothstep(.0,1.,1.-x/.716),1.);
      float wiped=max(1.-smoothstep(.028,.395,age),smoothstep(x-.04,x+.004,wiperStroke(clock)));
      drops*=1.-.976*wiped*band*smoothstep(.164,.52,rain);
    }
    colour=mix(colour,vec3(.159,.276,.351),drops.x);
    colour+=vec3(1.24,1.301,1.324)*drops.y;
    opacity+=.731*drops.x;
  }
  gl_FragColor=vec4(colour,clamp(opacity,.032,.87));
}
