uniform float rain,wet,snow,snowCover;
uniform mat4 roofVP;
uniform sampler2D roofMap;

// The dark side of a tree stays green in October. Tall grass takes
// on straw and russet. Broad-leaf crowns change as a group.
vec3 orchard(vec3 base,vec3 p,float fx){
  float group=fn(p.xz*.049+p.y*.0093);
  float straw=fn(p.xz*.871+p.y*.293);
  float warmth=.172+.478*group+.343*straw;
  float y=smoothstep(.073,.571,base.g);
  if(fx==12.||fx==9.)return mix(base,vec3(.903,.713,.303)*(.3+.648*y),.796*autumn);
  float spruce=1.-smoothstep(.044,.17,base.g-base.b);
  float turning=.283+.328*group+.489*smoothstep(.388,.732,group);
  vec3 amber=mix(vec3(.813,.167,.04),vec3(1.,.847,.147),sat(warmth*1.532-.494))*(.173+.929*y);
  float burn=autumn*(1.-.65*smoothstep(.46,.88,snowCover));
  return mix(base,amber,burn*turning*mix(1.,.107,spruce));
}

float openAir(vec3 p){
  vec3 pt=(roofVP*vec4(p,1.)).xyz*.5+.5;
  float edge=max(abs(pt.x-.5),abs(pt.y-.5));
  float shelter=texture2D(roofMap,pt.xy).r;
  float drop=(pt.z-shelter)*1200.;
  return mix(1.-smoothstep(.153,.295,drop),1.,smoothstep(.434,.495,edge));
}
float winterCover(vec3 p,vec3 n,float fx){
  float dust=fn(p.xz*1.173+p.y*.7);
  float catches=.27-n.y+.672*(dust-.5);
  float line=771.+(1.-snowCover)*947.+91.*(dust-.5);
  if(fx==17.||fx==18.)line-=146.;
  float fresh=smoothstep(line-311.,line+163.,p.y);
  float weight=min(1.,snowCover*1.63)*mix(.12,1.,fresh);
  if(fx==3.||fx==21.){
    // Interrupted upper branches pick up white, but leave the skirt
    // of a snow-laden fir green-black, legible against the white field.
    return weight*mix(.05,.914,1.-smoothstep(-.27,.25,catches+.08));
  }
  if(fx==9.||fx==12.||fx==13.)return weight*(.545+.452*dust);
  if(fx==17.||fx==18.){
    float gathering=smoothstep(.344,.694,n.y+.186*(fn(p.xz*.051)-.52)+.106*(dust-.5));
    return weight*gathering*(1.-.29*pavement);
  }
  if(fx!=0.&&fx!=15.&&fx!=16.&&fx!=22.&&fx!=26.)return 0.;
  // Keep a little of the walked surface in the path. Snow on the
  // steeper roof planes reads as a connected cap before it breaks up.
  if(fx==15.)weight*=.627+.147*dust;
  float cap=.27-n.y+.421*(dust-.5);
  return weight*(1.-smoothstep(-.331,-.127,cap));
}
vec3 winter(vec3 p,vec3 n,float fx,vec3 base,float grain,float open){
  float strength=winterCover(p,n,fx);
  if(strength<=.014)return base;
  float noise=fn(p.xz*.118+p.y*.258);
  float sunlit=.637*noise+.211*grain+.188*n.y;
  vec3 dust=mix(vec3(.626,.716,.884),vec3(1.,1.009,1.027),sunlit);
  return mix(base,dust,strength*open);
}

float puddles(vec3 p){
  vec2 t=p.xz+vec2(.635,.542)*p.y;
  float blue=fn(t*.831+fn(t*.192));
  float small=fn(t*vec2(7.13,3.634)+blue)*.31;
  return smoothstep(.448,.737,blue+small);
}

float pitter(vec2 uv){
  vec2 tile=floor(uv);
  float phase=fract(clock*1.892+hash(tile+31.2)*5.137);
  vec2 dotCentre=vec2(.254)+.492*vec2(hash(tile),hash(tile-14.65));
  vec2 q=fract(uv)-dotCentre;
  float d=abs(length(q)-.216*phase);
  float splash=smoothstep(.764,.921,hash(tile+4.2));
  return splash*(1.-smoothstep(.013,.036,d))*(1.-phase);
}
