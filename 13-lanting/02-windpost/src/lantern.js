import {atmosphere} from './air.js';
// Derived from 01-niwa/src/materials.js. Same light, glow, lens and paper pipeline.
// Work in the display palette throughout. The final pass owns the paper
// grain, lens blur and low-resolution pixel grid.
export const geometryVS=`
attribute vec3 pigment;
attribute float kind;
uniform float wind,clock;
varying vec3 p,paint,local;
varying float fx;
void main(){
  vec3 q=position;
  float t=clock;
  fx=kind;
  paint=pigment;
  if(kind==3. || kind==9. || kind==8.){
    float leaf=kind==9.?.022:kind==8.?.104:.16;
    float w=sin(t*1.85+q.z*.78+q.x*.44)+.46*sin(q.x*1.57+t*3.1+q.y*1.91);
    if(kind==8.)w=sin(t*5.7+q.y*4.+q.x)*.7+.65*cos(t*3.+q.z);
    q.x-=wind*leaf*w;
    q.z+=wind*leaf*.58*sin(q.y*(kind==8.?6.:1.)+t*3.65+q.x);
    q.y+=wind*leaf*.23*cos(q.x*.71+t*2.62);
  }
  #ifdef LODGE
    // Weathered posts against tea-stained plaster. The paper of glazed
    // panels is dimmer than the lantern cores, as on the shore.
    if(kind==0.)paint=vec3(.054,.059,.058)+pigment*.838;
    if(kind==1.)paint=pigment*.91;
  #endif
  #ifdef METAL
    fx=kind==7.?0.:kind;
    float gray=dot(pigment,vec3(.32,.54,.14));
    paint=kind==1.?mix(pigment,vec3(1.,.78,.41),.42):
      mix(pigment,vec3(gray)*vec3(1.04,1.,.86),.29)*.82+vec3(.035,.043,.038);
  #endif
  local=position;
  p=(modelMatrix*vec4(q,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
}`;
const noise=`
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
`;
// The rolling meadow uses the existing walker's height field and root coordinates.
export const laneVS=`
attribute vec3 pigment;
attribute float kind;
attribute vec2 root;
uniform float wind,t,travel;
uniform vec3 feet[4];
varying vec3 p,paint,local;
varying float fx;
float terrain(float x, float z){
  float r=min(1.,abs(z)*.07);
  return .107*sin(x*.28+z*.32)+.077*cos(x*.47-z*.142)
     +r*r*(.82*sin(x*.174-z*.13)+.73*cos(x*.207+z*.31)+.28*sin(z*.77));
}
void main() {
  vec3 q=position;
  fx=kind;
  paint=pigment;
  if(kind==2.){
    q.y=terrain(q.x+travel,q.z);
  }else if(kind==3.||kind==4.){
    vec2 p=root;
    p.x=mod(p.x-travel+15.75,31.5)-15.75;
    q.x+=p.x-root.x;
    float h=q.y;
    float phase=(q.x+travel)*.53+q.z*.71;
    float gust=.5+.5*cos(phase*.5+t*1.6+sin(q.z*.53));
    q.x-=h*wind*(.28+.28*gust+.18*sin(phase*1.8+t*2.6));
    q.z+=h*.23*wind*cos(phase+t*1.19);
    if(abs(p.x)<7.6&&abs(p.y)<5.){
      for(int i=0;i<4;i++){
        vec2 delta=(p-feet[i].xy)*vec2(.74,1.);
        float bend=(1.-smoothstep(.33,1.1,length(delta)))*(1.-feet[i].z);
        q.xz+=h*delta*bend;
        q.y-=max(h,0.)*.89*bend;
      }
    }
    q.y+=terrain(p.x+travel,p.y)-.007;
    if(kind==3.)paint*=.62+min(1.,h*2.)*.59;
  }
  if(kind>=2.&&kind<=4.){
    float edge=max(smoothstep(14.,15.74,abs(q.x)),smoothstep(4.3,5.24,abs(q.z)));
    q.y=mix(max(q.y,-.31),-.34,edge);
    fx=kind==2.?12.:13.;
  }
  vec4 pos=modelMatrix*vec4(q,1.);
  p=pos.xyz;
  local=vec3(q.x+travel,q.y,q.z);
  gl_Position=projectionMatrix*viewMatrix*pos;
}`;
export const geometryFS=`
varying vec3 p,paint,local;
varying float fx;
layout(location = 1) out highp vec4 basis;
void main(){
  vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
  if(fx==4. && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)>.5)discard;
  // Keep fine material grain attached to moving parts in object space.
  vec3 grain=fract(floor((local.xy+local.zy*vec2(.3,.6))*21.).xyx*vec3(.1031,.1030,.0973));
  grain+=dot(grain,grain.yzx+33.33);
  float grit=fract((grain.x+grain.y)*grain.z);
  gl_FragColor=vec4(paint,fx/255.);
  basis=vec4(.5+.5*norm,grit);
}`;

// Light only the visible surfaces. Both buffers use exact nearest-neighbour taps.
export const lightFS=`
uniform mat4 invVP;
uniform sampler2D albedo, basisTex, depth;
varying vec2 uv0;
uniform float clock,sun,flow,travel;
uniform vec3 feet[4];
uniform sampler2D shadow;
uniform mat4 lightMatrix;
uniform vec3 sunDir;
uniform vec4 lamps[48];
uniform int nLights;
`+noise+`
#ifdef OPEN_COUNTRY
`+atmosphere+`
#endif
float shade(vec3 q){
  vec3 proj=(lightMatrix*vec4(q,1.)).xyz*.5+.5;
  #ifdef OPEN_COUNTRY
  if(any(greaterThan(abs(proj-.5),vec3(.496))))return 1.;
  #endif
  float z=proj.z-.00056;
  vec2 uv=proj.xy;
  vec2 px=vec2(.00059,0.);
  return .25*(step(z,texture2D(shadow,uv+px).x)+step(z,texture2D(shadow,uv-px).x)
        +step(z,texture2D(shadow,uv+px.yx).x)+step(z,texture2D(shadow,uv-px.yx).x));
}
void main(){
  float depthValue=texture2D(depth,uv0).r;
  #ifdef OPEN_COUNTRY
  vec4 ray=invVP*vec4(uv0*2.-1.,depthValue*2.-1.,1.);
  if(depthValue==1.){
    gl_FragColor=vec4(openSky(normalize(ray.xyz)),1.);return;
  }
  vec3 p=eye+ray.xyz/ray.w;
  #else
  if(depthValue==1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  vec3 p=(invVP*vec4(vec3(uv0,depthValue)*2.-1.,1.)).xyz;
  #endif
  vec4 raw=texture2D(albedo,uv0);
  vec3 paint=raw.rgb;
  float fx=floor(raw.a*255.+.5);
  vec3 norm=normalize(texture2D(basisTex,uv0).rgb*2.-1.);
  float screen=halftone(gl_FragCoord.xy);
  float grit=texture2D(basisTex,uv0).w;
  float t=clock*flow;
  if(fx==4.){

    gl_FragColor=vec4(paint*(.76+.18*grit),1.);
    return;
  }
  vec3 base=paint;
  float sunlit=max(0.,dot(norm,sunDir));
  float direct=shade(p+norm*.021);
  #ifdef OPEN_COUNTRY
  if(fx==14.){
    vec3 range=paint*mix(vec3(.212,.32,.432),vec3(1.08,.996,.932),sun);
    gl_FragColor=vec4(distanceColor(range,p,true),1.);return;
  }
  float patchLight=cloudsOver(p.xz);
  if(fx==12.||fx==13.||fx==15.){
    gl_FragColor=vec4(wildGrass(p,paint,fx,norm,direct,grit,patchLight),1.);return;
  }
  #endif
  float warmth=0.;
  for(int i=0;i<48;i++){
    if(i>=nLights) break;
    vec3 d=lamps[i].xyz-p;
    if(dot(d,d)>13.)continue;
    float q=length(d)*lamps[i].w;
    float s=max(0.,1.-q);
    warmth+=s*s*(.93+.08*sin(clock*4.+float(i)*45.))*(.62+.38*max(0.,dot(norm,normalize(d))));
  }
  vec3 sky=mix(vec3(.29,.41,.52),vec3(.7,.77,.77),sun);
  vec3 day=mix(vec3(.19,.14,.08),vec3(.57,.47,.32),sun);
  vec3 illumination=sky*(.67+.19*norm.y+.15*direct)+day*sunlit*direct;
  #ifdef OPEN_COUNTRY
  // Soft fill from the meadow keeps painted wood and brass legible
  // against the setting sun. The key still supplies the silhouettes.
  float bounce=max(0.,dot(norm,vec3(.38,.37,.82)));
  illumination+=vec3(.366,.292,.18)*(.22+.97*sun)*bounce;
  illumination+=day*direct*.23;
  #endif
  illumination+=vec3(.82,.55,.27)*warmth*(1.12-.61*sun);
  if(fx==12.||fx==13.){
    vec2 ground=p.xz+vec2(travel,0.);
    float patches=fn(ground*.43)+.35*fn(ground*2.13)+.15*grit;
    base*=.78+.33*patches;
    // Contact shade moves with each heel, softening as the foot lifts.
    for(int i=0;i<4;i++){
      vec2 delta=(p.xz-feet[i].xy)*vec2(.85,1.1);
      float contact=(1.-smoothstep(.24,1.73,dot(delta,delta)))*(1.-feet[i].z);
      base*=1.-.4*contact;
    }
    if(fx==13.)illumination=mix(illumination,sky*.78+day*(.54*direct),.53);
  }
  if(fx==3.||fx==9.){
    float rustle=fn(p.xz*3.+p.y*vec2(2.92,.73));
    illumination=mix(illumination,sky*.78+day*(.54*direct)+warmth*vec3(1.,.6,.21),.52);
    base*=.93+.25*rustle+.18*(grit-.5);
  }
  vec3 color=base*illumination;
  if(fx==5.||fx==10.){
    vec2 pos=floor(p.xz*18.)/18.;
    float waves=fn(vec2(pos.x*1.4,pos.y*8.+t*.84)+
      .38*sin(pos.x*1.8+pos.y*4.26+t*.8));
    float flecks=fn(vec2(pos.x*5.-t*.6,pos.y*9.+t*1.46));
    color=base*(sky*.76+direct*.45+vec3(.01,.08,.04))*(.7+.43*waves);
    color+=vec3(.38,.31,.2)*warmth;
    color+=vec3(.26,.45,.45)*smoothstep(.65,.89,flecks*waves+.05*screen);
    float sparkle=fn(pos*2.8+vec2(t*.45,.2*t));
    color+=vec3(.21,.24,.17)*max(0.,sparkle-.38)*smoothstep(.42,.74,screen);
    if(fx==10.){
      vec2 r=mod(pos-vec2(7.8,3.87)+.69,1.38)-.69;
      float ring=abs(length(r)-.36);
      float glint=sin(atan(r.y,r.x)*5.+t*2.+pos.y*3.);
      if(ring<.056 && glint+flecks>.77) color+=vec3(.31,.32,.20);
    }
  }
  if(fx==6.||fx==7.){
    vec2 uv=vec2(p.x+p.z,p.y);
    float n=fn(floor(uv*19.)*.39+vec2(0,t*3.7));
    float a=fn(vec2(uv.x*5.,uv.y*.89+t*3.25));
    float r=abs(fract(uv.x*5.)-.5);
    color=base*vec3(1.,1.03,1.01)*(.52+.31*a+.23*n+.23*r)*(.48+.65*sun);
    if(fx==7.)color=mix(color,vec3(.82,.87,.74),.29+.23*screen);
    if(n*.57+a*.43>.76)color+=vec3(.21,.24,.2);
  }
  color*=.965+.07*grit;
  color+=vec3(.101,.08,.051)*warmth;
  if(fx==1.||fx==2.)color=paint*(fx==2.?1.04:.93)*(1.03-.08*sun+.02*sin(clock*3.+p.x));
  #ifdef OPEN_COUNTRY
  color=distanceColor(color,p,false);
  #else
  if(p.y<0.) color*=mix(vec3(.35,.48,.57),vec3(1.),smoothstep(-5.1,.24,p.y));
  #endif
  color=vec3(.009,.019,.023)+color*(1.-.18*smoothstep(.46,1.21,max(color.g,color.b)));
  gl_FragColor=vec4(color,1.);
}`;

export const passVS=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
export const bloomFS=`
varying vec2 uv0;
uniform sampler2D picture;
uniform vec2 texel;
void main(){
  vec3 accum=vec3(0.);
  for(int i=0;i<4;i++)for(int j=0;j<4;j++){
    vec3 c=texture2D(picture,uv0+(vec2(i,j)-1.5)*texel).rgb;
    accum+=c*smoothstep(.58,.92,c.r)*.0625;
  }
  gl_FragColor=vec4(accum,1.);
}`;
export const lensFS=`
varying vec2 uv0;
uniform sampler2D picture,depth,glow;
uniform vec2 texel;
uniform float focus,aperture,clock,sun,ink;
`+noise+`
float depthAt(vec2 uv){
  #ifdef OPEN_COUNTRY
  return (.45*1450.)/(1450.-texture2D(depth,uv).x*1449.55);
  #else
  return texture2D(depth,uv).x*99.9+.1;
  #endif
}
vec3 scene(vec2 uv){return texture2D(picture,uv).rgb;}
vec3 skyAt(vec2 uv){
  vec3 low=mix(vec3(.105,.151,.222),vec3(.96,.86,.71),sun);
  vec3 high=mix(vec3(.058,.087,.134),vec3(.46,.57,.61),sun);
  vec3 sky=mix(low,high,smoothstep(.04,1.09,uv.y));
  float haze=fn(uv*vec2(4.,10.)+clock*.008)+.4*fn(uv*vec2(12.,18.)-.005*clock);
  return sky+(.057*haze-.027)*vec3(1.,.93,.83);
}
void main(){
  vec2 uv=uv0;
  float d=depthAt(uv);
  #ifdef OPEN_COUNTRY
  float isSky=step(1445.,d);
  #else
  float isSky=step(99.,d);
  #endif
  vec3 bg=skyAt(uv);
  vec3 col=scene(uv);
  float focusDistance=abs(d-focus);
  float blur=aperture*min(3.7,max(0.,focusDistance-2.45)*.38+max(0.,length(uv-.5)-.32)*6.2);
  #ifdef OPEN_COUNTRY
  blur*=mix(1.,.52,smoothstep(8.,46.,d-focus));
  #endif
  float occ=0.;
  vec3 halo=vec3(0.);
  vec3 c=col;
  float taps=1.;
  for(int i=0;i<12;i++) {
    float phi=float(i)*2.39996;
    vec2 v=vec2(cos(phi),sin(phi));
    float rad=sqrt((float(i)+.5)/12.);
    vec2 q=uv+texel*v;
    if(i<6){
      float dd=d-depthAt(uv+texel*v*(i<3?1.14:3.0));
      occ+=smoothstep(.11,.54,dd)*(1.-smoothstep(1.5,5.,dd));
    }
    if(blur>.38) {
      vec2 sampleUV=uv+texel*v*blur*rad;
      vec3 tap=scene(sampleUV);
      #ifdef OPEN_COUNTRY
      c+=tap;
      #else
      c+=mix(tap,bg,step(99.,depthAt(sampleUV)));
      #endif
      taps+=1.;
    }
    halo+=texture2D(glow,uv+texel*v*(1.+rad*rad*12.)).rgb;
  }
  col=mix(col,c/taps,smoothstep(.38,1.5,blur));
  col*=1.-occ*.039;
  #ifdef OPEN_COUNTRY
  col=mix(col,bg,.044*(1.-isSky));
  halo*=1.-.78*smoothstep(77.,158.,d);
  #else
  col=mix(col,bg,.059+.108*smoothstep(1.,17.,d-focus));
  col=mix(col,bg,isSky);
  #endif
  col+=halo*vec3(.040,.029,.017)*(1.26-.59*sun);
  float dither=halftone(gl_FragCoord.xy);
  col=mix(col,vec3(dot(col,vec3(.28,.55,.17))),.14);
  col=mix(col,floor(col*27.+dither+.13)/27.,ink*(1.-isSky*.8));
  col+=(hash(gl_FragCoord.xy)-.5)*(.044-.024*isSky)*ink;
  col*=1.-.24*dot(uv-.5,uv-.5);
  gl_FragColor=vec4(col,1.);
}`;
