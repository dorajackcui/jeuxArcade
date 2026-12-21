'use strict';

function makeCourier(simple=false,school=false) {
  const root=group(scene,0,0,2.8), body=group(root), head=group(body,0,1.29,.02);
  const face=group(head), coat=group(body), tail=group(body,-.22,.43,-.18);
  const eyes=[], legs=[], arms=[];
  const cream=0xf6d5a4, ginger=0xbe673e, amber=0xecad53, dark=0x271b2e,
        scarlet=0xc64f46, butter=0xffeb79, band=0x855138, leather=0x92502b;

  // Flared rain slicker, piping, red kerchief and cross-body saddle bag.
  turned(coat,butter,[[0,.22],[.32,.22],[.39,.245],[.395,.3],[.315,.68],[.224,.79],[0,.8]],1);
  if(!simple){
    cyl(coat,0xc98340,0,.25,0,.394,.386,.032,.4);
    for(const y of [.37,.49,.61]) ball(coat,0x733329,.033,y,.383-(y-.36)*.23,.033,.034,.026,.55);
  }
  tube(coat,leather,[[-.253,.73,.09],[-.21,.704,.255],[-.066,.61,.337],[.166,.46,.33],[.36,.32,.18]],.042,.69);
  const bag=group(coat,.384,.38,.13);
  bag.rotation.set(.11,.95,-.11);
  box(bag,0x70362b,0,0,0,.4,.355,.173,.052,.98);
  if(!simple){
    box(bag,0xc0632e,0,.066,.077,.4,.199,.092,.04);
    box(bag,0xffc652,0,-.013,.137,.096,.088,.024,.016,.43);
  }
  ball(coat,scarlet,0,.79,0,.35,.11,.365,.94);
  slab(coat,scarlet,[[-.18,.806],[.17,.803],[-.06,.612]],.337,.034);
  for (let i=0;i<2;i++) {
    const flap=ball(coat,i?0xad3942:0xd96253,-.355,.717-i*.099,-.256,.28,.078,.09);
    flap.rotation.set(.2,-.65,.37+i*.23);
  }
  for (const side of [-1,1]){
    const a=group(body,side*.315,.675,0);
    ball(a,amber,0,-.11,0,.13,.18,.133,.9);
    ball(a,butter,0,-.065,0,.132,.15,.14,.6);
    ball(a,cream,0,-.256,.01,.104,.099,.11,.95);
    if(school) a.scale.setScalar(1.126);
    arms.push(bake(a));
    const leg=group(root,side*.19,.287,0);
    cyl(leg,0x514152,0,-.063,0,.087,.082,.15);
    ball(leg,0xcd552e,0,-.185,.063,.145,.104,.187,1);
    ball(leg,dark,0,-.242,.064,.145,.048,.183,.88);
    cyl(leg,0xe86b38,0,-.125,0,.129,.119,.11);
    if(school){
      leg.scale.set(1.22,1.,1.26);
      leg.position.z=.049;
    }
    legs.push(bake(leg));
  }
  // A curved tail with painted rings.
  const path=new T.CatmullRomCurve3([[0,0,0],[-.29,-.067,-.16],[-.557,.03,-.23],[-.61,.216,-.22],[-.554,.31,-.2]].map(q=>vec(...q)));
  for(let i=0;i<22;i++){
    const q=path.getPoint(i/21);
    const colour=simple ? ginger : (i%7<3 ? 0xb24728 : amber);
    ball(tail,i>18?cream:colour,q.x,q.y,q.z,.082,.086,.082,.89,0,8);
  }
  bake(tail);
  // The ears project above the crown. Keep the muzzle facing slightly uphill.
  ball(face,cream,0,0,0,.568,.518,.494,1,0,32);
  for(const side of [-1,1]) {
    const ear=group(face,side*.395,.31,-.018);
    ear.rotation.z=-side*.31;
    slab(ear,ginger,[[-.171,0],[0,.38],[.171,0]],-.088,.13,.047,.98);
    slab(ear,0xffad86,[[-.111,.067],[0,.308],[.111,.067]],.09,.021,.013,.57);
    const x=side*.234;
    const eye=group(head,x,.003,.449);
    eye.rotation.y=side*.41;
    // Tall ink ovals with an unprinted crescent along one edge.
    eye.rotation.z=.097;
    ball(eye,0x39312b,0,0,0,.105,.187,.041,.16);
    ball(eye,0xffefd1,0,.003,.012,.09,.164,.041,.04);
    ball(eye,dark,.025,.023,.028,.069,.146,.036,.02);
    rod(eye,0x36252d,[.011,-.147,-.015],[.014,-.217,-.023],.015,.009,.01);
    if(simple) eye.scale.x=school?1.204:1.1;
    eyes.push(bake(eye));
    if(simple) continue;
    const cheek=ball(face,0xe69050,side*.373,-.135,.352,.083,.046,.029,.08);
    cheek.rotation.set(.25,side*.75,0);
    for(let i=0;i<2;i++)
      rod(face,0x55312a,[side*.436,-.061-i*.086,.306],[side*(.636-.036*i),-.042-i*.123,.306],.015,.009,.06);
  }
  // Russet patch over one ear, small embroidered mouth and nose.
  const patch=ball(face,ginger,-.319,.147,.163,.243,.244,.246,.07,0,20);
  patch.rotation.z=.31;
  ball(face,0x6a322d,0,-.076,.498,.036,.027,.021,.02);
  for (const d of [-1,1])
    tube(face,dark,[[0,-.102,.49],[.037*d,-.14,.482],[.079*d,-.126,.478]],.012,.02,0,6);

  // Sun-faded canvas cap, patched at the temple.
  const hat=group(face,.021,.357,.022);
  hat.rotation.set(.115,.038,-.087);
  cyl(hat,band,0,.015,0,.445,.405,.119,.99);
  ball(hat,0xf3c786,0,-.023,.138,.558,.084,.47,.97,0,24);
  if(!simple) cyl(hat,0xef9454,0,.016,0,.447,.444,.039,.35);
  ball(hat,0xdeb36f,0,.134,.009,.494,.21,.497,.98,0,24);
  if(!simple){
    ball(hat,0xb56144,0,.344,.009,.061,.026,.064,.58);
    for(const d of [-1,1]) ball(hat,0xe6af54,d*.39,.007,.208,.043,.045,.04,.45);
    const pin=group(hat,.078,.122,.505);
    pin.rotation.x=-.29;
    box(pin,0xfce5b5,0,0,0,.228,.15,.048,.022,.92);
    for(const d of [-1,1]) rod(pin,0x76392c,[d*.098,.052,.028],[0,-.016,.029],.011,.013,.1);
  }
  // Embroidered repair on the top of the cap.
  // Project a crooked quadrilateral and stitching onto the curved crown.
  function crown(x,z,h=0) {
    return [x,.143+h+.21*sqrt(max(.003,1-(x/.494)**2-((z-.009)/.497)**2)),z];
  }
  function repair(x,z,w,d,cloth) {
    const pt=(i,j,h=0)=>crown(x+(i-.5)*w+(j-.5)*.026,z+(j-.5)*d-(i-.5)*.028,h);
    const verts=[];
    for(let i=0;i<5;i++) for(let j=0;j<5;j++){
      const a=i/5,b=j/5;
      verts.push(...pt(a,b),...pt(a,b+.2),...pt(a+.2,b),...pt(a+.2,b),...pt(a,b+.2),...pt(a+.2,b+.2));
    }
    const patch=new T.BufferGeometry();
    patch.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    patch.computeVertexNormals();
    shape(hat,patch,cloth,0,0,0,.19);
    if(simple) return;
    for(const v of [0,1]) {
      for(const u of [.183,.502,.878])
        rod(hat,0xffefc0,pt(u,v-.143,.006),pt(u+.041,v+.141,.006),.006,.006,.01);
      for(const u of [.354,.724])
        rod(hat,0xffefc0,pt(v-.119,u,.006),pt(v+.117,u+.057,.006),.006,.006,.01);
    }
  }
  repair(-.146,.315,.181,.144,0xca7864);
  if(!simple) repair(.206,-.08,.101,.112,0x966b47);
  bake(face);
  bake(coat);
  root.traverse(m=>{
    if(m.isMesh) m.geometry.getAttribute('kind').array.fill(8);
  });
  let stride=0, walk=0;
  function pose(t,dt,moving,action,pitch=-.29) {
    walk=mix(walk,moving?1:0,1-Math.exp(-16*dt));
    stride+=dt*13*walk;
    const cycle=sin(stride), bob=abs(cycle)*walk;
    body.position.y=.019*sin(3*t)+bob*.088+action*.224;
    body.rotation.z=.024*sin(2.2*t)+cycle*walk*.069;
    head.rotation.x=pitch+.032*sin(2*t)+bob*.077-.1*action;
    head.rotation.y=.104*sin(t*1.4);
    tail.rotation.z=sin(t*3.32)*.207;
    for (let i=0;i<2;i++) {
      const s=i*2-1;
      eyes[i].scale.y=.08+(school?1.065:.92)*clamp((abs((t+.4)%3.9-2.86)-.046)*16,0,1);
      legs[i].rotation.x=cycle*walk*s*.84;
      legs[i].position.y=.287+action*.224+max(0,-s*cos(stride))*.116*walk;
      arms[i].rotation.z=s*(.29+.09*cos(3*t)+action*1.59);
      arms[i].rotation.x=-cycle*walk*s-.11-.14*action;
    }
  }
  return {root,pose};
}
