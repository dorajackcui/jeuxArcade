'use strict';

const bank = z => -5.88+.415*sin(z*1.16)+.58*sin(z*.54);
const lane = x => 3.51+.67*sin(x*.79)+.45*sin(x*.48+1.36);
function road(x,z){
  const cross=Math.abs(z-lane(x))*.94;
  const porch=hypot((x+.072-.32*sin(z*1.17))*.91,max(0,z-3.65,-z));
  return min(cross,porch)+.119*sin(x*3+z*4)+.061*cos(x*7-z*5);
}
const ground=document.createElement('canvas');
ground.width=ground.height=1024;
const ctx=ground.getContext('2d');
ctx.scale(32,32);
ctx.translate(16,16);
ctx.fillStyle='#00ff00';
ctx.fillRect(-16,-16,32,32);
function shade(x,z,w,d,alpha=.72) {
  ctx.save();
  ctx.translate(x,z);
  ctx.scale(w,d);
  const g=ctx.createRadialGradient(0,0,.19,0,0,1);
  g.addColorStop(0,'rgba(0,0,0,'+alpha+')');
  g.addColorStop(1,'transparent');
  ctx.fillStyle=g;
  ctx.fillRect(-1,-1,2,2);
  ctx.restore();
}
function water() {
  const lake=group(scene);
  box(lake,0x32998f,-11,-.296,0,16,.063,56,0,.06,2);
  bake(lake);
}
function field(p) {
  const verts=[], faces=[];
  for(let i=0;i<=360;i++) {
    const z=(i-180)*.13, x=bank(z);
    verts.push(x,-.41,z,x,.002,z,32,.002,z);
    if(i===360) break;
    for(let a=i*3;a<=i*3+1;a++) faces.push(a,a+3,a+1,a+1,a+3,a+4);
  }
  const land=new T.BufferGeometry();
  land.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  land.setIndex(faces);
  land.computeVertexNormals();
  shape(p,land,0xffffff,0,0,0,.16,1);
  water();
  for(let i=-7;i<=7;i++) {
    const z=i*.667, x=bank(z);
    ball(p,pick([0x997b5e,0x728178,0xbb9d75]),x-.08,-.186,z,.373,.263,.51,.54,0,7);
    if(i%3) {
      const u=x-random(.95,1.87);
      ball(p,0x739835,u,-.252,z,.276,.033,.227,.46,0,9);
      ball(p,0x9bad41,u-.225,-.246,z+.262,.191,.027,.164,.34,0,8);
      if(i%2) flower(p,u,-.215,z,.107,0xffb8a0);
    }
  }
  shade(0,-.367,3.62,1.4,.83);
  shade(0,-1.767,4.2,3.07,.89);
  shade(0,.615,1.538,.837);
  shade(2,1.46,.715,.64,.86);
  shade(2.961,-.607,1.23,.838,.85);
}
function imprint() {
  const data=ctx.getImageData(0,0,1024,1024);
  for(let x=0;x<1024;x++) for(let z=0;z<1024;z++)
    data.data[(1024*z+x)*4]=255*clamp((1.46-road(x/32-16,z/32-16))*1.36,0,1);
  ctx.putImageData(data,0,0);
  const map=new T.CanvasTexture(ground);
  map.flipY=false;
  uniforms.footprints.value=map;
}
function flower(p,x,y,z,r,color) {
  const f=group(p,x,y,z);
  f.rotation.set(random(-1.24,-.36),random(-.53,.68),random(0,TAU));
  for(let i=0;i<5;i++) {
    const a=i*TAU/5;
    ball(f,color,r*.61*cos(a),r*.61*sin(a),0,r*.472,r*.396,r*.29,.22,0,6);
  }
  ball(f,0xffa619,0,0,r*.255,r*.452,r*.44,r*.29,.22,0,6);
}
function bush(p,x,z,r) {
  const c=pick([0x649022,0x427536,0x478543,0x7e9c23]);
  shade(x,z,r*1.53,r*1.32);
  ball(p,c,x,.32*r,z,r,.74*r,.84*r,.33,4,9);
  for(let j=0;j<13;j++) {
    const a=j*2.4, b=random(.2,1.53), w=random(.247,.516)*r;
    ball(p,c,x+.824*r*sin(a)*sin(b),r*(.34+.619*cos(b)),z+r*.688*cos(a)*sin(b),w,w*.92,w,.27,4,8);
  }
}
function tree(p,x,z,size) {
  shade(x,z,size*2,size*1.5);
  const t=group(p,x,0,z);
  t.scale.setScalar(size);
  rod(t,bark,[0,0,0],[.09,1.95,-.031],.344,.213,.885,5,10);
  for(let j=0;j<6;j++){
    const a=j*2.4;
    rod(t,oak,[cos(a)*.629,.009,sin(a)*.552],[0,.544,0],.085,.193,.59,5);
    rod(t,bark,[.037,1.11+j*.115,0],[cos(a)*1.139,2.499,sin(a)*1.126],.154,.092,.77,5);
  }
  for(let i=0;i<14;i++) {
    const a=i*2.4, r=i<10?1.19:.531, h=(i<10?2.794:3.524)+random(-.34,.43);
    const c=pick([0x509338,0x76ab32,0x8eb833,0x669e28]);
    const xx=r*sin(a), zz=r*cos(a);
    ball(t,c,xx,h,zz,.961,.867,.915,.48,4,10);
    for(let j=0;j<4;j++){
      const d=j*2.4, w=random(.333,.605);
      ball(t,c,xx+.795*sin(d),h+random(-.419,.556),zz+.713*cos(d),w,w*.703,w,.31,4,6);
    }
  }
  // Allow the entire foreground tree to fade together at low camera angles.
  if(z>4) t.traverse(m=>{if(m.isMesh) m.userData.surface+=20;});
}
function fence(p,x,z,angle,count) {
  const rail=group(p,x,0,z);
  rail.rotation.y=angle;
  for(let i=0;i<=count;i++){
    const post=group(rail,i*1.39,0,0);
    post.rotation.z=random(-.067,.067);
    box(post,0xb97d48,0,.426,0,.195,.892,.194,.023,.847,5);
    box(post,0xe3b06d,0,.866,0,.203,.071,.214,.021);
    shade(x+i*1.39*cos(angle),z-i*1.39*sin(angle),.43,.33);
    for(const y of [.311,.652]){
      if(i!==count) box(rail,0xd49954,i*1.39+.702,y,-.025,1.4,.128,.119,.018,.729,5);
      ball(post,iron,0,y,.099,.031,.029,.016,.28,0,6);
    }
  }
}
function utilityPole(p,x,z) {
  const pole=group(p,x,0,z);
  shade(x,z,.632,.55);
  cyl(pole,oak,0,2.046,0,.107,.155,4.113,.872,5,10);
  for (let j=0;j<3;j++) cyl(pole,iron,0,1.155+j*.167,0,.156,.156,.056);
  box(pole,oak,0,3.632,0,1.544,.162,.147,.012);
  for(const dx of [-.59,.59]) {
    rod(pole,iron,[0,3.128,0],[dx,3.623,0],.027);
    cyl(pole,iron,dx,3.807,0,.041,.04,.277);
    for(let j=0;j<2;j++) cyl(pole,linen,dx,3.817+j*.132,0,.085,.108,.104);
    for(const d of [-1,1])
      tube(pole,0x302535,[[dx,3.932,0],[dx,3.436,d*2],[dx,3.248,d*4],[dx,3.853,d*9],[dx,3.76,d*19]],.016,.516,11);
  }
  box(pole,linen,0,.82,.144,.175,.284,.017);
  box(pole,red,0,.875,.158,.181,.049,.018);
}
function lampPost(p){
  const l=group(p,-3.03,0,1.83);
  l.rotation.y=PI;
  shade(-3.03,1.83,.548,.442);
  // Old timber pole, porcelain insulators and a projecting metal shade.
  cyl(l,0x846247,0,1.708,0,.113,.155,3.43,.94,16,12);
  // The post office loudspeaker hangs from a bracket with a loose flex.
  const speaker=group(l,-.092,2.041,-.109);
  speaker.rotation.y=PI+.966;
  rod(speaker,0x493527,[0,-.207,-.073],[0,.044,.076],.036,.039);
  rod(speaker,0xb4a779,[0,0,-.079],[0,-.036,.238],.096,.128,.98);
  rod(speaker,0xefe1b0,[0,-.036,.223],[0,-.081,.451],.111,.223,.98);
  rod(speaker,0x574731,[0,-.081,.441],[0,-.087,.469],.201,.19,.85);
  ring(speaker,0xffecb9,0,-.084,.459,.215,.019,.93).rotation.x=.176;
  ball(speaker,0x99845a,0,-.078,.485,.053,.054,.066,.873);
  tube(l,0x251b20,[[-.213,2.026,-.217],[-.29,1.663,-.101],[-.149,1.5,-.072],[-.094,1.763,-.064]],.021,.679);
  box(l,0xf1e1ab,0,1.142,-.143,.158,.316,.024,.011,.779);
  box(l,0xb53428,0,1.216,-.161,.15,.055,.019);
  for(const h of [.24,.51,2.74,3.08]) cyl(l,iron,0,h,0,.137,.139,.062);
  box(l,oak,0,3.135,0,1.213,.136,.139,.013,.92,16);
  rod(l,iron,[0,2.548,0],[-.51,3.116,0],.037);
  for(const x of [-.476,.48]){
    for(let i=0;i<2;i++)cyl(l,0xe6ddbe,x,3.23+.123*i,0,.067,.09,.118);
    tube(l,0x251b20,[[x,3.37,0],[x+.95,3.182,-.51],[x+3.1,2.781,-1.58],[x+8,3.21,-4.1]],.017,.73);
  }
  rod(l,iron,[0,2.66,0],[-.788,2.899,0],.043);
  rod(l,iron,[-.788,2.899,0],[-.788,2.743,0],.043);
  cyl(l,0x515349,-.788,2.701,0,.074,.275,.168,.98);
  cyl(l,0x232123,-.788,2.609,0,.245,.245,.035);
  ball(l,0xffeba1,-.788,2.474,0,.125,.15,.13,.95,9);
}
function pathDetails(p) {
  // A few small daisy clusters leave room for broad fields of grass.
  for(const [x,z] of [[-2.98,2.12],[-1.99,5.493],[2.676,2.803],[4.41,1.97],[.736,5.79],[-3.88,-.39]]) {
    for(let j=0;j<6;j++) {
      const fx=x+random(-.29,.29),fz=z+random(-.28,.28),h=random(.178,.407);
      rod(p,0x627024,[fx-.03,0,fz],[fx,h,fz],.014,.011,.1,0,4);
      flower(p,fx,h,fz,random(.042,.079),pick([0xfff8c7,0xfff5df,0xffcf34]));
    }
  }
}
function grass({parent=scene, count=12700, left=-6.26, right=9.39, near=10, far=-5, distance=road,
                skip=(x,z)=>x<bank(z)||abs(x)<2.29&&z<.19&&z>-3.57}={}){
  // Lean each clump with the grain of the terrain. The two folded
  // sides of a blade catch different amounts of yellow light.
  const xyz=[], colors=[];
  function vertex(x,y,z,value){
    xyz.push(x,y,z);
    colors.push(value,0,0,0);
  }
  for(let i=0;i<count;i++){
    const x=random(left,right), z=random(far,near);
    if(skip(x,z)) continue;
    const d=distance(x,z);
    if(d<random(.39,1.406)) continue;
    const wave=sin(1.789*x+2*z)+.57*sin(5*x-2.2*z);
    const r=random(.113,.38)*(1+.31*wave+.155*cos(z*7))*clamp(d-.17,.4,1.32);
    const light=random(.11,.63), lean=.39+.26*sin(x*.9+z);
    for(let j=-1;j<=1;j++) {
      const h=r*random(.65,1.18), s=x+j*.049, w=random(.024,.067);
      const tip=s+(lean+j*.325)*h;
      vertex(s-w,0,z,light*.48);
      vertex(s+w,0,z-.013,light);
      vertex(tip,h,z,light+.21);
      if(j===0 && h>.17) {
        vertex(s+w,0,z-.013,light+.29);
        vertex(s+1.49*w,0,z-.017,light+.449);
        vertex(tip,h,z,light+.658);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('pigment',new T.Float32BufferAttribute(colors,4));
  g.setAttribute('kind',new T.Float32BufferAttribute(new Float32Array(xyz.length/3).fill(3),1));
  g.computeVertexNormals();
  parent.add(new T.Mesh(g,paint));
}
function landscape(renderer){
  const town=group(background);
  field(town);
  postOffice(town);
  fence(town,-5.14,-3.48,.082,2);
  fence(town,2.291,-2.311,-.071,6);
  fence(town,-4.548,6.906,-.366,3);
  utilityPole(town,6.625,.09);
  lampPost(town);
  const arrow=group(town,3.812,0,1.519);
  arrow.rotation.y=.13;
  box(arrow,oak,0,.556,0,.132,1.126,.135,.02,.85,5);
  slab(arrow,0xc67639,[[-.47,.654],[.268,.654],[.486,.84],[.258,1.038],[-.47,1.038]],.055,.072,.016,.9,5);
  for (const d of [-1,1])
    rod(arrow,linen,[.074,.84+d*.132,.146],[.238,.84,.146],.03,.03,.2);
  rod(arrow,linen,[-.291,.84,.146],[.217,.84,.146],.029,.029,.25);
  shade(3.812,1.519,.48,.4);
  for(const row of [[-5.39,-5.55,.83],[6.536,-1.229,1.17],[-3.711,-5.477,1.231],[.679,-7,1.08],[9.036,5.811,1.09]]) tree(town,...row);
  for(const row of [[-4.962,1.171,.433],[3.912,-1.25,.69],[5.561,-.638,.813],
                     [-3.19,7.89,.808],[-1.052,7.647,.665],[2.787,9.228,1.21],[5.916,7.357,.834],
                     [7.156,1.46,.936],[1.72,-4.831,1.613],[-4,-3.38,1.36]]) bush(town,...row);
  pathDetails(town);
  imprint();
  bake(town);
  bakeSun(renderer);
  grass();
}
