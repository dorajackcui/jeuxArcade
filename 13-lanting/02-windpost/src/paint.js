export const vertex=`
attribute vec3 pigment;
attribute float kind;
attribute vec2 root;
uniform float wind,t,travel;
uniform vec3 feet[4];
varying vec3 point, paint;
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
    p.x=mod(p.x-travel+44.,88.)-44.;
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
    float edge=smoothstep(33.,43.,length(q.xz));
    q.y=mix(q.y,-.63,edge);
  }
  vec4 pos=modelMatrix*vec4(q,1.);
  point=pos.xyz;
  gl_Position=projectionMatrix*viewMatrix*pos;
}`;
export const fragment=`
varying vec3 point,paint;
varying float fx;
layout(location=1) out highp vec4 basis;
void main(){
  vec3 norm=normalize(cross(dFdx(point),dFdy(point)));
  gl_FragColor=vec4(paint,fx/255.);
  basis=vec4(.5*norm+.5,1.);
}`;

export const flat=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const common=`
varying vec2 uv0;
uniform sampler2D depth;
uniform float focus,sun,t,wind,travel;
uniform vec2 texel;
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float fn(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
  mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float linearDepth(vec2 uv){
  return (.45*365.)/(365.-texture2D(depth,uv).r*364.55);
}
`;
export const lighting=common+`
uniform mat4 invVP,lightVP;
uniform vec3 eye,keyDir;
uniform sampler2D albedo,basisTex,shade;
float clouds(vec2 p){
  mat2 rot=mat2(.81,-.59,.59,.81);
  float c=.56*fn(p);
  p=rot*p*2.19+4.13;
  c+=.252*fn(p);
  p=rot*p*2.13+6.25;
  c+=.125*fn(p);
  p=rot*p*2.44+3.5;
  return c+.055*fn(p)+.022*fn(p*2.36);
}
vec3 horizon(){
  return mix(vec3(1.,.684,.424),vec3(.806,.94,.986),sun);
}
vec3 sky(vec3 ray){
  float y=max(0.,ray.y);
  float z=smoothstep(.0,.74,y);
  vec3 low=horizon();
  vec3 top=mix(vec3(.246,.26,.48),vec3(.05,.442,.798),sun);
  vec3 mid=mix(vec3(.988,.521,.305),vec3(.289,.762,.957),sun);
  vec3 sky=mix(mix(low,mid,smoothstep(0.,.32,y)),top,z);
  float glow=pow(max(0.,dot(keyDir,ray)),6.);
  sky+=glow*vec3(.58,.38,.23);
  vec2 p=ray.xz/(y+.19)*1.68+vec2(.026*t*wind,.15);
  float puff=clouds(p+vec2(5.8,2.4))+.09*(.42-y);
  float c=smoothstep(.503,.539,puff);
  float edge=clouds(p-.112*keyDir.xz+vec2(5.8,2.37));
  float sunward=smoothstep(-.076,.094,puff-edge);
  float value=.36*smoothstep(.48,.74,puff)+.52*sunward+.25*smoothstep(.55,.58,puff);
  vec3 upper=mix(vec3(1.,.844,.566),vec3(1.,.996,.939),sun);
  vec3 under=mix(vec3(.681,.396,.445),vec3(.667,.827,.946),sun);
  float cover=c*smoothstep(0.,.105,y);
  vec3 sunlight=mix(sky,mix(under,upper,smoothstep(.21,.87,value)),cover);
  if(sun>.24)return sunlight;
  vec3 dark=mix(vec3(.331,.413,.61),vec3(.064,.102,.24),smoothstep(.012,.47,y));
  vec2 stars=vec2(atan(ray.x,ray.z),asin(clamp(ray.y,-1.,1.)))*83.;
  float id=hash(floor(stars));
  if(id>.932)dark+=vec3(.88,.86,.64)*(1.-smoothstep(.02,.167,length(fract(stars)-.5)))*(.64+.3*sin(t*1.51+id*439.));
  float m=distance(ray,normalize(vec3(-.172,.282,-1.)));
  dark+=vec3(.89,.821,.529)*(1.-smoothstep(.035,.036,m))+.27*exp(-m*9.);
  dark=mix(dark,vec3(.186,.267,.416)+.043*value,.46*cover);
  return mix(dark,sunlight,smoothstep(.019,.24,sun));
}
float vis(vec3 p){
  vec3 uv=(lightVP*vec4(p,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(uv.xy-.5),vec2(.499))))return 1.;
  vec2 a=vec2(.00054,0.);
  float h=uv.z-.00046;
  return .25*(step(h,texture2D(shade,uv.xy+a.xy).r)+step(h,texture2D(shade,uv.xy-a.xy).r)
     +step(h,texture2D(shade,uv.xy+a.yx).r)+step(h,texture2D(shade,uv.xy-a.yx).r));
}
void main(){
  float dz=texture2D(depth,uv0).r;
  vec4 world=invVP*vec4(vec3(uv0,dz)*2.-1.,1.);
  vec3 q=world.xyz/world.w;
  vec3 ray=normalize(q-eye);
  if(dz>=1.){gl_FragColor=vec4(sky(ray),1.);return;}
  vec4 raw=texture2D(albedo,uv0);
  vec3 norm=normalize(texture2D(basisTex,uv0).rgb*2.-1.);
  float kind=floor(raw.a*255.+.5);
  float len=length(q-eye);
  vec3 base=raw.rgb;
  float full=vis(q+norm*.018);
  float side=dot(norm,keyDir);
  float sunward=max(0.,side);
  vec3 bright=mix(vec3(.94,.474,.142),vec3(.72,.621,.464),sun);
  vec3 bounce=mix(vec3(.318,.298,.412),vec3(.561,.601,.723),sun);
  float light=full*(.21*smoothstep(-.04,.065,side)+.73*sunward);
  vec3 paint=base*(bounce*(.89+.16*norm.y)+bright*light);
  vec3 colorAir=mix(horizon(),vec3(.37,.655,.843),.25*sun);
  if(kind==6.){
    float mountains=smoothstep(81.,155.,length(q.xz));
    paint=base*(.88+.17*sunward+.07*norm.y);
    paint*=mix(vec3(.669,.494,.56),vec3(1.),sun);
    paint=mix(paint,colorAir,.112+.279*mountains+.154*smoothstep(35.,174.,len));
    float close=1.-smoothstep(37.,52.,length(q.xz));
    float pasture=fn(q.xz*.16)+fn(q.xz*1.23)*.5;
    paint*=1.+.178*close*(pasture-.87);
  }else if(kind>=2.&&kind<=4.){
    vec2 pos=q.xz+vec2(travel,0.);
    float grain=fn(pos*vec2(4.,9.));
    float meadow=fn(pos*.163)+fn(pos*.74)*.42+grain*.119;
    float drift=fn(pos*vec2(.106,.17)+vec2(.091*t*wind,.3));
    float gust=smoothstep(.42,.68,drift);
    float shadeCloud=.71+.29*smoothstep(.30,.63,fn((pos+vec2(t*.58,0.))*.044));
    if(kind==2.)base=mix(vec3(.26,.57,.22),vec3(.825,.828,.281),smoothstep(.29,1.38,meadow+.144*gust));
    if(kind==3.)base*=.93+meadow*.11;
    if(kind!=4.)base+=vec3(.067,.047,.015)*gust;
    float glint=kind==4.?.90:.72+.13*sunward;
    paint=base*(bounce*.85+bright*full*glint)*shadeCloud;
    if(kind!=4.)paint*=vec3(.86,1.,1.)+vec3(.14,0.,0.)*full;
    paint=mix(paint,colorAir,.18*smoothstep(30.,77.,len));
    paint=mix(paint,vec3(.597,.729,.306)*mix(vec3(.69,.56,.64),vec3(1.),sun),smoothstep(30.,41.,length(q.xz))*.88);
  }else if(kind==5.){
    vec3 lightness=mix(vec3(.47,.375,.437),vec3(.709,.795,.839),sun);
    paint=base*(lightness+bright*(.29+.037*sunward));
    paint=mix(paint,horizon(),.12);
  }else if(kind==1.){
    paint=base*mix(vec3(1.22,.952,.73),vec3(.86,.856,.918),sun);
  }else {
    float shine=pow(max(dot(reflect(ray,norm),keyDir),0.),24.);
    paint+=vec3(.234,.178,.066)*shine*full;
    paint+=vec3(.072,.048,.029)*max(0.,-norm.y);
    paint=mix(paint,colorAir,.035+.1*smoothstep(19.,94.,len));
  }
  float bluetime=1.-smoothstep(.019,.24,sun);
  if(kind!=1.){
    float lum=dot(paint,vec3(.277,.52,.203));
    vec3 midnight=paint*vec3(.15,.346,.71)+vec3(.075,.153,.319)*lum+vec3(.021,.038,.08);
    if(kind==0.)midnight+=vec3(.135,.069,.037)*smoothstep(.48,.72,base.r);
    paint=mix(paint,midnight,bluetime);
  }
  gl_FragColor=vec4(paint,1.);
}`;
export const lens=common+`
uniform sampler2D sceneTex,albedo;
uniform float aperture,ink;
void main(){
  float d=linearDepth(uv0);
  float kind=floor(texture2D(albedo,uv0).a*255.+.5);
  vec3 center=texture2D(sceneTex,uv0).rgb;
  vec3 acc=center,glow=vec3(0.);
  float sharp=1.,occlusion=0.,outline=0.;
  float blur=aperture*min(4.2,abs(d-focus)/max(4.,focus)*3.5);
  if(d>80.)blur=min(blur,1.15);
  if(d<focus*.55)blur*=1.45;
  for(int i=0;i<12;i++){
    float a=2.39996*float(i);
    vec2 dir=vec2(cos(a),sin(a))*texel;
    float stepSize=sqrt((float(i)+.5)/12.);
    if(i<8){
      float dd=d-linearDepth(uv0+dir*(i<5?1.04:2.35));
      occlusion+=smoothstep(.041,.47,dd)*(1.-smoothstep(.66,3.,dd));
      if(i<5)outline=max(outline,smoothstep(.07,.79,-dd));
    }
    if(blur>.63){
      vec2 at=uv0+dir*stepSize*blur;
      acc+=texture2D(sceneTex,at).rgb;
      sharp+=1.;
    }
    vec3 sampleCol=texture2D(sceneTex,uv0+dir*stepSize*6.).rgb;
    glow+=sampleCol*smoothstep(.7,1.,sampleCol.r)*(1.-smoothstep(.62,.84,sampleCol.b));
  }
  vec3 c=mix(center,acc/sharp,smoothstep(.65,1.95,blur));
  c*=1.-occlusion*(kind==5.?.003:.029);
  if(d<78.&&kind<2.)c*=1.-outline*.32*ink;
  c+=glow*vec3(1.,.621,.279)*(.026-.022*sun+.047*(1.-smoothstep(.006,.33,sun)));
  c=mix(c,vec3(dot(c,vec3(.23,.62,.15))),.047);
  c=c*(1.046-.165*dot(uv0-.5,uv0-.5));
  float grain=hash(gl_FragCoord.xy)-.5;
  float dither=mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.);
  c=mix(c,floor(36.*c+dither*.7+.15)/36.,ink*.75);
  c+=grain*(.022+.015*ink);
  gl_FragColor=vec4(c,1.);
}`;
