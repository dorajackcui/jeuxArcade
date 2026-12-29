// Pigment input is now (across, arc length downstream, local width).
// Use signed metres so a bend carries the foam around with it.
uniform float clock,wind,flow,storm;
float wHash(vec2 p){
  vec3 s=fract(vec3(p.xyx)*vec3(.1087,.1131,.1597));
  s+=dot(s,s.yzx+19.173);
  return fract((s.x+s.y)*s.z);
}
float swirl(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(wHash(i),wHash(i+vec2(1,0)),u.x),
             mix(wHash(i+vec2(0,1)),wHash(i+1.),u.x),u.y);
}
vec3 stream(vec3 uv){
  float width=max(uv.z,.5);
  float narrow=1.-smoothstep(2.6,9.,width);
  float r=uv.x,s=uv.y;
  float speed=2.48+.44*storm+1.42*narrow;
  float t=clock*flow*speed;
  float u=r*width*.65;
  float bow=r*r*(.713+.194*width);
  float wav=s-t+bow+.52*swirl(vec2(u*.24,s*.55));
  vec2 q=vec2(u,wav);
  float pool=swirl(vec2(u*.393,(s-t*.47)*.165));
  float lace=swirl(q*vec2(1.96,.773)+.573*pool);
  float ridge=swirl(vec2(q.x*2.61-1.34*lace,(s-t*1.041)*1.375+bow+.26*pool));
  float chop=swirl(q*vec2(1.79,4.5)+vec2(1.45,.63)*lace);
  float rush=swirl(q*vec2(3.41,.721)+vec2(.944,.53)*pool);
  float edge=smoothstep(.42,.83,abs(r)+.25*(ridge-.47));
  vec3 bottom=mix(vec3(.075,.314,.329),vec3(.313,.621,.584),pool*.743+.26*lace);
  vec3 skylight=vec3(.67,.83,.906);
  vec3 body=mix(bottom,skylight,.042+.103*ridge+.19*step(.673,chop));
  float glint=smoothstep(.783,.855,.57*chop+.293*ridge+.261*rush);
  float laceEdge=1.-smoothstep(.018,.078,abs(chop-.631));
  float froth=smoothstep(.828,.897,.37*ridge+.389*lace+.306*rush+.146*edge+.04*narrow);
  froth=max(froth,.64*laceEdge*smoothstep(.48,.74,lace+edge*.21));
  body=mix(body,vec3(.829,.916,.903),.932*froth);
  return body+vec3(.292,.245,.178)*glint;
}
