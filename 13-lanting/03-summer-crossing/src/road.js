import {random,tint} from './geometry.js';

const timber=0x805238,cut=0xab7750,old=0x533b32,iron=0x403b38,
  cable=0x2e292a,brass=0xc29761,stone=0x928471,edge=0x6f6055;
const signs=[-1,1];

// A lacquered fork sign, including the narrow rolled black edge, mounting
// cleats on the reverse and two curved arrows cut from one flat silhouette.
function fork(b){
  const ink=0x291f1e;
  b.at(4.12,2.17,-.6,0,1,()=>{
    b.cylinder([0,-2.19,-.079],[0,.32,-.079],.061,.048,9,0xb4a790);
    for(const h of [-.217,.217]){
      b.box(0,h,-.053,.55,.065,.058,iron);
      b.box(0,h,-.096,.134,.095,.081,edge);
    }
    b.box(0,0,0,.963,.963,.055,iron,0,0,Math.PI/4);
    b.box(0,0,.03,.929,.929,.012,0x493121,0,0,Math.PI/4);
    b.box(0,0,.038,.883,.883,.01,0xffbd35,0,0,Math.PI/4,14);
    b.quad([-.054,-.406,.049],[.054,-.406,.049],[.054,-.21,.049],[-.054,-.21,.049],ink);
    for(const s of signs){
      const curve=(t,r)=>[s*(.322-Math.cos(t)*r),-.21+Math.sin(t)*r,.049];
      for(let i=0;i<9;i++){
        const a=i*.162,e=a+.162;
        b.quad(curve(a,.268),curve(a,.376),curve(e,.376),curve(e,.268),ink);
      }
      b.tri([s*.233,.293,.049],[s*.458,.12,.049],[s*.242,-.037,.049],ink);
      for(const h of [-.217,.217])
        b.cylinder([s*.143,h,.042],[s*.143,h,.052],.014,.014,6,brass);
    }
  });
}

// The stop sign is assembled from flat enamel and strokes of 止まれ.
// It remains legible without loading a platform font or a picture.
function stop(b){
  b.at(9.35,2.055,-1.24,-.09,1,()=>{
    const white=0xe7d8b4;
    b.cylinder([0,-2.06,-.039],[0,.138,-.039],.037,.032,8,white);
    const corners=(r,z)=>[[-.34*r,.192*r,z],[.34*r,.192*r,z],[0,-.388*r,z]];
    const a=corners(1,-.024),c=corners(1,.005);
    for(let i=0;i<3;i++)b.quad(a[i],c[i],c[(i+1)%3],a[(i+1)%3],edge);
    b.tri(...a,stone);b.tri(...c,white);b.tri(...corners(.881,.012),0xd03827);
    function stroke(...pts){
      for(let k=1;k<pts.length;k++)
        b.beam([...pts[k-1],.019],[...pts[k],.019],.012,white,.008);
    }
    stroke([-.17,.009],[-.076,.009]);stroke([-.154,.062],[-.154,.009]);
    stroke([-.126,.01],[-.126,.11]);stroke([-.126,.063],[-.088,.063]);
    stroke([-.046,.086],[.044,.09]);stroke([-.038,.057],[.042,.06]);
    stroke([.008,.11],[.008,.012],[-.022,.005],[-.033,.023],[-.019,.036],[.045,.013]);
    stroke([.078,.073],[.115,.08],[.077,.024]);stroke([.103,.107],[.102,.002]);
    stroke([.105,.049],[.152,.092],[.166,.084],[.158,.013],[.184,.02]);
    b.box(0,-.105,.017,.092,.011,.006,white);
    b.box(0,-.044,-.048,.31,.045,.039,iron);
  });
}

const taps=[-1.31,-.71,.71,1.31];
function pole(b,x,z,h){
  b.at(x,0,z,0,1,()=>{
    b.cylinder([0,-.1,0],[0,h,0],.143,.108,11,0x906549);
    b.cylinder([0,-.04,0],[0,.49,0],.167,.161,9,0x746658);
    b.cylinder([0,h,0],[0,h+.04,0],.123,.118,10,iron);
    for(const y of [.52,1.45,h-.94,h-.69,h-.37])
      b.cylinder([0,y,0],[0,y+.047,0],.147,.147,10,iron);
    b.box(0,h-.63,-.156,3.01,.119,.129,old);
    for(const s of signs){
      b.beam([0,h-1.05,-.152],[s*.936,h-.675,-.152],.047,iron);
      b.box(s*1.454,h-.623,-.16,.04,.131,.143,brass);
      for(let i=0;i<6;i++)
        b.cylinder([s*.07,1.71+i*.422+s*.105,0],[s*.27,1.71+i*.422+s*.105,0],.017,.017,5,iron);
    }
    for(const u of taps){
      b.cylinder([u,h-.75,-.15],[u,h-.42,-.15],.027,.027,6,iron);
      for(let j=0;j<3;j++){
        const y=h-.566+j*.052;
        b.cylinder([u,y,-.15],[u,y+.036,-.15],.078-j*.005,.045,7,j===2?0xaeaa95:0x949883);
      }
    }
    // Stamped maintenance plate and bands.
    b.box(0,1.314,.14,.137,.225,.019,0x3a5154);
    for(let i=0;i<3;i++)b.box(0,1.346-i*.039,.152,.091-i*.009,.013,.008,0xc7c1a2);
  });
}

function wires(b){
  pole(b,4.15,-1.15,5);pole(b,4.1,11.96,6.4);
  for(const u of taps){
    const sag=.55+.146*u+.18*Math.abs(u);
    const pt=t=>[4.15+u-.05*t,4.593+1.4*t-4*sag*t*(1-t),-1.30+13.11*t];
    for(let j=0;j<24;j++)b.cylinder(pt(j/24),pt((j+1)/24),.016,.016,5,cable);
  }
}

// Board-formed concrete crash blocks. The diagonal paint follows the
// tapered sides and the flat top, with a bare chipped border below.
function barrier(b,z0,z1,rng){
  const profile=[[8.226,.035],[8.229,.148],[8.339,.531],[8.345,.729],
    [8.521,.729],[8.527,.531],[8.636,.148],[8.64,.035]];
  const pt=(k,z)=>[profile[k][0],profile[k][1],z];
  for(const z of [z0,z1]){
    for(let j=0;j<3;j++)b.quad(pt(j,z),pt(j+1,z),pt(6-j,z),pt(7-j,z),stone);
  }
  for(let j=0;j<7;j++){
    const slope=k=>.42*(profile[k][1]-.148);
    const zAt=(k,i)=>Math.max(z0,Math.min(z1,z0+i*(z1-z0)/6+slope(k)));
    for(let i=-1;i<7;i++){
      const u=zAt(j,i),v=zAt(j,i+1),w=zAt(j+1,i),t=zAt(j+1,i+1);
      const color=j===0||j===6?edge:i%2?0x716856:0xddbd72;
      const c=tint(color,.93+.093*rng());
      if(u!==v)b.tri(pt(j,u),pt(j,v),pt(j+1,w),c);
      if(w!==t)b.tri(pt(j,v),pt(j+1,t),pt(j+1,w),c);
    }
  }
  for(const z of [z0+.17,z1-.17]){
    b.box(8.432,.739,z,.079,.028,.096,iron);
    b.box(8.432,.764,z,.052,.024,.046,brass);
  }
}

// Thin timber uprights and the pale, weathered rail that guides the eye
// from the footbridge back toward the shops.
function rail(b,x,z,x1,z1,n,h=.68){
  const dx=(x1-x)/n,dz=(z1-z)/n;
  for(let j=0;j<=n;j++){
    const px=x+j*dx,pz=z+j*dz;
    b.box(px,h/2,pz,.104,h+.097,.104,0x89674e);
    b.box(px,h+.054,pz,.119,.036,.119,old);
    b.box(px,.112,pz,.124,.144,.124,iron);
    if(j===n)continue;
    for(const [y,d,c] of [[h-.044,.085,0xac8a64],[h*.56,.047,0x926e52],[.183,.029,old]])
      b.beam([px,y,pz],[px+dx,y,pz+dz],d,c);
  }
}

function beacon(b,x,z){
  b.box(x,.5,z,.172,1,.172,old);
  b.box(x,.809,z,.228,.09,.222,timber);
  b.box(x,.998,z,.202,.296,.201,0xffda8c,0,0,0,2);
  for(const u of signs)for(const v of signs)
    b.box(x+u*.107,1,z+v*.107,.03,.291,.03,old);
  b.box(x,1.156,z,.343,.065,.338,iron);
  b.box(x,1.215,z,.183,.053,.183,edge);
  b.light(x,1,z,2.38,1.16);
}
function bridge(b,rng){
  const mid=6.1;
  for(const x of [3.87,5.34,6.86,8.33]){
    b.box(x,-.247,10.5,.175,.278,4.02,old);
    for(const z of [8.78,11.22]){
      b.cylinder([x,-2.35,z],[x,-.388,z],.13,.116,8,timber);
      for(const y of [-.612,-.868])b.cylinder([x,y,z],[x,y+.071,z],.139,.139,8,iron);
    }
    for(const z of [8.9,11.1])
      b.beam([x,-1.21,z],[x,-.334,z+Math.sign(10-z)*1.076],.127,old);
  }
  for(const z of [8.78,11.22])b.box(mid,-.412,z,4.9,.137,.161,old);
  for(let j=0;j<18;j++){
    const z=8.5+(j+.5)*4/18;
    b.box(mid,-.038,z,4.898,.146,4/18-.008,tint(timber,.8+.37*rng()));
    for(const x of [3.87,5.34,6.86,8.33])b.box(x,.04,z,.037,.014,.036,iron);
    for(let k=0;k<3;k++)
      b.box(mid-1.94+rng()*3.84,.036,z+.17*(rng()-.5),.141+rng()*.62,.003,.011,tint(timber,.77+.42*rng()));
  }
  for(const x of [3.79,8.41]){
    rail(b,x,8.52,x,12.37,3,.808);
    beacon(b,x,8.46);beacon(b,x,12.395);
  }
  rail(b,3.83,12.396,8.37,12.396,3,.82);
}

// The western arm of the lane meets the spring at a lower elevation
// than the far bank. A flight of cedar steps crosses the channel.
function footbridge(b,rng){
  const width=1.83,z=-3.016,run=3.16,rise=1.372;
  const pt=(t,d,h)=>[-8.47-run*t,.043+rise*t+h,z+d];
  for(let i=0;i<=10;i++){
    const t=i/10;
    b.box(...pt(t,0,-.081),.31,.162,width,tint(timber,.84+.32*rng()));
    b.box(...pt(t-.044,0,-.027),.035,.058,width+.016,cut);
    for(const s of signs)b.box(...pt(t,.758*s,.005),.036,.011,.041,iron);
  }
  for(const s of signs){
    const d=s*.831;
    b.beam(pt(0,d,-.188),pt(1,d,-.188),.185,old);
    for(const h of [.32,.653])b.beam(pt(0,d,h),pt(1,d,h),h>.6?.094:.048,h>.6?cut:timber);
    for(let j=0;j<=4;j++){
      const t=j/4;
      const [x,y,u]=pt(t,d,.731);
      const bottom=j%2?y-.956:-1.12;
      b.box(x,(bottom+y)*.5,u,.118,y-bottom,.118,old);
      b.box(x,y+.016,u,.163,.049,.163,iron);
      b.box(x,y+.044,u,.096,.036,.096,brass);
    }
  }
  for(let i=0;i<3;i++)
    b.box(-11.985-i*.244,1.373+i*.021,z,.231,.124,width-.17*i,tint(stone,.73+.21*rng()));
  beacon(b,-8.291,-1.89);
  b.at(-11.893,1.39,-3.995,0,.81,local=>beacon(local,0,0));
}

// Patched, warm grey road with cast iron drainage grilles, stone edging
// and fine marks in the shoulder, kept quiet next to the blades of rice.
function paving(b,rng,x0,x1,z0,z1,surface){
  const w=x1-x0,l=z1-z0;
  b.box((x0+x1)/2,-.006,(z0+z1)/2,w,.082,l,surface);
  for(let i=0;i<w*l*9;i++){
    const x=x0+.23+rng()*(w-.48),z=z0+.122+rng()*(l-.25);
    const r=.013+.121*rng()**3;
    const y=.0362+rng()*.001;
    b.tri([x-r,y,z],[x+.59*r,y,z-r*.36],[x+r,y,z+r*.27],tint(surface,.73+.49*rng()));
  }
}

export function road(b,roadValue=1){
  const surface=tint(0x665850,roadValue);
  const rng=random(166811);
  paving(b,rng,-8.5,12.5,-4.15,-1.55,surface);
  paving(b,rng,3.65,8.55,-1.55,8.5,surface);
  for(let n=0;n<30;n++){
    const x=-8.5+(n+.5)*.7;
    b.box(x,.042,-4.03,.69,.08,.237,tint(stone,.84+.27*rng()));
    if(x<3.35||x>8.95)b.box(x,.042,-1.67,.69,.08,.235,tint(stone,.84+.27*rng()));
  }
  for(const x of [3.744,8.45])for(let i=0;i<14;i++)
    b.box(x,.048,-1.55+(i+.5)*10.05/14,.211,.087,10.05/14-.013,tint(stone,.89+.23*rng()));
  for(const z of [-.97,2.62,6.93]){
    b.box(4.058,.043,z,.352,.012,.547,iron);
    for(let i=-4;i<=4;i++)b.box(4.058,.056,z+.058*i,.316,.014,.024,edge);
  }
  rail(b,3.738,-1.439,3.738,8.39,7);
  rail(b,-8.33,-1.49,-3.39,-1.49,4,.59);
  rail(b,-2.39,-1.49,3.51,-1.49,4,.59);
  for(let i=0;i<4;i++)if(i!==1)barrier(b,-.95+2.31*i,1.32+2.31*i,rng);
  // Grass escapes through the kerb in patches. Leave the drains and
  // the central stretch of road clear for the cat.
  for(const x of [3.832,8.313])for(let i=0;i<49;i++){
    const z=-1.11+9.41*rng();
    if(Math.cos(2.33*z+x)<.06||x<4&&[2.62,6.93,-.97].some(k=>Math.abs(k-z)<.4))continue;
    for(let j=0;j<11;j++){
      const u=x+.077*(rng()-.5), v=z+.31*(rng()-.5);
      b.tri([u-.03,.037,v],[u+.025,.037,v+.019],
        [u+.3*(rng()-.5),.112+.219*rng(),v+.28*(rng()-.5)],tint(0x748342,.64+.55*rng()),9);
    }
  }
  bridge(b,rng);footbridge(b,rng);
  fork(b);stop(b);wires(b);
}
