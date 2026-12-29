float daylight(){return smoothstep(.055,.53,sun);}
float clearDay(){return smoothstep(.42,.95,sun);}
vec3 horizon(float facing){
  vec3 evening=mix(vec3(.995,.718,.489),vec3(.97,.799,.636),morning);
  vec3 low=mix(vec3(.158,.216,.32),mix(evening,vec3(.76,.878,.896),clearDay()),daylight());
  low=mix(low,vec3(.73,.78,.812)*(.33+.68*sun),storm*.79);
  return low+(facing-.31)*vec3(.093,.043,.015)*daylight()*(1.-storm);
}
// Clouds are drawn in angular coordinates, wrapping seamlessly at the
// back of the valley. Overlapping domes share a shadow at the lower edge.
float cloudShape(vec2 p){
  float rate=8./6.2831853;
  float col=floor(p.x*rate);
  float top=-2.;
  for(int i=-1;i<=1;i++){
    float x=col+float(i);
    float r=hash(vec2(mod(x,8.),6.3));
    float u=p.x-(x+.34+.29*r)/rate;
    float h=.089+.157*r;
    float w=.098+.139*hash(vec2(mod(x,8.),1.));
    vec2 q=vec2(u,p.y-h);
    float f=w-length(q);
    f=max(f,w*.69-length(q-vec2(w*.93,w*.13)));
    f=max(f,w*.55-length(q+vec2(w*.83,-w*.18)));
    f=max(f,w*.51-length(q-vec2(w*.379,w*.615)));
    f=max(f,w*.483-length(q-vec2(w*.692,w*.598)));
    f=max(f,w*.425-length(q+vec2(w*.68,-w*.642)));
    f=max(f,w*.326-length(q-vec2(w*.106,w*.941)));
    top=max(top,f);
  }
  return max(top,.132-p.y);
}
vec3 sky(vec3 rd){
  float up=rd.y;
  float solar=max(0.,dot(rd,sunDir));
  float day=daylight();
  float clear=clearDay();
  vec3 high=mix(vec3(.034,.059,.123),mix(vec3(.151,.333,.487),vec3(.179,.48,.708),clear),day);
  high=mix(high,vec3(.31,.407,.487)*(.42+.55*sun),storm);
  vec3 low=horizon(solar);
  vec3 c=mix(low,high,pow(smoothstep(-.128,.823,up),.717));
  c+=vec3(1.,.74,.46)*(.43*pow(solar,48.)+.156*pow(solar,10.))*day*(1.-storm);
  float disk=1.-smoothstep(.000147,.00029,1.-solar);
  c=mix(c,vec3(1.,.982,.821),disk*day*(1.-storm));
  float moonlight=(1.-smoothstep(.119,.354,sun))*(1.-storm);
  if(moonlight>.001){
    vec3 toMoon=normalize(vec3(1.,.446,.047));
    vec3 right=normalize(cross(toMoon,vec3(0.,1.,0.)));
    vec3 delta=(rd-toMoon)/.029;
    float r=length(delta);
    vec2 disc=vec2(dot(delta,right),dot(delta,cross(right,toMoon)));
    float paper=fn(disc*4.34);
    float crescent=smoothstep(-.092,.095,disc.x+.79*sqrt(max(.0,1.-disc.y*disc.y)));
    float maria=.896+.135*paper;
    c+=vec3(.22,.259,.274)*(.314*exp(-.122*r)+.69*exp(-.58*r))*moonlight;
    vec3 frost=mix(vec3(.369,.456,.512),vec3(1.154,1.077,.878)*maria,crescent);
    c=mix(c,frost,(1.-smoothstep(.956,1.05,r))*moonlight);
  }
  float a=atan(rd.x,-rd.z)-clock*.00142*wind;
  vec2 p=vec2(a+.117,up);
  vec2 uv=vec2(sin(a)*1.14+.342*cos(a)+.18*up,up-.193*cos(a));
  vec2 uv2=vec2(cos(a)-.117*sin(a)-.034*up,up+.072*sin(a));
  float soft=clouds(uv*vec2(18.,18.)+2.61);
  float wisp=clouds(uv2*vec2(9.6,17.1)-.52*soft);
  c+=vec3(.146,.145,.144)*smoothstep(.43,.78,wisp)*.446*day*(1.-smoothstep(.52,.965,up))*(1.-.6*storm);
  float puff=clouds((uv-uv2*.42)*vec2(52.,54.)+soft*.41);
  float body=cloudShape(p)+.091*(soft-.54)+.062*(puff-.51)+.043*(wisp-.47);
  body=max(.111-up+.11*soft,body)+storm*.16;
  float opacity=smoothstep(-.002,.004,body)*smoothstep(-.11,.065,up);
  vec3 shade=mix(vec3(.105,.153,.234),mix(vec3(.46,.493,.58),vec3(.482,.623,.735),clear),day);
  vec3 cream=mix(vec3(.317,.385,.487),mix(vec3(1.,.868,.665),vec3(1.,.975,.873),clear),day);
  float contrast=.403+.519*(puff-.48)+.345*sat((up-.093)*3.81)+.234*(1.-smoothstep(.0,.083,body));
  contrast+=.174*(wisp-.5)+.154*solar+.432*(soft-.45)-.38*storm;
  vec3 cloud=mix(shade,cream,floor(sat(contrast)*11.)/11.);
  c=mix(c,cloud,opacity);
  if(storm>.001){
    vec3 rainSky=mix(vec3(.059,.091,.154),vec3(.366,.458,.576),day);
    rainSky+=vec3(.296,.246,.214)*(1.-smoothstep(.08,.696,up))*day;
    c=mix(c,rainSky*(.611+.418*soft+.161*wisp),storm*(.661+.209*puff));
  }
  vec2 stars=rd.xz/(.34+max(0.,up))*380.;
  float id=hash(floor(stars));
  float dots=step(.994,id)*(1.-smoothstep(.18,.47,length(fract(stars)-.5)));
  c+=vec3(.99,.924,.811)*dots*(1.-opacity)*(1.-storm)*(1.-smoothstep(.086,.332,sun))*(.77+.13*sin(clock+id*1700.));
  return c;
}

// Depth and altitude separate each new ridge. In early mist, the chasm
// fills first, so a high viewpoint can see warm peaks above a cool sea.
vec3 air(vec3 c, vec3 world, vec3 dir,float d){
  float day=daylight(),clear=clearDay();
  float ahead=max(0.,dot(dir,sunDir));
  vec3 nearColor=mix(vec3(.104,.16,.233),mix(vec3(.478,.536,.62),vec3(.456,.659,.748),clear),day);
  vec3 farColor=horizon(ahead);
  float low=1.-smoothstep(790.,2410.,world.y);
  float ridge=smoothstep(1960.,3160.,world.y);
  float falloff=(.000101+low*.00027+storm*.00057)*(1.-.46*ridge*(1.-storm));
  float w=1.-exp(-d*falloff);
  vec3 air=mix(nearColor,farColor,smoothstep(1020.,20700.,d)*.92);
  air=mix(air,mix(vec3(.14,.201,.318),vec3(.55,.676,.827),day),ridge*.657);
  vec3 result=mix(c,air,min(.89,w*(.791-.21*ridge)));
  float fade=smoothstep(15400.,23100.,d);
  result=mix(result,farColor,fade*.86);
  float banks=mist*.94+storm*.47;
  if(storm>.001){
    vec3 haze=mix(vec3(.138,.181,.254),vec3(.556,.635,.704),day);
    float m=smoothstep(117.,1677.,d)*.38+smoothstep(1256.,7741.,d)*.623;
    result=mix(result,haze,storm*m*.858);
  }
  if(banks>.005){
    // Estimate the median point of the length inside a bank, then
    // integrate a bell-shaped density along the actual world ray.
    float layer=1110.+mist*179.;
    float dy=world.y-eye.y;
    float tilt=max(abs(dy),.012);
    float mid=(layer-eye.y)*(dy<0.?-1.:1.);
    float nearEdge=sat((mid-174.)/tilt);
    float farEdge=sat((mid+174.)/tilt);
    vec2 pos=mix(eye.xz,world.xz,(nearEdge+farEdge)*.5);
    vec2 drift=pos*vec2(.00234,.00362)-vec2(.0072,.0018)*wind*clock;
    float curl=clouds(drift);
    float soft=fn(drift*6.29+.817*curl);
    layer+=332.*(curl-.51)+53.*(soft-.523);
    float thick=105.+84.*curl;
    vec2 u=clamp((vec2(min(world.y,eye.y),max(world.y,eye.y))-layer)/thick,-1.,1.);
    vec2 integral=(1.-u*u*.3333)*u;
    float volume=tilt>.12?max(0.,(integral.y-integral.x)*thick/tilt):1.-u.x*u.x;
    // The cloud-sea preset can put the camera inside the top of a
    // bank. One midpoint would sample a new patch every time the
    // far cliff changes depth. Accumulate five continuous segments
    // instead, at fixed distances from the eye. Integrate each
    // parabolic lobe analytically so a shallow ray stays smooth.
    if(mist>.66&&max(world.y,eye.y)>866.&&min(world.y,eye.y)<1712.){
      float weight=smoothstep(.66,.93,mist);
      float start=0.,end=162.,path=0.,tone=0.;
      float lengthRay=max(1.,length(world-eye));
      for(int i=0;i<5;i++){
        float stop=min(end,lengthRay);
        if(start<stop){
          vec2 loc=mix(eye.xz,world.xz,(start+stop)*.5/lengthRay);
          vec2 drift2=loc*vec2(.00234,.00362)-vec2(.0072,.0018)*wind*clock;
          float cloud=fn(drift2)*.674+fn(drift2*2.1+4.)*.326;
          float noise=fn(drift2*6.29+.817*cloud);
          float h=1110.+mist*179.+314.*(cloud-.51)+61.*(noise-.523);
          float size=132.+45.*cloud;
          vec2 alt=eye.y+dy*vec2(start,stop)/lengthRay;
          vec2 x=clamp((alt-h)/size,-1.,1.);
          vec2 antider=(1.-x*x*.333333)*x;
          float part=abs(alt.y-alt.x);
          float density=part>.24?abs(antider.y-antider.x)*size/part:1.-x.x*x.x;
          float opacity=density*(stop-start);
          path+=opacity;
          tone+=opacity*(.356*(cloud-.525)+.178*(noise-.51));
        }
        start=end;
        end=end*1.97+104.;
      }
      volume=mix(volume,path*.94/lengthRay,weight);
      curl=mix(curl,.51+tone/max(1.,path)/.139,weight);
      soft=mix(soft,.47,weight);
    }
    float fog=1.-exp(-d*(.000118+.00019*low+.00397*volume));
    vec3 paper=mix(vec3(.184,.256,.332),mix(vec3(.856,.797,.74),vec3(.815,.858,.857),clear),day);
    paper*=1.+(.064*(soft-.47)+.139*(curl-.51))*sat(volume*4.);
    result=mix(result,paper,min(banks*fog,.898+.075*smoothstep(.66,.93,mist)));
  }
  return result;
}
