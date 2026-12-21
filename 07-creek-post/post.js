'use strict';

const iron=0x45423b, oak=0x986d48, bark=0x5e4535, linen=0xffefad, red=0xc84227, teal=0x477263;
function envelope(p,x,y,z,size,fill=linen,line=bark) {
  const letter=group(p,x,y,z);
  letter.scale.setScalar(size);
  box(letter,fill,0,0,0,1,.65,.12,.048,.95);
  for (const side of [-1,1]){
    rod(letter,line,[side*.466,.29,.067],[0,-.04,.067],.03);
    rod(letter,line,[side*.463,-.286,.067],[side*.166,.062,.067],.021);
  }
  ball(letter,red,0,-.041,.081,.076,.076,.026,.22);
  return letter;
}
function windowFrame(parent,x,z,width,yaw) {
  const w=group(parent,x,1.26,z);
  w.rotation.y=yaw;
  // A single deep recess keeps the window readable at 320 x 240.
  box(w,0xd4ad75,0,0,0,width+.165,1.39,.126,.01,.4);
  box(w,0x38271e,0,0,.075,width,1.238,.04,0,.94,7);
  for(const side of [-1,1]) {
    box(w,0xffebaf,side*width*.5,0,.104,.066,1.303,.096,0,.37);
    box(w,linen,0,side*.633,.111,width+.053,.069,.091,0,.34);
  }
  box(w,0xffe7a0,-.037,0,.117,.084,1.249,.107,0,.59);
  box(w,0xffe7a0,0,-.046,.114,width,.084,.098,0,.56);
  box(w,0xf6d68b,0,-.698,.107,width+.261,.123,.27,.014,.65);
}
function lantern(p,x,y,z,r=.15) {
  const lamp=group(p,x,y,z);
  lamp.scale.setScalar(r);
  cyl(lamp,iron,0,1.23,0,.44,1.34,.65,.99,0,8);
  cyl(lamp,0xffda71,0,0,0,1,.76,1.9,.74,9,8);
  cyl(lamp,iron,0,-1.04,0,.955,.65,.35,.94,0,8);
  ball(lamp,0xb76f32,0,-1.31,0,.28,.28,.28);
  for(const a of [-1,1]) for(const b of [-1,1])
    rod(lamp,iron,[a*.55,-1,b*.55],[a*.74,.93,b*.74],.097);
}
function parcel(p,x,y,z,w,h,d) {
  box(p,0xd68d4d,x,y+h/2,z,w,h,d,.015);
  box(p,0xffdc8b,x,y+h/2,z,.045,h+.018,d+.015);
  box(p,0xffdc8b,x,y+h/2,z,w+.018,h+.015,.041);
  box(p,linen,x-w*.225,y+h+.014,z+d*.21,.127,.012,.068);
}
function postOffice(p) {
  box(p,0xffefab,0,1.21,-1.68,4.5,2.42,3.36,.022,.87,12);
  slab(p,0xffefab,[[-2.25,2.4],[0,3.91],[2.25,2.4]],-3.36,3.36,0,.79,12);
  box(p,0xb38a61,0,.102,-1.68,4.54,.204,3.402,0,.69,5);
  for(const side of [-1,1]){
    box(p,0x9f734c,side*2.23,2.254,-1.65,.147,.159,3.518);
    for(let i=0;i<5;i++) {
      const z=-.21-i*.75;
      rod(p,bark,[side*2.25,1.944,z],[side*2.58,2.193,z],.066);
    }
  }
  windowFrame(p,-1.456,.023,1.008,0);
  windowFrame(p,1.424,.023,.92,0);
  windowFrame(p,2.246,-1.826,1.24,PI/2);

  // Recessed arched doorway with a fanlight and a brass letter slot.
  function arch(c,w,bottom,base,z){
    const path=[[-w,bottom],[w,bottom]];
    for(let j=0;j<=20;j++) path.push([w*cos(j*PI/20),base+w*sin(j*PI/20)]);
    slab(p,c,path,z,.061,.021,.81,5);
  }
  arch(bark,.667,.16,1.519,.024);
  arch(0xffedbd,.596,.16,1.519,.097);
  arch(0x412320,.507,.16,1.519,.17);
  arch(0xd14d2c,.474,.29,1.494,.238);
  arch(0x392b1e,.351,1.436,1.479,.31);
  for (let j=1;j<=3;j++){
    const a=j*PI/4;
    rod(p,linen,[0,1.431,.397],[.359*cos(a),1.48+.352*sin(a),.397],.025);
  }
  box(p,linen,0,1.429,.393,.805,.068,.057,.009);
  box(p,bark,0,1.18,.329,.46,.122,.062);
  box(p,0xffbd48,0,1.19,.371,.426,.078,.038);
  box(p,0x923727,0,.677,.326,.764,.504,.058,.042);
  box(p,0xc54b2c,0,.669,.36,.654,.398,.031,.016);
  ball(p,0xffc24f,.344,.942,.429,.077,.079,.085,.91);
  box(p,0xb98263,0,.071,.429,1.73,.142,1.079,.049);
  box(p,0xf2c687,0,.19,.307,1.536,.121,.819,.044);
  box(p,0x94472f,0,.26,.487,.869,.028,.336,.014);
  rod(p,iron,[.777,2.132,0],[.777,2.132,.487],.039);
  rod(p,iron,[.777,2.132,.427],[.777,1.9,.427],.027);
  lantern(p,.777,1.736,.427,.12);
  // Painted attic medallion.
  const sign=group(p,0,2.971,.082);
  cyl(sign,bark,0,0,0,.502,.502,.14,.95,0,32).rotation.x=PI/2;
  cyl(sign,teal,0,0,.094,.45,.45,.095,.89,0,32).rotation.x=PI/2;
  ring(sign,0xffc665,0,0,.157,.419,.024,.29);
  envelope(sign,0,0,.17,.594);
  for(const s of [-1,1]) {
    for(let j=0;j<3;j++)
      box(sign,oak,s*(.736-j*.038),.153-j*.128,0,.41-j*.088,.069,.07,.017,.52);
  }
  // Broad painted roof and a lighter cut edge on the gable.
  const slope=Math.atan(.739), run=2.606/cos(slope);
  for(const side of [-1,1]) {
    const roof=group(p,0,4.013,-1.668);
    roof.rotation.z=-side*slope;
    box(roof,0x6b3d2a,side*run/2,-.036,0,run,.19,4.136,0,.96);
    box(roof,0xde542b,side*run/2,.076,0,run+.047,.193,4.247,.012,.96,6);
    box(roof,0xf49350,side*run/2,.039,2.104,run+.04,.291,.139,.012,.93,6);
  }
  rod(p,0xd75a29,[0,4.116,.46],[0,4.116,-3.816],.139,.139,.66,6,10);
  box(p,0xb35940,1.388,3.334,-2.53,.569,1.412,.595,.029);
  for(let j=0;j<4;j++) box(p,0xd3794c,1.392,3.367+j*.151,-2.529,.584,.044,.601);
  box(p,0x643e35,1.388,4.045,-2.53,.727,.171,.721,.032);
  box(p,iron,1.388,4.137,-2.53,.458,.02,.416);
  const stack=group(p,2.78,0,-.787);
  stack.rotation.y=.53;
  parcel(stack,0,0,0,.68,.426,.558);
  parcel(stack,.066,.435,-.03,.431,.32,.408);
  parcel(stack,.645,0,.149,.493,.297,.546);
  // Enamel pillar box.
  const mail=group(p,2,0,1.46);
  mail.rotation.y=.21;
  cyl(mail,iron,0,.094,0,.366,.41,.186,.92);
  cyl(mail,0x992929,0,.34,0,.253,.295,.393,.93);
  cyl(mail,red,0,.914,0,.344,.34,.954,.984,5,24);
  cyl(mail,0x992629,0,.476,0,.37,.367,.086,.93);
  cyl(mail,0xf85637,0,1.39,0,.417,.431,.114,.97);
  ball(mail,red,0,1.449,0,.367,.199,.368,.89,0,24);
  ball(mail,0xffba47,0,1.662,0,.079,.06,.079);
  box(mail,0x441f2a,0,1.176,.329,.472,.126,.104,.023);
  box(mail,0xff853d,0,1.263,.361,.533,.061,.151,.019);
  envelope(mail,0,.873,.355,.343);
  box(mail,0xffcc68,0,.637,.348,.213,.054,.024);
}
