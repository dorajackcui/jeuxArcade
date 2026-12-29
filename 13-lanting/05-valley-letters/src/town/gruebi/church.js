// Reformierte Kirche Mürren, Gruebi 1069. Dimensions in metres relative to
// LV95 E 2635014, N 1156764, H 1651. Footprint and heights from swisstopo
// swissBUILDINGS3D 3.0 and OSM 223029268. Details drawn from Kirchenvisite
// (Kirche Mürren 188), exterior photos on Commons and R. Gabler's postcard.
import {random,tint,tau} from '../../core/geometry.js';

const sides=[-1,1], wood=0x76422e, cedar=0x9e5231, oak=0xbb7950, shade=0x422b25;
const slate=0x61524f, iron=0x393938, brass=0xcaa466, stone=0xd8ceba, grout=0x968e7c;
const ridge=-.18, north=-12.11, south=7.79, east=4.84, west=-5, choir=3.1, cut=-6.99;
const top=x=>9.49-Math.abs(x-ridge)*1.055;

function panel(b,x,y,z,w,h,c,fx=0){
  b.quad([x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],c,fx);
}

// Each wall faces local +Z. Changes in plinth height follow the choir
// and the downward slope of the site toward the entrance.
function wall(b,rng,left,right,cap,plinth){
  const edge=typeof cap==='function'?cap:()=>cap;
  const ends=[left,right];
  if(typeof cap==='function'&&left<cap.peak&&right>cap.peak)ends.splice(1,0,cap.peak);
  panel(b,left,-4.2,0,right-left,plinth+4.2,grout);
  for(let i=0;i<ends.length-1&&edge(ends[i])>plinth;i++){
    const x=ends[i],u=ends[i+1];
    b.quad([x,plinth,0],[u,plinth,0],[u,edge(u),0],[x,edge(x),0],cedar);
  }
  for(let y=plinth;y>-.55;){
    const h=.32+rng()*.14;
    for(let x=left;x<right;){
      let w=Math.min(right-x,.67+rng()*.64);
      if(right-x-w<.28)w=right-x;
      const z=.019+rng()*.034;
      const c=tint(stone,.88+rng()*.2);
      b.quad([x+.013,y-h+.013,z],[x+w-.016,y-h+.013,z],[x+w-.012,y-.012,z],[x+.02,y-.012,z],c);
      b.quad([x+.02,y-.012,z],[x+w-.012,y-.012,z],[x+w,y,0],[x,y,0],tint(c,1.12));
      x+=w;
    }
    y-=h;
  }
  b.box((left+right)*.5,plinth+.025,.033,right-left,.088,.1,shade);
  // Stagger the courses of the split timber shingles below the verge.
  for(let y=plinth+.06;y<9.42;y+=.185){
    let drew=false;
    for(let x=left;x<right;){
      const u=Math.min(right,x+.43+rng()*1.34);
      if(Math.min(edge(x),edge(u))>=y+.18){
        panel(b,x,y,.018,u-x,.171,tint(cedar,.82+rng()*.31));
        drew=true;
      }
      x=u;
    }
    if(!drew&&typeof cap==='number')break;
  }
}

// Arched lights of the gallery, nave and organ window. Recesses, leaded
// diamonds and coloured glass are all part of the same opaque mesh.
function windowBay(b,x,y,w,h,n,rose=false){
  const d=w/n, r=d*.417, spring=h-d*.61, trim=0xa7724c;
  b.at(x,y,.052,0,1,()=>{
    b.box(0,h*.5,0,w+.19,h+.17,.111,shade);
    panel(b,-w/2-.045,-.04,.061,w+.09,h+.08,wood);
    b.box(0,-.075,.064,w+.29,.12,.24,trim);
    b.box(0,h+.069,.055,w+.18,.11,.15,oak);
    for(let i=0;i<=n;i++)b.box(-w*.5+i*d,h*.5,.093,.063,h+.02,.069,trim);
    for(let i=0;i<n;i++){
      const a=(i-(n-1)*.5)*d;
      const fill=rose?[0xefbe78,0xb8b8a0,0xf1be67,0xc2baa1,0xe9b47a][i]:
        [0xe6b77f,0xf7d393,0xedbf7c][i];
      panel(b,a-r,0,.074,2*r,spring,fill,1);
      for(const s of sides){
        let last=[a+s*r,spring,.076];
        for(const [u,v] of [[1,.32],[.69,.62],[0,1]]){
          const p=[a+s*r*u,spring+v*d*.56,.076];
          b.tri(last,p,[a,spring,.076],rose?0x719493:tint(fill,.87),1);
          b.beam(last,p,.039,trim,.05);
          last=p;
        }
      }
      const rows=Math.ceil(spring/(d*.59)),delta=spring/rows;
      for(let k=0;k<rows;k++){
        const mid=delta*(k+.5);
        for(const s of sides){
          const cx=a+s*r*.5;
          b.quad([cx-r*.5,mid,.081],[cx,k*delta,.081],[cx+r*.5,mid,.081],[cx,(k+1)*delta,.081],
            tint(fill,(k+i)%2?.86:.91),1);
        }
      }
      panel(b,a-r,spring*.46,.092,2*r,.049,shade);
      panel(b,a-r,spring-.037,.092,2*r,.055,shade);
      // Small quatrefoil in the head of each of the organ lights.
      if(rose){
        const cy=spring+.203*d;
        for(let k=0;k<4;k++){
          const angle=k*tau/4, u=a+.149*d*Math.cos(angle),v=cy+.149*d*Math.sin(angle);
          b.cylinder([u,v,.082],[u,v,.099],d*.113,d*.113,6,i%2?0x578d80:0xb4482c,1);
        }
        b.cylinder([a,cy,.095],[a,cy,.111],d*.102,d*.102,6,0xffdb81,2);
      }
    }
  });
}

function nave(b,rng){
  const slope=(x)=>top(x);
  slope.peak=ridge;
  b.at(0,0,south,0,1,()=>{
    wall(b,rng,west,east,slope,1.94);
    windowBay(b,ridge,4.85,2.02,2.19,3);
    b.box(ridge,7.27,.078,3.72,.14,.27,shade);
    b.light(ridge,5.75,.69,3.12,.77);
  });
  const back=x=>top(-x);
  back.peak=-ridge;
  b.at(0,0,north,Math.PI,1,()=>{
    wall(b,rng,-choir,-west,back,3.74);
    windowBay(b,-ridge,3.87,2.97,3.18,5,true);
    b.box(-ridge,7.3,.078,3.71,.16,.27,shade);
    b.light(-ridge,5.75,.71,3.61,.78);
  });
  b.at(west,0,0,-Math.PI*.5,1,()=>{
    wall(b,rng,north,-9.12,top(west),3.6);
    wall(b,rng,-9.12,-7.6,top(west),1.78);
    wall(b,rng,-7.6,-5.45,top(west),2.78);
    wall(b,rng,-5.45,south,top(west),1.92);
    windowBay(b,-8.36,1.91,1.29,1.92,2);
    for(const a of [-3.17,.86,4.96])windowBay(b,a,2,1.66,1.84,3);
    for(const a of [-8.36,-3.17,.86,4.96])panel(b,a-.35,.38,.071,.7,.22,iron);
  });
  b.at(east,0,0,Math.PI*.5,1,()=>{
    wall(b,rng,-south,-cut,top(east),1.94);
    for(const a of [-4.96,-.86,3.17])windowBay(b,a,2,1.66,1.84,3);
    b.light(-.86,2.8,.6,3.08,.63);
  });
  b.at(choir,0,0,Math.PI*.5,1,()=>{
    wall(b,rng,-cut,-north,top(choir),3.55);
    windowBay(b,8.36,1.91,1.29,1.92,2);
    b.box(10.65,1.4,.079,1.29,2.25,.16,shade);
    for(let i=-3;i<=3;i++)panel(b,10.65+i*.156-.074,.37,.167,.147,2.06,wood);
    for(const s of sides)b.box(10.65,1.4+s*.78,.185,1.02,.072,.04,iron);
    for(let i=0;i<3;i++)b.box(10.65,.28-i*.17,.22+i*.31,1.42,.56,.34,stone);
  });
  b.at(0,0,cut,Math.PI,1,()=>wall(b,rng,-east,-choir,back,2.06));
}

function roof(b,rng){
  const a=north-.51,z=south+.51;
  for(const s of sides){
    const x=ridge+s*5.26, y=top(x);
    const pos=(u,v,h=0)=>[ridge+s*u,9.49-u*1.055+h,v];
    b.quad(pos(0,a),pos(0,z),pos(5.26,z),pos(5.26,a),0x403739);
    b.quad(pos(0,a,-.161),pos(0,z,-.161),pos(5.26,z,-.161),pos(5.26,a,-.161),shade);
    // Diagonal slate courses with staggered joints and rows of snow hooks.
    const dz=(z-a)/43,step=5.26/32;
    for(let j=0;j<=32;j++)for(let i=0;i<=43;i++){
      const u=j*step,v=a+(i+(j%2)*.5)*dz;
      if(v>z+.001)continue;
      const tile=tint(slate,.895+rng()*.21+(j===32?.13:0));
      const A=pos(u,Math.max(a,v-dz*.494),.022),B=pos(Math.max(0,u-step*.965),v,.022);
      const C=pos(u,Math.min(z,v+dz*.494),.022),D=pos(Math.min(5.26,u+step*.965),v,.022);
      if(i===0&&j%2===0)b.tri(B,C,D,tile);
      else if(i===43)b.tri(A,B,D,tile);
      else if(j===0)b.tri(A,C,D,tile);
      else if(j===32)b.tri(A,B,C,tile);
      else b.quad(A,B,C,D,tile);
      if(j%6===3&&i%2===0&&v<z-.1){
        b.quad(pos(u,v-.034,.037),pos(u,v+.034,.037),pos(u,v+.034,.15),pos(u,v-.034,.15),iron);
      }
    }
    for(const v of [a,z]){
      b.beam([ridge,9.41,v],[x,y-.08,v],.278,wood,.217);
      b.beam([ridge,9.542,v],[x,y+.052,v],.086,oak,.235);
      b.beam([ridge,9.62,v],[x,y+.13,v],.066,iron,.261);
      for(const k of [.51,.86]){
        const u=ridge+s*k*5.26;
        b.box(u,top(u)-.301,v+(v<0?.271:-.271),.263,.31,.621,wood);
      }
    }
    b.box(x,y-.097,(z+a)/2,.218,.252,z-a,shade);
    b.cylinder([x+s*.111,y-.036,a],[x+s*.111,y-.036,z],.09,.09,7,iron);
    for(let v=a+.5;v<z;v+=.78)b.beam([x,y-.167,v],[x-s*.63,y+.49,v],.126,wood);
    const pipe=s<0?west-.108:east+.104;
    b.cylinder([pipe,-.26,-1.09],[pipe,y-.52,-1.09],.066,.066,7,iron);
    b.cylinder([pipe,y-.52,-1.09],[x+s*.111,y-.057,-1.09],.066,.066,7,iron);
    for(const h of [.44,1.91,3.04])b.cylinder([pipe,h-.035,-1.09],[pipe,h+.035,-1.09],.087,.087,7,grout);
  }
  b.cylinder([ridge,9.52,a-.118],[ridge,9.52,z+.118],.109,.109,8,0x54453d);
}

// Masonry vestibule with a glazed windbreak and a sideways approach.
function porch(b,rng){
  b.at(0,0,10.1,0,1,()=>wall(b,rng,-3.02,1.56,1.78,1.78));
  b.at(-3.02,0,0,-Math.PI*.5,1,()=>wall(b,rng,south+.05,10.1,1.78,1.78));
  b.box(-.73,.042,8.93,4.57,1.65,2.24,stone);
  b.box(-.73,1.81,10.11,4.76,.132,.424,0xd5cbb2);
  b.box(-3.01,1.81,8.96,.36,.132,2.38,0xd1c6ac);
  b.box(-.45,1.86,7.95,2.04,2.2,.16,shade);
  for(const s of sides){
    const a=-.45+s*.446;
    b.box(a,1.87,8.042,.87,2.09,.039,oak);
    panel(b,a-.31,1.43,8.07,.62,1.15,0xffc45e,2);
    b.tri([a-.31,2.58,8.07],[a+.31,2.58,8.07],[a,2.83,8.07],0xffdc9a,1);
    b.box(a-s*.32,1.72,8.11,.054,.21,.097,brass);
  }
  function screen(w){
    b.box(0,2.457,0,w,1.29,.14,wood);
    panel(b,-w*.5+.08,1.897,.08,w-.16,1.131,0xe7ab68,1);
    for(let k=1;k<5;k++)panel(b,(k/5-.5)*w-.028,1.89,.093,.055,1.152,oak);
    for(let k=1;k<4;k++)panel(b,-w*.5+.04,1.86+.302*k,.099,w-.08,.057,oak);
    for(const s of sides)b.box(s*w/2,2.445,.055,.182,1.272,.227,shade);
  }
  for(const s of sides)b.at(-.73+s*1.112,0,10.106,0,1,()=>screen(2.218));
  b.at(-3.018,0,8.991,-Math.PI*.5,1,()=>screen(2.215));
  for(let k=0;k<6;k++){
    const x=3.565-k*.352,h=.08+k*.156;
    b.box(x,h-.512,8.97,.35,1.024,2.02,tint(stone,k%2?.97:.94));
    b.box(x,h-.034,8.97,.38,.07,2.06,0xc9c0ac);
  }
  b.box(-.17,3.012,9.205,6.41,.171,2.68,shade);
  // Hipped canopy, panelled front and metal valleys.
  const p=[-1.23,4.716,7.85],q=[.98,4.716,7.85],l=[-3.49,3.103,10.64],r=[3.19,3.103,10.64];
  const lerp=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
  for(const [a,e] of [[p,l],[q,r]]){
    const v=[e[0],e[1],7.82];
    b.tri(a,v,e,slate);
    b.beam(v,e,.115,iron);
    b.beam(a,e,.102,iron);
  }
  for(let i=0;i<9;i++){
    const t=i/9,u=(i+1)/9;
    const A=lerp(p,l,t),B=lerp(q,r,t),C=lerp(q,r,u),D=lerp(p,l,u);
    b.quad(A,B,C,D,tint(slate,.89+rng()*.25));
    b.beam(C,D,.045,0x433737);
    for(let j=1;j<9+i;j++){
      const f=(j+(i%2)*.5)/(9+i);
      const [x,y,z]=lerp(A,B,f),[xx,yy,zz]=lerp(D,C,f);
      b.quad([x,y+.012,z],[x+.026,y+.012,z],[xx+.026,yy+.012,zz],[xx,yy+.012,zz],0x403839);
    }
  }
  b.beam(l,r,.127,iron);
  b.light(1.91,2.003,9.08,3.28,.84);

  // Sconce and parish notice by the entrance.
  b.box(3.92,1.57,7.979,1.12,.674,.119,wood);
  panel(b,3.438,1.302,8.048,.967,.53,0xeadab5);
  for(let k=0;k<4;k++)panel(b,3.516,1.712-.076*k,8.056,.689-.108*k,.025,grout);
  b.beam([4.027,2.222,7.84],[4.027,2.5,8.265],.071,iron);
  b.cylinder([4.027,2.461,8.265],[4.027,2.738,8.265],.086,.131,6,0xffce79,2);
  b.cylinder([4.027,2.738,8.265],[4.027,2.893,8.265],.191,.035,6,iron);
  b.light(4.027,2.649,8.48,3.35);
  b.at(4.9,0,10.1,1.93,1,()=>{
    b.cylinder([0,-.82,0],[0,1.72,0],.092,.073,8,iron);
    b.box(0,1.217,0,1.274,.924,.178,wood);
    panel(b,-.548,.861,.098,1.096,.714,0x3f393b);
    for(let j=-1;j<=1;j++){
      const a=j*.345;
      panel(b,a-.149,.963,.104,.301,.531,j?0xcfc7af:0xf3deb2);
      for(let k=0;k<4;k++)panel(b,a-.112,1.38-k*.072,.115,.226-k*.021,.023,k?grout:0x933e30);
    }
    for(const s of sides){
      b.tri([0,1.964,.091],[s*.67,1.674,.091],[0,1.674,.091],oak);
      b.beam([0,1.982,0],[s*.745,1.64,0],.103,slate,.428);
    }
  });
}

// The open belfry carries two bells under paired cusped timber openings.
function belfry(b,rng){
  b.at(-.215,0,-7.722,0,1,()=>{
    for(const s of sides){
      const x=s*1.09;
      b.box(x,8.561,0,.094,.651,2.154,iron);
      b.beam([s*1.249,8.246,0],[x,8.474,0],.094,iron,2.16);
      b.box(x,8.921,0,.165,.117,2.159,shade);
    }
    for(let i=0;i<4;i++)b.at(0,0,0,i*Math.PI*.5,1,()=>{
      if(i%2===0)for(const s of sides){
        b.tri([0,9.486,1.077],[s*1.111,8.298,1.077],[s*1.111,8.902,1.077],iron);
      }
      for(const x of [-.998,0]){
        b.box(x,9.968,1.004,.159,2.227,.156,wood);
        b.box(x,9.152,1.004,.181,.546,.178,iron);
        b.box(x,10.924,1.004,.261,.207,.215,oak);
        b.cylinder([x,10.899,1.108],[x,10.899,1.133],.038,.038,6,brass);
        for(const s of sides){
          const a=x+.499;
          const contour=[[.442,10.22],[.4,10.331],[.293,10.415],[.131,10.45],[.188,10.553],[.16,10.656],[0,10.802]];
          for(let j=0;j<contour.length-1;j++){
            const [u,v]=contour[j], [w,h]=contour[j+1];
            b.quad([a+s*u,v,1.027],[a+s*w,h,1.027],[a+s*w,10.98,1.027],[a+s*u,10.98,1.027],wood);
            b.quad([a+s*u,v,1.027],[a+s*w,h,1.027],[a+s*w,h,.927],[a+s*u,v,.927],shade);
          }
        }
      }
      b.box(0,11.045,1.002,2.17,.262,.193,shade);
    });
    b.box(0,10.591,0,.188,.198,1.954,iron);
    for(const s of sides)b.at(0,0,s*.482,0,1,()=>{
      const rings=[[9.456,.383],[9.512,.369],[9.59,.298],[9.83,.225],[10.027,.197],[10.137,.095],[10.49,.073]];
      for(let i=1;i<rings.length;i++){
        const [v,r]=rings[i-1],[y,u]=rings[i];
        b.cylinder([0,v,0],[0,y,0],r,u,10,i===1?brass:0x82734d);
      }
      b.cylinder([0,9.333,0],[0,9.47,0],.057,.06,8,iron);
      b.cylinder([0,9.285,0],[0,9.357,0],.052,.086,8,brass);
    });
    // Flared skirts and stepped shingle courses of the four-sided spire.
    const rings=[[11.077,1.602],[11.385,1.212],[11.773,.978],[11.841,1.031],[12.26,.809],[13.4,.516],[15.25,.07]];
    b.box(0,11.065,0,3.222,.134,3.222,shade);
    for(let j=1;j<rings.length;j++){
      const [y,r]=rings[j-1],[h,u]=rings[j], count=Math.ceil((h-y)/.234);
      for(let i=0;i<count;i++){
        const a=y+(h-y)*i/count, v=a+(h-y)/count;
        const lo=r+(u-r)*i/count+.036, hi=r+(u-r)*(i+1)/count;
        for(let m=0;m<4;m++)b.at(0,0,0,m*Math.PI*.5,1,()=>{
          b.quad([-lo,a,lo],[lo,a,lo],[hi,v,hi],[-hi,v,hi],tint(0x735e51,.91+rng()*.21));
          b.quad([-lo,a,lo],[lo,a,lo],[lo-.04,a,lo-.04],[-lo+.04,a,lo-.04],iron);
        });
      }
    }
    b.box(0,11.805,0,2.123,.101,2.123,iron);
    rooster(b);
  });
}

function rooster(b){
  const patina=0x445246, bronze=0x736343;
  b.cylinder([0,15.18,0],[0,16.317,0],.043,.028,7,iron);
  for(const h of [15.233,16.243]){
    b.cylinder([0,h-.087,0],[0,h,0],.052,.121,8,patina);
    b.cylinder([0,h,0],[0,h+.087,0],.121,.043,8,bronze);
  }
  b.at(0,16.491,0,.934,1,()=>{
    b.cylinder([-.243,.078,0],[.059,-.018,0],.064,.148,7,patina);
    b.cylinder([.059,-.018,0],[.18,.162,0],.144,.071,7,patina);
    b.cylinder([.18,.116,0],[.17,.237,0],.074,.076,7,patina);
    b.cylinder([.19,.191,0],[.32,.157,0],.046,.004,6,brass);
    for(let j=0;j<3;j++){
      b.cylinder([.082+j*.056,.219,0],[.075+j*.061,.295-j*.007,0],.031,.017,6,bronze);
      const x=-.36-j*.065,y=.146+j*.129;
      b.cylinder([-.153,.051,0],[x+.05,y,0],.039,.062,6,patina);
      b.cylinder([x+.05,y,0],[x-.062,y+.024,0],.062,.042,6,patina);
      b.cylinder([x-.062,y+.024,0],[x-.131,y-.054,0],.042,.009,6,bronze);
    }
    b.beam([0,-.235,0],[.037,-.039,0],.047,iron);
  });
}

export function church(b){
  const rng=random(1878);
  b.at(0,0,0,25*Math.PI/180,1/3.5,()=>{
    nave(b,rng);
    roof(b,rng);
    porch(b,rng);
    belfry(b,rng);
  });
}
