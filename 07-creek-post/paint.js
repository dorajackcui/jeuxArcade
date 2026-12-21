'use strict';

// Paint directly in display colors. All three passes share the same world units.
// 1. Orthographic sun depth, baked once for scenery.
// 2. Cel color, ink coverage and camera depth at the selected pixel pitch.
// 3. Silhouette ink, weather and paper grain.
// 4. Printed edge softness and a small offset between color channels.
// Surface ids stored in the mesh attribute "kind":
// 0 props | 1 earth | 2 water | 3 grass | 4 foliage | 5 timber | 6 roof
// 7 glass | 8 courier | 9 lamps | 10 pollen | 11 wires | 12 stucco
// 13–15 cover sky, field and grass | 16 pole | +20 foreground tree
const scene = new T.Scene(), background = new T.Scene();
const camera = new T.OrthographicCamera(-5,5,3,-3,.1,80);
const sun = new T.OrthographicCamera(-12,12,12,-12,.1,60);
sun.position.set(-11,18,9);
sun.lookAt(0,0,0);
sun.updateMatrixWorld();
function buffer(w,h) {
  return new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,
    depthTexture:new T.DepthTexture(w,h)});
}
const shadow = buffer(1536,1536), page = buffer(1,1);
const uniforms = {
  trail:{value:false}, footprintOffset:{value:0},
  courierScale:{value:1}, raking:{value:false}, sunDir:{value:vec(-1,1,0)},
  simplePrint:{value:false}, amberLight:{value:false}, study:{value:0}, overhead:{value:false}, coverView:{value:0}, lights:{value:[vec(0,0,0),vec(0,0,0)]},
  sunMatrix: {value:new T.Matrix4().multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)},
  solar: {value:shadow.depthTexture}, footprints:{value:null},
  paper:{value:page.texture}, depth:{value:page.depthTexture}, pitch:{value:new T.Vector2()},
  clock:{value:0}, evening:{value:0}, night:{value:0}, courier:{value:vec(0,0,0)},
  outlines:{value:1.25}, tooth:{value:1}, tint:{value:0}, levels:{value:1}, scale:{value:1}
};
const common = `
  uniform float clock, evening, night, tooth, levels, scale;
  uniform int study;
  uniform bool overhead, amberLight, simplePrint;
  uniform bool raking, trail;
  uniform float footprintOffset;
  uniform float courierScale;
  uniform vec3 sunDir;
  float hash(vec2 p) {
    vec3 a = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    a += dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p) {
    vec2 g=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(g),hash(g+vec2(1,0)),f.x),
               mix(hash(g+vec2(0,1)),hash(g+1.),f.x),f.y);
  }
`;
const paint = new T.ShaderMaterial({
  uniforms, side:T.DoubleSide,
  vertexShader:`
    attribute vec4 pigment;
    attribute float kind;
    varying vec4 dye;
    varying vec3 P,N;
    varying float surface;
    uniform float clock;
    void main(){
      dye=pigment;
      surface=kind;
      N=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
      P=(modelMatrix*vec4(position,1.)).xyz;
      if(kind==3.) {
        float gust=sin(1.9*clock+P.x*1.7+P.z)+.45*sin(3.*clock+P.z*3.);
        P.x+=gust*max(0.,position.y)*.22;
      }
      if(kind==15.) {
        P.x+=sin(clock*1.41+P.x+P.z)*.046*max(P.y,0.);
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,
  fragmentShader: common+`
    varying vec4 dye;
    varying vec3 P,N;
    varying float surface;
    uniform mat4 sunMatrix;
    uniform vec3 courier;
    uniform float coverView;
    uniform sampler2D solar, footprints;
    // Cover plate. Break the contour of cumulus clouds with successively
    // smaller scallops. Large shadow shapes stay readable at low resolution.
    vec3 summer(vec2 p){
      vec3 sky=mix(vec3(.561,.821,.774),vec3(.287,.676,.648),smoothstep(1.,2.13,p.y));
      sky+=.039*(noise(p*3.)-.5);
      float top=1.43+.328*cos(p.x*4.36+.278)+.166*sin(p.x*7.9+.9);
      top+=.233*smoothstep(.79,1.16,abs(p.x));
      float profile=top-p.y+.184*(noise(p*7.41)-.37)+.066*(noise(p*21.)-.26);
      float shade=noise(p*5.48)+.3*noise(p*13.36)+.126*noise(p*42.);
      vec3 cloud=mix(vec3(.739,.775,.692),vec3(.949,.929,.827),smoothstep(.34,.895,shade));
      cloud=mix(cloud,vec3(1.,.993,.921),1.-smoothstep(.016,.147,profile+.052*shade));
      cloud=mix(vec3(.789,.838,.792),cloud,smoothstep(1.,1.3,p.y));
      return mix(sky,cloud,smoothstep(-.008,.018,profile));
    }
    float sunlit(vec3 n) {
      vec3 q=(sunMatrix*vec4(P+n*.018,1.)).xyz*.5+.5;
      if(any(greaterThan(abs(q.xy-.5),vec2(.498)))) return 1.;
      float lit=0.;
      for(int i=0;i<4;i++) {
        vec2 d=vec2(float(i%2),float(i/2))-.5;
        lit+=step(q.z-.00055, texture2D(solar,q.xy+d/1100.).r);
      }
      return lit*.25;
    }
    float lamp(vec3 center, float r) {
      vec3 d=P-center;
      return 1.-smoothstep(.03,r,length(d));
    }
    void main(){
      int k=int(surface+.5);
      if(k==13) {
        gl_FragColor=vec4(summer(P.xy),0.);
        return;
      }
      if(k==14) {
        float horizon=1.137+.038*sin(P.x*3.49)+.016*noise(P.xy*24.);
        if(P.y>horizon) discard;
        vec2 g=vec2(P.x+.37*P.y,P.y);
        float grass=.51*noise(g*6.)+.28*noise(g*vec2(83.,12.))+.21*hash(floor(g*133.));
        vec3 ground=mix(vec3(.208,.394,.182),vec3(.76,.766,.203),grass);
        gl_FragColor=vec4(ground,0.);
        return;
      }
      if(k==15) {
        vec3 leaf=dye.rgb*mix(.65,1.14,smoothstep(.07,.78,P.y));
        gl_FragColor=vec4(leaf,0.);
        return;
      }
      if(k>=20) {
        vec3 crown=mat3(viewMatrix)*(vec3(9.036,3.51,5.811)-courier-vec3(0.,1.13,0.));
        if(length(crown.xy)<3.69+.55*hash(gl_FragCoord.xy)) discard;
        k-=20;
      }
      if(k==11){
        vec3 wire=mat3(viewMatrix)*(vec3(6.035,3.67,0.)-courier-vec3(0.,1.13,0.));
        vec2 axis=normalize(viewMatrix[2].xy);
        if(abs(dot(wire.xy,vec2(-axis.y,axis.x)))<1.52+.49*hash(gl_FragCoord.xy)) discard;
      }
      // Dither away nearby obstacles in front of the courier's
      // silhouette. The shadow pass still sees the complete orchard.
      if(coverView==0. && (k==0 || k==4 || k==5 || k==9) && surface<20.){
        vec3 rel=mat3(viewMatrix)*(P-courier-vec3(0.,1.13,0.));
        if(rel.z>.76){
          float spread=clamp((rel.z-1.)*.098,0.,.35);
          float radius=length(rel.xy*vec2(1.,.73));
          if(radius<.69+spread+(.19+spread*.64)*hash(gl_FragCoord.xy)) discard;
        }
      }
      vec3 n=normalize(N);
      vec3 base=dye.rgb;
      vec2 uv=P.xz+P.y*vec2(.36,.74);
      float grit=hash(floor(uv*36.))-.5;
      float daub=noise(uv*5.)-.5;
      float pigment=tooth*(.099*daub+.05*grit);
      float ink=dye.a;
      float occ=1.;
      float light=sunlit(n);
      if(k==16) {
        vec3 topcoat=mix(base*vec3(.48,.394,.399),base,.16+.84*light);
        float rim=1.-smoothstep(.051,.32,abs((mat3(viewMatrix)*n).z));
        // A glint of exposed paper along the sun-facing edge of the pole.
        topcoat=mix(topcoat,vec3(1.,.973,.678),rim*smoothstep(-.46,.32,n.y-n.x));
        gl_FragColor=vec4(mix(topcoat,base*.214,night),.61);
        return;
      }
      float shadow=1.;
      bool meadow=k==1 || k==3;
      float path=0.;
      if(meadow){
        vec3 mask=texture2D(footprints,(P.xz-vec2(footprintOffset,0.))/vec2(trail?64.:32.,32.)+.5).rgb;
        path=smoothstep(.1,.98,mask.r+.19*daub+.088*grit);
        occ=mask.g;
        // The short nap follows the same stroke direction as the mesh grass.
        vec2 blade=vec2(P.x+.54*P.z,P.z);
        float strokes=noise(blade*vec2(25.,4.7))-.5;
        float broad=noise(P.xz*.96);
        float value=.59*broad+.3*noise(uv*3.3)+.12*strokes+.044*grit;
        if(k==3) value+=.57*(base.r-.5);
        float sunGrass=smoothstep(.202,.638,value);
        base=mix(vec3(.517,.642,.136),vec3(.994,.98,.411),sunGrass);
        base+=.069*strokes;
        base=mix(base,vec3(.945,.934,.381)+.144*(broad-.5),.627*path);
        if(k==1 && n.y<.66) base=vec3(.57,.38,.24)+.18*daub;
        // Long broken leaf shadows are shared by the terrain and its tufts.
        float stripe=P.x+sin(P.z*1.8)*.15-.5*P.z;
        float shadeNoise=.57*noise(vec2(stripe*1.36,P.z*.59))+.32*broad+.162*strokes;
        float shadeMask=(1.-smoothstep(.133,.328,shadeNoise))*(1.-.5*path);
        float branch=P.x-.346*P.z+.126*strokes+.128*daub;
        float longShade=1.-smoothstep(.067,.267,abs(branch+2.57)+.134*sin(P.z*.84));
        shadeMask=max(shadeMask,.91*longShade*(1.-smoothstep(2.28,4.124,P.z)));
        light*=1.-shadeMask*.81;
        n=vec3(0.,1.,0.);
        vec2 d=P.xz-courier.xz;
        float under=length(d*vec2(.82,1.));
        float contact=.166+.834*smoothstep(.32,.607,under+.047*grit);
        occ*=trail?mix(contact,1.,.74*smoothstep(.0,1.6,courier.y)):contact;
        vec2 q=d-vec2(.409,-.291);
        float trail=length(vec2(dot(q,vec2(.83,-.56))*.447,dot(q,vec2(.56,.83))));
        shadow=smoothstep(.302,.443,trail+.019*grit);
        light*=.115+.885*shadow;
      }
      if(k==2) {
        vec2 r=P.xz*vec2(1.6,14.);
        float ripple=noise(r+vec2(clock*.32,clock*.58));
        base=mix(vec3(.185,.536,.496),vec3(.435,.779,.677),noise(P.xz*1.2+clock*.061));
        base+=.167*step(.692,ripple)+.28*step(.88,ripple);
      }
      if(k==4) {
        float leaf=noise(uv*6.+n.xz*.12)+.17*grit;
        base=mix(vec3(.419,.519,.132),vec3(.781,.794,.213),leaf);
        n=normalize(n+vec3(0.,.58,0.));
        light=mix(light,.74,.35);
      }
      if(k==5) base+=.061*(noise(vec2(P.x+P.z,P.y*16.))-.5);

      // Three painted values with a soft gradient inside each band.
      float diffuse=dot(n,normalize(vec3(-.52,.87,.61)));
      float shade=diffuse+pigment*.71;
      float ramp=.19+.44*step(-.16,shade)+.29*step(.49,shade)+.08*step(.818,shade);
      ramp=mix(clamp(diffuse*.67+.414,0.,1.),ramp,levels*.9);
      float key=ramp*mix(.045,1.,light);
      vec3 cool=base*vec3(.558,.473,.529)+vec3(.058,.033,.015);
      vec3 warm=base*vec3(1.05,1.024,.958)+vec3(.021,.016,.015);
      if(meadow || k==4) {
        cool=base*vec3(.311,.37,.224)+vec3(.044,.079,.015);
        warm=base;
        key=mix(.07,1.,light)*ramp;
      }
      if(k==12) { // Butter-yellow plaster, including in reflected light
        float facing=smoothstep(-.32,.56,diffuse);
        cool=mix(vec3(.695,.577,.34),vec3(.909,.841,.513),facing);
        warm=mix(vec3(.845,.716,.412),vec3(1.,.978,.656),facing);
        key=.24+.76*light;
      }
      if(k==6) {
        cool=base*vec3(.725,.63,.59);
        warm=base+vec3(.034,.012,.009);
        key=(.68+.32*ramp)*mix(.21,1.,light);
      }
      if(k==7) { // Deep window, warm wash under the lintel
        cool=vec3(.119,.085,.066);
        warm=vec3(.284,.206,.155);
        key=(1.-smoothstep(.83,1.97,P.y))*.62;
      }
      if(k==8) {
        // Golden bounce from the field. Dark cloth retains its local hue.
        cool=base*vec3(.83,.671,.537)+vec3(.027,.013,.037);
        warm=base*vec3(1.019,.994,.983)+vec3(.017,.011,.013);
        key=ramp*(.65+.35*light);
        if(P.y-courier.y<1.13 && P.y-courier.y>.84) key*=.66;
      }
      vec3 col=mix(cool,warm,key)*occ;
      col*=1.+pigment*(meadow?.89:.37);
      // Dusk holds the gold on the lit planes, with plum in the occlusion.
      vec3 dusk=mix(col*vec3(.735,.527,.611)+vec3(.114,.036,.062),
                    base*vec3(1.03,.764,.548)+vec3(.135,.077,.034),key*occ);
      col=mix(col,dusk,evening);

      // Night: drop the scenery into near-black blue and muted wine.
      // The radius of the pool narrows toward the underside of the lamp.
      vec2 groundPool=P.xz-vec2(-.364,2.936)+vec2(.54,.48)*P.y;
      float radius=length(groundPool*vec2(.911,1.));
      float beam=1.-smoothstep(1.688,2.112,radius+.271*P.y+.039*grit);
      beam*=1.-smoothstep(2.44,2.75,P.y);
      float porch=lamp(vec3(.777,1.68,.48),1.41);
      float pool=max(beam,porch*.423);
      float value=dot(base,vec3(.293,.556,.151));
      vec3 unlit=vec3(.029,.036,.071)+mix(vec3(value),base,.74)*vec3(.187,.162,.184);
      if(meadow) unlit=mix(vec3(.083,.126,.103),vec3(.136,.137,.153),path);
      if(k==12) unlit=vec3(.197,.108,.147);
      if(k==6) unlit=vec3(.167,.081,.103);
      if(k==7) unlit=vec3(.354,.284,.147);
      vec3 lit=base*vec3(.79,.675,.487)+vec3(.04,.041,.027);
      if(meadow) {
        lit=mix(vec3(.353,.349,.149),vec3(.566,.465,.288),path);
        lit*=.786+.214*shadow+pigment*.28;
        // A few very thin reflections on the soaked track.
        float wet=noise(P.xz*vec2(2.9,25.));
        float shine=step(.78,wet)*smoothstep(.51,.89,noise(P.xz*2.6));
        lit+=vec3(.16,.15,.09)*shine;
        unlit+=vec3(.031,.045,.048)*shine;
      }
      if(k==8) {
        // The raincoat and cap catch a narrow highlight above the key value.
        float caught=1.-smoothstep(1.18,2.074,length(courier.xz-vec2(-.364,2.936)));
        pool=max(.28,max(.94*caught,beam));
        lit=base*vec3(.863,.795,.527)*(.775+.225*ramp);
        lit+=vec3(.218,.219,.196)*step(.79,shade)*smoothstep(.23,.72,value);
        if(value<.21)lit=base*vec3(.389,.327,.395);
      }
      vec3 dark=mix(unlit*(.669+.331*ramp),lit*(.76+.24*ramp),pool)*occ;
      col=mix(col,dark,night);
      // The small projected shadow also marks a landing point above water.
      if(trail && k!=8 && k!=1 && k!=3 && n.y>.62 && P.y<courier.y+.04){
        float gap=smoothstep(.02,1.6,courier.y-P.y);
        float penumbra=length((P.xz-courier.xz)*vec2(.84,1.));
        col*=1.-(.65-.34*gap)*(1.-smoothstep(.29-.15*gap,.63,penumbra));
      }
      if(k==9) col=mix(vec3(.97,.873,.586),vec3(.99,.905,.625),night);
      if(k==10) col=base;
      if(coverView>.5) {
        col=col*vec3(.898,.944,.948)+vec3(.024,.039,.034);
        if(k==8) {
          float straw=smoothstep(.48,.75,base.r)*smoothstep(.094,.249,base.r-base.b);
          col+=vec3(.029,.03,-.052)*straw*step(.45,shade);
        }
      }
      // Keep the local colours on the courier, change only the incident light.
      if(k==8 && study==1) {
        float down=smoothstep(-.51,.48,n.y);
        col=mix(col*vec3(.755,.738,.57),col*vec3(1.047,1.021,.892),down);
        col+=vec3(.071,.074,.047)*step(.81,n.y)*value;
      }
      if(k==8 && study==2) {
        float side=dot(n,normalize(vec3(-.81,.76,-.34)));
        float rim=step(.61,side);
        col=mix(col*vec3(.785,.81,.897)+vec3(.016,.023,.048),col*vec3(1.16,1.028,.822),smoothstep(-.56,.38,side));
        col+=vec3(.298,.23,.114)*rim*smoothstep(.24,.69,value);
        if(amberLight) {
          float lit=smoothstep(-.267,.377,side);
          col*=mix(vec3(.903,.738,.692),vec3(1.106,1.075,.81),lit);
          col+=vec3(.168,.153,.064)*step(.18,side)*smoothstep(.25,.59,value);
        }
      }
      if(k==8 && simplePrint){
        // Keep the coat and the face in flat local colour, with a single
        // step under the brim. Let the silhouette carry the expression.
        float plane=dot(n,normalize(vec3(-.51,.86,.32)));
        float shade=step(-.163,plane);
        if(P.y-courier.y<1.19*courierScale && P.y-courier.y>.91*courierScale) shade*=.642;
        col=mix(base*vec3(.811,.665,.525)+vec3(.039,.029,.016),
                base*vec3(1.05,1.017,.804)+vec3(.018,.017,.006),shade);
        if(base.r>.782 && base.b>.274)
          col=mix(col,base*vec3(1.,.938,.739),.518);
        if(raking){
          float side=dot(n,sunDir);
          float lit=mix(smoothstep(-.21,.48,side),step(.21,side),.57);
          if(P.y-courier.y>.916*courierScale && P.y-courier.y<1.57*courierScale) lit*=.39;
          col*=mix(vec3(.81,.687,.746),vec3(1.13,1.069,.872),lit);
          col+=vec3(.248,.204,.107)*smoothstep(.52,.67,side)*smoothstep(.24,.67,value);
        }
      }
      float farField=trail?0.:smoothstep(7.,15.,distance(P.xz,courier.xz));
      col=mix(col,mix(vec3(.94,.92,.65),vec3(.12,.19,.32),night),farField*.36);
      // Reserve the top quarter of alpha for the heavier character contour.
      gl_FragColor=vec4(col,k==8?.75+.25*ink:.678*ink);
    }`
});

const finish = new T.ShaderMaterial({
  uniforms, depthTest:false, depthWrite:false,
  vertexShader:`
    varying vec2 v;
    void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader:common+`
    varying vec2 v;
    uniform sampler2D paper, depth;
    uniform vec2 pitch;
    uniform vec3 lights[2];
    uniform float outlines, tint;
    // Orthographic depth is linear. For the low-angle studies undo
    // the projection (near 1, far 80) before measuring adjacent slopes.
    float distanceAt(vec2 uv) {
      float raw=texture2D(depth,uv).r;
      return (study==0 || overhead) ? raw*80. : 80./(80.-79.*raw);
    }
    vec2 contour(vec2 dir,float z,float hero){
      vec2 q=v+pitch*dir;
      float px=(study==0 || overhead)?scale:scale*6.2/z;
      float dz=(z-distanceAt(q))*px;
      // A nearly edge-on plane also has large depth steps. Subtract its
      // continuing slope so a roof facet does not turn into solid ink.
      vec2 prior=v-pitch*dir;
      if(any(lessThan(prior,vec2(0.)))||any(greaterThan(prior,vec2(1.)))) return vec2(0.);
      float back=(distanceAt(prior)-z)*px;
      dz-=clamp(back,min(0.,dz),max(0.,dz));
      float a=texture2D(paper,q).a;
      float other=step(.727,a);
      float coverage=mix(a/.678,(a-.75)*4.,other);
      // Ink sits mostly outside a silhouette. A narrow second stroke just
      // inside the model keeps a round cheek from breaking up at one pixel.
      float rim=coverage*smoothstep(.037,.106,dz);
      float inner=smoothstep(.115,.286,-dz)*hero*(1.-other);
      return vec2(max(rim,inner*.774),rim*other);
    }
    float rain(vec2 uv,float cells,float speed) {
      vec2 q=uv*vec2(cells,cells*.135);
      q.x-=q.y*3.95;
      q.y+=speed*clock+hash(vec2(floor(q.x),1.))*19.;
      float f=hash(floor(q));
      float width=1.-smoothstep(.032,.183,abs(fract(q.x)-.5));
      float len=1.-smoothstep(.037,.45,abs(fract(q.y)-.5));
      return step(.95,f)*width*len;
    }
    void main(){
      vec4 page=texture2D(paper,v);
      vec3 c=page.rgb;
      float hero=step(.727,page.a);
      float z=distanceAt(v);
      vec2 border=max(max(contour(vec2(0,1),z,hero),contour(vec2(0,-1),z,hero)),
                      max(contour(vec2(1,0),z,hero),contour(vec2(-1,0),z,hero)));
      float edge=border.x;
      vec2 p=gl_FragCoord.xy;
      float dots=hash(p)-.5;
      float fleck=noise(p*.364)-.5;
      float pulp=noise(p*.076)-.5;
      vec3 ink=mix(vec3(.126,.091,.041),vec3(.049,.023,.065),max(border.y,hero));
      ink=mix(ink,vec3(.025,.021,.036),night);
      float pen=clamp((.979+.139*border.y+.156*fleck)*edge*outlines,0.,1.);
      if(study==2) ink=mix(vec3(.059,.092,.116),ink,hero);
      if(amberLight) ink=mix(vec3(.081,.041,.094),vec3(.054,.017,.044),hero);
      if(simplePrint){
        float press=smoothstep(.11,.676,noise(p*.114));
        // Occasional heavier chisel strokes on the big outer edges.
        vec2 diag=max(max(contour(vec2(1,1),z,hero),contour(vec2(-1,-1),z,hero)),
                      max(contour(vec2(-1,1),z,hero),contour(vec2(1,-1),z,hero)));
        if(hero<.5){
          float broad=max(max(contour(vec2(2,0),z,hero).x,contour(vec2(-2,0),z,hero).x),
                          max(contour(vec2(0,2),z,hero).x,contour(vec2(0,-2),z,hero).x));
          pen=max(pen,max(diag.x,broad*.746)*press);
        }
        ink=mix(vec3(.075,.045,.075),vec3(.043,.021,.049),hero);
      }
      c=mix(c,min(ink,c*.55),pen);
      if(study==2) {
        c*=1.-.298*smoothstep(.315,.748,length(v-vec2(.474,.55)));
      }
      if(study==1){
        // A faint fluorescent halo and the irregular hum of an ageing ballast.
        float haze=0.;
        for(int i=0;i<8;i++){
          float phi=float(i)*2.4;
          vec2 q=v+vec2(sin(phi),cos(phi))*pitch*(2.+float(i)*.96);
          haze+=smoothstep(.82,1.,texture2D(paper,q).b);
        }
        c+=vec3(.012,.014,.008)*haze;
        float tick=floor(clock*18.);
        float brownout=step(.944,hash(vec2(tick,2.15)));
        c*=1.+.009*sin(clock*14.)-.064*brownout;
        c*=1.-.205*smoothstep(.28,.733,length(v-.5));
      }
      for(int i=0;i<2;i++){
        vec2 d=(lights[i].xy-v)/pitch;
        float glow=length(d)/scale;
        c+=vec3(.39,.331,.189)*(night+evening*.67)*exp(-glow*.128);
      }
      // Pale, uneven stock. Leave larger blocks of flat colour in the lights.
      float lum=dot(c,vec3(.29,.57,.14));
      float grain=tooth*(dots*.044+fleck*.023+pulp*.027)*(.46+.68*lum);
      c+=grain;
      c=mix(c,floor(c*32.+.5+.45*dots)/32.,tooth*.39);
      if(tint>.5 && tint<1.5) {
        c=mix(c,vec3(lum*1.14,lum*.94,lum*.71),.48)+vec3(.031,.013,.01);
      }
      if(tint>1.5 && tint<2.5) {
        vec3 low=mix(vec3(.074,.097,.185),vec3(.28,.53,.59),clamp(lum*2.,0.,1.));
        c=mix(low,vec3(1.,.97,.78),clamp(lum*2.-1.,0.,1.))+(c-lum)*.21;
      }
      if(tint>2.5) {
        // Two intersecting pencil strokes in the shadows of the print.
        vec2 h=p+vec2(fleck,pulp)*1.85;
        float slash=step(.77,fract((h.x+h.y)*.247));
        float crossHatch=step(.81,fract((h.y-h.x)*.216));
        float charcoal=.42*(1.-lum)+slash*.26*(1.-smoothstep(.24,.72,lum))
                     +crossHatch*.27*(1.-smoothstep(.06,.45,lum));
        charcoal=max(charcoal,max(edge*outlines*.88,1.-smoothstep(.04,.21,lum)));
        c=mix(vec3(.98,.898,.724),vec3(.129,.105,.153),clamp(charcoal,0.,1.));
        c+=tooth*(dots*.08+fleck*.053);
      }
      if(night>.01){
        vec2 uv=p*pitch.y;
        float streak=rain(uv,25.,1.84)+.66*rain(uv+.12,37.,2.36);
        c+=night*mix(vec3(.156,.201,.212),vec3(.546,.50,.292),smoothstep(.21,.49,lum))*streak;
      }
      c*=1.-(.112+night*.31)*smoothstep(.193,.749,length(v-.5));
      gl_FragColor=vec4(c,1.);
    }`
});
// Resolve the low-resolution drawing onto the display. A narrow transition
// between texel centres holds the staircase; slightly displaced chroma
// and a small surrounding wash soften the otherwise perfectly digital edge.
const drawing = new T.WebGLRenderTarget(1,1,{
  depthBuffer:false, minFilter:T.LinearFilter, magFilter:T.LinearFilter
});
const transfer = new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthWrite:false, depthTest:false,
  uniforms:{...uniforms, drawing:{value:drawing.texture}},
  vertexShader:finish.vertexShader,
  fragmentShader:common+`
    varying vec2 v;
    uniform vec2 pitch;
    uniform sampler2D drawing;
    void main(){
      vec2 p=v/pitch;
      if(simplePrint) {
        // Fixed to the print so the edges keep their shape between frames.
        p+=1.22*(vec2(noise(p*.118),noise(p.yx*.129+11.))-.5);
      }
      vec2 paper=fract(p);
      vec2 shift=vec2(noise(p*.381)-.5,noise(p.yx*.437)-.5)*.13*tooth;
      vec2 uv=(floor(p)+.5+sign(paper-.5)*.5*
          smoothstep(.248,.5,abs(paper-.5))+shift)*pitch;
      vec3 centre=texture2D(drawing,uv).rgb;
      vec3 a=texture2D(drawing,v+vec2(.49,.18)*pitch).rgb;
      vec3 b=texture2D(drawing,v-vec2(.49,.18)*pitch).rgb;
      vec3 c=mix(centre,(a+b)*.5,.181+.094*night);
      c.rb+=.052*tooth*(a.rb-b.rb)*vec2(1.,-1.);
      c+=tooth*(hash(gl_FragCoord.xy)-.5)*.024;
      gl_FragColor=vec4(c,1.);
    }`
}));
transfer.frustumCulled=false;

const print = new T.Mesh(new T.PlaneGeometry(2,2),finish);
print.frustumCulled=false;
function bakeSun(renderer, target=shadow) {
  background.overrideMaterial = new T.MeshBasicMaterial({side:T.DoubleSide});
  renderer.setRenderTarget(target);
  renderer.render(background,sun);
  background.overrideMaterial.dispose();
  background.overrideMaterial=null;
}
// Store both color and depth when the camera rests. Grass, water, the
// messenger and the bird can still move through the cached scenery.
const still = buffer(1,1);
const underlay = new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{art:{value:still.texture},zMap:{value:still.depthTexture}},
  vertexShader:finish.vertexShader,
  fragmentShader:`
    uniform sampler2D art, zMap;
    varying vec2 v;
    void main(){
      gl_FragColor=texture2D(art,v);
      gl_FragDepth=texture2D(zMap,v).r;
    }`
}));
underlay.frustumCulled=false;
let redraw=true;
function resizePrint(renderer,w,h) {
  page.setSize(w,h);
  drawing.setSize(w,h);
  const {clientWidth,clientHeight}=renderer.domElement;
  const dpi=min(1.5,devicePixelRatio,1680/clientWidth,1300/clientHeight);
  renderer.setSize(Math.round(clientWidth*dpi),Math.round(clientHeight*dpi),false);
  uniforms.pitch.value.set(1/w,1/h);
  redraw=true;
}
function draw(renderer,view=camera,scenery=null) {
  if(redraw && !scenery) {
    view.updateMatrixWorld();
    const [street, porch]=uniforms.lights.value;
    street.set(-2.242,2.474,1.83);
    porch.set(.777,1.736,.427);
    for(const l of [street,porch]) l.project(view).multiplyScalar(.5).addScalar(.5);
    still.setSize(page.width,page.height);
    renderer.setRenderTarget(still);
    renderer.render(background,view);
    redraw=false;
  }
  renderer.setRenderTarget(page);
  renderer.render(scenery || underlay,camera);
  renderer.autoClear=false;
  renderer.render(scene,view);
  renderer.autoClear=true;
  renderer.setRenderTarget(drawing);
  renderer.render(print,camera);
  renderer.setRenderTarget(null);
  renderer.render(transfer,camera);
}
