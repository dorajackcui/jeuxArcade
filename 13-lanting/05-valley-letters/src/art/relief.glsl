uniform sampler2D valleyInk,hillInk,smallInk;
uniform vec2 inkOrigin;
uniform float roadValue, rockValue, snowLine,autumn;

// Small angular changes in limestone contour. Return a crack, the tone
// of a whole flake, and which lip of this flake catches light.
vec3 fracture(vec2 p){
  vec2 cell=floor(p),f=fract(p);
  float first=10.,second=10.,slab=0.,lip=0.;
  for(int u=-1;u<=1;u++)for(int v=-1;v<=1;v++){
    vec2 i=vec2(float(u),float(v)),k=cell+i;
    float id=hash(k);
    vec2 h=i+vec2(id,hash(k+vec2(5.3,2.7)))*.891-f;
    float r=dot(h,h);
    if(r<first){
      second=first;first=r;slab=id;lip=h.y;
    }else second=min(second,r);
  }
  return vec3(second-first,slab,lip);
}

// Large blocks of colour are massed first. The creases and ink marks
// below have a fixed scale in the world and never slide with the camera.
float pavement=0.;
vec3 groundPigment(vec3 p,vec3 n,float d,float grain){
  vec2 uv=p.xz;
  float edge=max(abs(uv.x),abs(uv.y));
  vec4 valley=texture2D(valleyInk,uv/8192.+.5)*(1.-smoothstep(3800.,4070.,edge));
  vec4 region=texture2D(hillInk,uv/49152.+.5);
  float local=1.-smoothstep(3440.,4070.,edge);
  float grove=mix(region.r,valley.r,local);
  float small=1.-smoothstep(94.,960.,d);
  float slope=sat(n.y);
  vec2 facet=uv+vec2(.513,-.804)*p.y;
  float mottled=fn(facet*.014)+.33*fn(facet*.044);
  float wall=smoothstep(.18,.415,1.-slope+.095*(mottled-.65));
  float high=smoothstep(1980.,2540.,p.y+210.*(mottled-.66));
  float granite=max(wall,max(high,region.g*(.73-.38*local)));
  float stands=smoothstep(.17,.87,grove+.17*(mottled-.66))*(1.-wall*.86);
  float fleck=fn(uv*.37+fn(uv*.071));
  // Warm, brushy alpine turf with quiet openings between orchards.
  float stripe=fn(vec2(uv.x*.013+uv.y*.006,uv.y*.018));
  float butter=sat(.82*stripe+.32*mottled+.26*(fleck-.5)-.16);
  vec3 field=mix(vec3(.343,.462,.214),vec3(.659,.698,.295),butter);
  field=mix(field,vec3(.718,.608,.353),smoothstep(1800.,2400.,p.y)*.75);
  field*=.904+.146*mottled+.092*(fleck-.5)+small*.07*(grain-.5);
  float needles=fn(vec2(dot(uv,vec2(.083,-.131)),.039*p.y)+mottled)*.44+fleck*.36+grain*.20;
  vec3 deep=mix(vec3(.068,.20,.184),vec3(.311,.482,.239),sat((needles-.23)*1.69));
  deep*=.875+.17*stripe+.081*(mottled-.51);
  if(autumn>.005){
    field=mix(field,vec3(.796,.592,.243)*(.78+.367*butter),.68*autumn);
    deep=mix(deep,deep*vec3(1.786,.915,.764),autumn*(.366+.484*stripe));
  }
  field=mix(field,deep,stands)*foliageValue;
  // Break the large wall into diagonal beds and patches of cold scree.
  // Keep the dry weathering warmer than the wet column behind the fall.
  vec2 w=vec2(p.z+.476*p.x+.137*p.y,p.y-.218*p.z+.327*p.x);
  vec2 cut=vec2(p.x-.649*p.z-.21*p.y,p.y+.374*p.x+.426*p.z);
  float roll=fn(w*.0142);
  float warp=fn(cut*.037-.633*roll);
  float grit=fn(w*.203+1.18*warp);
  vec2 curl=vec2(5.13*warp+2.61*grit,7.*roll-1.6*grit);
  float rough=.97*fn(w*.028+.42*roll)+.411*fn(cut*.061+.35*grit);
  float slide=fn(cut*vec2(.014,.023)-.76*rough);
  float slip=fn((w+curl)*vec2(.063,.231)+.6*rough);
  vec2 planes=(w+curl*1.54+3.54*rough);
  float seam=fn(planes*vec2(.156,.078)+.32*roll);
  float chisel=fn(cut*vec2(.187,.15)+.46*rough+1.18);
  float dark=smoothstep(.569,.89,slip)*smoothstep(.33,.71,seam);
  float value=.099+.368*rough+.182*seam+.213*slip-.14*dark+.342*(slide-.44);
  value+=.116*chisel;
  float dry=abs(p.z+923.+sin(.037*p.y)*5.+.23*p.x+54.);
  float wetRock=(1.-smoothstep(8.,72.,dry+20.*(warp-.5)))*(1.-smoothstep(50.,112.,abs(p.x+231.)));
  wetRock*=smoothstep(788.,895.,p.y)*(1.-smoothstep(1100.,1147.,p.y));
  float cliff=granite*smoothstep(.21,.74,1.-slope)*(1.-smoothstep(1890.,3490.,d));
  float bright=0.;
  if(cliff>.009){
    vec3 rock=fracture((w+curl*.76+vec2(3.4*rough,1.37*chisel))*vec2(.036,.095));
    float score=(1.-smoothstep(.015,.112,rock.x));
    float crack=score*(.441+.67*grit);
    float bevel=score*smoothstep(-.3,.447,rock.z);
    value+=cliff*((.284*(rock.y-.5)-.234*crack+.205*bevel)*(.17+.926*warp)+.221*(chisel-.45));
    dark+=cliff*(.248*crack+.103*seam);
    bright=cliff*bevel*(.16+.772*warp);
  }
  vec3 sandstone=mix(vec3(.178,.226,.277),vec3(.819,.707,.532),sat(value));
  sandstone*=.896+.182*seam+.249*(grit-.51)-.306*dark+.112*(grain-.5);
  sandstone+=bright*vec3(.192,.162,.11)*rockValue;
  sandstone*=mix(vec3(1.),vec3(.434,.563,.696),wetRock);
  sandstone*=rockValue;
  float scree=smoothstep(.49,.796,seam+chisel*.13)*smoothstep(.232,.701,slope);
  float moss=smoothstep(.651,.924,warp*.477+rough*.406+.221*grit)*cliff*(.446+.574*seam);
  vec3 lichen=mix(vec3(.138,.251,.144),vec3(.432,.529,.289),chisel);
  sandstone=mix(sandstone,mix(lichen,field,.193),sat((scree*.826+moss)*(1.-high)));
  vec3 paint=mix(field,sandstone,granite);
  // Pale blue ice collects on shelves and in the mapped glaciers.
  float striation=fn(cut*vec2(.024,.0043)+.31*mottled);
  float thrust=fn(w*vec2(.031,.0083)+.27*rough);
  float line=snowLine+271.*(1.-slope)+192.*(seam-.53)+180.*(rough-.7)-321.*region.b;
  line+=311.*(striation-.47)+225.*(thrust-.54)+117.*n.z;
  float snow=smoothstep(line-122.,line+68.,p.y);
  snow*=mix(smoothstep(.24-.15*smoothstep(3180.,4050.,p.y),.57,slope+.18*(thrust-.5)),1.,region.b*.79);
  snow=max(snow,region.b*(.853+.127*slip));
  vec3 chalk=mix(vec3(.70,.824,.883),vec3(1.,.976,.918),sat(.89*seam+.317*rough+.101*chisel));
  chalk*=.954+.111*slip-.147*dark;
  paint=mix(paint,paint*vec3(.795,.84,1.046)+vec3(.003,.034,.102),high*.691);
  paint=mix(paint,chalk,snow);
  vec2 patchUV=(uv-inkOrigin)/512.;
  vec3 laneMask=texture2D(smallInk,patchUV).rgb;
  float gate=1.-smoothstep(.38,.491,max(abs(patchUV.x-.5),abs(patchUV.y-.5)));
  float fine=smoothstep(.062,.918,laneMask.r);
  float road=mix(smoothstep(.059,.592,valley.g),fine,gate);
  float daub=smoothstep(.022,.64,valley.g);
  vec3 lane=mix(vec3(.609,.558,.51),vec3(.743,.621,.447),mix(.53,laneMask.g,gate));
  lane*=.934+.138*fleck+.111*(grain-.48)+.053*(fn(uv*4.2)-.54);
  lane=mix(lane,lane*vec3(.772,.822,.912),storm*.75);
  pavement=road;
  paint=mix(paint,lane*roadValue,road*.961);
  paint=mix(paint,vec3(.466,.423,.303),(.39-.337*gate)*daub*(1.-road));
  paint*=mix(vec3(1.),vec3(.502,.562,.676),mix(valley.a,laneMask.b,gate));

  float wet=max(region.a,smoothstep(.42,.86,valley.b));
  vec3 bed=mix(vec3(.351,.359,.316),vec3(.249,.593,.617),smoothstep(480.,1510.,d)+.23);
  paint=mix(paint,bed*(.87+.25*fleck),wet);
  return paint;
}
