// Hotel Jungfrau, Mürren. World coordinates are supplied by the caller.
// Here all measurements are in metres above the 1650 m datum, +Z faces
// the village. The roof survey fixes the envelope, the hotel photograph
// informs the shutters, balconies, dormers and tiny copper spire.
import {random,tint} from '../../core/geometry.js';
const pi=Math.PI, sides=[-1,1], unit=1/3.5;
const timber=0x784430, log=0x8c503d, dark=0x402728, cedar=0x643b29,
  roof=0x403937, metal=0x353337, brass=0xc4965c, plaster=0xe3d4b9,
  shutter=0x256044, frame=0xf9e3bb, slate=0x453f40;

function rect(b,x,y,z,w,h,c,fx=0){
  b.quad([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],c,fx);
}
function bay(b,rng,x,y,w,h,green=true,lit=rng()<.39){
  b.box(x,y,.045,w+.192,h+.192,.169,dark);
  rect(b,x,y,.134,w+.104,h+.104,frame);
  rect(b,x,y,.144,w,h,lit?rng()<.54?0xffc979:0xd18f49:rng()<.4?0x35393a:0x3e3029,lit?1:0);
  rect(b,x,y,.156,.067,h,frame);
  for(const s of sides){
    rect(b,x,y+s*h*.174,.154,w,.036,frame);
    if(!green)continue;
    const a=x+s*(w*.5+.303);
    rect(b,a,y,.088,.415,h+.186,shutter);
    rect(b,a-.174*s,y,.097,.045,h+.186,0x417b56);
    for(const t of [-.404,0,.404])rect(b,a,y+t*h,.1,.414,.055,0x153c33);
  }
  b.box(x,y-h/2-.101,.094,w+.305,.094,.241,0xd4b790);
}
function siding(b,rng,w,y,h,c=log){
  const n=Math.ceil(h/.185);
  for(let i=0;i<n;i++)rect(b,0,y+h*(i+.5)/n,.017,w,.96*h/n,tint(c,.86+.18*rng()));
  for(const s of sides)b.box(s*(w/2-.024),y+h/2,.048,.113,h,.115,cedar);
}
// The banisters have individual boards, shadowed lozenge cuts and
// window boxes. Ochre galleries alternate with the smaller red ones.
function balcony(b,rng,x,y,w,ochre,flowers=1){
  const depth=1.066, rail=ochre?0xae7344:0x953d31;
  b.box(x,y,depth/2,w+.18,.151,depth+.125,dark);
  b.box(x,y+.091,depth/2,w+.161,.074,depth+.108,rail);
  b.box(x,y+.975,depth,w+.161,.115,.143,timber);
  for(const s of sides){
    const u=x+s*w/2;
    b.box(u,y+.529,depth*.518,.113,.883,depth,rail);
    b.box(u,y+.975,depth*.526,.149,.109,depth,timber);
    b.beam([x+s*w*.351,y-.561,.008],[x+s*w*.351,y-.074,depth*.811],.112,dark);
  }
  const n=Math.ceil(w/.24);
  for(let i=0;i<n;i++){
    const u=x+w*((i+.5)/n-.5);
    rect(b,u,y+.51,depth,w*.944/n,.828,tint(rail,.85+.32*rng()));
    if(i%2===0)b.quad([u-.062,y+.531,depth+.018],[u,y+.414,depth+.018],
      [u+.062,y+.531,depth+.018],[u,y+.655,depth+.018],dark);
  }
  for(let k=0;k<flowers;k++){
    const u=x+w*((k+.5)/flowers-.5);
    b.box(u,y+.86,depth+.142,.945,.251,.278,0x673322);
    for(let j=0;j<10;j++){
      const a=u+.089*(j-4.5),h=y+1.046+.214*rng(),z=depth+.199+.087*rng();
      b.tri([a-.18,h,z],[a+.09,h+.082,z-.04],[a+.04,y+.679,z+.027],tint(0x4b692e,.81+.42*rng()));
      const c=rng()<.62?0xe94d62:0xf89771;
      b.tri([a-.082,h,z+.039],[a+.065,h-.146,z+.062],[a+.031,h+.127,z+.043],c);
      b.tri([a-.082,h,z+.039],[a+.068,h+.036,z+.131],[a+.07,h-.138,z+.062],tint(c,.84));
    }
  }
}
// Hand-drawn capitals, made from narrow strips on the actual facade.
const glyphs={
 H:['0600','4640','0343'],O:['100105163645413010'],T:['0646','2620'],
 E:['46060040','0333'],L:['060040'],J:['064641301001'],
 U:['060110304146'],N:['00064046'],G:['45361605011030414323'],
 F:['000646','0333'],R:['00063645443303','2340'],A:['000416364440','0242'],
 B:['00063645443303','3342413000'],C:['4536160501103041'],D:['00063645413000'],
 I:['0646','2620','0040'],K:['0600','4603','0340'],M:['0006234640'],
 P:['00063645443303'],Q:['100105163645413010','2240'],S:['463616050413334241301000'],
 V:['062046'],W:['0610233046'],X:['0046','0640'],Y:['062346','2320'],Z:['06460040'],
 'Ü':['060110304146','1718','3738'],'Ö':['100105163645413010','1718','3738'],
 'Ä':['000416364440','0242','1718','3738'],'É':['46060040','0333','2738'],
 '0':['100105163645413010','0145'],'1':['05162620','1040'],'2':['05163645443302100040'],
 '3':['063645443323','3342413000'],'4':['0343','3530','1603'],
 '5':['460603334241301001'],'6':['4536160501103041423303'],'7':['064610'],
 '8':['100105163645413010','0343'],'9':['43330305163645413000'],
 '-':['0343'],' ':[],'.':['2021'],'/':['0046'],'+':['2521','0343'],'>':['152311','0343'],'<':['350331','0343']
};
export function lettering(b,word,x,y,z,size,color,fx=1){
  const k=size/6;
  [...word].forEach((letter,i)=>{
    const a=x+(i-(word.length-1)/2)*6*k-2*k;
    for(const stroke of glyphs[letter]){
      for(let j=2;j<stroke.length;j+=2){
        const p=+stroke[j-2],q=+stroke[j-1],u=+stroke[j],v=+stroke[j+1];
        const r=.416/Math.hypot(u-p,v-q);
        const at=(t,s)=>[a+(t?p:u)*k+s*(v-q)*r*k,y+((t?q:v)-3)*k+s*(p-u)*r*k,z];
        b.quad(at(0,-1),at(0,1),at(1,1),at(1,-1),color,fx);
      }
    }
  });
}

// A steep gable cap or a low ridge. Local +Z points along the ridge.
// Different horizontal runs put the hotel's apex off the wall centreline.
function pitched(b,rng,left,right,half,top,rise,lip,verge,step,eave){
  for(const s of sides){
    const run=s===1?right:left, reach=run+lip*eave, end=half+verge;
    const span=Math.ceil(end*2/(step*1.29)),rows=Math.ceil((run+lip)/step);
    const p=(u,v,y=0)=>[s*reach*u,top-rise*u*reach/run+y,end*v];
    b.quad(p(0,-1),p(1,-1),p(1,1),p(0,1),dark);
    for(let i=0;i<rows;i++){
      const a=i/rows,c=(i+1)/rows;
      for(let j=0;j<span;j++){
        const z=2*j/span-1,q=z+2/span;
        b.quad(p(a,z,.123),p(c,z,.17),p(c,q,.17),p(a,q,.123),tint(slate,.86+.281*rng()));
      }
      b.quad(p(c,-1,.114),p(c,-1,.172),p(c,1,.172),p(c,1,.114),0x282526);
    }
    for(const v of sides){
      b.beam(p(0,v,.014),p(1,v,.014),.197,timber);
      b.beam(p(0,v,.144),p(1,v,.144),.084,metal,.195);
    }
    b.beam(p(1,-1,.059),p(1,1,.059),.183,dark);
    b.beam(p(1,-1,.113),p(1,1,.113),.073,0x93765e);
    const count=Math.max(2,Math.ceil(end*1.67));
    for(let i=0;i<count;i++){
      const v=2*(i+.5)/count-1;
      b.beam(p(.655,v,-.046),p(.989,v,-.046),.143,cedar);
    }
  }
  for(const s of sides){
    const z=half*s;
    b.tri([-left,top-rise-.028,z],[0,top,z],[right,top-rise-.028,z],timber);
  }
  b.box(0,top+.127,0,.26,.201,2*(half+verge)+.159,roof);
}

function dormer(b,rng,x,z,width,base,edge,top,eave,arch=false){
  const depth=width*.653,h=edge-base;
  b.at(x,0,z-depth*.5,0,1,()=>{
    b.box(0,base+h*.5,0,width,h,depth,timber);
    pitched(b,rng,width/2,width/2,depth*.5,top,top-edge,.314,.381,.437,eave);
  });
  b.at(x,0,z,0,1,()=>{
    if(width<3){
      bay(b,rng,0,base+h*.49,.856,h*.71,false);
      return;
    }
    if(arch){
      const pt=(a,r)=>[Math.cos(a)*r,edge-.058+Math.sin(a)*r*.762,.179];
      for(let i=0;i<18;i++){
        const t=pi*i/18,v=pi*(i+1)/18;
        b.quad(pt(t,2.48),pt(v,2.48),pt(v,1.825),pt(t,1.825),0x975435);
        b.tri(pt(t,1.825),pt(v,1.825),[0,edge-.088,.103],dark);
      }
      bay(b,rng,0,base+1.27,1.426,1.721,true,true);
    }else{
      for(const s of sides)bay(b,rng,s*1.328,base+1.138,1.23,1.746,false);
      lettering(b,'HOTEL',0,edge+.992,.114,.391,frame);
      lettering(b,'JUNGFRAU',0,edge+.43,.114,.391,frame);
    }
    balcony(b,rng,0,base+.076,arch?3.5:4.146,arch,arch?1:0);
  });
}

function turret(b){
  b.box(0,12.74,0,2.511,2.12,2.28,log);
  for(let k=0;k<10;k++)rect(b,0,11.939+k*.169,1.147,2.498,.153,k%2?0x9a6649:0x8e533d);
  for(const s of sides)b.box(s*1.213,12.711,1.149,.106,2.082,.112,dark);
  b.box(0,13.742,0,2.726,.226,2.488,dark);
  b.box(0,13.899,0,2.931,.109,2.677,metal);
  const apex=[0,17.679,0];
  for(let i=0;i<8;i++){
    const corner=j=>[1.24*Math.cos(j*pi/4+pi/8),13.924,1.124*Math.sin(j*pi/4+pi/8)];
    b.tri(corner(i),corner(i+1),apex,tint(0x3f4945,i%2?.86:1.08));
    b.beam(corner(i),apex,.034,metal);
  }
  b.cylinder([0,17.478,0],[0,17.964,0],.068,.037,6,brass);
}
function lodge(b,rng,eave){
  // Main ridge between the two end gables. Top is 1665.05 m.
  b.box(-.425,7.886,.35,31.15,7.275,10.9,timber);
  b.at(-.425,0,-.455,pi/2,1,()=>pitched(b,rng,6.255,4.645,15.575,15.05,3.53,1.261,.655,.505,eave));
  b.at(-.425,0,5.8,0,1,()=>{
    siding(b,rng,31.15,4.242,7.27);
    for(const y of [4.423,7.819,11.186])b.box(0,y,.051,31.293,.143,.147,timber);
    for(const [i,u] of [-14.424,-11.865,-9.371,-6.847,-4.299,-1.718,.785,3.303,5.819,8.339,10.896,13.556].entries()){
      for(const k of [0,1]){
        const y=6.132+k*3.435;
        bay(b,rng,u,y,1.243,2.065);
        if(!k||[2,3].includes(i))continue;
        if(i===5||i===8||i===11)balcony(b,rng,u,y-1.367,2.352,i===5,i===11?0:1);
      }
    }
    balcony(b,rng,-10.816,8.018,9.203,true,3);
    balcony(b,rng,-1.678,4.736,2.496,true,1);
    for(const x of [-15.4,-5.323,7.129,15.415])
      b.cylinder([x,4.291,.166],[x,11.138,.166],.064,.06,6,0x553c32);
    // Front escape ladder on the eastern end.
    for(const x of [14.721,15.214])b.box(x,7.72,.175,.055,6.84,.071,metal);
    for(let k=0;k<20;k++)b.box(14.967,4.524+.342*k,.174,.531,.04,.046,metal);
  });
  for(const s of sides){
    b.at(s===1?15.15:-16,0,.35,s*pi/2,1,()=>{
      siding(b,rng,10.9,4.264,7.232);
      for(const u of [-3.87,-1.27,1.328,3.89]){
        bay(b,rng,u,6.114,1.295,2.121);
        bay(b,rng,u,9.471,1.295,2.068);
      }
      b.box(0,11.455,.04,10.971,.139,.201,dark);
      if(s>0){
        lettering(b,'HOTEL',.314,13.159,.067,.535,frame);
        lettering(b,'JUNGFRAU',.314,12.347,.067,.579,frame);
      }else{
        for(const u of [-1.316,1.316])bay(b,rng,u,12.776,1.279,1.605,true);
      }
      balcony(b,rng,-1.272,8.172,2.764,false,0);
    });
  }
  b.at(-.425,0,-5.1,pi,1,()=>{
    siding(b,rng,31.15,4.231,7.276,0x7f4636);
    for(let j=0;j<12;j++){
      const x=(j-5.5)*2.509;
      if(x>.46&&x<7.2)continue;
      for(const y of [6.184,9.587])bay(b,rng,x,y,1.282,2.058);
    }
    balcony(b,rng,-7.309,8.111,7.336,true,1);
    balcony(b,rng,11.218,8.11,6.928,false,1);
  });
  dormer(b,rng,-7.042,6.129,6.133,10.502,12.683,15.01,eave);
  dormer(b,rng,-1.649,6.783,4.675,10.645,12.322,15.009,eave,true);
  for(let i=0;i<3;i++)dormer(b,rng,1.844+i*2.221,5.117,1.707,11.718,13.073,14.011,eave);
  b.at(8.832,0,4.829,0,1,()=>turret(b));
  b.at(-3.297,0,-7.968,pi,1,()=>{
    b.box(0,3.681,0,7.926,17.399,5.816,log);
    pitched(b,rng,3.963,3.963,2.908,14.213,1.847,.476,.549,.582,eave);
    b.at(0,0,2.91,0,1,()=>{
      siding(b,rng,7.927,4.194,8.198);
      for(const u of [-2.36,0,2.36])for(const y of [2.018,5.197,8.295,11.036])
        bay(b,rng,u,y,1.149,1.821,false);
    });
    for(const s of sides)b.at(s*3.963,0,0,s*pi/2,1,()=>{
      for(const u of [-1.24,1.24])for(const y of [5.691,9.124])
        bay(b,rng,u,y,1.186,1.689);
    });
  });
  for(const x of [-10.32,3.619,10.953]){
    b.box(x,14.153,-2.602,.724,2.265,.961,0xa29381);
    b.box(x,15.324,-2.602,.829,.185,1.046,stoneCap);
    b.box(x,15.527,-2.602,.498,.235,.703,metal);
    b.box(x,15.739,-2.602,.706,.198,.865,ironCap);
  }
}
const stoneCap=0x806f61,ironCap=0x403b36;

function entrance(b){
  const pillar=0x462f2c;
  // Deep piazza: the inner line of glazing is set well behind the posts.
  b.box(-.244,-.514,.813,36.373,9.161,11.829,plaster);
  b.box(13.593,-.544,-6.414,8.604,9.165,3.518,plaster);
  b.box(-.306,4.029,1.328,36.925,.388,13.234,dark);
  b.box(13.494,4.016,-6.5,9.021,.418,3.999,metal);
  b.box(.383,4.051,8.995,29.015,.382,4.511,metal);
  b.box(.372,3.887,8.922,28.957,.098,4.247,timber);
  b.box(.38,3.989,11.196,29.225,.425,.143,0x3c3635);
  b.box(.291,-2.379,8.989,28.934,4.934,4.653,stoneCap);
  b.box(.299,.091,9.169,29.16,.198,4.976,0xad9f83);
  b.box(.216,-.042,11.761,29.554,.234,.583,stoneCap);
  for(let i=0;i<11;i++){
    const x=-12.944+2.587*i;
    b.box(x,1.988,10.97,.231,3.825,.248,pillar);
    b.box(x,.373,10.97,.325,.416,.319,stoneCap);
    b.box(x,3.626,10.97,.373,.366,.391,timber);
    if(i===10)continue;
    const u=x+1.298;
    const glow=i===4||i===5?0xf4bc69:i%3===1?0x674630:0xc28545;
    b.box(u,1.684,6.796,2.603,3.341,.241,pillar);
    rect(b,u,1.933,6.924,2.348,2.461,glow,1);
    for(const k of [-1,0,1])b.box(u+.537*k,1.958,6.929,.052,2.733,.075,cedar);
    b.box(u,2.605,6.948,2.581,.079,.106,timber);
    if(i<4||i>5){
      // Bistro tables under the arcades, leaving the entrance open.
      b.cylinder([u,.18,9.21],[u,.88,9.21],.087,.056,6,metal);
      b.cylinder([u,.88,9.21],[u,.97,9.21],.57,.57,10,0xab7644);
      b.cylinder([u,.97,9.21],[u,1.18,9.21],.081,.13,6,0xb45a39);
      b.box(u,1.24,9.21,.26,.21,.24,0xc34229);
      for(const s of [-1,1]){
        const X=u+s*.81;
        b.box(X,.636,9.21,.455,.072,.52,cedar);
        for(const j of [-1,1]){
          b.box(X+s*.22,.68,9.21+j*.19,.063,.98,.066,dark);
          b.box(X-s*.17,.41,9.21+j*.19,.063,.46,.066,dark);
        }
        b.box(X+s*.22,1.068,9.21,.06,.196,.52,cedar);
      }
    }
    if(i%2===0){
      b.box(u,3.546,10.618,.075,.672,.079,pillar);
      b.box(u,3.269,10.619,.224,.325,.233,0xffcf87,0,0,0,2);
      b.box(u,3.503,10.617,.416,.152,.416,metal);
      b.light(u,2.913,10.43,5.8,1.12);
    }
  }
  for(const s of sides){
    b.at(s===1?17.948:-18.433,0,.48,s*pi/2,1,()=>{
      for(let i=-2;i<=2;i++){
        const u=i*2.23;
        b.box(u,2.25,0,2.18,1.468,.164,cedar);
        rect(b,u,2.25,.088,2.042,1.293,i%2?0x4b4035:0xd29253,1);
        b.box(u,2.251,.097,.062,1.305,.064,ivoryCap);
      }
    });
  }
  // The end of the covered walk and the two low service wings.
  for(const [cx,z,count] of [[15.703,6.729,2],[13.596,-8.173,4],
      [-12.91,-5.103,5],[5.115,-5.103,4]]){
    b.at(cx,0,z,z>0?0:pi,1,()=>{
      for(let i=0;i<count;i++){
        const x=(i-(count-1)/2)*1.939;
        b.box(x,2.164,.038,1.721,1.409,.127,dark);
        rect(b,x,2.164,.113,1.571,1.258,i%3?0x513b2f:0xdfad60,1);
        b.box(x,2.164,.127,.073,1.311,.064,ivoryCap);
      }
    });
  }
  for(const s of sides){
    const x=-1.289+s*.566;
    b.box(x,1.409,6.998,1.127,2.468,.127,timber);
    rect(b,x,1.708,7.075,.928,1.651,0xd18b4b,1);
    b.box(x-s*.291,1.362,7.153,.055,.471,.061,brass);
  }
  // Six-sided glazed winter garden at the southern end of the veranda.
  b.at(-18.089,0,10.019,0,1,()=>{
    const r=5.523;
    b.at(0,0,0,pi/6,1,()=>{
      b.cylinder([0,-5,0],[0,3.945,0],r,r,6,timber);
      b.cylinder([0,3.919,0],[0,4.365,0],r+.323,r+.298,6,metal);
      b.cylinder([0,4.365,0],[0,4.654,0],r+.24,.08,6,roof);
    });
    for(let i=0;i<6;i++)b.at(0,0,0,(i+.5)*pi/3,1,()=>{
      for(let j=-1;j<=1;j++){
        const x=j*1.656,z=r*Math.cos(pi/6);
        rect(b,x,2.125,z+.039,1.547,2.588,j===0?0xc79259:0x895737,1);
        b.box(x,2.839,z+.074,1.577,.087,.098,dark);
      }
    });
  });
}
const ivoryCap=0xd4c29e;

// A row of small cantonal pennants, with stripes and crosses simplified
// for this scale. Their hoists follow the forward-leaning poles exactly.
const colors=[0xc32925,0xf1e8cf,0x355885,0xcd4331,0x23715a,0xe4ab37,0xe4dcca];
const count=18;
function hoist(i,u){
  return [-11.391+1.289*i,3.978+.794*u,11.174+1.276*u];
}
export function hotel(b,eave=1){
  const rng=random(193046);
  b.at(0,0,0,0,unit,()=>{
    entrance(b);
    lodge(b,rng,eave);
    for(let i=0;i<count;i++){
      b.beam(hoist(i,0),hoist(i,1),.046,ironCap);
      b.box(...hoist(i,1),.087,.098,.089,brass);
    }
  });
}
export function hotelMotion(b,t,wind=1){
  b.at(0,0,0,0,unit,()=>{
    for(let i=0;i<count;i++){
      const phase=i*.695+2.23*t;
      const point=(u,v)=>{
        const [x,y,z]=hoist(i,.067+.887*u);
        const ripple=Math.sin(phase+3.87*v+4.57*u);
        return [x-v*(.655+wind*(.246+.163*ripple)),
          y-v*(1.433+.123*wind*Math.sin(phase+u*3.28)),
          z+v*(.044+.122*ripple*wind)];
      };
      const cross=i===0||i===7||i===14;
      const shade=(u,v)=>cross?((u===2&&v>0&&v<4)||(v===2&&u>0&&u<4)?0xfff4de:0xe42d25):
        colors[(i+((i%2?v:u)<2?0:2))%colors.length];
      for(let j=0;j<5;j++)for(let k=0;k<5;k++){
        const u=j*.2,v=k*.2;
        b.quad(point(u,v),point(u+.2,v),point(u+.2,v+.2),point(u,v+.2),shade(j,k),14);
      }
    }
  });
}
