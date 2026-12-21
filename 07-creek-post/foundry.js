'use strict';

function foundry(renderer,view,art='') {
  const sculpt=art==='form' || art==='combined';
  const lighting=art==='light' || art==='combined';
  const brush=art==='brush' || art==='combined';
  const overhead=uniforms.overhead.value;
  view.position.set(-1.54,2.68,6.12);
  view.lookAt(0,1.87,0);
  sun.position.set(-8.7,14,-8);
  sun.lookAt(0,0,-2);
  sun.updateMatrixWorld();
  uniforms.sunMatrix.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);

  uniforms.amberLight.value=lighting || art==='simple';
  uniforms.simplePrint.value=art==='simple';
  if(art==='simple') return simpleFoundry(renderer);
  if(art==='skylight'){
    afternoon(vec(-8.7,14,-6));
    return simpleFoundry(renderer,true);
  }
  const material=studyMaterial(`
    ${lighting ? '#define AMBER_LIGHT' : ''}
    ${lighting ? foundryLight : ''}
    ${brush ? '#define BRUSH' : ''}
    ${brush ? foundryBrush : ''}
    // Rust spreads around pits and runs down vertical faces in long streaks.
    // 50 masonry, 51 steel, 52 oxide, 53 marking, 54 floor, 55 sky,
    // 56 puddle, 57 leaves, 58 dust, 59 warning stripes.
    // Integrate the light in three gaps in the collapsed roof. Project each
    // point along the sun direction onto the floor to locate the shafts.
    float shafts(vec3 ray,float reach){
      float dust=0.;
      float jitter=hash(gl_FragCoord.xy);
      for(int i=0;i<30;i++){
        float d=3.36+.304*(float(i)+jitter);
        if(d>reach) break;
        vec3 pt=overhead ? P+(d-reach)*ray : cameraPosition+d*ray;
        vec2 p=pt.xz+pt.y*vec2(.621,.429);
        float slot=1.-smoothstep(.47,.667,abs(p.x+.351));
        slot+=.79*(1.-smoothstep(.08,.194,abs(p.x+.125*p.y+.991)));
        slot+=.7*(1.-smoothstep(.114,.233,abs(p.x-.771)));
        slot*=1.-smoothstep(1.,2.984,abs(p.y+.11));
        if(slot<.01) continue;
        vec3 q=(sunMatrix*vec4(pt,1.)).xyz*.5+.5;
        dust+=slot*step(q.z,texture2D(solar,q.xy).r);
      }
      return min(.56,dust*.031);
    }
    void main(){
      int k=int(surface+.5);
      vec3 n=normalize(N);
      float dist=sceneDepth();
      vec2 q=vec2(P.x+P.z*.77,P.y+.29*P.z);
      if(abs(n.y)>.73) q=P.xz;
      float chipped=noise(q*12.6)*.36+noise(q*3.81)*.44+noise(q*1.24)*.2;
      if(k==55){
        vec2 s=P.xy*vec2(.07,.13);
        float mass=noise(s)+.38*noise(s*4.2)+.15*noise(s*9.6);
        vec3 sky=mix(vec3(1.,.988,.761),vec3(.423,.751,.743),smoothstep(6.,24.,P.y));
        sky=mix(sky,vec3(1.,1.,.852),smoothstep(.85,.95,mass)*.68);
        gl_FragColor=vec4(sky,0.);
        return;
      }
      if(k==58) {
        gl_FragColor=vec4(dye.rgb*(.89+.18*sin(clock*2.8+P.x*4.)),0.);
        return;
      }
      vec3 base=dye.rgb;
      float grit=hash(floor(q*26.));
      float run=noise(q*vec2(8.1,.812));
      float pit=.75*chipped+.16*run+.09*grit;
      #ifdef BRUSH
      // Replace some of the stock speckle with the brush's larger masses.
      pit=mix(.51,pit,.66);
      #endif
      float foot=1.-smoothstep(0.,.49,P.y+.54*(pit-.6));
      float metal=0.;
      if(k==50 || k==59){
        if(k==59) base=mix(vec3(.165,.188,.177),vec3(.975,.722,.216),step(.45,fract(1.83*(P.x-P.y+.7*P.z))));
        base*=.944+.18*step(.562,pit)-.23*step(pit,.366)-.258*step(.73,run);
        base+=.255*(pit-.5);
        base=mix(base,vec3(.297,.353,.28),.65*foot);
      }
      if(k==51 || k==52){
        metal=1.;
        float scab=smoothstep(.618,.638,pit);
        base=mix(base,vec3(.648,.304,.131),scab*(k==51?.93:.69));
        base*=1.04+.11*step(.53,pit)-.33*step(pit,.389)-.183*run;
      }
      if(k==53){
        if(pit<.334) discard;
        base*=.76+.447*pit;
      }
      vec3 lightDir=normalize(vec3(-8.7,14.,-6.));
      float lambert=dot(lightDir,n);
      float band=.36*step(-.27,lambert)+.34*step(.28,lambert)+.3*step(.71,lambert);
      float sunlit=shadeMap(n);
      vec3 dim=base*vec3(.38,.51,.568)+vec3(.027,.061,.087);
      dim*=.708+.287*band+.149*n.y;
      vec3 day=base*vec3(1.25,1.062,.761)+vec3(.075,.071,.064);
      vec3 col=mix(dim,day*(.688+.31*band),sunlit*smoothstep(-.24,.06,lambert));
      // Bounce light on the faded number and the big handwheel.
      if(k==53) col+=vec3(.27,.208,.104);
      if(k==59) col+=base*.226;
      if(k==52 && P.x< -2.1 && P.z> -2.35) {
        float key=smoothstep(-.54,.59,dot(n,normalize(vec3(.8,.62,.261))));
        float wheel=step(-.796,P.z);
        col+=base*vec3(.684,.647,.43)*(.158+.842*key)*(.612+.48*wheel);
        col+=vec3(.228,.151,.062)*step(.703,n.y)*wheel;
      }
      float shine=dot(n,normalize(lightDir-viewRay()));
      col+=metal*step(.892,shine)*mix(vec3(.049,.121,.142),vec3(.31,.26,.125),sunlit);
      #ifdef AMBER_LIGHT
      col=blockColour(k,base,n,lambert,sunlit,shine,pit);
      #endif
      if(k==54 || k==56){
        if(k==54){
          // Pitted slabs and the remains of two parallel painted lines.
          #if !defined(AMBER_LIGHT) && !defined(BRUSH)
          col*=.782+.364*chipped+.159*step(.53,pit)-.226*step(pit,.397);
          #endif
          float stripe=abs(abs(P.x-.06)-1.64);
          if((stripe<.078||abs(stripe-.144)<.018) && pit>.433)
            col=mix(col,vec3(.987,.739,.258),.342+.602*sunlit);
        } else {
          vec2 uv=P.xz-vec2(1.29,1.08);
          float edge=length(uv*vec2(.67,1.29))+.78*(chipped-.5);
          if(edge>1.) discard;
          vec2 ripple=P.xz*vec2(3.,24.);
          float r=noise(ripple+vec2(.45*clock,0.));
          float glint=step(.756,r+sin(uv.y*12.+clock)*.055);
          float opening=step(abs(uv.x-.31*uv.y)+.832*(r-.5),.72);
          #ifdef AMBER_LIGHT
          col=mix(vec3(.094,.105,.186),vec3(.295,.532,.503),opening*.86+.112*r);
          col+=vec3(.347,.251,.084)*step(.673,uv.x+uv.y+r-.19);
          col=mix(col,vec3(1.,.97,.656),max(glint*opening,step(.935,edge)*.719));
          #else
          col=mix(vec3(.126,.235,.263),vec3(.496,.789,.765),opening*.82+.12*r);
          col=mix(col,vec3(1.,.978,.712),max(glint*opening,step(.935,edge)*.61));
          #endif
        }
        #ifdef BRUSH
        col=brushwork(k,col,n,shine,sunlit);
        #endif
        vec2 d=P.xz-courier.xz;
        float t=clamp(dot(d,vec2(.574,.397)),0.,1.);
        float castDistance=length(d-vec2(1.146,.793)*t);
        float shade=smoothstep(.481,.62,castDistance);
        if(overhead) {
          // The cap flares at the far end of the shadow. Two pointed ears
          // emerge above the brim, with a soft edge at floor level.
          vec2 u=vec2(dot(d,vec2(.822,.569)),dot(d,vec2(-.569,.822)));
          vec2 head=u-vec2(1.309,0.);
          float silhouette=length(head*vec2(1.,.922))-.538;
          vec2 ear=vec2(head.x-.354,abs(head.y)-.365);
          silhouette=min(silhouette,length(ear*vec2(.64,1.))-.129);
          float body=length(vec2(u.x-clamp(u.x,0.,.888),u.y))-.402;
          shade=smoothstep(-.036,.107,min(body,silhouette)+.021*grit);
        }
        col*=mix(vec3(.298,.372,.487),vec3(1.),shade);
        col*=contact(d);
        col*=.566+.434*smoothstep(.08,1.19,min(length(P.xz-(overhead?vec2(-4.142,-1.351):vec2(-3.06,-1.79))),length(max(abs(P.xz-vec2(3.68,-1.55))-vec2(.93,1.),0.))));
      }
      #ifdef BRUSH
      if(k!=54 && k!=56) col=brushwork(k,col,n,shine,sunlit);
      #endif
      if(overhead){
        float foreground=smoothstep(3.32,4.28,P.z);
        col*=mix(vec3(1.),vec3(.327,.473,.54),foreground);
        if(k==57) col+=base*.19;
      }
      float fog=1.-exp(-max(0.,dist-6.8)*.061);
      vec3 haze=mix(vec3(.419,.703,.688),vec3(.984,.963,.712),smoothstep(15.,45.,dist));
      #ifdef AMBER_LIGHT
      col=mix(col,vec3(.199,.169,.25),fog*.582);
      col=mix(col,vec3(1.,.797,.326),shafts(viewRay(),dist)*1.28);
      #else
      col=mix(col,haze,fog);
      col=mix(col,vec3(1.,.972,.673),shafts(viewRay(),dist));
      #endif
      gl_FragColor=vec4(col,.678*dye.a*(1.-.91*fog));
    }
  `);

  const mill=group(background), steel=0x44626a, iron=0x2b3c40, red=0xbc4825, rust=0x893b25;
  const cement=0xb2a583;
  // A field of cracked concrete slabs.
  for(let i=-4;i<=4;i++) for(let j=-6;j<=(overhead ? 4 : 1);j++){
    box(mill,pick([0x918670,0x988c74,0x988e7d,0xa0987f]),.31+i*2.48,-.142,-.47+j*2.19,2.45,.283,2.16,.018,.287,54);
  }
  if(overhead) {
    // Continue the floor past the dock without changing the seeded debris.
    for(let i=-7;i<=7;i++) for(let j=-6;j<=8;j++){
      if(abs(i)>4 || j>4)
        box(mill,0x827a6b,.31+i*2.48,-.142,-.47+j*2.19,2.45,.283,2.16,.018,.287,54);
    }
  }
  box(mill,iron,0,-.35,-5,overhead ? 40 : 23,.3,overhead ? 48 : 20,0,0);
  // Counterweights and beams of a roof with a missing central span.
  function girder(x,y,z,w,h,d) {
    box(mill,iron,x,y,z,w,h,d*.48,0,.79,51);
    for(const v of [-1,1]) box(mill,steel,x,y+v*h*.482,z,w,.066,d,0,.662,51);
  }
  function pillar(x,z) {
    box(mill,iron,x,4,z,.24,8,.51,0,.725,51);
    for(const i of [-1,1]) box(mill,steel,x,4,z+i*.252,.51,8,.083,0,.753,51);
    box(mill,cement,x,.445,z,.89,.89,.89,.025,.69,50);
  }
  for(const z of [-4.8,-10.9]){
    for(const x of [-4.6,6.6]) pillar(x,z);
    girder(1,5.91,z,14,.441,.52);
    for(let i=0;i<11;i++) {
      const x=i*1.19-5.2;
      rod(mill,steel,[x,5.98,z],[x+1.19,7.29,z],.089,.089,.62,51);
      rod(mill,steel,[x,7.29,z],[x+1.19,5.98,z],.068,.068,.62,51);
    }
    girder(1,7.38,z,14,.3,.42);
  }
  box(mill,steel,-6.7,3,-4,1,9,19,0,.6,51);
  if(!overhead) box(mill,steel,7.9,3,-5,1,9,19,0,.6,51);
  // Moss-stained concrete pier with a broken corner and faded bay number.
  const pier=group(mill,3.68,0,-.61);
  const crown=overhead ? [[1,6.48],[.4,6.42],[.29,6.066],[-.186,5.973],[-.27,5.37],[-1,5.213]]
                       : [[1,7],[-1,7]];
  if(sculpt) brokenCrown(pier,rust);
  else if(overhead){
    for(let i=0;i<5;i++){
      const x=-.863+.362*i,y=5.18+.304*i;
      tube(pier,rust,[[x,y-.281,-.21],[x,y+.44,-.238],[x-.297,y+.793,-.197]],.045,.791,51);
    }
  }
  slab(pier,cement,[[-1,0],[1,0],...crown,[-1,3.97],[-.89,3.91],[-.92,3.54],[-.73,3.42],[-.94,3.25],[-1,3.27]],-2,2,0,.792,50);
  box(pier,steel,0,.626,-1,2.04,1.25,2.04,0,.664,51);
  box(pier,0xe9a72c,0,1.12,-1,2.06,.42,2.06,0,.499,59);
  box(pier,iron,0,.18,-1,2.27,.36,2.28,.034,.758,51);
  const sign=group(pier,-.061,2.26,.012);
  if(sculpt) sculptSign(pier,sign,steel,iron,rust);
  const paintMark=points=>slab(sign,0xffecb2,points,0,.009,0,.058,53);
  const half=[[-.41,.542],[-.586,.542],[-.75,.388],[-.75,-.389],[-.572,-.546],[-.41,-.546],[-.41,-.356],[-.492,-.356],[-.532,-.314],[-.532,.318],[-.499,.35],[-.41,.35]];
  paintMark(half);
  paintMark(half.map(([x,y])=>[-x-.772,y]));
  paintMark([[.104,.54],[.779,.54],[.779,.36],[.408,-.546],[.141,-.546],[.526,.34],[.104,.34]]);
  for(let j=0;j<3;j++) box(pier,0xb69068,-.68+.169*j,1.542,.01,.112,.071,.02,0,.07,53);
  // A cast-iron valve on a double flanged steam main.
  const pipe=overhead ? group(mill,-4.142,0,-1.351) : group(mill,-3.06,0,-1.79);
  if(overhead) pipe.rotation.y=.204;
  if(sculpt) sculptValve(pipe,iron,steel,red,rust); else {
    const flange=(y,r)=> {
      cyl(pipe,rust,0,y,0,r,r,.146,.841,52,24);
      for(let j=0;j<10;j++) cyl(pipe,steel,sin(j*.628)*(r-.083),y,cos(j*.628)*(r-.083),.062,.062,.255,.623,51,6);
    };
    cyl(pipe,red,0,1.695,0,.54,.54,3.64,.893,52,32);
    flange(.28,.788);
    flange(2.374,.69);
    flange(2.53,.69);
    tube(pipe,red,[[0,3.5,0],[0,3.89,0],[-.17,4.32,0],[-.57,4.55,0],[-1.3,4.55,0],[-2.85,4.55,0]],.538,.865,52,24);
    rod(pipe,rust,[0,1.413,0],[0,1.413,.804],.348,.348,.782,52,18);
    rod(pipe,iron,[0,1.413,.78],[0,1.413,1.309],.121,.121,.759,51);
    rod(pipe,steel,[0,1.413,.642],[0,1.413,.796],.428,.428,.742,51,20);
    const valve=group(pipe,0,1.413,1.174);
    valve.rotation.z=.142;
    shape(valve,new T.TorusGeometry(.57,.076,7,32),0xff4a17,0,0,0,.945,52);
    for(let i=0;i<6;i++) rod(valve,0xd43211,[0,0,.039],[.57*sin(i*PI/3),.57*cos(i*PI/3),0],.067,.041,.844,52);
    rod(valve,0x692822,[0,0,-.079],[0,0,.159],.146,.141,.789,52);
    rod(valve,0xdba15e,[0,0,.159],[0,0,.23],.092,.092,.67,51,6);
  }
  for(const [x,z,h,r] of [[-1.23,-.34,6.8,.32],[.087,-1.29,8,.18],[.79,-.891,4.12,.154]]){
    cyl(pipe,steel,x,h/2,z,r,r,h,.893,51);
    for(let y=.54;y<h;y+=1.82) cyl(pipe,rust,x,y,z,r+.072,r+.072,.146,.74,52);
  }
  // Elevated service gallery and furnace tanks.
  function gallery(x,y,z,w){
    girder(x,y,z,w,.267,.84);
    for(let i=0;i<=w;i++) rod(mill,0xd67d28,[x-w/2+i,y,z+.37],[x-w/2+i,y+1.19,z+.37],.039,.039,.61,52);
    for(const a of [.54,1.19]) rod(mill,0xd67d28,[x-w/2,y+a,z+.37],[x+w/2,y+a,z+.37],.047,.047,.592,52);
  }
  gallery(-2.46,2.61,-7.41,5);
  gallery(6.67,3.29,-8.986,6);
  for(const [x,z,r,h] of [[-3,-9.68,1.97,7.8],[5.56,-11,1.56,5.4],[7.46,-6.702,1.51,7.2]]) {
    cyl(mill,steel,x,h/2,z,r,r,h,.82,51,28);
    for(let y=.6;y<h;y+=1.66) cyl(mill,rust,x,y,z,r+.069,r+.069,.093,.79,52,28);
    cyl(mill,iron,x,h+.27,z,r*.489,r+.082,.54,.792,51);
  }
  for(let i=0;i<16;i++) {
    box(mill,steel,4.29,.216+i*.21,-5.703-i*.192,1.25,.114,.203,0,.56,51);
  }
  for(const x of [3.71,4.87]) {
    rod(mill,red,[x,1.209,-5.702],[x,4.489,-8.792],.059,.059,.761,52);
    for(let i=0;i<6;i++) rod(mill,red,[x,.216+i*.63,-5.703-i*.576],[x,1.204+i*.63,-5.703-i*.576],.046,.046,.726,52);
  }
  // Jagged lower wall, trees of rebar, hanging power cables.
  slab(mill,steel,[[-9,-2],[12,-2],[12,3.4],[6,3.4],[5,2.9],[3.8,2.89],[3,2.4],[2.51,2.39],[2.12,1.91],[1.63,1.93],[.8,1.61],[-.603,1.71],[-2,2.54],[-9,3.24]],-13.22,.59,.016,.65,50);
  for(const [x,z,dip,end] of [[-4,-4.47,3.78,5.32],[-5,-4.36,2.963,5.6],[-4,-4.63,3.821,6.15],[.48,-10.14,4.232,7.38]]) {
    tube(mill,iron,[[x,6.39,z],[.63,dip,z+.231],[3.41,dip+.326,z+.118],[6.5,end,z]],.034,.634,51,29);
  }
  decay(mill,sculpt);
  if(overhead) {
    // Broken loading dock and machinery in front of the camera.
    girder(2.4,.036,3.421,13.3,.45,.65);
    if(sculpt) sculptDock(mill,iron,steel,red,rust); else {
      for(const x of [-2.73,-1.2,.34,3.96,5.52,7.05]){
        rod(mill,rust,[x,.2,3.431],[x,1.31,3.431],.066,.063,.861,52);
      }
      for(const y of [.699,1.296]){
        rod(mill,red,[-6,y,3.43],[.34,y,3.43],.073,.073,.847,52);
        rod(mill,red,[3.96,y,3.43],[8,y,3.43],.073,.073,.847,52);
      }
      for(const [z,r,h] of [[1.38,.324,5.61],[2.068,.22,4.69]]){
        cyl(mill,iron,6.74,h/2,z,r,r,h,.742,51);
        for(let y=.39;y<h;y+=1.121) cyl(mill,rust,6.74,y,z,r+.061,r+.061,.133,.74,52);
      }
    }
    for(const [y,a] of [[4.8,.62],[4.3,.55],[3.937,.33]]){
      tube(mill,iron,[[6.74,y,1.38],[6.26,y-a,2.419],[5.05,y-1.591,4.25],[4.21,y-1.812,5.81],[1,y,9.55],[-1.75,y+.54,11.79]],.033,.821,51,22);
    }
  }
  studyBatch(mill,material);
  if(sculpt) warpCastings(mill.children[0].geometry);
  bakeSun(renderer);

  // The distant skyline sits outside the shadow atlas.
  const skyline=group(background);
  box(skyline,0x94d0b8,7,9,-46,96,65,.5,0,0,55);
  for(let j=0;j<10;j++) {
    const h=random(3.28,6.97);
    box(skyline,steel,j*3-7,h/2,-29+random(-3,3),3.07,h,5,0,.55,51);
  }
  for(const [x,z,h,r] of [[1,-24,15,.71],[4.01,-22,11,.619],[7,-31,14.9,.89],[10,-24,10,.624]]) {
    cyl(skyline,0xc0784b,x,h*.5,z,.74*r,r,h,.48,52,16);
    for(let j=0;j<3;j++) cyl(skyline,0xe9dec3,x,h-.927-j*1.604,z,.813*r,.828*r,.73,.55,50);
    cyl(skyline,iron,x,h,z,.88*r,.88*r,.38,.53,51);
  }
  studyBatch(skyline,material);

  const pool=group(scene);
  box(pool,steel,1.3,.005,1.08,4.64,.009,2.92,0,0,56);
  studyBatch(pool,material);
  const motes=Array.from({length:4},()=>group(scene));
  for(let i=0;i<67;i++){
    const y=random(.085,5.6), x=random(-1.434,1.354)-y*.621, z=random(-3.49,1.554)-y*.429;
    const r=random(.009,.024);
    ball(motes[i%4],pick([0xffeb89,0xfff8d6,0xffdd7e]),x,y,z,r,r*1.13,r,0,58,5);
  }
  for(const layer of motes) studyBatch(layer,material);
  return t=>motes.forEach((layer,i)=>{
    const phase=t*(.497+.121*i)+2.4*i;
    layer.position.set(.11*sin(phase),.136*cos(phase),0);
    layer.rotation.y=.075*sin(phase*.711);
  });
}

// Broken pieces of the kiln housing. Leave a clear passage behind the courier.
function decay(mill,sculpt) {
  const iron=0x354046, rust=0x914127, stone=0x9b9781;
  const ruin=group(mill,1.32,0,-7.68);
  slab(ruin,stone,[[-1.6,-.2],[2.26,-.2],[2.26,2.84],[2.034,2.72],[1.93,2.21],[1.585,2.244],[1.4,1.52],[1.11,1.27],[.91,1.35],[.75,.834],[.189,.699],[.122,.394],[-1.2,.358]],0,.441,.023,.721,50);
  for(let j=0;j<6;j++) {
    const x=.31*j+.32, y=x*1.13-.185;
    tube(ruin,rust,[[x,y,.22],[x,y+.734,.22],[x-random(.091,.434),y+1.015,.423]],.036,.72,51);
  }
  // Sloping sections from the collapsed roof.
  for(const [x,y,z,l,a] of [[-2.09,.78,-5.32,4.11,-.49],[5.34,.963,-3.71,5.17,.437],[.963,.211,-6.81,2.87,.212]]){
    const strut=group(mill,x,y,z);
    strut.rotation.z=a;
    box(strut,iron,0,0,0,l,.27,.17,0,.704,51);
    for(const s of [-1,1]) box(strut,rust,0,s*.134,0,l,.059,.434,0,.631,52);
  }
  // Localised fractures instead of a uniform procedural crack texture.
  function split(p,x,y,z,a,depth) {
    let w=.028*depth;
    for(let j=0;j<5;j++) {
      const b=a+random(-.758,.758), l=random(.074,.234)*depth;
      const x2=x+cos(b)*l,y2=y+sin(b)*l;
      rod(p,0x302d2b,[x,y,z],[x2,y2,z],w,w*.667,.045,51);
      if(j===1 && depth>1) split(p,x2,y2,z,a+1.09,depth*.53);
      x=x2; y=y2; w*=.668;
    }
  }
  split(mill,2.793,3.32,-.59,-1.1,1.346);
  split(mill,4.667,1.551,-.599,2.4,1.38);
  const floor=group(mill,0,.003,0);
  floor.rotation.x=-PI/2;
  for(const [x,z,a] of [[-2.1,-.28,.241],[.195,-1.5,-.378],[-2.9,1.91,.067],[2.56,.097,2.71],[.33,1.529,-2.03]]) split(floor,x,-z,.001,a,1.326);

  const boulders=[stone,0x687475,0xa79e80,0x716955,0x807a67];
  function scree(x,z,r,h,count) {
    for(let i=0;i<count;i++){
      const a=random(0,TAU),d=sqrt(random()),size=(1.-.88*d)*random(.246,1.)*h;
      const g=group(mill,x+r*d*cos(a),size*.21,z+r*d*sin(a)*.69);
      g.rotation.set(random(-.312,.422),random(0,TAU),random(-.548,.637));
      const b=size*random(.472,.886);
      slab(g,pick(boulders),[[-size*.6,-.52*b],[size*.66,-.52*b],[size*.718,b*.095],[size*.24,b*.58],[-size*.42,b*.41]],-size*.325,size*.65,0,.63,50);
    }
  }
  for(const args of [[-3.31,.28,1.134,.663,32],[3.29,-.358,1.417,1.14,53],[2.19,-6,2.94,2.24,46],[-2.94,-4.31,1.831,1.492,42],[2.193,2.14,1.105,.69,28],[-2.59,2.17,.989,.64,30]]) scree(...args);

  // Grass grows in small fans along the edges of broken masonry.
  function tuft(x,z,h) {
    const plants=[0x8d9c41,0x59662e,0x7c8e42,0xabac49,0xcad254];
    for(let j=0;j<12;j++){
      const g=group(mill,x+random(-.092,.092),0,z+random(-.092,.092));
      g.rotation.y=random(0,TAU);
      const y=h*random(.34,1.24), lean=h*random(.11,.84),w=y*random(.043,.169);
      slab(g,pick(plants),[[-w,0],[0,y*.52],[lean,y],[w,y*.48],[w,0]],0,.005,0,.114,57);
    }
  }
  for(const [x,z,h] of [[-2.59,.083,.548],[-2.74,-.51,.47],[-2.34,.45,.33],[2.366,-.537,.81],[3.19,.159,.422],[2.81,.25,.514],[2.376,1.95,.524],[2.124,2.109,.324],[-2.33,1.968,.533],[-2.579,1.769,.557],[1.95,-4.452,.831],[-1.39,-4.58,.85],[.086,-5.37,.38]]) tuft(x,z,h);
  // Trails of ivy clasp the upper edge of the pier and a rail.
  for(const [x,y,z,l] of [[2.71,5.55,-.417,2.48],[3.02,5.518,-.413,1.99],[3.35,5.509,-.391,1.3],[-.21,3.81,-6.775,1.693],[-.62,3.81,-6.773,1.09]]){
    let X=x, Y=y;
    for(let j=0;j<l/.14;j++) {
      const nextX=x+.092*sin(j*.493)+random(-.036,.036);
      const nextY=Y-.143;
      rod(mill,0x53623a,[X,Y,z],[nextX,nextY,z],.028,.027,.28,57);
      const sign=j%2?1:-1;
      const leaf=group(mill,X,Y,z+.031);
      leaf.rotation.z=sign*random(.258,1.037);
      leaf.rotation.y=random(-.637,.63);
      const size=random(.729,1.121)*(sculpt?1.45:1);
      leaf.scale.setScalar(size);
      slab(leaf,pick([0x7b983d,0x929c3a,0x566c47,0xb7b440]),[[-.122,-.114],[-.066,0],[.04,.023],[.156,-.084],[.012,-.327]],0,.037,0,.651,57);
      X=nextX;Y=nextY;
    }
  }
}
