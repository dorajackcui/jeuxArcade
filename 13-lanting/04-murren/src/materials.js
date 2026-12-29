import {alpsFS} from './alps.js';
// Work in the display palette throughout. The final pass owns the paper
// grain, lens blur and low-resolution pixel grid.
export const geometryVS=`
attribute vec3 pigment;
attribute float kind;
uniform float wind,clock;
varying vec3 p,paint;
varying float fx;
void main(){
  vec3 q=position;
  float t=clock;
  fx=kind;
  paint=pigment;
  if(kind>=12. && kind<14.){
    float h=2.*fract(kind);
    fx=floor(kind);
    float phase=q.x*1.46+q.z*.74+sin(q.z*2.17)*.65;
    float wave=sin(phase-clock*2.11)+.48*sin(1.82*phase-clock*3.37);
    float bend=wind*h*h*(.28+.156*wave);
    q.x+=bend;
    q.z+=.062*wind*h*sin(1.4*phase-clock*1.73);
    q.y-=bend*bend*.48;
    paint*=1.+.13*wave*h*wind;
    paint*=.89+.18*smoothstep(.2,.91,sin(q.x*1.87+q.z*.94-clock*1.39*wind));
  }
  if(kind==3. || kind==9. || kind==8.){
    float leaf=kind==9.?.022:kind==8.?.104:.16;
    float w=sin(t*1.85+q.z*.78+q.x*.44)+.46*sin(q.x*1.57+t*3.1+q.y*1.91);
    if(kind==8.)w=sin(t*5.7+q.y*4.+q.x)*.7+.65*cos(t*3.+q.z);
    q.x-=wind*leaf*w;
    q.z+=wind*leaf*.58*sin(q.y*(kind==8.?6.:1.)+t*3.65+q.x);
    q.y+=wind*leaf*.23*cos(q.x*.71+t*2.62);
  }
  p=q;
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
export const geometryFS=`
varying vec3 p,paint;
varying float fx;
layout(location = 1) out highp vec4 basis;
void main(){
  vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
  if(fx==4. && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)>.5)discard;
  gl_FragColor=vec4(paint,fx/255.);
  basis=vec4(.5+.5*norm,1.);
}`;

// Light only the visible surfaces. Both buffers use exact nearest-neighbour taps.
export const lightFS=`
uniform mat4 invVP;
uniform sampler2D albedo, basisTex, depth;
varying vec2 uv0;
uniform float clock,sun,flow;
uniform float lampGain,foliageValue;
uniform sampler2D shadow;
uniform mat4 lightMatrix;
uniform vec3 sunDir,eye;
uniform vec4 lamps[80];
uniform vec3 paws[2];
uniform int nLights;
`+noise+`
`+alpsFS+`
float shade(vec3 q){
  vec3 proj=(lightMatrix*vec4(q,1.)).xyz*.5+.5;
  float z=proj.z-.00056;
  vec2 uv=proj.xy;
  vec2 px=vec2(.00059,0.);
  return .25*(step(z,texture2D(shadow,uv+px).x)+step(z,texture2D(shadow,uv-px).x)
        +step(z,texture2D(shadow,uv+px.yx).x)+step(z,texture2D(shadow,uv-px.yx).x));
}
void main(){
  float depthValue=texture2D(depth,uv0).r;
  if(depthValue==1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  vec4 posH=invVP*vec4(vec3(uv0,depthValue)*2.-1.,1.);
  vec3 p=posH.xyz/posH.w;
  vec4 raw=texture2D(albedo,uv0);
  vec3 paint=raw.rgb;
  float fx=floor(raw.a*255.+.5);
  vec3 norm=normalize(texture2D(basisTex,uv0).rgb*2.-1.);
  float screen=halftone(gl_FragCoord.xy);
  float grit=hash(floor((p.xy+p.zy*vec2(.3,.6))*21.));
  float t=clock*flow;
  if(fx==17.){
    vec3 rock=alpinePigment(p-vec3(eye.x,2.,eye.z),paint);
    rock=mix(rock,paint,.39);
    rock*=mix(vec3(.22,.30,.45),vec3(1.),smoothstep(.05,.52,sun));
    rock=mix(rock,rock*vec3(.96,1.07,1.19)+vec3(.021,.045,.034),smoothstep(.58,.97,sun));
    gl_FragColor=vec4(rock,1.);
    return;
  }
  if(fx==4.){

    gl_FragColor=vec4(paint*(.76+.18*grit),1.);
    return;
  }
  vec3 base=paint;
  float sunlit=max(0.,dot(norm,sunDir));
  float direct=shade(p+norm*.021);
  float warmth=0.;
  for(int i=0;i<80;i++){
    if(i>=nLights) break;
    vec3 d=lamps[i].xyz-p;
    if(dot(d,d)>13.)continue;
    float q=length(d)*lamps[i].w;
    float s=max(0.,1.-q);
    warmth+=s*s*(.93+.08*sin(clock*4.+float(i)*45.))*(.75+.25*max(0.,dot(norm,normalize(d))));
  }
  warmth*=1.41*lampGain;
  vec3 sky=mix(vec3(.29,.41,.52),vec3(.7,.77,.77),sun);
  vec3 day=mix(vec3(.19,.14,.08),vec3(.57,.47,.32),sun);
  vec3 illumination=sky*(.67+.19*norm.y+.15*direct)+day*sunlit*direct;
  warmth*=1.-.67*smoothstep(.57,.94,sun);
  illumination+=vec3(.82,.55,.27)*warmth*(1.09-.61*sun);
  if(fx==3.||fx==9.||fx==12.||fx==13.){
    float rustle=fn(p.xz*3.+p.y*vec2(2.92,.73));
    illumination=mix(illumination,sky*.78+day*(.54*direct)+warmth*vec3(1.,.6,.21),.52);
    base*=.93+.25*rustle+.18*(grit-.5);
    if(fx!=13.)base*=foliageValue;
    if(fx>=12.){
      illumination=sky*.76+day*(direct*.78)+warmth*vec3(1.,.6,.21);
      if(fx==12.)illumination*=mix(.83,1.14,smoothstep(.51,.91,sun));
    }
  }
  vec3 color=base*illumination;
  if(fx==14.)color=mix(min(color,paint*1.12),paint*(.45+.53*sun),.84);
  if(fx==16.){
    color*=foliageValue*(.95+.09*fn(p.xz*2.)+.1*(grit-.5));
  }
  if(fx==15.||fx==16.){
    for(int i=0;i<2;i++){
      vec3 cat=paws[i];
      vec2 d=p.xz-cat.xy;
      float along=dot(d,vec2(cos(cat.z),-sin(cat.z)));
      color*=1.-.61*(1.-smoothstep(.008,.077,dot(d,d)-.67*along*along));
    }
  }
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
  color+=vec3(.127,.091,.054)*warmth;
  if(fx==1.||fx==2.)color=paint*(fx==2.?1.04:.93)*(1.03-.08*sun-.24*smoothstep(.6,.94,sun)+.02*sin(clock*3.+p.x))*lampGain;
  if(p.y< -3.2) color*=mix(vec3(.35,.48,.57),vec3(1.),smoothstep(-8.8,-3.2,p.y));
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
uniform float focus,aperture,clock,sun;
uniform float bloomGain,chromaGain,grainGain,toneSteps;
uniform float lens;
uniform vec2 range;
uniform mat4 invVP;
uniform vec3 eye;
`+noise+`
float depthAt(vec2 uv){
  float v=texture2D(depth,uv).x;
  if(lens==0.)return v*99.9+.1;
  return range.x*range.y/(range.y-v*(range.y-range.x));
}
vec3 scene(vec2 uv){return texture2D(picture,uv).rgb;}
float vapour(vec2 p){
  return fn(p)*.55+fn(p*2.1+4.)*.26+fn(p*4.3+5.)*.129+fn(p*8.71+6.)*.061;
}
vec3 fieldSky(vec3 dir){
  float h=dir.y;
  float warm=smoothstep(.03,.55,sun);
  vec3 low=mix(vec3(.12,.18,.28),mix(vec3(.97,.71,.49),vec3(.69,.85,.85),smoothstep(.5,.99,sun)),warm);
  vec3 high=mix(vec3(.045,.082,.16),vec3(.26,.54,.715),smoothstep(.035,.76,sun));
  vec3 base=mix(low,high,smoothstep(-.11,.66,h));
  vec2 p=vec2(atan(dir.x,-dir.z)-clock*.0018,h);
  p.x+=.4;
  float billows=vapour(p*vec2(21.,18.)+2.6);
  float cloud=max(.14-length(p-vec2(.304,.116)),.098-length(p-vec2(.322,.211)));
  cloud=max(cloud,.093-length(p-vec2(.215,.165)));
  cloud=max(cloud,.123-length(p-vec2(.444,.058)));
  cloud=max(cloud,.084-length(p-vec2(.526,.101)));
  cloud=max(cloud,.094-length(p-vec2(.645,.064)));
  cloud=max(cloud,.078-h+.05*sin(p.x*16.));
  cloud=max(cloud,.077-length(p-vec2(.253,.213)));
  cloud=max(cloud,.064-length(p-vec2(.377,.213)));
  cloud=max(cloud,.056-length(p-vec2(.475,.137)));
  float puff=vapour(p*vec2(49.,57.)+2.45);
  cloud=max(cloud,.292-h+.029*sin(p.x*4.)-.07*sin(p.x*5.));
  float thickness=cloud+.094*(billows-.5)+.065*(puff-.5);
  vec3 shadow=mix(vec3(.124,.15,.23),vec3(.39,.529,.607),warm);
  vec3 cream=mix(vec3(.39,.447,.56),vec3(1.,.901,.74),warm);
  float volume=.42*billows+.52*puff+.41*smoothstep(.09,.29,h)+.19*(1.-smoothstep(.01,.107,thickness))-.117;
  vec3 clouds=mix(shadow,cream,floor(clamp(volume,0.,1.)*10.)/10.);
  return mix(base,clouds,smoothstep(-.005,.005,thickness));
}
vec3 skyAt(vec2 uv){
  vec3 low=mix(vec3(.105,.151,.222),vec3(.96,.86,.71),sun);
  vec3 high=mix(vec3(.058,.087,.134),vec3(.46,.57,.61),sun);
  vec3 sky=mix(low,high,smoothstep(.04,1.09,uv.y));
  float haze=fn(uv*vec2(4.,10.)+clock*.008)+.4*fn(uv*vec2(12.,18.)-.005*clock);
  sky+=(.057*haze-.027)*vec3(1.,.93,.83);
  if(lens>.0){
    vec4 v=invVP*vec4(uv*2.-1.,.82,1.);
    sky=mix(sky,fieldSky(normalize(v.xyz/v.w-eye)),smoothstep(.01,.97,lens));
  }
  return sky;
}
void main(){
  vec2 uv=uv0;
  float d=depthAt(uv);
  float isSky=step(1.,texture2D(depth,uv).x);
  vec3 bg=skyAt(uv);
  vec3 col=scene(uv);
  float focusDistance=abs(d-focus);
  float blur=aperture*min(3.7,max(0.,focusDistance-2.45)*.38+max(0.,length(uv-.5)-.32)*6.2);
  blur*=1.-.68*lens;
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
      c+=mix(tap,bg,step(range.y-.15,depthAt(sampleUV)));
      taps+=1.;
    }
    halo+=texture2D(glow,uv+texel*v*(1.+rad*rad*12.)).rgb;
  }
  col=mix(col,c/taps,smoothstep(.38,1.5,blur));
  col*=1.-occ*.039;
  col=mix(col,bg,.043+.111*smoothstep(1.,17.,d-focus));
  if(lens>0. && d>focus+60.)col=mix(bg,col,smoothstep(.13,.72,lens));
  col=mix(col,bg,isSky);
  halo*=1.-.61*smoothstep(55.,88.,d-focus);
  col+=halo*vec3(.040,.029,.017)*(1.26-.59*sun)*bloomGain;
  float dither=halftone(gl_FragCoord.xy);
  // Keep the original 14% desaturation at unity, scaling only chroma.
  col=mix(col,vec3(dot(col,vec3(.28,.55,.17))),.14-.86*(chromaGain-1.));
  float steps=clamp(floor(toneSteps+.5),12.,56.);
  col=mix(floor(col*steps+dither+.13)/steps,col,isSky*.8);
  col+=(hash(gl_FragCoord.xy)-.5)*(.044-.024*isSky)*grainGain;
  col*=1.-.24*dot(uv-.5,uv-.5);
  gl_FragColor=vec4(col,1.);
}`;
