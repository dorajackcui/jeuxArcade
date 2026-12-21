'use strict';

// Reduced silhouettes at exactly the same registrations as the combined
// plate. The large forms have their own drawn profiles and solid side walls.
function simpleFoundry(renderer,openRoof=false) {
  const room=group(background);
  const material=studyMaterial((openRoof ? lateLight+roofLight : "")+`
    // The floor is a single wash. Paint a loose pool of amber around the
    // courier, with a dark mass across each end of the walkway.
    vec3 floorWash(vec2 d){
      vec2 q=vec2(.82*d.x-.574*d.y,.574*d.x+.82*d.y);
      float tooth=noise(P.xz*2.14)-.5;
      float r=length((q-vec2(.413,.101))*vec2(.968,.762));
      float pool=1.-smoothstep(1.9,3.088,r+.107*tooth+.069*sin(q.x*3.71));
      pool=mix(pool,step(.54,pool),.136);
      float halo=1.-smoothstep(1.57,4.721,r);
      vec3 col=mix(vec3(.141,.127,.164),vec3(.475,.353,.212),halo);
      col=mix(col,vec3(.845,.689,.389),pool*.853);
      float lip=step(3.14+.089*sin(1.468*P.x),P.z);
      float threshold=1.-smoothstep(.009,.061,abs(P.z-3.126-.083*sin(1.468*P.x)));
      col=mix(col,vec3(.147,.133,.181),lip*.896);
      col*=1.-threshold*.734;
      vec2 v=P.xz;
      float joint=abs(v.x+4.376+.033*sin(2.38*v.y));
      joint=min(joint,abs(v.x-2.49+.036*sin(1.83*v.y)));
      col*=1.-.432*(1.-smoothstep(.016,.039,joint))*(1.-lip);
      float fall=length(vec2(max(P.x+.488,0.),P.z-3.204));
      col*=.51+.49*smoothstep(.034,.205,fall);
      // Contact and one continuous drop shadow for the whole figure.
      float shade=1.-smoothstep(.277,.765,length((q-vec2(.041,.087))*vec2(.895,1.125))+.044*tooth);
      col*=mix(vec3(1.),vec3(.359,.323,.358),shade)*contact(d);
      float pipe=length(P.xz-vec2(-4.142,-1.351))-.87;
      float pier=length(max(abs(P.xz-vec2(3.68,-1.51))-vec2(1.08,.94),0.));
      col*=.387+.613*smoothstep(.0,.36,min(pipe,pier));
      col*=1.-.44*smoothstep(3.86,6.66,r);
      return col;
    }

    void main(){
      int k=int(surface+.5);
      vec3 n=normalize(N);
      vec3 col=dye.rgb;
      float grain=noise(P.xz*1.27+P.y*.57)-.5;
      float ink=dye.a;
      // Assign only two or three values to each form, without specular
      // highlights, rust flecks, small chips or brush scratches.
      if(k==60){
        col=floorWash(P.xz-courier.xz);
      } else if(k==61) {
        float plane=dot(n,normalize(vec3(.85,.462,.49)));
        col=mix(vec3(.231,.113,.129),vec3(.535,.216,.153),step(.126,plane));
        col=mix(col,vec3(.712,.336,.194),step(.888,plane));
      } else if(k==62) {
        col=mix(vec3(.451,.125,.106),vec3(.838,.261,.144),step(.579,n.y+.527*n.z));
        if(n.y>.775) col=vec3(.908,.403,.199);
      } else if(k==63) {
        col=mix(vec3(.129,.133,.166),vec3(.22,.284,.252),step(.48,n.z));
        if(n.y>.61) col=vec3(.369,.323,.261);
        col*=.77+.23*smoothstep(.063,1.52,P.y);
      } else if(k==64) {
        col*=mix(.62,.97,step(.286,n.y+.181*n.z));
        if(P.z>3.) col*=.76;
      } else if(k==65) {
        // The single highlight drifts inside the blue shape.
        vec2 w=P.xz-vec2(1.126,1.096);
        vec2 q=vec2(.819*w.x-.574*w.y,.574*w.x+.819*w.y);
        float u=q.x+.063*sin(clock*1.4);
        col=mix(vec3(.239,.343,.346),vec3(.429,.554,.484),step(-.461,u-.342*q.y));
        float a=length(vec2((u-.224)*.149,q.y+.11+.034*u));
        if(a<.06) col=vec3(1.,.892,.568);
      }
      ${openRoof ? 'col=skylight(k,n,col);' : ''}
      col+=grain*.021;
      if(k!=60 && k!=65) col*=1.-.254*smoothstep(3.08,5.46,length(P.xz-courier.xz));
      gl_FragColor=vec4(col,ink*.678);
    }
  `);

  const black=0x251a25, iron=0x363744, burnt=0xa0452f;
  box(room,0x66565c,0,-.114,0,36,.226,35,0,0,60);
  box(room,iron,-7.91,3,-2,1,7.2,17,0,.661,64);
  const back=group(room,.7,0,-6.09);
  back.rotation.z=-.152;
  slab(back,0x39303b,[[-6,-3],[9,-3],[9,2.14],[2.5,2.189],[1.74,1.856],
    [1.354,1.093],[-.808,1.118],[-1.56,1.46],[-6,1.31]],-2,1.13,0,.734,64);

  // One bent, swollen pipe. The wheel is cast in one piece with three
  // uneven openings so no extra lines appear where the spokes join.
  const pipe=group(room,-4.142,0,-1.351);
  pipe.rotation.y=.204;
  turned(pipe,burnt,[[.87,0],[.881,.32],[.768,1.65],[.799,2.419],[.769,2.805]],.92,61);
  tube(pipe,burnt,[[0,2.652,0],[0,3.842,0],[-.179,4.317,0],[-.667,4.606,0],
    [-1.32,4.738,-.043],[-3.127,4.924,-.089],[-6.49,4.841,0]],.752,.91,61,32);
  cyl(pipe,0x74392d,0,.149,0,.989,1.032,.295,.942,64,12);
  cyl(pipe,0x7e3829,0,2.73,0,.864,.862,.246,.92,64,13).rotation.z=.069;
  const wheel=group(pipe,.061,1.475,1.251);
  wheel.rotation.set(-.215,.187,.433);
  rod(wheel,iron,[0,0,-.765],[0,0,-.017],.273,.207,.92,64);
  const path=pts=>new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));
  const hoop=path([[-.937,.12],[-.866,.513],[-.548,.849],[-.083,.958],[.38,.917],[.734,.68],[.915,.261],[.943,-.183],[.785,-.531],[.38,-.854],[-.098,-.899],[-.53,-.787],[-.845,-.47]]);
  for(const opening of [
    [[-.155,.236],[-.146,.716],[-.357,.656],[-.611,.445],[-.706,.111],[-.66,-.187]],
    [[.096,.71],[.165,.216],[.693,-.153],[.719,.161],[.587,.455],[.35,.632]],
    [[.522,-.397],[.234,-.628],[-.148,-.651],[-.47,-.449],[0,-.142]]
  ]) hoop.holes.push(path(opening));
  shape(wheel,new T.ExtrudeGeometry(hoop,{depth:.163,bevelEnabled:false}),0xde482d,0,0,0,.959,62);
  rod(wheel,black,[0,0,.15],[0,0,.207],.161,.149,.428,66,7);

  // The chipped corner, the number and two bent rods carry the entire pier.
  const pier=group(room,3.68,0,-.61);
  pier.rotation.z=.061;
  slab(pier,iron,[[-1.042,-.17],[1.05,-.17],[1.092,3.35],[.899,6.19],[.158,6.02],
    [-.009,5.378],[-.922,5.165],[-.886,3.925],[-1.063,3.053]],-1.84,1.84,0,.931,63);
  for(const [x,h,dx] of [[-.536,5.193,-.469],[.503,6.096,.319]])
    tube(pier,0x4d3434,[[x,h-.3,-.34],[x,h+.416,-.339],[x+dx,h+.695,-.181]],.098,.845,64,9);
  box(pier,0x3f383d,0,.332,-.913,2.298,.838,2.111,0,.845,64);
  const number=group(pier,-.005,2.477,.023);
  number.rotation.z=-.119;
  const zero=path([[-.872,-.074],[-.769,.523],[-.483,.648],[-.211,.533],[-.058,.213],
    [-.107,-.356],[-.311,-.566],[-.728,-.519]]);
  zero.holes.push(path([[-.591,-.141],[-.511,-.33],[-.369,-.286],[-.326,.149],[-.421,.394],[-.551,.319]]));
  shape(number,new T.ExtrudeGeometry(zero,{depth:.023,bevelEnabled:false}),0xd4b074,0,0,0,0,66);
  slab(number,0xd4b074,[[.032,.267],[.016,.569],[.827,.631],[.907,.407],[.37,-.652],[.11,-.552],[.564,.341]],0,.022,0,0,66);

  // One solid rail at the cut edge of the platform.
  for(const x of [-2.94,-.574]){
    rod(room,0x823f31,[x,0,3.13],[x+.123,1.198,3.392],.108,.098,.84,64);
  }
  tube(room,0x824335,[[-5.26,1.265,3.46],[-2.791,1.196,3.421],[-.429,1.17,3.394],[.11,.649,3.336]],.122,.926,64,18);
  if(openRoof) reclaimed(room,pier);
  studyBatch(room,material);
  bakeSun(renderer);
  const pool=group(scene,1.126,.009,1.096);
  pool.rotation.set(-PI/2,.575,0,"YXZ");
  pool.scale.set(.912,.69,1);
  slab(pool,iron,[[-1.21,.021],[-1.018,.254],[-.627,.373],[-.466,.578],[-.183,.601],[.37,.421],
    [.84,.361],[1.103,.165],[1.19,-.038],[.991,-.227],[.32,-.293],[.043,-.569],
    [-.492,-.614],[-.841,-.464],[-.799,-.242]],0,.012,0,.55,65);
  studyBatch(pool,material);
  // Water movement uses the shared shader clock.
  return openRoof ? driftingDust(material) : ()=>{};
}

// Keep the simplified props. Only the light and the points where plants
// take root differ from the previous print.
const roofLight=`
  float opening(vec3 p) {
    vec2 v=p.xz-courier.xz-p.y*sunDir.xz/sunDir.y;
    vec2 a=vec2(dot(v,vec2(.812,.584)),dot(v,vec2(-.584,.812)));
    float s=a.y+.134*a.x-.158+.047*(noise(a*8.)-.5);
    float gap=1.-smoothstep(1.065,1.228,abs(s));
    float slot=1.-smoothstep(.118,.19,abs(s+1.627));
    return (gap+slot*.787)*(1.-smoothstep(2.17,4.05,abs(a.x-.117)));
  }
  vec3 skylight(int k,vec3 n,vec3 col){
    vec2 v=P.xz-courier.xz;
    float r=length(v);
    float fill=1.-smoothstep(1.27,4.98,r);
    float incidence=dot(n,sunDir);
    float light=opening(P)*shadeMap(n)*smoothstep(-.16,.071,incidence);
    float shade=castShadow(v,-1.764*sunDir.xz/sunDir.y);
    vec2 st=abs(n.y)>.72 ? P.xz : vec2(P.x-.573*P.z,P.y);
    float bite=noise(st*7.)*.22+.14*hash(floor(st*21.));
    float dry=noise(st*vec2(2.4,1.15))+.81*bite;
    if(k==60){
      float edge=1.-smoothstep(2.93,3.181,P.z);
      float beam=light*edge*(1.-.89*shade);
      vec3 paving=vec3(.143,.131,.169)+vec3(.212,.158,.079)*fill;
      col=mix(col,paving,.535*edge);
      col=mix(col,vec3(1.,.842,.476),beam*.952);
      col*=mix(vec3(1.),vec3(.307,.331,.319),shade)*contact(v);
      float seam=abs(P.z+2.188+.047*sin(P.x*2.63));
      col*=1.-.584*(1.-smoothstep(.018,.055,seam));
      // One worn safety stripe at the broken edge of the catwalk.
      if(abs(P.z-2.87)<.077 && dry>.481 && P.x<2.189)
        col=mix(col,vec3(.926,.67,.246),.449);
      float stain=noise(st*vec2(1.2,2.151))+.398*bite;
      float chip=step(.793,stain)*step(.415,noise(st*vec2(2.372,9.21)));
      col*=1.+(.093*(dry-.5)-.19*chip)*smoothstep(.69,2.01,r);
    }else if(k==61 || k==62){
      float rim=step(.245,incidence)+.467*step(.71,n.y);
      col*=vec3(.91,.853,.884)*(.8+.287*light);
      col+=vec3(.444,.251,.075)*rim;
      if(dry>.878) col=mix(col,vec3(.22,.133,.147),.441);
      if(k==62) col+=vec3(.117,.058,.016);
    }else if(k==63 || k==66){
      float split=step(3.87+bite+.149*P.x,P.y);
      if(k==63) {
        col*=.676+.324*step(.391,dry);
        col+=vec3(.207,.144,.066)*light;
        if(n.y>.58) col+=vec3(.223,.136,.061);
      }else if(dry<.308) col*=.649;
      col*=1.-.219*split;
    }else if(k==64){
      col+=vec3(.196,.133,.079)*step(.614,n.y)*(.45+.55*light);
      if(P.z>3.) col*=vec3(.813,.83,1.);
    }else if(k==65){
      vec2 w=P.xz-vec2(1.126,1.096);
      float u=dot(w,vec2(.819,-.574)), h=dot(w,vec2(.574,.819));
      col=mix(col,col*vec3(.074,.338,.503),shade);
      col+=light*vec3(.028,.104,.121);
      float wave=abs(h-.124-.029*sin(u*4.+clock*1.367));
      if(wave<.03 && abs(u-.025)<.347) col=vec3(.969,.858,.511);
    }else if(k==67){
      col=dye.rgb*(.792+.397*max(0.,incidence)+.418*light);
    }else if(k==68){
      return dye.rgb;
    }
    // Air catches the sun above the colour shapes, before the ink pass.
    float scatter=0.;
    float jitter=hash(gl_FragCoord.xy);
    for(int i=0;i<19;i++){
      vec3 p=P-viewRay()*(float(i)+jitter)*.34;
      float slot=opening(p);
      if(slot>.0) scatter+=slot*sunDepth(p);
    }
    return col+vec3(.014,.011,.005)*scatter;
  }
`;

function reclaimed(room,pier){
  // One vine over the chipped shoulder, with space around the number.
  for(let j=0;j<2;j++){
    const vine=group(pier,-.822+j*.32,5.377,.049);
    vine.rotation.z=-.104;
    for(let i=0;i<5-j*2;i++){
      const y=-i*.294;
      const leaf=group(vine,(i%2-.5)*.19,y,.099);
      leaf.rotation.z=i%2?.734:-.697;
      leaf.rotation.x=-.385;
      const h=random(.36,.631);
      slab(leaf,pick([0x7b8b32,0x999834,0x5b7237]),[[-.18,-.118],[-.104,.042],[.132,.031],
        [.221,-.158],[.181,-.38],[0,-h],[-.139,-.34]],0,.05,0,.372,67);
    }
  }
  for(const [x,z] of [[-2.884,.701],[2.689,-.064],[-3.161,.826]]){
    const g=group(room,x,0,z);
    g.rotation.y=.589;
    for(let i=-2;i<=2;i++){
      const h=random(.282,.617);
      slab(g,pick([0x92a42d,0xbebe43,0x6b772a]),[[-.055,0],[0,h*.627],[i*.146,h],[.071,.147],
        [.06,0]],.023*i,.013,0,.191,67).rotation.z=-.174*i;
    }
  }
}
function driftingDust(material){
  const cloud=group(scene);
  for(let i=0;i<14;i++){
    const x=random(-3.337,-.786);
    const y=random(2.116,4.267);
    const z=random(-2.48,.062);
    const r=random(.021,.043);
    box(cloud,0xffdb86,x,y,z,r,r,r,0,0,68);
  }
  studyBatch(cloud,material);
  return t=>cloud.position.set(.138*cos(t*.89),.192*sin(t*1.02),.071*sin(t*.763));
}
