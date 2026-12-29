// The visual vocabulary common to the four, differently built stations.
// Local axes always face the reader. +Z is the front of a platform board.
import * as T from 'three';
import {random,tint} from '../core/geometry.js';
import {PI,ceil,max} from '../core/math.js';
import {at} from '../rail/motion.js';
import {aim,pose} from '../view/frames.js';
import {dial,hands,dialTime,disc} from '../town/dials.js';
import {inlay,label,geraniums} from '../town/street.js';
export const pair=[-1,1];
export const ink=0x242a2d,iron=0x39413f,grey=0x737973,pewter=0x9e9e92,stone=0x877765,cream=0xffedc8;
export const honey=0xb47842,cedar=0x965935,wood=0x68402c,bark=0x3e2a21,umber=0x553328,slate=0x4a4543;
export const mint=0x689686,teal=0x306b5d,pine=0x24574c,blue=0x1c4463,indigo=0x163354;
export const red=0xc53b26,tomato=0xee5835,gold=0xee9b15,yellow=0xffc52c;

export function suite(origin){
  const matrix=Array.isArray(origin)?new T.Matrix4().makeRotationY(origin[3]||0).setPosition(...origin):origin;
  const inverse=matrix.clone().invert();
  const p=(...v)=>at(matrix,...v);
  const inside=(...v)=>at(inverse,...v);
  const yaw=Math.atan2(matrix.elements[8],matrix.elements[10]);
  const camera=(from,to,fov=46,focus=0)=>aim(p(...from),p(...to),fov,focus);
  const ortho=(to,angle,alt,span,focus=0)=>pose(...p(...to),angle+yaw*180/PI,alt,span,0,focus);
  const child=(x,y,z,angle=0)=>suite(matrix.clone().multiply(new T.Matrix4().makeRotationY(angle).setPosition(x,y,z)));
  return {matrix,inverse,p,inside,yaw,camera,ortho,child};
}
export function board(b,lod,text,x,y,z,size=.234,{width,height,background=indigo,lit=14,edge=iron,letters=cream}={}){
  const h=height||size*1.91,w=width||max(size*1.942,size*(text.length+1.184));
  b.box(x,y,z,w+.049,h+.054,.112,edge);
  for(const side of pair){
    if(lod>0&&side===-1)continue;
    b.at(x,y,z,side>0?0:PI,1,t=>{
      inlay(t,0,0,.061,w,h,background,14);
      if(lod<2)label(t,text,0,0,.075,size,letters,lit);
    });
  }
}
export function hanging(b,lod,text,x,y,z,scale=.274,opts={}){
  b.at(x,y,z,0,1,t=>{
    const w=scale*(text.length+1.391);
    board(t,lod,text,0,0,0,scale,{width:w,...opts});
    for(const s of pair)t.box(s*w*.378,.5,0,.042,.721,.055,iron);
  });
}
// A little roof lamp; its spill is evaluated in the lighting pass.
export function pendant(b,x,y,z,size=1,drop=.296,lod=0){
  const h=y-drop;
  b.box(x,y-drop*.5,z,.049,drop,.049,iron);
  if(lod===0)b.cylinder([x,h+.043,z],[x,h-.144*size,z],.117*size,.288*size,8,iron);
  else b.box(x,h-.112*size,z,.49*size,.122*size,.51*size,iron);
  if(lod<2){
    b.cylinder([x,h-.159*size,z],[x,h-.302*size,z],.184*size,.082*size,7,0xffd482,2);
    b.light(x,h-.459*size,z,4.891*size,.955);
  }
}
export function wallLamp(b,x,y,z,size=1,lod=0){
  b.at(x,y,z,0,size,t=>{
    t.box(0,.233,.104,.083,.071,.379,iron);
    t.box(0,0,.241,.228,.427,.18,0xffce86,0,0,0,2);
    for(const s of pair){
      t.box(0,.186*s,.241,.273,.095,.224,ink);
      if(!lod)t.box(.104*s,0,.339,.018,.328,.026,iron);
    }
    if(lod<2)t.light(0,-.08,.583,3.697,1.087);
  });
}
// A clock on a double-sided case. Only the hands change between frames.
export function clockCase(b,lod,x,y,z,yaw,r=.459,back=true){
  b.at(x,y,z,yaw,r,t=>{
    t.cylinder([0,0,-.238],[0,0,.238],1.108,1.108,lod?12:24,iron);
    for(const k of back?pair:[1])t.at(0,0,k*.25,k<0?PI:0,1,f=>{
      if(lod===0)dial(f,true);
      else disc(f,0,0,.037,.991,cream,1,16);
    });
  });
}
export function needles(b,ctx,t,x,y,z,yaw,r=.459,back=true){
  b.at(x,y,z,yaw,r,f=>{
    for(const k of back?pair:[1])f.at(0,0,k*.25,k<0?PI:0,1,q=>hands(q,dialTime(ctx,t),true));
  });
}
export function trash(b,x,y,z,lod=0){
  b.at(x,y,z,0,1,t=>{
    t.cylinder([0,0,0],[0,.889,0],.257,.314,9,0x6c7064);
    t.cylinder([0,.889,0],[0,.921,0],.272,.279,9,ink);
    t.cylinder([0,.907,0],[0,.944,0],.324,.275,9,0x999b90);
    disc(t,0,.56,.304,.084,cream,14,8);
    if(!lod)for(const s of pair){
      t.box(.256*s,.961,0,.049,.31,.111,iron);
      t.box(.228*s,.399,.187,.061,.72,.059,grey);
    }
    t.cylinder([0,1.09,0],[0,1.151,0],.316,.253,8,iron);
  });
}
export function vent(b,x,y,z,w,h,lod=0,c=iron){
  b.box(x,y,z,w,h,.124,bark);
  inlay(b,x,y,z+.068,w*.912,h*.887,ink);
  const n=ceil(h/.146);
  if(!lod)for(let k=1;k<n;k++)b.box(x,y+(k/n-.5)*h*.886,z+.09,w*.91,.05,.084,tint(c,1.24),-.41);
}
// An upstairs sash with painted shutters and optional flower box.
export function sash(b,lod,x,y,z,w,h,{shutter=pine,hot=false,flowers=0,frame=cream,sill=honey}={}){
  b.at(x,y,z,0,1,t=>{
    t.box(0,0,.067,w+.276,h+.247,.153,wood);
    inlay(t,0,0,.149,w+.157,h+.157,frame);
    inlay(t,0,0,.153,w,h,hot?0xffcb7d:0x354241,hot?1:0);
    if(lod<2){
      inlay(t,0,.171*h,.165,w,.045,frame);
      if(!lod){
        t.box(0,0,.164,.058,h,.05,frame);
        for(const s of pair)inlay(t,w*.277*s,0,.169,.032,h,frame);
        inlay(t,0,-h*.177,.179,w,.028,frame);
      }
      t.box(0,-h*.5-.115,.127,w+.434,.129,.394,sill);
    }
    if(shutter)for(const s of pair){
      const a=.364*w,m=s*(w*.5+.226+a/2);
      t.box(m,0,.069,a,h+.189,.13,shutter);
      if(!lod){
        for(const u of pair)t.box(m+u*a*.432,0,.143,.057,h+.162,.034,tint(shutter,1.295));
        for(let i=-6;i<=6;i++){
          const f=i===0?.7:1.67;
          inlay(t,m,i*h*.078,.152,a*.711,.034,tint(shutter,f));
        }
        for(const y of [h*.34,-h*.34])inlay(t,m-s*a*.249,y,.156,a*.473,.047,iron);
      }
    }
    if(flowers&&lod===0)t.at(.049,-h*.5-.051,.388,0,1,f=>geraniums(f,w*1.274,flowers,true));
    if(hot&&lod<2)t.light(0,.08,.507,2.641,.733);
  });
}

export function woodWall(b,lod,x,y,z,w,h,c=honey,horizontal=false,seed=33){
  b.box(x,y,z-.084,w,h,.168,c);
  if(lod>0)return;
  const rng=random(seed);
  const n=ceil((horizontal?h:w)/(horizontal?.262:.211));
  for(let i=0;i<n;i++){
    const t=(i+.5)/n-.5;
    const dye=tint(c,.862+rng()*.23);
    if(horizontal)inlay(b,x,y+h*t,z+.006,w,h/n-.018,dye);
    else inlay(b,x+w*t,y,z+.006,w/n-.016,h,dye);
  }
}
export function rainPipe(b,lod,x,y,z,h){
  b.cylinder([x,y,z],[x,y+h,z],.068,.067,lod?4:7,grey);
  b.cylinder([x,y-.2,z],[x,y+.491,z],.096,.09,6,iron);
  if(lod===0)for(let i=.501;i<h;i+=1.716)b.box(x,y+i,z-.032,.206,.071,.209,iron);
}
export function counter(b,lod,x,y,z,w,h,hot=false,c=wood){
  b.at(x,y,z,0,1,t=>{
    t.box(0,0,.052,w,h,.126,c);
    const n=ceil(w/1.114);
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*w;
      const lit=hot||!(i%3);
      inlay(t,u,0,.119,w/n-.092,h-.194,lit?0xffca80:0x3f4b4f,lit?1:0);
      if(!lod){
        t.box(u,h*.214,.143,w/n-.056,.051,.063,c);
        if(!hot){
          const v=(w/n-.16)*.5,m=.317*h;
          t.tri([u-v,m,.122],[u-v,-m,.122],[u+v,-m,.122],lit?0xffd78d:0x4a5659,lit?1:0);
        }
        t.box(u,h*.499,.148,.062,.076,.239,honey);
      }
    }
    if(lod<2)t.box(0,-h*.5,.105,w+.126,.113,.32,cedar);
  });
}
