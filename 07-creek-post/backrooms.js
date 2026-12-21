'use strict';

function backrooms(renderer,view) {
  view.position.set(1.12,2.35,6.06);
  view.lookAt(0,1.86,0);
  const overhead=uniforms.overhead.value;
  const H=3.62, room=group(background);
  const wallPaint=0xe2c94e, black=0x392b1f;
  const walls=[
    // Centre x, centre z, width and depth of each partition.
    [-3.78,3.1,2.52,3.2],[-4.78,-2.5,2.51,2.17],
    [-2.05,-8.68,3.72,3.96],[-6.636,-4.75,.52,22.5],
    [3.75,-1.388,3.48,2.832],[6.77,2.676,7.29,.685],
    [5.662,-5.3,.516,24.31],[3.85,-7.05,1.99,2.22],
    [-2.78,-11.68,1.16,1.16],[.38,-13.6,1.24,4.12],
    [3.982,-14.43,1.866,9.25],[-4.92,-16.31,2.12,3.32],
    [-1.24,-19.36,4.88,2.42],[1.243,-25.878,25,.4]
  ];
  if(overhead) {
    // Section through the foreground return. The phone remains on the same wall.
    walls[4]=[3.75,-.723,3.48,1.502];
    walls[5]=[7.003,5.46,5.488,.647];
    walls[6]=[5.812,-7.193,.69,12.65];
    walls.push([7.5,1.19,.75,7.976],[.15,7.21,4.247,.62]);
  }
  // Project the same wall rectangles on to the carpet for contact shading.
  const distances=walls.map(([x,z,w,d])=>
    'dist=min(dist,boxDistance(P.xz-vec2('+x+','+z+'),vec2('+(w/2)+','+(d/2)+')));').join('\n');
  const material=studyMaterial(`
    float boxDistance(vec2 q,vec2 r){return length(max(abs(q)-r,vec2(0.)));}
    float luminaires(vec2 p) {
      vec2 grid=(p-vec2(-.54,1.372))/vec2(3.84,4.16);
      vec2 d=abs(fract(grid+.5)-.5);
      float strength=.51+.48*cos(d.x*4.12)*cos(d.y*3.18);
      return clamp(strength,0.,1.);
    }
    // Two staggered rows of small olive leaves, pressed into faded wallpaper.
    float sprig(vec2 q){
      q.x+=.5*mod(floor(q.y),2.);
      vec2 f=fract(q)-.5;
      float mark=abs(f.y+.49*abs(f.x));
      float leaves=1.-smoothstep(.035,.105,min(mark,abs(mark-.24)));
      return leaves*(1.-smoothstep(.169,.325,abs(f.x)));
    }
    void main(){
      int k=int(surface+.5);
      vec3 n=normalize(N);
      float reach=sceneDepth();
      float depth=smoothstep(9.,25.,reach);
      float lamps=luminaires(P.xz);
      float fine=hash(floor(P.xz*64.)+floor(P.y*65.))-.5;
      vec3 c=dye.rgb;
      float ink=dye.a;
      float pool=1.-smoothstep(.52,3.85,length((P.xz-vec2(-.51,.689))*vec2(.79,1.)));
      float unlit=smoothstep(10.5,16.,-P.z)*(1.-smoothstep(1.4,2.,abs(P.x-1.75)));
      float darkEnd=smoothstep(2.,6.9,-P.z)*smoothstep(2.28,4.36,-P.x);
      float occluded=max(unlit,darkEnd);
      if(k==45) {
        c=vec3(.109,.084,.076)+.026*noise(P.xz*4.);
      }
      if(k==40) {
        float dist=6.;
        ${distances}
        float fuzz=noise(P.xz*2.3)*.43+noise(P.xz*6.4)*.17+noise(P.xz*19.)*.13;
        float wear=noise(P.xz*1.582)+.46*fuzz;
        float stainEdge=1.-smoothstep(.404,.472,wear);
        // Traffic has worn a path through the pile. Old water marks collect
        // in the corners and an intermittent seam runs along each broadloom.
        float pile=hash(floor(P.xz*75.))-.5;
        float seam=1.-smoothstep(.003,.014,abs(fract((P.x+.43)/2.42)-.5));
        float nap=.448*lamps+.602*pool+.41*fuzz+.102*pile-.048*seam;
        c=mix(vec3(.388,.277,.086),vec3(.932,.788,.34),nap);
        if(overhead) {
          c=mix(c,vec3(.462,.321,.117),.19*stainEdge);
          c*=.866+.134*smoothstep(.0,.56,length(P.xz-vec2(.504,.175)));
        }
        c*=.89+.11*smoothstep(.24,1.03,wear)-.076*stainEdge;
        c*=.498+.502*smoothstep(.0,.684,dist);
        c*=.759+.241*smoothstep(0.,.131,dist);
        vec2 offset=P.xz-courier.xz;
        float soft=1.-smoothstep(.191,.743,length((offset-vec2(.142,-.241))*vec2(.91,.68)));
        if(overhead){
          c*=.646+.549*smoothstep(.467,1.,lamps+.26*pool);
          c*=1.-.59*smoothstep(2.15,5.23,P.z);
          c*=1.-.48*smoothstep(4.65,6.,P.x);
          c*=1.-.38*smoothstep(3.,5.2,-P.z);
        }
        c*=contact(offset)*(1.-soft*.54);
      }
      if(k==41){
        vec2 q=vec2(abs(n.z)>.5?P.x:P.z,P.y);
        float fibre=noise(q*vec2(35.,2.3));
        float sizing=noise(q*vec2(1.8,1.48));
        float strip=floor(q.x*1.174);
        float seam=1.-smoothstep(.001,.024,abs(fract(q.x*1.174)-.5));
        float fade=1.-smoothstep(7.,14.,reach);
        float stamped=sprig(q*vec2(3.52,3.59))*fade;
        float blot=noise(q*3.1)+.27*noise(q*8.6)+fibre*.134;
        float damp=1.-smoothstep(.24,.426,blot);
        float stain=(1.-smoothstep(.28,.943,P.y+.23*fibre))*(.42+.56*sizing);
        if(overhead) stamped*=1.317;
        float paper=.092*sizing+.074*fibre-.089*seam*fade+.073*hash(vec2(strip,2.))-.187*stamped;
        float above=smoothstep(.086,2.96,P.y);
        float dim=smoothstep(-2.4,-.02,n.z)*smoothstep(2.8,6.057,-P.z);
        float shade=smoothstep(.025,.12,P.y)*smoothstep(.22,.48,P.y);
        float field=.19+.474*lamps+.114*n.z-.234*abs(n.x)+.316*above;
        c=mix(vec3(.484,.343,.094),vec3(1.,.921,.402),field+paper);
        c*=1.-.331*stain-.103*damp-.188*(1.-smoothstep(.02,.31,3.62-P.y));
        c+=vec3(.063,.062,.048)*above;
        c*=.851+.149*shade;
        c*=1.-.428*dim;
        if(overhead){
          vec2 lampCenter=vec2(0.);
          if(P.z>0. && P.z<.04) lampCenter=vec2(3.685,2.919);
          else if(abs(P.z+1.415)<.02) lampCenter=vec2(-4.75,2.919);
          else if(abs(P.z+6.70)<.02) c+=vec3(.067,.166,.079)*(1.-smoothstep(.116,1.236,length(q-vec2(-1.491,2.563))));
          else if(abs(P.x+2.52)<.02) lampCenter=vec2(3.14,2.919);
          if(lampCenter.y>0.){
            vec2 o=q-lampCenter;
            float fall=length(vec2(max(0.,abs(o.x)-.636),o.y));
            c+=vec3(.368,.353,.244)*(1.-smoothstep(.144,1.912,fall));
          }
        }
        // The shadow of the phone falls a little below the mounting plate.
        if(P.z>0. && abs(P.z)<.04) {
          float gap=boxDistance(q-vec2(2.615,1.867),vec2(.254,.346));
          c*=.556+.444*smoothstep(.01,.16,gap);
        }
      }
      if(k==42){
        vec2 q=vec2(P.x+.54,P.z-1.372)/vec2(.96,1.04)+.5;
        vec2 d=abs(fract(q)-.5);
        float grid=1.-smoothstep(.004,.029+reach*.00086,.5-max(d.x,d.y));
        float tile=hash(floor(q));
        float leak=1.-smoothstep(.282,.356,noise(P.xz*.65)+noise(P.xz*4.)*.194);
        c=mix(vec3(.429,.377,.211),vec3(.873,.835,.553),lamps*.65+tile*.22+.071*fine);
        c*=1.-.28*grid-.228*leak;
      }
      if(k==43){
        c=mix(vec3(.968,1.,.683),vec3(1.,1.,.967),.43+.56*step(.4,fract(P.x*23.)));
      }
      if(k<=39 || k==44) {
        float key=clamp(.47+.35*n.y+.17*n.z-.14*n.x,0.,1.);
        float band=.422+.306*step(.27,key)+.28*step(.71,key);
        c=c*mix(.56+key*.49,band,.787)*vec3(1.,.94,.734);
        if(k==44) c*=.56+.449*lamps;
      }
      if(k!=43){
        if(k==46) c=dye.rgb*1.328;
        if(overhead){
          float front=smoothstep(3.33,5.06,P.z)*smoothstep(-1.743,.16,P.x);
          c*=1.-.75*front;
          c*=1.-.454*smoothstep(5.72,7.244,P.x);
          c*=1.-.293*smoothstep(4.56,6.66,-P.z);
        }
        c+=fine*.013;
        c*=1.-.841*occluded;
        c*=1.-.385*depth;
        c=mix(c,vec3(.18,.125,.047),.151*depth);
      }
      gl_FragColor=vec4(c,ink*.678*(1.-depth*.73));
    }
  `);
  for(const [x,z,w,d] of walls) {
    box(room,wallPaint,x,H*.5,z,w,H,d,0,.636,41);
    box(room,0x786026,x,.087,z,w+.058,.174,d+.058,0,.71,44);
    box(room,0xa1894b,x,.173,z,w+.068,.033,d+.068,0,.49,44);
    if(overhead) {
      box(room,0x61462c,x,H-.012,z,w+.122,.121,d+.122,0,.91,44);
      box(room,black,x,H+.062,z,w+.013,.054,d+.013,0,.55,45);
    }
    box(room,0xd9c777,x,H-.047,z,w+.049,.094,d+.049,0,.417,44);
  }
  // Keep the carpet running past the outermost corners on wide shots.
  box(room,0xbc9b42,0,-.054,-9,overhead ? 40 : 24,.105,overhead ? 52 : 35,0,.06,40);
  if(!overhead) {
    box(room,0x7b7052,0,H+.045,-9,24,.09,35,0,.2,42);

    for(let i=-2;i<=2;i++) for(let j=0;j<=6;j++){
      const x=-.54+3.84*i+(i===1&&j>0?-1.196:0),z=1.372-4.16*j;
      if((j>=3 && i===0))continue;
      box(room,0xb5a670,x,H-.04,z,1.922,.08,1.044,0,.64);
      box(room,black,x,H-.083,z,1.827,.029,.98,0,.471);
      box(room,0xf1f4cb,x,H-.106,z,1.775,.032,.914,0,.169,43);
    }
    for(const [x,z] of [[2.34,-.708],[-2.46,-3.828],[.42,-8.0]]){
      box(room,black,x,H-.022,z,.958,.064,1.039);
      for(let j=0;j<7;j++)box(room,0x928960,x,H-.069,z-.437+j*.141,.929,.032,.083);
    }
  } else {
    function strip(x,z,yaw=0){
      const fixture=group(room,x,2.919,z);
      fixture.rotation.y=yaw;
      box(fixture,black,0,0,0,1.913,.323,.251,.021,.96);
      box(fixture,0x978156,0,.111,.056,1.87,.081,.236,0,.45);
      for(const h of [-.076,.026]) box(fixture,0xfffaad,0,h,.142,1.639,.076,.081,.011,.02,43);
      for(const side of [-1,1]) box(fixture,0xcbba81,.87*side,-.011,.139,.088,.233,.106,0,.41);
    }
    strip(3.685,.038);
    strip(-4.75,-1.41);
    // Vacant service corridor. A dim emergency sign and shuttered vents.
    const exit=group(room,-1.491,2.563,-6.665);
    box(exit,0x242e1f,0,0,0,1.16,.49,.116,.02,.871);
    box(exit,0x40906b,0,0,.066,1.057,.388,.038,0,.261,46);
    const sign=0xecffd0;
    box(exit,sign,.014,0,.112,.672,.06,.018,0,0,46);
    for(const k of [-1,1])
      rod(exit,sign,[-.367,0,.119],[-.17,.14*k,.119],.043,.043,.03,46);
    for (const [x,y,z] of [[4.588,.59,.04],[-2.86,.51,-6.688]]) {
      box(room,0x674d2f,x,y,z,.875,.514,.072,.021,.773);
      for(let j=0;j<5;j++)
        box(room,0xc4aa68,x,y-.175+j*.086,z+.073,.779,.042,.055,0,.41);
    }
    strip(-2.51,3.14,PI/2);
  }

  function outlet(x,z,yaw){
    const a=group(room,x,.405,z);
    a.rotation.y=yaw;
    box(a,0xe5d489,0,0,0,.237,.268,.045,.013,.64);
    for(const y of [-.068,.061]) for(const s of [-1,1]) box(a,black,s*.029,y,.028,.022,.051,.011);
  }
  outlet(-2.51,2.096,PI/2);
  outlet(-1.63,-6.677,0);
  outlet(2,overhead ? -.794 : -1.98,-PI/2);
  outlet(3.34,-5.927,0);
  outlet(-3.51,-2.877,PI/2);

  // Two layers of paper have released from the plaster.
  function tear(x,y,z,w,h,yaw){
    const corner=group(room,x,y,z);
    corner.rotation.y=yaw;
    corner.scale.set(w,h,w);
    slab(corner,0x786446,[[0,0],[.28,.28],[.29,.44],[.61,.65],[.78,1],[1,.48],[.67,.21],[.61,.02]],.002,.004,0,.239);
    slab(corner,0xf0d792,[[0,0],[.35,.07],[.59,.02],[.79,.69],[.489,.327],[.351,.24]],.016,.009,0,.253).rotation.x=.329;
  }
  tear(-2.511,1.392,1.94,.321,.724,PI/2);
  tear(-.886,.396,-6.691,.206,.342,0);
  tear(-3.519,.118,-2.37,.388,.58,PI/2);

  // A disconnected burgundy telephone and a receiver hanging by its cord.
  const phone=group(room,2.59,1.951,.054);
  box(phone,0x4b2820,0,0,0,.477,.718,.136,.043);
  box(phone,0xaf3725,0,.031,.107,.448,.674,.141,.052);
  box(phone,0x491c1d,0,.154,.183,.263,.235,.024,.023);
  box(phone,0xfcdfa6,0,.185,.196,.17,.059,.01);
  for(let i=-1;i<=1;i++) for(let j=0;j<3;j++)
    box(phone,0xe9bf78,i*.077,-.053-j*.075,.189,.055,.041,.028,.006);
  for(const s of [-1,1]) box(phone,0x6d281c,s*.19,.097,.216,.061,.115,.08,.01);
  const cord=[];
  for(let j=0;j<=68;j++) {
    const t=j/68;
    cord.push([.113+.015*sin(j*2.26)+.014*sin(5*t),-.309-.588*t,.149+.018*cos(j*2.26)]);
  }
  tube(phone,0x231c11,cord,.016,.28,0,82);
  const handle=group(phone,.044,-1.105,.15);
  handle.rotation.z=-.326;
  box(handle,0x812621,0,.02,0,.093,.446,.126,.041);
  for(const s of [-1,1]) box(handle,0xbc3d2c,-.018,.214*s,.016,.153,.132,.196,.047);

  // A single undelivered letter gives the long empty floor its scale.
  const letter=overhead ? group(room,.507,.021,.188) : group(room,.828,.021,.41);
  if(overhead){
    letter.scale.setScalar(1.325);
    box(letter,0x6a4324,0,-.012,0,.608,.017,.426,.008,.789);
  }
  letter.rotation.y=overhead ? .146 : -.237;
  box(letter,0xfff3c6,0,0,0,.562,.023,.385,.008,.81);
  for(const side of [-1,1]) {
    rod(letter,0x7f5536,[.274*side,.016,-.176],[0,.016,.067],.013,.012,.185);
    rod(letter,0xb5784a,[.272*side,.015,.182],[.073*side,.016,.014],.009,.007,.1);
  }
  cyl(letter,0xc43727,0,.026,.044,.052,.046,.021,.36);
  studyBatch(room,material);
  // No sunlight reaches the carpet. The character uses its own warm bounce.
  bakeSun(renderer);
  return ()=>{};
}
