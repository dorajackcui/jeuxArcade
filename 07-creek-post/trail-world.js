'use strict';

function trailArrow(p,x,z){
  const g=group(p,x,0,z);
  g.rotation.y=-.14;
  box(g,bark,0,.72,0,.145,1.44,.16,.02,.85,5);
  slab(g,0x487269,[[-.76,.94],[.36,.94],[.79,1.27],[.34,1.61],[-.76,1.61]],.02,.14,.024,.95,5);
  for(const d of [-1,1]) rod(g,linen,[.055,1.27+d*.19,.21],[.304,1.27,.21],.046);
  box(g,linen,-.11,1.27,.21,.73,.084,.057);
  box(g,red,0,.75,.017,.18,.22,.17);
  shade(x,z,.55,.46);
}

function schoolFront(p){
  const g=group(p,26,0,0), wood=0x734232, plaster=0xe7bc82, green=0x47665b;
  box(g,plaster,0,2.83,-2.65,15.51,5.66,5.6,.045,.76);
  box(g,green,0,.663,.164,15.53,1.327,.112,0,.63,5);
  for(const h of [.19,1.34,4.29,4.53])
    box(g,wood,0,h,.25,15.66,.137,.218,0,.68,5);
  for(const x of [-7.66,-4.35,-.14,1.97,5.05,7.62])
    box(g,wood,x,2.746,.263,.207,5.59,.21,.02,.8,5);
  // Broken classroom sashes. The middle bay has a deep, open window.
  for(const [x,w] of [[-5.96,2.51],[-2,3.42],[.91,1.37],[6.29,1.86]]){
    const sash=group(g,x,0,.32);
    box(sash,wood,0,2.81,0,w+.23,2.81,.144,.02,.84);
    box(sash,0x223039,0,2.81,.088,w,2.54,.079,0,.82);
    if(x===-2){
      box(sash,0x465853,0,2.46,.132,w,.77,.03,0,.41);
      box(sash,0xf1bd68,0,1.956,.132,w,.16,.04);
      for(const side of [-1,1]){
        slab(sash,0xe1d8aa,[[0,0],[side*.52,.23],[side*.33,1.19],[side*.73,2.26],[0,2.26]],.21,.031,.01,.57).position.set(-side*1.67,1.84,.281);
      }
      box(sash,0xb96536,0,1.68,.16,3.63,.22,1.027,.037,.86,5);
      box(sash,0xffcb67,0,1.775,.646,3.66,.076,.156,.014,.28);
    }else{
      for(let i=0;i<2;i++) for(const s of [-1,1]){
        if(i===0 && s===-1) continue;
        box(sash,i?0x64837b:0x44534d,s*w*.241,2.196+i*1.247,.151,w*.446,1.13,.042,0,.31);
      }
      box(sash,wood,0,2.8,.179,.079,2.65,.074);
      box(sash,wood,0,2.8,.179,w,.104,.076);
      box(sash,0xbe8254,0,1.442,.108,w+.42,.164,.44);
      if(x<0) box(sash,0xa87243,0,2.26,.26,w+.36,.306,.125,.012,.69,5).rotation.z=.24;
    }
  }
  // A recessed green sliding door, one leaf left open.
  const door=group(g,pathLayout.doorX-26,0,.34);
  box(door,wood,0,1.786,0,2.89,3.593,.18);
  box(door,0x241d2c,0,1.787,.113,2.53,3.277,.116);
  box(door,green,1.044,1.77,.198,.63,3.237,.13);
  for(const h of [2.06,2.9])box(door,0x88a59a,1.034,h,.271,.44,.66,.05);
  box(door,linen,.866,1.39,.318,.058,.362,.066);
  box(door,0xbba181,0,.079,.21,2.66,.162,1.15,.038,.57);
  box(door,0x9c5e3a,0,.12,.17,1.81,.071,.68);
  for(const side of [-1,1])rod(door,0xffed9b,[side*.32,.18,.417],[0,.18,.091],.056);
  box(door,wood,0,3.77,.11,3.44,.219,1.324);
  box(door,0x4b7370,0,3.917,.138,3.52,.168,1.391);
  lantern(door,-1.473,2.74,.521,.206);
  for(const x of [-6,-2,1,4,6.32])
    box(g,0x58695f,x,4.97,.21,x<0?3.52:1.94,.53,.138);
  // A low terracotta roof, stopped school clock and climbing vines.
  box(g,wood,0,5.56,-2.44,16.09,.28,6.42);
  box(g,0xae4931,0,6.13,-.912,16.24,.28,3.748,0,.87,6).rotation.x=.295;
  box(g,0xeb874a,0,5.604,.854,16.23,.22,.15);
  const dial=group(g,-.06,4.577,.74);
  cyl(dial,wood,0,0,0,.913,.913,.22,.9,5,24).rotation.x=PI/2;
  cyl(dial,0xffedba,0,0,.12,.75,.75,.091,.79,0,24).rotation.x=PI/2;
  for(let i=0;i<12;i++){
    const a=i*PI/6;
    rod(dial,iron,[.58*sin(a),.58*cos(a),.18],[.671*sin(a),.671*cos(a),.18],.029);
  }
  rod(dial,iron,[0,0,.21],[.398,-.128,.21],.059);
  rod(dial,iron,[0,0,.21],[.248,.502,.21],.038);
  for(const [x,len] of [[-7.31,18],[-5.51,9],[-4.86,13],[-3.7,6],[1.39,13],[2.12,7],[5.88,14],[7.34,21]]){
    for(let j=0;j<len;j++){
      const size=random(.19,.39)*(1-.49*j/len);
      ball(g,pick([0x4b772e,0x74822b,0x406339]),x+.16*sin(.61*j)+random(-.17,.17),
        5.47-j*.241,.677,size,.95*size,.22,.39,4,6);
    }
  }
  for(const x of [-7.21,-6.48,-5.31,.64,5.44,7.16]) bush(p,26+x,.76,random(.51,.88));
  const crate=group(p,pathLayout.crateX,0,2.04);
  box(crate,0xb56e35,0,.448,0,2.08,.896,1.58,.024,.84,5);
  for(const side of [-1,1]){
    box(crate,0xe3a254,side*.916,.484,0,.166,.89,1.627,.021,.69,5);
    box(crate,0xe3a254,0,.469+side*.345,.794,2.019,.151,.11,.018,.67,5);
    rod(crate,linen,[side*.254,.355,.862],[0,.58,.862],.055);
  }
  shade(pathLayout.crateX,2.04,1.89,1.28,.95);
}

function crossing(p){
  const {west,east,bridgeZ:z,stones,deck,span}=pathLayout;
  // Solid banks share the exact boundaries used by the character.
  for(const side of [-1,1]){
    const edge=side<0?west:east;
    box(p,0xfff8af,edge+side*18,-.535,0,36,1.07,45,0,.11,1);
    for(let i=-17;i<=15;i++){
      const v=i*.684;
      if(Math.abs(v-z)<1.75 || Math.abs(v+.6)<1.12) continue;
      const x=edge+random(-.113,.093);
      ball(p,pick([0x918066,0x787561,0xb59669]),x,-.372,v,.41,.43,.513,.53,0,7);
      if(i%2) bush(p,x+side*.34,v,random(.268,.524));
    }
  }
  const water=group(scene);
  box(water,teal,10.5,-.473,0,7.27,.13,45,0,.08,2);
  bake(water);
  for(const [x,v,h] of stones){
    cyl(p,0x7a6861,x,(h-.68)/2,v,.832,1.022,h+.68,.797,0,9);
    cyl(p,0xc3b790,x,h-.083,v,.809,.871,.169,.59,0,9);
    ball(p,0xabb33d,x-.24,h+.008,v-.29,.395,.044,.226,.28,4,8);
  }
  for(let i=0;i<27;i++){
    const x=random(7.58,13.59), v=pick([random(-11,-2.34),random(5.46,11)]);
    const r=random(.152,.415);
    ball(p,0x87ac41,x,-.364,v,r,.054,r*.92,.54,0,9);
    if(!(i%4))flower(p,x,-.261,v,.156,0xffceae);
  }
  const bridge=group(p,10.5,0,z);
  for(let i=-7;i<=7;i++){
    box(bridge,pick([0xc67f42,0xc58b4c,0xd69951]),i*.508,deck-.103,0,.511,.206,span+random(-.044,.092),.022,.43,5);
    for(const side of [-1,1])ball(bridge,iron,i*.508,deck,side*1.18,.03,.021,.03,.41,0,5);
  }
  for(const s of [-1,1]){
    box(bridge,bark,0,-.161,s*1.34,7.66,.326,.314);
    const h=s<0?1.13:.66;
    for(let i=-2;i<=2;i++){
      box(bridge,0x954e36,i*1.8,(h-.519)/2,s*1.5,.227,h+.789,.243,.02,.79,5);
      box(bridge,0xe3a65c,i*1.8,h+.116,s*1.5,.273,.113,.29,.02,.65,5);
      if(i) shade(10.5+i*1.8,z+s*1.5,.54,.52);
    }
    box(bridge,0xb25531,0,h-.14,s*1.5,7.61,.188,.183,.02,.76,5);
    if(s<0)box(bridge,oak,0,.487,s*1.5,7.43,.125,.11,.012,.77,5);
  }
}

function trailLandscape(){
  ground.width=2048;
  ctx.scale(32,32);ctx.translate(16,16);
  ctx.fillStyle='#00ff00';ctx.fillRect(-16,-16,64,32);
  const town=group(background);
  const [x,z,angle]=pathLayout.post;
  const depot=group(town,x,0,z);
  depot.rotation.y=angle;
  postOffice(depot);
  const flight=group(scene,x,0,z);
  flight.rotation.y=angle;
  const bird=bluebird(flight);
  shade(-.66,-.91,4,3.41,.94);shade(.66,2.1,.76,.73,.92);
  const lamp=group(town,-.68,0,-.63);
  lampPost(lamp);
  crossing(town);
  schoolFront(town);
  trailArrow(town,3.89,1.36);
  trailArrow(town,17.25,1.65);
  utilityPole(town,19.05,-.86);
  fence(town,-4.22,-2.54,.05,7);
  fence(town,-4.38,7.06,-.078,7);
  fence(town,15.23,7.43,.027,13);
  fence(town,14.61,-2.47,.04,3);
  for(const row of [[-5.54,-2.87,1.13],[-2.438,-6,1.18],[2.26,-5.83,1.16],
      [5.14,-3.85,.862],[15.38,-4.97,1.21],[18.56,-4.29,1.41],[34.83,-1.8,1.186]])tree(town,...row);
  for(const z of [-9.5,8.9]){
    for(let i=-10;i<44;i+=1.68){
      if(i>6.92 && i<14.3)continue;
      bush(town,i,z+random(-.62,.54),random(1.11,1.83));
    }
  }
  for(const [x,z] of [[-4.52,4.8],[2.78,6.88],[5.86,6.91],[2.74,-2.08],[4.74,-2.16],
    [16,-2.36],[15.42,6.99],[20.43,7.12],[29.88,7.54],[34,3.26]])bush(town,x,z,.84);
  const roadAt=(x,z)=>{
    const track=3.63+.36*sin(.43*x)*clamp(Math.abs(x-10.5)-3.51,0,1)+.19*sin(x*.82);
    const porch=Math.hypot((x+1.11)*.87,Math.max(0,z-3.45,-z));
    const school=Math.hypot(Math.max(0,23-x,x-30.19),Math.max(0,z-3.89,-z));
    const fork=Math.min(Math.hypot((x-5.74)*1.234,Math.max(0,-.57-z,z-3.5)),
      Math.hypot((x-15.25)*1.126,Math.max(0,-.57-z,z-3.5)));
    return Math.min(Math.abs(z-track)*.86,porch,school+.35, fork+.39)+.097*sin(x*3+z*4)+.073*cos(x*7-z*5);
  };
  for(let i=0;i<52;i++){
    const x=random(-4.75,34),z=pick([random(-2.2,2.34),random(4.91,7.55)]);
    if((x>6.73 && x<14.36) || roadAt(x,z)<1.13)continue;
    const colour=pick([0xfff9dc,0xf9c043,0xffc8a6,0xfff8dc]);
    for(let j=0;j<3;j++){
      const s=x+random(-.33,.33),v=z+random(-.234,.234),h=random(.205,.47);
      rod(town,0x638130,[s-.036,0,v],[s,h,v],.014,.014,.1,0,5);
      flower(town,s,h,v,random(.075,.138),colour);
    }
  }
  const data=ctx.getImageData(0,0,2048,1024);
  for(let i=0;i<2048;i++)for(let j=216;j<856;j++)
    data.data[(2048*j+i)*4]=255*clamp((1.49-roadAt(i/32-16,j/32-16))*1.34,0,1);
  ctx.putImageData(data,0,0);
  const mask=new T.CanvasTexture(ground);
  mask.flipY=false;
  uniforms.footprintOffset.value=16;
  uniforms.footprints.value=mask;
  bake(town);
  grass({parent:background,count:25800,left:-9,right:41,near:11,far:-8,distance:roadAt,skip:(x,z)=>x>7 && x<14});
  const dust=pollen();
  return (time,dt,pos)=>{
    bird(time,dt,hypot(pos.x-.66,pos.z-2.1),false);
    dust(time);
  };
}
