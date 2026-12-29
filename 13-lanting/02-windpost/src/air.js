// Animated details are evaluated in world space. A root never translates
// with the walker. Only its upper part bends under wind or a passing sole.
export const hayVS=`
attribute vec3 pigment;
attribute float kind;
uniform float clock,wind;
uniform vec3 feet[4];
uniform vec2 valleyOrigin;
varying vec3 p,paint,local;
varying float fx;
void main(){
  vec3 q=position;
  float h=2.*fract(kind);
  fx=kind>=17.?15.:13.;
  float phase=q.x*.47+q.z*.38;
  float gust=.5+.5*cos(phase*.65+clock*1.52+sin(q.z*.34));
  float flex=h*(.4+.74*h);
  float distanceFade=1.-smoothstep(31.,47.,distance(q.xz,valleyOrigin));
  q.y-=(h+.14)*(1.-distanceFade);
  vec2 bent=vec2(0.);
  for(int i=0;i<4;i++){
    vec2 delta=(q.xz-feet[i].xy)*vec2(.78,1.);
    float weight=(1.-smoothstep(.29,1.19,length(delta)))*(1.-feet[i].z);
    bent+=delta*weight;
    q.y-=h*.89*weight;
  }
  q.xz+=h*bent;
  q.x-=flex*wind*(.19+.24*gust+.13*sin(phase*1.92+clock*2.66));
  q.z+=flex*.135*wind*cos(phase+clock*1.36);
  paint=pigment;
  p=q;local=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
}`;

export const atmosphere=`
uniform vec3 eye;
uniform float wind;
uniform vec2 valleyOrigin;
vec3 hazeColor(){
  return mix(vec3(.138,.195,.264),mix(vec3(.965,.742,.552),vec3(.818,.878,.904),
    smoothstep(.49,.97,sun)),smoothstep(.0,.67,sun));
}
float cumulus(vec2 v){
  float f=.53*fn(v);
  v=mat2(1.64,1.23,-1.23,1.64)*v+7.12;
  f+=.26*fn(v);v=v*2.11+3.28;
  f+=.135*fn(v);v=v*2.19-7.33;
  f+=.075*fn(v);return f;
}
vec3 openSky(vec3 dir){
  float h=max(dir.y,0.);
  float day=smoothstep(.015,.74,sun);
  vec3 zenith=mix(vec3(.022,.041,.113),vec3(.215,.504,.653),day);
  vec3 col=mix(hazeColor(),zenith,smoothstep(.0,.58,pow(h,.74)));
  vec3 toSun=normalize(vec3(-.273,.154+.35*max(0.,sun-.6),-.962));
  float sep=length(dir-toSun);
  vec3 light=vec3(1.,.67,.29);
  col+=light*day*(.4*exp(-sep*6.)+.117*exp(-sep*1.58));
  col+=mix(vec3(.83,.92,.97),vec3(1.,.95,.72),day)*(1.-smoothstep(.016,.018,sep));
  vec2 uv=dir.xz/(h+.138);
  float stars=hash(floor(uv*147.));
  col+=step(.9987,stars)*(1.-day)*smoothstep(.05,.29,h)*(.43+.24*sin(stars*2223.+clock*2.));
  // Advect two cloud decks separately over the distant ranges.
  vec2 pl=uv*1.47+eye.xz*.00073+vec2(clock*.018*wind,1.35);
  float n=cumulus(pl);
  float coverage=smoothstep(.493,.582,n+.036*sin(pl.y*7.3));
  float high=cumulus(pl*vec2(.74,2.85)+vec2(16.8,clock*.009));
  col+=vec3(.16,.123,.104)*day*smoothstep(.5,.79,high);
  float rim=clamp(5.*(n-cumulus(pl-vec2(.07,.104))),0.,1.);
  vec3 base=mix(vec3(.129,.159,.219),mix(vec3(.75,.616,.544),vec3(.672,.75,.793),sun),day);
  vec3 clouds=mix(base,vec3(.99,.882,.74),day*(rim*.64+smoothstep(.59,.79,n)*.36));
  col=mix(col,clouds,coverage*.83*smoothstep(.01,.121,h));
  return col;
}
vec3 distanceColor(vec3 color,vec3 p,bool range){
  float d=length(p-eye);
  float vapour=1.-exp(-.0032*max(0.,d-43.));
  float fadeOut=range?smoothstep(870.,1040.,d):smoothstep(245.,364.,abs(p.x-valleyOrigin.x));
  if(range)vapour*=.79;
  vec3 mist=mix(hazeColor(),vec3(.473,.618,.694)*(.29+.85*sun),.77);
  vec3 fog=mix(mist,hazeColor(),smoothstep(106.,770.,d));
  return mix(mix(color,fog,vapour),hazeColor(),fadeOut);
}
float cloudsOver(vec2 q){
  vec2 v=q*.039+vec2(.008*wind*clock,1.13);
  return smoothstep(.29,.66,fn(v)+.19*fn(v*2.7));
}
vec3 wildGrass(vec3 p,vec3 paint,float fx,vec3 norm,float direct,float grit,float sunlight){
  vec2 q=p.xz;
  float land=fn(q*.068+vec2(23.1,-19.5))+.19*fn(q*.39);
  float field=fn(q*.164+vec2(1.1,.7))+.29*fn(q*vec2(.59,1.9))-.12;
  float wave=sin(.47*q.x+.38*q.y+clock*1.84+2.67*land);
  float strokes=fn(q*vec2(1.81,5.32)+vec2(field*1.7,0.));
  float light=smoothstep(.29,.82,land*.62+field*.38+.083*wave*wind);
  vec3 moss=mix(vec3(.233,.401,.224),vec3(.531,.632,.259),light);
  moss=mix(moss,vec3(.774,.676,.323),smoothstep(.62,.96,field)*.71);
  vec3 pigment=mix(paint*moss*1.97,moss,.28);
  if(fx==12.)pigment=moss*(.732+.27*strokes+.13*(grit-.5));
  if(fx==15.)pigment=paint*1.24;
  float sunlit=fx==12.?max(0.,dot(sunDir,norm)):.71;
  vec3 ambient=mix(vec3(.174,.272,.381),vec3(.602,.727,.757),sun);
  vec3 key=mix(vec3(.22,.204,.209),vec3(.807,.618,.363),smoothstep(0.,.74,sun));
  vec3 color=pigment*(ambient*.85+key*direct*sunlit*(.51+.64*sunlight));
  if(fx!=12.)color+=vec3(.116,.092,.034)*direct*light*sunlight*sun;
  for(int i=0;i<4;i++){
    vec2 delta=(p.xz-feet[i].xy)*vec2(.85,1.1);
    float contact=(1.-smoothstep(.24,1.73,dot(delta,delta)))*(1.-feet[i].z);
    color*=1.-.42*contact;
  }
  return distanceColor(color,p,false);
}
`;
