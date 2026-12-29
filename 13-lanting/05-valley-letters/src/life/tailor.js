// A few swatches can be followed from the platform, through the windows
// and onto the terrace. Heights include boots. Hats sit above the eyes.
import {tint} from '../core/geometry.js';
import {sin,cos,PI,mod,max,sqrt,hypot,lerp,vecMix,smooth,tau} from '../core/math.js';

const pair=[-1,1];
const night=0x1e2933,blue=0x2a4962,teal=0x237062,oat=0xffebc1,linen=0xf1dfb1;
const butter=0xffbe24,brick=0xbe3c25,red=0xe83e19,clay=0x9c5634;
const ginger=0xb54e22,cocoa=0x49271c,sable=0x352228,walnut=0x683727,umber=0x402b23;
const peach=0xffbf88,rose=0xffc69e,maple=0xcd814e,ochre=0xe59b67,coffee=0x924e31;
export const swatches={
  post:{coat:0x285364,legs:0x273d4a,trim:butter,hair:walnut,skin:peach,hat:'peak',cap:0xffaf06,fringe:1,
    braid:1,belt:true,boots:0x653728,badge:true,tie:red},
  driver:{coat:blue,legs:night,trim:linen,hair:sable,skin:ochre,hat:'peak',cap:night,
    belt:true,badge:true,boots:night,tie:0xd3211b},
  guard:{coat:0x32606d,legs:night,trim:oat,hair:0x948780,skin:peach,hat:'peak',cap:0xcf3519,
    belt:true,badge:true,beard:1,tie:teal},
  waiter:{coat:linen,legs:0x51403b,skirt:0x34564e,trim:brick,hair:cocoa,skin:peach,hat:'scarf',
    cap:red,fringe:2,braid:2,apron:0xece0c4,boots:0x4a3226},
  girl:{coat:0xc73922,legs:0x374e66,trim:oat,hair:walnut,skin:rose,hat:'knit',cap:red,fringe:2,braid:1,
    pack:0xffb91c,boots:0x703a22,tie:butter},
  rose:{coat:brick,legs:blue,trim:0xeee0c2,hair:cocoa,skin:rose,hat:'straw',cap:0xe6b367,
    fringe:3,braid:2,skirt:0x9d301f,belt:true,tie:0xf3b450},
  porter:{coat:teal,legs:0x6a4733,trim:oat,hair:cocoa,skin:maple,hat:'felt',cap:0x40543e,
    beard:1,pack:0xae5931},
  fern:{coat:0x9ab765,legs:0x30514b,trim:0xf5c242,hair:sable,skin:coffee,hat:'knit',cap:0xc8371e,
    braid:1,boots:0x6f4234},
  rain:{coat:0xf5a619,legs:0x1f4954,trim:0xf5d795,hair:ginger,skin:rose,hat:'hood',cap:butter,
    boots:teal,pack:0x317163},
  sea:{coat:0x4f7f97,legs:0x5e3f35,trim:0xffbf61,hair:sable,skin:ochre,hat:'felt',cap:0xb47c44,fringe:3,
    beard:1,pack:0x923e23},
  cream:{coat:linen,legs:0x254e58,trim:0x31665f,hair:sable,skin:rose,hat:'straw',cap:oat,
    braid:1,skirt:0x3d786b,pack:0x874130},
  poppy:{coat:0xc44d35,legs:0x544342,trim:butter,hair:0x351f1c,skin:coffee,
    hat:'felt',cap:teal,pack:0x82442d},
  old:{coat:0x745144,legs:night,trim:0x53867e,hair:0xc3b591,skin:ochre,hat:'felt',cap:0x6f5030,
    beard:1,belt:true,boots:0x2d211b},
  plum:{coat:0x92516b,legs:0x263c48,trim:0xf0c891,hair:0xb29e89,skin:peach,hat:'scarf',
    fringe:2,cap:0xe5bd83,skirt:0x5d4354,braid:2},
  scout:{coat:0xd98f58,legs:0x436563,trim:oat,hair:walnut,skin:peach,
    hat:'knit',cap:teal,fringe:1,pack:0xb74423},
  sky:{coat:blue,legs:clay,trim:oat,hair:ginger,skin:peach,hat:'knit',cap:butter}
};

// Eight straight edges, like a small painted wood carving. Faces and
// sleeves retain a square front plane, different from round dishes or hats.
export function cut(b,x,y,z,w,h,d,c,k=.21,top=1,fx=28){
  const end=(a,q)=>[x+w*a*.5,y+h*.5,z+d*q*.5];
  const low=(a,q)=>[x+w*a*.5/top,y-h*.5,z+d*q*.5/top];
  const e=1-k;
  const ring=[[1,e],[e,1],[-e,1],[-1,e],[-1,-e],[-e,-1],[e,-1],[1,-e]];
  const rim=ring.map(p=>end(...p)),sole=ring.map(p=>low(...p));
  for(let i=0;i<8;i++){
    const j=(i+1)%8;
    b.quad(sole[i],rim[i],rim[j],sole[j],c,fx);
    if(i>0&&i<7){
      b.tri(sole[0],sole[i],sole[j],c,fx);
      b.tri(rim[0],rim[j],rim[i],c,fx);
    }
  }
}
function hat(b,t,l,s){
  const {hat,cap,trim}=s;
  if(!hat)return;
  const capBand=(h,r0,r1,a,c)=>b.cylinder([0,h,-.009],[0,h+a,-.009],r0,r1,l?8:12,c,28);
  if(hat==='felt'||hat==='straw'){
    capBand(.135,hat==='felt'?.277:.306,hat==='felt'?.271:.299,.034,cap);
    capBand(.159,.222,.166,.126,cap);
    if(!l){
      capBand(.168,.221,.204,.041,trim);
      if(hat==='felt'){
        b.beam([-.17,.191,-.088],[-.253,.32,-.188],.026,0xdebc7f);
        b.beam([-.21,.239,-.126],[-.267,.33,-.197],.047,oat,.03);
      }
    }
  }else if(hat==='peak'){
    capBand(.093,.198,.221,.077,tint(cap,.725));
    capBand(.153,.233,.206,.079,cap);
    cut(b,0,.108,.204,.351,.029,.192,night,.371);
    if(!l){
      capBand(.108,.213,.217,.017,butter);
      b.box(0,.171,.223,.077,.065,.021,0xc98213);
      b.box(0,.169,.24,.054,.032,.019,oat,0,0,0,14);
      for(const k of pair)b.beam([k*.024,.182,.247],[0,.168,.247],.006,brick);
    }
  }else if(hat==='knit'){
    capBand(.127,.21,.164,.116,cap);
    capBand(.082,.221,.22,.069,tint(cap,.85));
    capBand(.237,.168,.079,.06,cap);
    if(!l)cut(b,.015,.329,-.027,.116,.109,.102,trim,.47);
  }else if(hat==='scarf'){
    cut(b,0,.119,-.029,.413,.114,.429,cap,.332,.937);
    cut(b,0,.031,-.185,.391,.187,.168,cap,.431);
    if(!l){
      b.box(.042,.018,-.252,.254,.057,.064,cap,-.4,.04,-.32);
      b.box(-.086,-.014,-.262,.131,.052,.086,cap,.32,0,.32);
      for(const i of pair)b.box(.071*i,.113,.194,.037,.037,.018,oat,0,0,.762);
    }
  }else{
    cut(b,0,.022,-.067,.459,.436,.398,cap,.331,.921);
    cut(b,0,.138,.09,.409,.107,.349,cap,.387,.971);
    for(const k of pair)b.box(k*.187,.013,.087,.055,.326,.209,cap,-.086);
  }
}

function head(b,t,l,s,tilt){
  const {skin,beard,hair,braid}=s;
  if(l>=2){
    b.box(0,-.016,.005,.323,.327,.31,skin,0,0,0,28);
    b.box(0,.108,-.035,.378,.178,.331,s.cap||hair,0,0,0,28);
    b.box(0,.045,-.099,.351,.324,.228,hair);
    if(s.hat==='straw'||s.hat==='felt')b.box(0,.132,.003,.571,.058,.477,s.cap);
    return;
  }
  cut(b,0,-.023,.041,.368,.281,.298,skin,.309,1.14);
  cut(b,0,.069,-.043,.384,.181,.364,hair,.35);
  cut(b,0,.017,-.103,.366,.278,.168,hair,.29,.98);
  if(s.fringe===2){
    // A short uneven fringe softened on the cheek side.
    b.box(0,.08,.169,.32,.072,.066,hair);
    for(let j=0;j<4;j++)b.box((j-1.5)*.073,.05+.009*sin(3.14*j+1),.184,
      .071,j===2?.046:.061,.053,hair,.1,.096,-.173);
    b.box(.149,-.019,.11,.045,.187,.073,hair,.304);
  }else if(s.fringe===1){
    b.box(-.038,.08,.167,.222,.051,.07,hair,0,0,.17);
    b.box(.116,.072,.16,.107,.056,.074,hair,0,0,-.289);
    b.box(-.107,.048,.165,.119,.047,.072,hair,0,0,.415);
    b.box(-.027,.067,.183,.154,.048,.058,hair,0,0,.313);
    if(!l)b.box(.035,.056,.191,.047,.045,.031,hair,0,0,.36);
  }else if(s.fringe===3){
    b.box(.043,.084,.158,.251,.077,.097,hair,0,0,-.298);
    b.box(.14,.017,.131,.074,.099,.094,hair,.29,.07,.197);
    b.box(-.119,.073,.16,.094,.082,.065,hair,0,0,.431);
    b.box(.128,-.058,-.101,.148,.29,.193,hair,-.163,.281,-.239);
    if(!l)b.box(.141,.048,.181,.043,.091,.062,s.trim,.065,.064,.414);
  }else{
    b.box(-.106,.068,.159,.097,.084,.072,hair,0,0,.318);
    b.box(.068,.071,.164,.182,.064,.083,hair,0,0,.168);
  }
  const blink=mod(t*.277+.34,1)<.028;
  for(const k of pair){
    b.box(k*.164,.029,.079,.049,.142,.133,hair,-.238);
    b.box(k*.176,-.058,.017,.047,.079,.075,tint(skin,.94),0,0,0,28);
    b.box(k*.074,-.032,.194,.031,blink?.009:.041,.018,0x35221c,0,0,0,28);
    if(!l){
      b.box(k*.103,-.075,.188,.047,.017,.011,skin===coffee?0xaf5540:skin===maple?0xc96449:0xf78663,0,0,0,28);
      if(!blink)b.box(k*.074-.006,-.018,.205,.013,.012,.008,oat,0,0,0,28);
    }
  }
  if(!l){
    b.box(0,-.107,.19,.026,.008,.009,0x964634,0,0,0,28);
    if(!s.beard&&s.fringe)for(const k of pair)b.box(k*.016,-.102,.191,.015,.01,.011,0xa14229,0,0,k*.47,28);
  }
  if(braid===2){
    cut(b,-.021,-.06,-.224,.157,.15,.111,hair,.381);
    if(!l)b.box(0,-.07,-.276,.185,.035,.047,s.trim,.042,.045,-.174);
  }
  if(braid===1)for(const sign of pair){
    let last=[.128*sign,-.038,-.149];
    for(let i=0;i<3;i++){
      const p=[sign*(.134+.017*sin(t*2.11+i)),-.13-i*.085,-.186-.017*i-.045*tilt];
      b.beam(last,p,.079,hair,.086,28);
      if(!l)b.box(...p,.095,.059,.091,i===2?s.trim:hair,.326,.112,sign*.262,28);
      last=p;
    }
  }
  if(beard){
    cut(b,0,-.151,.017,.304,.109,.358,hair,.27,1.138);
    if(!l){
      for(const k of pair)b.box(.06*k,-.094,.195,.139,.039,.037,hair,0,0,-.136*k,28);
      b.box(0,-.071,.205,.043,.028,.032,skin,0,0,0,28);
    }
  }
  hat(b,t,l,s);
}

function dress(b,t,l,s,sitting){
  const {coat,trim,skirt,pack,badge,tie}=s;
  if(l>1){
    b.box(0,.224,0,.44,.544,.295,coat,0,0,0,28);
    if(pack)b.box(0,.25,-.213,.345,.436,.222,pack);
    if(skirt)b.box(0,-.109,0,.492,.422,.348,skirt);
    b.box(0,.458,.023,.32,.099,.335,trim);
    return;
  }
  cut(b,0,.149,0,.386,.411,.277,coat,.259,1.036);
  cut(b,0,.386,-.007,.342,.162,.273,coat,.29,.868);
  cut(b,0,.461,0,.332,.069,.325,trim,.352,1.127);
  b.box(0,.386,.131,.141,.167,.031,oat,0,0,0,28);
  if(tie)b.box(0,.346,.154,.056,.226,.026,tie,-.064,0,-.013,28);
  if(skirt&&!sitting&&s.apron)b.box(0,.267,.152,.231,.237,.032,s.apron,0,0,0,28);
  if(s.belt||s.apron){
    cut(b,0,.093,0,.393,.067,.302,umber,.283);
    b.box(0,.092,.166,.086,.063,.029,butter,0,0,0,28);
  }else if(!sitting)cut(b,0,.022,0,.389,.139,.292,coat,.285,.967);
  if(badge){
    b.box(.109,.32,.154,.118,.062,.019,butter,0,0,0,28);
    b.box(-.112,.265,.156,.104,.121,.019,tint(coat,.78));
    if(!l){
      b.box(-.112,.323,.171,.119,.036,.015,coat);
      b.box(.109,.321,.167,.086,.025,.012,oat);
      for(const y of [-.015,.19,.259])b.box(.01,y,.161,.024,.025,.023,0xe2b25d,0,0,0,28);
    }
  }
  if(pack&&!sitting){
    cut(b,.007,.213,-.219,.344,.377,.196,pack,.291,1.047);
    cut(b,.007,.372,-.222,.369,.119,.214,tint(pack,.858),.238);
    for(const k of pair){
      b.beam([k*.157,.061,.131],[k*.123,.476,.092],.047,umber,.047,28);
      if(!l){
        b.box(k*.106,.296,-.332,.031,.231,.038,umber);
        b.box(k*.106,.257,-.354,.063,.045,.019,butter);
        b.beam([k*.119,.462,.139],[k*.117,.408,-.235],.038,umber);
      }
    }
    if(!l)b.box(.007,.147,-.327,.242,.139,.043,tint(pack,1.179),0,0,0,28);
  }
}

// Bend a pair of equally long segments towards a pole. The hand or
// ankle remains pinned while the shoulder or pelvis moves with the walk.
export function bend(a,b,pole,length){
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
  const d=x*x+y*y+z*z;
  const h=sqrt(max(0,length*length-.25*d));
  const m=(x*pole[0]+y*pole[1]+z*pole[2])/max(1e-6,d);
  const u=pole[0]-m*x,v=pole[1]-m*y,w=pole[2]-m*z;
  const f=h/max(.0001,hypot(u,v,w));
  return [a[0]+.5*x+u*f,a[1]+.5*y+v*f,a[2]+.5*z+w*f];
}

function leg(b,l,s,k,hip,sole,sitting){
  const foot=[sole[0],sole[1]+.104,sole[2]];
  const knee=sitting?[k*.106,.543,.339]:bend(hip,foot,[.152*k,0,1],.378);
  const c=s.legs,boot=s.boots||umber;
  b.beam(hip,knee,.155,s.skirt?s.skirt:c,.182,28);
  b.beam(knee,foot,.128,c,.144,28);
  b.box(foot[0],sole[1]+.058,foot[2]+.041,.146,.096,.242,boot,0,.048*k,0,28);
  if(l>1)return knee;
  b.box(...knee,.146,.141,.14,c,0,0,0,28);
  b.box(...foot,.138,.133,.155,boot,0,0,0,28);
  if(!l){
    b.box(sole[0],sole[1]+.014,sole[2]+.041,.148,.027,.248,night,0,.048*k);
    b.beam(vecMix(foot,knee,.31),vecMix(foot,knee,.391),.145,s.trim,.16,28);
    b.box(sole[0],sole[1]+.105,sole[2]+.087,.094,.014,.039,tint(boot,1.399));
  }
  return knee;
}
// Drape the hem around both moving thighs. An apron, if present, is
// drawn just outside the same taper, with a stitched patch pocket.
function hem(b,l,s,knees,y,sway,pitch){
  const offset=.101*pitch;
  const drape=(k,q,w=1)=>{
    const knee=knees[k<0?0:1];
    const x=lerp(sway+k*.191,k*.229,q)*w;
    const depth=lerp(.155,.187,q);
    const f=lerp(.009+offset,knee[2]*.754,q);
    const bottom= .664*(knee[1]-y)+.033;
    return [x,y+lerp(.09,bottom,q),f+depth];
  };
  const back=(k,q)=>{
    const p=drape(k,q);
    p[2]-=lerp(.301,.389,q);
    return p;
  };
  for(const k of pair){
    b.quad(drape(k,0),back(k,0),back(k,1),drape(k,1),s.skirt,28);
    const side=k<0?drape:back;
    const color=k<0&&s.apron?s.apron:s.skirt;
    for(const [a,z] of [[0,.92],[.92,1]])b.quad(side(-1,a),side(1,a),side(1,z),side(-1,z),
      a?tint(color,.83):color,28);
  }
  if(!l&&s.apron){
    const pocket=(k,q)=>{const p=drape(k,q,.36);p[2]+=.023;return p};
    b.quad(pocket(-1,.313),pocket(1,.313),pocket(1,.618),pocket(-1,.618),tint(s.apron,.884),28);
  }
}
function arm(b,l,s,k,top,hand,pole){
  const {skin,coat,trim}=s;
  const elbow=bend(top,hand,pole||[k*.52,-.371,-1],.31);
  b.beam(top,elbow,.137,coat,.147,28);
  b.beam(elbow,vecMix(elbow,hand,.871),.127,coat,.128,28);
  if(l>1)return;
  b.box(...top,.151,.136,.144,coat,0,0,0,28);
  b.box(...elbow,.137,.129,.131,coat,0,0,0,28);
  if(!l)b.beam(vecMix(elbow,hand,.637),vecMix(elbow,hand,.821),.138,trim,.143,28);
  b.box(...hand,.111,.119,.122,skin,0,0,0,28);
  if(!l)b.box(hand[0]-.054*k,hand[1]+.028,hand[2]+.016,.062,.067,.081,skin,0,0,0,28);
}

function gait(k,step,moving,grade,stride){
  const a=mod(step+(k===1?.5:0),1),lift=max(0,(a-.588)/.412);
  // During stance, stride * phase advances exactly as far as the body.
  const z=moving*stride*(lift>0?-.294+.588*smooth(0,1,lift):.294-a);
  const y=grade*z+moving*(.147+.22*Math.abs(grade))*sin(PI*lift);
  return [k*(.124-.027*moving),y,z+.036*k*(1-moving)];
}

export function person(b,t,l,dye,pose={}){
  const s=typeof dye==='string'?swatches[dye]:dye;
  const {step=0,moving=0,grade=0,stride=1.137,sitting=false,wave=0,lean=0,drop=0,
    turn=0,nod=0,tilt=0,hands=null,feet=null}=pose;
  const beat=step*tau,swing=moving*sin(beat-.239);
  const breath=sin(t*2.456)*.006;
  const y=(sitting?.583:.806+.033*sin(beat*2-.713)*moving)-drop+.005*breath;
  const sway=.027*swing;
  const twist=-.121*cos(beat-.42)*moving;
  const pitch=lean+(sitting?.054:.057*moving)+.012*sin(t*1.117);
  const shoulder=[];
  b.box(sway,y+.028,0,.357,.192,.224,s.legs,0,-twist);
  b.pose(sway,y,0,pitch,twist,-.037*swing,1,g=>{
    dress(g,t,l,s,sitting);
    g.box(0,.47,0,.184,.135,.164,s.skin);
    const look=turn+.053*sin(.956*t)+.063*sin(t*1.657)-.637*twist;
    g.pose(0,.663+breath,.033,nod-.774*pitch+.033*sin(t*1.881),look,
      tilt+.029*cos(t*1.141),1,h=>head(h,t,l,s,nod));
    for(const k of pair)shoulder.push(g.point(.194*k,.398+breath,.016));
  });
  // Convert from the torso frame once. Poses may target a crank fixed
  // in world space or a mug that stays fixed to a table.
  const inv=b.transform.clone().invert();
  const points=shoulder.map(([x,y,z])=>{
    const m=inv.elements;
    return [x*m[0]+y*m[4]+z*m[8]+m[12],x*m[1]+y*m[5]+z*m[9]+m[13],x*m[2]+y*m[6]+z*m[10]+m[14]];
  });
  const knees=[];
  for(let i=0;i<2;i++){
    const k=pair[i];
    const sole=feet?.[i]||(sitting?[.12*k,0,.393+.062*k]:gait(k,step,moving,grade,stride));
    knees.push(leg(b,l,s,k,[sway+.099*k,y,-.092*k*twist],sole,sitting));
    const armPhase=cos(beat-.284)*moving*k;
    let hand=sitting?[k*.166,.685+.016*k,.342]:
      [k*.251+sway,y-.154+.077*armPhase*armPhase,.086+pitch*.48-.277*armPhase+.012*sin(t*2.14)];
    if(wave&&k<0)hand=vecMix(hand,[-.477+.129*cos(t*6.328),1.524+.067*sin(t*4.27),.25],wave);
    const grip=hands?.[i];
    if(grip)hand=vecMix(hand,grip,grip[3]??1);
    const pole=pose.poles?.[i]||(k===-1&&wave?[-1,-.87,-.159]:null);
    arm(b,l,s,k,points[i],hand,pole);
  }
  if(!sitting&&s.skirt&&l<2)hem(b,l,s,knees,y,sway,pitch);
  if(sitting&&s.skirt)b.box(0,.535,.207,.413,.197,.469,s.skirt,0,0,0,28);
}
