// The pressure line and the side wall share the same edge as the top.
// The broad roof takes a distorted reflection, the wall only thin streaks.
flat in float die;
vec4 wrapSkin(vec3 n, vec3 view, float speck, float tooth, vec3 paint){
  vec2 p=uv;
  float a=atan(p.y,p.x+.00003);
  float r=length(p);
  float phase=die+.68*r;
  vec2 lamp=normalize(vec2(.51,.82));
  float along=dot(p,lamp);
  float across=dot(p,vec2(lamp.y,-lamp.x));
  float slope=dot(n.xy,lamp);
  float lit=.55+.45*exposure;
  float far=smoothstep(-.47,.69,-along);
  float side=smoothstep(.083,.94,1.-n.z);
  float folded=sin(5.*a+phase+.97*sin(a*3.+die)+.65*sin(a*7.+1.54*die)+6.8*r);
  float draw=.5+.5*sin(3.*a-1.7*die+sin(7.*a+2.*die));
  float wisp=.5+.5*sin(13.*a+die+12.*r);
  float pleat=bell(folded,43.)*smoothstep(.52,.86,r)*smoothstep(.14,.9,draw);
  float creases=.006*sin(a*5.+die)+.003*sin(a*13.+3.*die);
  float radial=r+r*r*creases;
  vec3 white=mix(vec3(1.,1.,.958),vec3(.98,.95,1.),dusk);
  vec3 shine=mix(white,light,.27);
  vec3 wash=mix(vec3(.80,.98,.99),vec3(.64,.74,.99),dusk);
  vec3 ink=mix(mid,dark,.58);
  vec3 glow=mix(light,white,.38);
  vec3 lemon=mix(light,white,.31);
  lemon=mix(lemon,vec3(.76,1.,.71),(1.-dusk)*smoothstep(.17,.52,light.g-light.r));
  lemon=mix(lemon,vec3(1.,.81,.53),dusk*smoothstep(.10,.44,light.r-light.b));

  // A slightly rounded roof. Transmitted light travels across the flat area
  // and gathers along the opposite corner. Keep the centre airy.
  float window=along+.29*across*across+.038*tooth;
  float inside=1.-smoothstep(.54,.85,radial);
  float pool=bell(window-.575,13.)*bell(across-.04,2.20);
  float horizon=bell(window-.11,11.);
  vec3 dye=mix(mid,light,.65+.30*far);
  dye=mix(dye,paint,.29*inside);
  dye=mix(dye,mix(mid,ink,.31),.55*horizon);
  dye=mix(dye,light,.38*far*inside);
  dye=mix(dye,lemon,.849*pool*lit);
  vec3 T=refract(-view,n,1./1.22);
  vec2 hit=p+T.xy*max(0.,position.z)/max(.22,-T.z);
  float f=dot(hit,vec2(.80,.60))+.26*p.y*p.y;
  float beam=smoothstep(-.4,-.32,f)*(1.-smoothstep(-.11,-.034,f));
  float mullion=bell(f+.454,640.);
  float ghost=bell(length(hit)-.662,870.)*inside*far;
  dye=mix(dye,white,.38*ghost+.129*beam*inside+.23*mullion*inside);
  dye=mix(dye,ink,.20*bell(radial-.713,100.)*(1.-far));
  float opacity=.494+.28*smoothstep(.29,.76,radial)+.15*ghost+.12*beam;
  // The shoulder creases as it rolls into the die. Keep occasional glints.
  float bend=bell(radial-.73,230.);
  float heel=bell(radial-.914,1810.);
  vec3 wall=mix(mid,dark,.085+.42*smoothstep(-.16,.94,slope));
  wall=mix(wall,light,.49*far);
  wall=mix(wall,light,.45*bell(radial-.852,470.)*(.65+.25*draw));
  wall=mix(wall,glow,.92*bell(radial-.871,492.)*bell(across+.05,2.7)*lit);
  wall=mix(wall,lemon,.85*bell(radial-.866,995.)*(1.-far)*bell(across+.02,6.)*lit);
  wall=mix(wall,ink,.28*bell(radial-.802,1670.)*(1.-far));
  float ridge=bell(radial-.842,263.)*bell(across+.63+.064*sin(die)+.33*along,202.);
  wall=mix(wall,shine,.61*ridge*lit);
  wall=mix(wall,shine,.58*bell(radial-.817,180.)*bell(across-.683+.15*along,256.));
  dye=mix(dye,wall,side*.925);
  opacity+=.074*side;
  dye=mix(dye,shine,.35*bend*far);
  float gather=.5+.5*sin(17.*a+die+2.*sin(6.*a+die)+2.7*r);
  float trim=bell(radial-.744-.009*folded,1960.);
  dye=mix(dye,shine,trim*(.073+.39*gather)*lit);
  dye=mix(dye,white,pleat*side*(.12+.31*wisp)*lit);
  dye=mix(dye,ink,.137*pleat*inside);
  dye=mix(dye,lemon,.76*bell(radial-.739,720.)*pool*lit);
  // The welded flange is transparent and catches a very thin broken line.
  float flange=smoothstep(.91,.956,radial);
  dye=mix(dye,mix(mid,wash,.64),flange);
  opacity=mix(opacity,.28,flange);
  float weld=bell(radial-.961+.003*speck,4420.);
  float streak=.54+.40*sin(4.*a+die+.55*sin(10.*a-die));
  dye=mix(dye,white,weld*(.32+.67*streak));
  opacity=max(opacity,(.32+.65*streak)*weld);
  dye=mix(dye,ink,.81*heel);

  // Curved window. A very slight draw ripple breaks the long edge.
  vec2 k=p+vec2(.15,.30)-offset;
  vec2 q=vec2(dot(k,vec2(lamp.y,-lamp.x)),dot(k,lamp));
  q.y+=.42*q.x*q.x+.037*sin(11.*q.x+die)+.013*sin(25.*q.x-die);
  q+=.25*n.xy-.09*pressure*pad;
  float panes=(1.-smoothstep(.012,.063,abs(q.y)-.06))*
    (1.-smoothstep(.18,.27,abs(q.x+.105)))*smoothstep(.013,.044,abs(q.x+.11));
  panes=mix(panes,1.-smoothstep(.63,1.18,length((q+vec2(.11,0.))/vec2(.207,.091))),dusk);
  float glint=bell(radial-.692+.022*folded,1608.)*bell(across+.052,4.)*far;
  float pinch=dot(p,vec2(.88,-.47))+.19*along*along+.045*sin(7.*along+die);
  float sliver=bell(pinch-.435-.041*sin(die),2450.)*bell(along-.08*sin(die),8.)*(.68+.27*sin(die*1.1));
  float line=bell(pinch-.397-.041*sin(die),1400.)*bell(along-.03,9.);
  dye=mix(dye,ink,line*.27);
  dye=mix(dye,white,sliver*.74*lit);
  opacity=max(opacity,sliver*.78);
  float strip=bell(window-.624+.013*folded,960.)*bell(across-.12,8.);
  float dotLight=spot(k-vec2(.248,-.214),.040,.012);
  float spec=max(max(panes,dotLight),max(glint,.85*strip))*lit*(1.-side);
  float ribbon=bell(radial-.876,2060.)*bell(across-.11,14.)*(1.-far);
  dye=mix(dye,white,.72*lit*ribbon);
  dye=mix(dye,white,spec*.98);
  opacity=max(opacity,.93*spec);

  dye=mix(dye,dark,.28*max(0.,pressure)*bell(length(pad),10.));
  dye=mix(dye,mid,.17*(1.-exposure));
  dye+=speck*(.018+.029*side);
  dye+=.23*(dye-vec3(dot(dye,vec3(.22,.68,.10))));
  return vec4(dye,1.-clamp(opacity,0.,1.));
}
