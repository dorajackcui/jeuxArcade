uniform sampler2D albedo,basisTex;
uniform float lampGain,poolGain,alpenglow;
uniform vec4 lamps[32];
uniform int nLights;
uniform mat4 fixedVP,movingVP;
uniform sampler2D staticMap,motionMap;
uniform float shadowSpread;
float sampleShade(sampler2D tex,vec4 tc,float stepSize,float bias){
  vec3 uv=tc.xyz*.5+.5;
  vec2 d=abs(uv.xy-.5);
  float edge=max(d.x,d.y);
  if(edge>=.5||uv.z<.0||uv.z>1.)return 1.;
  vec2 px=vec2(.73*stepSize,0.);
  float s=uv.z-bias;
  float a=step(s,texture2D(tex,uv.xy+px).x)+step(s,texture2D(tex,uv.xy-px).x);
  a+=step(s,texture2D(tex,uv.xy+px.yx).x)+step(s,texture2D(tex,uv.xy-px.yx).x);
  return mix(.25*a,1.,smoothstep(.403,.49,edge));
}
float shadowing(vec3 p,vec3 n){
  float b=shadowSpread*.0012;
  vec3 q=p+n*b*.48;
  float a=sampleShade(staticMap,fixedVP*vec4(q,1.),1./1536.,b*.00119);
  float m=sampleShade(motionMap,movingVP*vec4(q,1.),1./768.,b*.00167);
  return min(a,m);
}

float stoneChip(vec2 p){
  // Offset the junctions independently and vary the value across each
  // face. Flat pieces meet at steep little seams instead of on a grid.
  vec2 q=floor(p-.5);
  vec2 uv=p-q;
  float closest=4.,pigment=.5;
  for(int y=0;y<2;y++)for(int x=0;x<2;x++){
    vec2 cell=vec2(float(x),float(y));
    vec2 id=q+cell;
    vec2 dice=vec2(hash(id),hash(id+63.327));
    vec2 v=uv-(cell+.17+.66*dice);
    float r=dot(v,v);
    if(r<closest){
      closest=r;
      pigment=hash(id+vec2(.245,6.27))+.277*v.x-.211*v.y;
    }
  }
  return clamp(pigment-.44*closest,0.,1.);
}
void main(){
  float value=texture2D(depth,uv0).x;
  vec3 rd=normalize(direction(uv0));
  if(value>=1.){
    gl_FragColor=vec4(sky(rd),1.);
    return;
  }
  float d=unpackDepth(value);
  vec3 rel=offsetAt(uv0,d);
  vec3 p=eye+rel;
  vec4 raw=texture2D(albedo,uv0);
  float fx=floor(raw.a*255.+.5);
  vec3 n=normalize(texture2D(basisTex,uv0).rgb*2.-1.);
  // Hash in a skewed 3D lattice. Using height for a whole texture axis
  // laid out conspicuous parallel lines across level paths and bridges.
  vec3 cell=floor(p*7.93);
  float grain=hash(cell.xy+cell.z*vec2(.479,.887));
  vec3 base=raw.rgb;
  if(fx==17.||fx==18.){
    vec3 mountain=groundPigment(p,n,d,grain);
    base=fx==18.?mix(mountain,base,.32):mountain;
  }
  if(autumn>.005&&(fx==21.||fx==3.||fx==9.||fx==12.))base=orchard(base,p,fx);
  float damp=max(wet,.92*rain);
  float exposure=(snowCover>.005||damp>.005)?openAir(p):0.;
  if(snowCover>.005)base=winter(p,n,fx,base,grain,exposure);
  float puddle=0.;
  float streak=0.;
  float road=fx==17.?pavement:fx==15.?1.:fx==0.?.726:fx==26.?.109:0.;
  if(damp*exposure>.005&&road>.003&&n.y>.845){
    puddle=road*smoothstep(.845,.967,n.y)*puddles(p)*exposure*damp;
  }
  float direct=max(0.,dot(n,sunDir));
  float high=smoothstep(1300.,2700.,p.y);
  float skyMask=shadowing(p,n);
  float broadCloud=fn(p.xz*.00134+clock*.0017*wind+3.7);
  float cloudShadow=smoothstep(.349,.689,broadCloud);
  float warmth=0.;
  if(d<focus+360.){
    for(int i=0;i<32;i++){
      if(i>=nLights)break;
      vec3 r=lamps[i].xyz-p;
      if(dot(r,r)>255.)continue;
      float glint=1.-sat(length(r)*lamps[i].w);
      if(puddle>.005&&r.y>.129){
        vec3 spec=reflect(rd,vec3(0.,1.,0.));
        float facing=max(0.,dot(normalize(spec.xz+.00017),normalize(r.xz+.00019)));
        float slope=spec.y-r.y/max(.122,length(r));
        float stripe=pow(facing,127.)*exp(-slope*slope*4.136);
        streak+=stripe*(1.-smoothstep(2.,14.,length(r)));
      }
      // Keep lamp pools off the far faces of the sill and carriage roof.
      // Allow a small amount of diffuse bounce at grazing angles.
      float v=dot(n,r)/max(.0001,length(r));
      float reach=smoothstep(-.215,.033,v);
      warmth+=glint*glint*(.961+.039*sin(clock*4.+float(i)*45.))*reach*(.702+.298*max(0.,v));
    }
  }
  warmth*=1.41*lampGain*poolGain*(1.-.74*smoothstep(.57,.94,sun));
  if(lens==0.)warmth*=1.+.387*smoothstep(.12,.42,sun)*(1.-smoothstep(.59,.892,sun));
  if(snowCover>.007)warmth*=1.-.54*exposure*snowCover*smoothstep(.51,.899,base.b);
  float clear=clearDay();
  float day=daylight();
  vec3 bounce=mix(vec3(.209,.281,.391),vec3(.681,.782,.81),sun);
  bounce+=high*vec3(.035,.043,.067)*day;
  vec3 key=mix(vec3(.41,.267,.157),vec3(.576,.497,.332),clear)*day;
  key+=high*vec3(.142,.11,.121)*day;
  key*=1.-storm*.87;
  float incline=.684+.20*n.y+.05*skyMask;
  float shade=skyMask*mix(1.,.61,(1.-high)*cloudShadow);
  vec3 illumination=bounce*(incline+.073*shade)+key*direct*shade;
  illumination+=vec3(.88,.56,.261)*warmth*(1.15-.59*sun);
  if(fx==21.||fx==3.||fx==9.||fx==12.||fx==13.){
    float rustle=fn(p.xz*.914+p.y*vec2(.912,.218));
    illumination=mix(illumination,bounce*.798+key*.568*shade+warmth*vec3(1.,.604,.216),.52);
    base*=.923+.236*rustle+.108*(grain-.5);
    if(fx!=13.)base*=foliageValue;
    if(fx>=12.)illumination=bounce*.76+key*(shade*.78)+warmth*vec3(1.,.6,.21);
  }
  vec3 color=base*illumination;
  if(fx==17.||fx==18.){
    float iced=smoothstep(.531,.867,base.b)*smoothstep(2110.,2480.,p.y);
    float top=smoothstep(2020.,3480.,p.y);
    float lastLight=smoothstep(.098,.48,sun)*(1.-smoothstep(.53,.881,sun))*(1.-storm);
    if(iced>.005){
      // A single broad split of light and cobalt shade per face. Let
      // apricot twilight catch the ice before the bottom of the valley.
      vec2 cuts=vec2(p.x-.782*p.z-.153*p.y,p.y+.276*p.x+.177*p.z);
      float folds=fn(cuts*vec2(.0093,.0036));
      float stroke=fn(cuts*vec2(.024,.016)+.471*folds);
      float small=fn(cuts*vec2(.114,.067)+.387*stroke);
      vec3 right=normalize(vec3(-.749,.434,-.610));
      vec3 left=normalize(vec3(-.512,.54,.729));
      float facing=dot(n,mix(left,right,morning));
      float u=sat(.683*facing+.296*direct+.093*top+.46*(folds-.543)+.203*(stroke-.5));
      float lit=smoothstep(.285,.728,u);
      lit=mix(lit,floor(lit*5.5+.496)*.18,.727);
      vec3 shadow=mix(vec3(.543,.702,.902),vec3(.507,.607,.742),lastLight);
      vec3 bright=mix(vec3(1.036,1.049,1.06),vec3(1.068,.854,.709),lastLight);
      vec3 chalk=mix(shadow,bright,lit)*(.927+.09*stroke+.083*small-.073*storm);
      chalk+=vec3(.154,.118,.076)*top*lastLight*lit;
      float sunward=(.116+.884*smoothstep(.064,.45,sun))*(1.-.625*storm);
      color=mix(color,chalk,clamp((.59+.326*top)*iced*sunward*alpenglow,0.,1.));
    }
    color+=vec3(.19,.086,.053)*top*lastLight*direct;
    vec3 toLight=p-vec3(-232.,944.,-924.);
    float beacon=length(toLight/vec3(132.,244.,92.));
    float pool=1.-smoothstep(.04,1.12,beacon);
    float flare=1.-smoothstep(.11,1.,abs(toLight.z+28.*sin(toLight.y*.021))/max(32.,58.+.34*(toLight.y+23.)));
    float lamp=pool*pool*(1.-smoothstep(.088,.397,sun))*lampGain;
    color+=base*vec3(1.51,1.02,.447)*lamp*(.765+.49*flare)*(.69+.33*max(0.,n.x));
  }
  if(fx==5.){
    float froth=smoothstep(.519,.865,base.r);
    float rim=pow(1.-abs(dot(n,rd)),2.);
    vec3 reflection=mix(vec3(.151,.248,.329),vec3(.711,.817,.89),day);
    float ripple=fn(p.xz*vec2(3.9,1.77)+vec2(-.377,2.1)*clock);
    color=mix(base*(bounce*1.028+key*.504*shade),reflection,rim*(.103+.317*ripple));
    color+=froth*vec3(.102,.133,.156)*day*mix(.42,1.,shade);
  }
  if(fx==26.){
    // Handfuls of russet and grey stone in the ballast. Use coarse
    // mottling beyond the sleeper detail to avoid sparkling in motion.
    vec2 gravel=mat2(.854,.41,-.536,1.04)*p.xz;
    float grit=(1.-smoothstep(.011,.082,2.*extent.y*texel.y*(lens>0.?d:1.)));
    float nearPebbles=grit>0.?.7*stoneChip(gravel*17.7)+.3*stoneChip(gravel.yx*10.963)-.4:0.;
    color*=.985+grit*.674*nearPebbles+.235*(fn(p.xz*1.248)-.5);
  }
  if(fx==22.){
    vec3 plaster=mix(vec3(.198,.243,.297),vec3(.764,.759,.68),day);
    color=mix(color,base*plaster,.29+.154*day);
    color*=.963+.062*fn(p.xz*3.51+p.y)+.046*(grain-.5);
  }
  if(fx==27.){
    float warm=smoothstep(.03,.24,base.r-base.b);
    vec3 block=mix(vec3(.231,.293,.358),vec3(.468,.544,.555),day);
    color=mix(color,base*.446+block*.552,.584);
    color=mix(color,base*vec3(1.4,1.18,.84),warm*(.36+.54*(1.-day)));
    color+=vec3(.13,.173,.163)*max(0.,dot(rd,n))*.536;
  }
  // Preserve the two values of faces and knitwear underneath the
  // eaves. The lamp tint and directional shadow still read through.
  if(fx==28.)color=mix(color,base*vec3(.993,.89,.837)*(.34+.562*sun),.236);
  if(fx==14.)color=mix(min(color,base*1.12),base*(.45+.53*sun),.84);
  if(fx==16.)color*=foliageValue*(.95+.09*fn(p.xz*.6)+.1*(grain-.5));
  if(damp>.005&&fx!=1.&&fx!=2.&&fx!=14.){
    color*=mix(vec3(1.),vec3(.758,.789,.891),exposure*damp*.78);
    if(puddle>.004){
      float ink=fn(p.xz*vec2(4.89,7.76)+.34*fn(2.11*p.xz));
      float splash=rain>.023?pitter(p.xz*1.263):0.;
      float glimmer=.78+.349*ink+.44*splash;
      vec3 reflection=mix(vec3(.133,.21,.32),vec3(.514,.638,.728),day)*glimmer;
      float rim=.12+.374*pow(sat(1.-abs(rd.y)),2.);
      color=mix(color,reflection,puddle*rim);
      color+=puddle*min(1.4,streak)*(.269+.325*ink)*lampGain*vec3(.892,.565,.191);
      color+=vec3(.399,.457,.467)*splash*puddle;
    }
  }
  color*=.971+.058*grain;
  color+=vec3(.125,.095,.054)*warmth;
  if(fx==4.)color=mix(color,vec3(.746,.721,.697)*(.489+.456*sun),.817);
  if(fx==24.)color=vec3(.248,.281,.294)*(.65+.54*sun);
  if(fx==25.)color=vec3(.461,.085,.067)*(.65+.54*sun);
  if(fx==1.||fx==2.)
    color=base*(fx==2.?1.04:.93)*(1.03-.08*sun-.24*clear+.016*sin(clock*3.+p.x))*lampGain;
  if(snowCover>.007){
    // Snow should retain the warm hue of the lamps without swallowing
    // the fine edge between a paved path and the uphill field.
    float powder=exposure*snowCover*smoothstep(.61,.902,base.b);
    float peak=max(color.r,max(color.g,color.b));
    if(peak>.697&&fx!=1.&&fx!=2.){
      float excess=peak-.697;
      color*=mix(1.,(.697+excess/(1.+3.41*excess))/peak,powder);
    }
  }
  color+=vec3(.009,.019,.023);
  color*=1.-.12*smoothstep(.58,1.27,max(color.g,color.b));
  float fromEye=lens>0.?length(rel):max(0.,d-focus*.88);
  color=air(color,p,rd,fromEye);
  gl_FragColor=vec4(color,1.);
}
