// Ordinary village objects share a modest scale: a 48 cm seat, a
// 96 cm rail and a letter slot a little above a child's eye level.
import {lerp,abs,max,floor,ceil,hypot,sin,cos,tau,PI,deg} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {inlay} from './gruebi/chalet.js';
import {lettering} from './gruebi/hotel.js';
import {lamp,bench,postSign,spring} from './gruebi/village.js';
import {bush} from './gruebi/trees.js';
import {floret} from '../land/meadow.js';
import {disc} from './dials.js';
export {lettering,inlay};
const dark=0x453024,wood=0x815435,cedar=0xab7347,iron=0x353935,brass=0xbb9053;
const steel=0x737675,red=0xc13c26,yellow=0xffbb10,ochre=0xd8840b,cream=0xf6e8ca;
const pair=[-1,1];

export function label(b,text,x,y,z,h=1,col=cream,fx=14){
  lettering(b,text.toUpperCase(),x,y,z,h,col,fx);
}
export function roadLamp(b,scale=1){b.at(0,0,0,0,3.075*scale,lamp)}
export function yellowSign(b,scale=1){b.at(0,0,0,0,2.696*scale,postSign)}
export function seat(b,scale=1){b.at(0,0,0,0,3.14*scale,bench)}
export function well(b,scale=1){b.at(0,0,0,0,2.864*scale,spring)}
export function postbox(b){
  const yellowPaint=(x,y,z,w,h,d,c)=>b.box(x,y,z,w,h,d,c,0,0,0,14);
  b.box(0,-.036,0,.573,.246,.416,0x918371);
  b.cylinder([0,.043,0],[0,.933,0],.084,.062,8,iron);
  b.cylinder([0,.069,0],[0,.136,0],.148,.142,8,steel);
  b.box(0,.694,0,.455,.116,.216,iron);
  yellowPaint(0,1.084,0,.731,.741,.399,yellow);
  yellowPaint(0,1.085,-.183,.734,.728,.104,ochre);
  yellowPaint(0,1.478,0,.799,.081,.493,ochre);
  yellowPaint(0,1.517,0,.762,.059,.448,yellow);
  inlay(b,0,1.298,.211,.567,.078,iron);
  b.box(0,1.36,.24,.634,.052,.164,0xe6960e);
  inlay(b,.073,1.119,.211,.383,.14,0x262f30);
  label(b,'POST',.076,1.122,.222,.091,cream);
  inlay(b,-.211,1.123,.209,.151,.151,red,14);
  inlay(b,-.211,1.123,.216,.106,.035,cream,14);
  inlay(b,-.211,1.123,.216,.035,.106,cream,14);
  inlay(b,0,.891,.213,.228,.149,cream);
  for(let i=0;i<4;i++)inlay(b,.013,.923-.022*i,.225,.169-(i%2)*.049,.009,dark);
  disc(b,.249,.911,.222,.033,steel,0,8);
  for(const side of pair)inlay(b,side*.344,1.08,.203,.013,.647,ochre);
}

export function parcel(b,w,h,d,c=0xbe8d52,s=1){
  b.box(0,h*.5,0,w,h,d,c);
  b.box(0,h*.5,0,w+.005,h+.012,s*.034,0xe5bf7b);
  b.box(-w*.062,h*.5,0,.028*s,h+.019,d+.007,0xe5bf7b);
  b.box(.217*w,h+.008,-d*.18,w*.271,.009,d*.207,cream);
  inlay(b,w*.177,h*.567,d*.5+.005,w*.228,h*.293,cream);
}
export function bag(b,scale=1){
  b.at(0,0,0,0,scale,t=>{
    t.box(0,.253,0,.646,.48,.352,0xd68b16);
    t.box(0,.286,.016,.632,.453,.372,0xf4ac10,0,0,0,14);
    t.box(0,.398,.218,.63,.284,.047,0xa56423);
    t.box(0,.421,.227,.643,.281,.051,0xffc223,-.043,0,0,14);
    for(const s of pair){
      t.box(.202*s,.276,.263,.054,.318,.019,0x714630);
      t.box(.202*s,.222,.277,.076,.058,.017,brass);
      t.box(.327*s,.314,0,.033,.36,.128,dark);
    }
    t.box(0,.037,0,.627,.069,.393,dark);
    const at=a=>[.164*cos(a),.517+.163*sin(a),0];
    for(let i=0;i<8;i++)t.beam(at(i*PI/8),at((i+1)*PI/8),.053,dark,.082);
    inlay(t,0,.433,.261,.244,.142,cream);
    // A stitched return label and strap continue around the back.
    for(const k of pair)t.box(k*.207,.267,-.182,.044,.433,.017,0x87522b);
    t.at(-.038,.268,-.191,PI,1,g=>{
      inlay(g,0,0,.008,.213,.119,cream);
      for(const k of pair)g.beam([.101*k,.053,.014],[0,-.006,.014],.012,0xad5b29);
      g.box(-.065,.019,.016,.041,.042,.017,0xb02b1a);
    });
    for(const s of pair)t.beam([s*.116,.501,.272],[0,.427,.272],.014,0x8d654a);
  });
}
export function crate(b,w,h,d,colour=wood){
  b.box(0,h*.49,0,w*.965,h*.94,d*.965,dark);
  for(const s of pair){
    for(let j=0;j<4;j++){
      const y=h*(j+.5)*.25;
      b.box(0,y,d*.491*s,w,h*.234,.045,tint(colour,.91+(j%2)*.135));
      b.box(w*.493*s,y,0,.043,h*.237,d,tint(colour,.81+(j%2)*.118));
    }
    for(const u of pair)b.box(w*.432*s,h*.5,d*.5*u,.105,h,.094,cedar);
    b.beam([-.371*w,.071*h,d*.51*s],[.375*w,.914*h,d*.51*s],.105,wood,.059);
  }
  b.box(0,h,0,w,.084,d+.087,cedar);
}

export function pole(b,h){
  b.cylinder([0,-.51,0],[0,h,0],.101,.049,8,0xe7d8c2);
  b.cylinder([0,-.08,0],[0,.39,0],.167,.148,8,steel);
  b.cylinder([0,h,0],[0,h+.187,0],.124,.03,8,gold);
}
const gold=0xffc645;
// Use a square cloth for the Swiss flag. A nonzero flutter only begins
// once the cloth leaves the hoist.
export function flag(b,t,wind,size=1.91,phase=0){
  const at=(i,j)=>{
    const x=i/13,h=j/13;
    const w=x*wind;
    return [.06+size*x*(.851+.099*wind),-h*size-x*size*(.113+.061*cos(6*x+2*t+phase)*wind),
      size*(.038*x+.151*w*sin(x*7.3-4*t+phase+h*.91)+.042*w*cos(14*x-6.4*t+phase))];
  };
  for(let i=0;i<13;i++)for(let j=0;j<13;j++){
    const u=abs(i-6),v=abs(j-6),cross=u<=4&&v<=1||v<=4&&u<=1;
    b.quad(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),cross?0xfff6da:0xdc3123,14);
  }
}

export function railFence(b,atlas,path,style='larch',size=1,lod=0){
  const palings=style==='garden',thin=style==='wire',hard=style==='iron';
  const count=thin?3.59:hard?2.49:2.28;
  const board=hard?iron:style==='pale'?0xb09068:wood;
  for(let k=1;k<path.length;k++){
    const [x,z,y]=path[k-1],[u,v,h]=path[k];
    const n=ceil(hypot(x-u,z-v)/(count*size));
    function pt(j,dy=0){
      const f=j/n,p=lerp(x,u,f),q=lerp(z,v,f);
      return [p,(y===undefined?atlas.height(p,q):lerp(y,h,f))+dy*size,q];
    }
    for(let j=0;j<=n;j++){
      if(j!==n||k===path.length-1){
        const w=(thin?.118:hard?.088:.165)*size;
        b.box(...pt(j,.303),w,1.606*size,w,hard?iron:dark);
        if(lod<1)b.box(...pt(j,1.095),w*1.152,.067*size,w*1.21,hard?steel:cedar);
      }
      if(j===n)break;
      const height=thin?[.49,.924]:[.429,.897];
      for(const y of height)b.beam(pt(j,y),pt(j+1,y),
        (thin?.026:hard?.086:.142)*size,thin?0xa5997b:board,(thin?.026:hard?.071:.138)*size);
      if(lod===0&&palings)for(let a=1;a<7;a++)
        b.box(...pt(j+a/7,.476),.155*size,.841*size,.136*size,a%2?wood:cedar);
    }
  }
}
export function flowerbed(b,ctx,x,z,w,d,count,seed=53,colour=0xe44730,lod=0,angle=0){
  const rng=random(seed);
  const co=cos(angle),si=sin(angle);
  for(let i=0;i<count;i++){
    const u=w*(rng()-.5),v=d*(rng()-.5);
    const px=x+u*co+v*si,pz=z-u*si+v*co;
    const y=ctx.atlas.height(px,pz)-.021;
    const h=.38+.41*rng(),r=.093+.043*rng(),a=rng()*tau;
    const c=i%6?colour:i%3?0xe9916c:0xffcb71;
    const leaf=tint(0x648029,.72+.617*rng());
    b.tri([px-.124,y-.08,pz],[px+.097,y-.05,pz+.044],[px+.257*cos(a),y+h*.83,pz+.27*sin(a)],leaf,9);
    b.tri([px,y-.045,pz-.147],[px,y-.022,pz+.147],[px-.22*cos(a),y+h*.75,pz-.22*sin(a)],tint(leaf,.78),9);
    floret(b,px,y,pz,h,r,a,c,lod===0);
  }
}
export function hedge(b,ctx,path,scale=1,seed=676,lod=0){
  const rng=random(seed);
  for(let k=1;k<path.length;k++){
    const [x,z]=path[k-1],[u,v]=path[k];
    const n=ceil(hypot(x-u,z-v)/(scale*1.19));
    for(let i=0;i<n;i++){
      const s=(i+.5)/n;
      const px=lerp(x,u,s)+rng()*.16,pz=lerp(z,v,s)+rng()*.2;
      const y=ctx.atlas.height(px,pz);
      const size=scale*(1.157+.913*rng());
      const a=rng()*tau;
      if(lod===0)b.at(px,y,pz,a,size,t=>bush(t,seed+k*73+i,{...ctx.cfg,leafDetail:.52*ctx.cfg.leafDetail}));
      else{
        const col=tint(0x557335,.819+.372*rng());
        for(let j=0;j<4;j++){
          const j0=tau*j/4;
          const p=px+.28*size*cos(j0),q=pz+.28*size*sin(j0);
          const h=size*(.25+rng()*.17);
          b.cylinder([p,y-.136,q],[p,y+h,q],.24*size,.344*size,5,tint(col,.627),21);
          b.cylinder([p,y+h,q],[p,y+h+.206*size,q],.344*size,0,5,col,21);
        }
      }
    }
  }
}
export function furnish(b,atlas,x,z,angle,fn,scale=1,offset=0){
  b.at(x,atlas.height(x,z)+offset,z,angle*deg,scale,fn);
}
export function lowWall(b,atlas,points,height=.77,lod=0){
  for(let k=1;k<points.length;k++){
    const [x,z]=points[k-1],[u,v]=points[k];
    const n=ceil(hypot(x-u,z-v)/(lod?2.36:1.31));
    const pt=(i,d)=>{
      const a=lerp(x,u,i/n),h=lerp(z,v,i/n);
      return [a,atlas.height(a,h)+d,h];
    };
    for(let i=0;i<n;i++){
      const col=tint(0x968672,.869+.259*(((i*7+k)%9)/8));
      // The upright stem of each section goes down into the bank.
      const a=pt(i-.032,height*.48),h=pt(i+1.032,height*.48);
      b.box((a[0]+h[0])*.5,(a[1]+h[1])*.5-.18,(a[2]+h[2])*.5,.485,
        height+abs(h[1]-a[1])+.29,hypot(a[0]-h[0],a[2]-h[2]),col,0,Math.atan2(h[0]-a[0],h[2]-a[2]));
      b.box((a[0]+h[0])*.5,(a[1]+h[1])*.5+height*.52,(a[2]+h[2])*.5,
        .551,.209,hypot(a[0]-h[0],a[2]-h[2]),0xb09f85,0,Math.atan2(h[0]-a[0],h[2]-a[2]));
    }
  }
}


// The same Swiss trail post can name different trails. A face reversed by
// the traveller is re-lettered rather than reflected in the metal.
export function trailPost(b,name,rows,lod=0){
  const top=2.895;
  b.cylinder([0,-.42,0],[0,top+.115,0],.069,.049,8,0x85857b);
  b.cylinder([0,-.28,0],[0,.27,0],.147,.126,7,0x716963);
  b.cylinder([0,top+.116,0],[0,top+.219,0],.072,.024,7,0x878576);
  const h=top-.074,w=.106*name.length+.15;
  b.box(0,h,0,w,.263,.139,cream,0,0,0,14);
  if(!lod)for(const s of pair)b.at(0,0,0,s===1?0:PI,1,t=>label(t,name,0,h,.08,.1,iron));
  for(let j=0;j<rows.length;j++){
    const [sign,word,blue]=rows[j],plate=blue?0x32649c:yellow;
    const y=h-.332-j*.344;
    const len=max(1.041,word.length*.108+.387);
    b.box(sign*(len/2-.129),y,0,len,.274,.124,plate,0,0,0,14);
    for(const dir of pair)b.at(0,0,0,dir===1?0:PI,1,t=>{
      const s=sign*dir,v=s*(len-.132);
      t.tri([v,y-.139,.063],[v,y+.139,.063],[v+s*.194,y,.063],plate,14);
      if(lod>0)return;
      inlay(t,v-s*.051,y,.069,.138,.113,cream,14);
      inlay(t,v-s*.051,y,.074,.138,.041,red,14);
      label(t,word,s*(len/2-.161),y,.078,.098,blue?cream:0x302b29);
      for(const x of [-.025,.039])disc(t,s*x,y,.073,.018,steel,0,5);
    });
  }
}

// A stone flight along a slope. The two landings are explicit so the
// last riser meets a porch or path, including when climbing in reverse.
export function stair(b,atlas,from,to,width=1.7,{rail=3,lod=0,pace=.176,open=false}={}){
  const [x,y,z]=from,[u,h,v]=to;
  const length=hypot(u-x,v-z),drop=h-y;
  const yaw=Math.atan2(u-x,v-z);
  const co=cos(yaw),si=sin(yaw);
  const n=max(1,ceil(abs(drop)/pace));
  const d=length/n,r=drop/n;
  b.at(x,y,z,yaw,1,t=>{
    const rng=random(floor(x*5337+v*48));
    for(let j=0;j<n;j++){
      const s=(j+.5)*d;
      const level=r*(j+(r>0?1:0));
      const low=atlas.height(x+s*si,z+s*co)-y;
      const depth=open?.23:max(.41,level-low+.55);
      t.box(0,level-depth/2-.039,s,width,depth,d+.058,0x817161);
      t.box(0,level-.05,s,width+.046,.118,d+.015,tint(0xb39f83,.84+.249*rng()));
    }
    for(let j=0;j<2;j++){
      if(!(rail&(1<<j)))continue;
      const a=(width*.5-.041)*(j?1:-1);
      t.beam([a,.978,0],[a,drop+.978,length],.089,wood);
      t.beam([a,.427,0],[a,drop+.427,length],.05,iron);
      const posts=ceil(length/1.87);
      for(let i=0;i<=posts;i++)t.box(a,drop*i/posts+.36,i*length/posts,.095,1.345,.092,iron);
      if(!lod)t.beam([a,1.018,0],[a,drop+1.018,length],.046,cedar);
    }
  });
}

// Red geraniums and trailing greenery. One seed for the whole planter,
// whether the support is a bridge rail or the lip of a station window.
export function geraniums(b,length,seed=102,deep=false){
  const rng=random(seed);
  b.box(0,0,0,length,.228,.299,0x8d452e);
  b.box(0,.094,0,length+.041,.064,.357,0xb17548);
  b.box(0,.132,0,length-.033,.01,.264,dark);
  for(const s of pair){
    const x=s*length*.329;
    b.box(x,-.136,0,.096,.044,.537,iron);
    b.box(x,.002,-.226,.093,.352,.055,iron);
    b.box(x,-.054,.192,.072,.151,.042,iron);
  }
  const count=ceil(length*17);
  for(let i=0;i<count;i++){
    const x=length*((i+rng())/count-.5),z=.158*rng()-.043;
    const y=.14+rng()*.181;
    const root=[x,.116,z-.031];
    const col=tint(i%4?0xda3726:0xfb6f62,.938+.229*rng());
    const green=tint(0x658537,.687+rng()*.543);
    b.tri(root,[x+.098,y,z+.106],[x-.086,y-.094,z+.163],green,9);
    b.tri([x+.071,.13,z],[x-.041,y+.018,z+.061],[x-.129,y+.013,z-.129],tint(green,.79),9);
    if(i%2===0){
      const a=x+.083*rng(),h=.16+rng()*(deep?.46:.27);
      b.tri([x+.104,.18,z+.066],[x-.051,.19,.147],[a,.13-h,.264],tint(green,.663),9);
      b.tri([a,.21-h,.22],[a-.149,.16-h,.21],[a-.082,.083-h,.241],green,9);
      if(i%4)b.tri([a-.042,.183-h,.248],[a+.047,.152-h,.22],[a,.055-h,.269],col,9);
    }
    const l=x+.081*(rng()-.41);
    for(let j=0;j<3;j++){
      const a=tau*j/3+.53,r=.076;
      b.tri([l,y,z+.084],[l+r*cos(a),y+.073,z+.097+r*sin(a)],
        [l+r*cos(a+2.09),y+.091,z+.097+r*sin(a+2.09)],tint(col,.864+.22*rng()),9);
    }
  }
}
