import {dynamicProp,staticProp} from '../core/batches.js';
import {PI,min,ceil,smooth,lerp} from '../core/math.js';
import {viewDistance} from '../core/spatial.js';
import {sights} from './shots.js';
import {at} from './motion.js';
import {place} from './workshop.js';
import {freightLoad,satchel} from './train.js';
import {receivers} from './transit.js';

const pair=[-1,1];
const iron=0x323a3f,mill=0x405759,teal=0x527476,cold=0x799092,rail=0x9ea9a1;
const brass=0xb68443,saffron=0xf2b324,red=0xd64a25,ink=0x1d282e;
function warningStripe(b,x,y,z,w,h){
  b.box(x,y,z,w,h,.032,iron);
  for(let j=0;j<w-.07;j+=.244){
    b.box(x-w*.5+.082+j,y,z+.022,.104,h*1.06,.018,saffron,0,0,-.35,14);
  }
}
export function balustrade(b,x,y,z,w,colour=mill,h=1.033,count=ceil(w/1.66)){
  for(let i=0;i<=count;i++){
    const u=x+(i/count-.5)*w;
    b.box(u,y+.5*h,z,.061,h,.062,colour);
    b.box(u,y+.095,z,.118,.192,.127,iron);
  }
  for(const j of [.491,.98])b.box(x,y+h*j,z,w+.085,.058,.055,colour);
}
// Paired power rollers on each side leave two central fork channels.
function conveyor(b,a,c,apron=1.873){
  const w=c-a,u=(a+c)*.5,n=ceil(w/.385);
  b.box(u,-.362,0,w,.244,3.166,iron);
  b.box(u,-.213,0,w,.117,3.016,ink);
  for(const d of pair){
    b.box(u,-.191,d*1.605,w,.331,.217,teal);
    b.box(u,-.368,d*1.706,w,.088,.081,cold);
    b.box(u,-.027,d*1.605,w,.053,.223,mill);
    b.at(u,-.192,d*1.721,d>0?0:PI,1,t=>warningStripe(t,0,0,0,w,.133));
    for(let i=0;i<n;i++){
      const x=lerp(a,c,(i+.5)/n);
      const y=-.097;
      b.cylinder([x,y,1.479*d],[x,y,.962*d],.098,.098,7,i%3?rail:cold);
      b.cylinder([x,y,.469*d],[x,y,0],.098,.098,7,i%3?cold:rail);
      if(i%4===0){
        b.box(x,-.5,d*1.318,.137,.426,.133,mill);
        b.box(x,-.708,0,.147,.16,3.071,iron);
      }
    }
  }
  b.box(u,-.935,0,w,.349,3.05,0x726f67);
  b.box(u,-1.512,0,w-.16,.966,2.773,0x645e57);
  if(apron>0){
    for(const s of pair){
      b.box(a-.146,-.289,s*.739,.346,.32,.432,iron);
      b.box(a-.032,-.186,s*.733,.295,.182,.331,saffron);
    }
    b.box(u,-1.968,0,w,.241,3.536,0x636258);
  }
}
function ramp(b,{end,rise}){
  const count=41,a=1.966,c=end+1.397;
  for(let i=0;i<count;i++){
    const x0=lerp(a,c,i/count),x1=lerp(a,c,(i+1)/count);
    const h0=rise(x0),h1=rise(x1);
    const run=(y,z,w,d,col)=>b.beam([x0,h0+y,.29+z],[x1,h1+y,.29+z],w,col,d);
    run(-1.781,0,.968,4.321,0x59595a);
    run(-1.307,0,.095,4.46,0x827d6e);
    b.box(x0,h0-1.212,.29,.223,.16,3.178,0x665340);
    run(-1.161,0,.14,.249,iron);
    for(const k of pair){
      run(-1.078,k*1.133,.141,.141,mill);
      run(-.993,k*1.133,.064,.138,rail);
      run(-1.055,k*2.076,.335,.298,0x8d8a7c);
      run(-.865,k*2.076,.06,.314,0xb5ab94);
      if(i%2===0)b.box(x0,h0-1.111,.29+k*1.287,.162,.13,.123,brass);
      if(x1<21.865){
        const z=2.093*k;
        if(i%3===0)b.box(x0,h0-.314,.29+z,.057,1.126,.065,teal);
        if(lerp(a,c,(i+2)/count)>=21.865)b.box(x1,h1-.314,.29+z,.057,1.126,.065,teal);
        run(.189,z,.054,.063,teal);
        run(-.319,z,.038,.046,mill);
        run(.226,z,.019,.067,rail);
      }
    }
  }
  b.box(end+.84,rise(end)-1.31,.29,2.557,.21,4.18,0x827d6e);
  for(const x of [3.38,end]){
    for(const d of pair)b.box(x,rise(x)-.791,.29+d*1.799,.321,.764,.199,iron);
  }
}
function trolley(b){
  b.box(0,-.608,0,2.473,.206,3.209,iron);
  b.box(0,-.491,0,2.579,.16,3.535,teal);
  b.box(0,-.388,0,2.517,.063,3.528,cold);
  for(const k of pair){
    b.box(0,-.752,1.574*k,2.522,.208,.195,teal);
    b.box(0,-.722,1.649*k,1.161,.099,.069,cold);
    b.at(0,-.534,1.79*k,k>0?0:PI,1,t=>warningStripe(t,0,0,0,2.236,.12));
    for(const d of pair)b.box(1.098*d,-.521,k*1.813,.153,.117,.074,red,0,0,0,2);
  }
  b.cylinder([0,-.357,0],[0,-.299,0],1.241,1.241,17,brass);
  b.cylinder([0,-.302,0],[0,-.263,0],1.168,1.168,17,iron);
}
function turret(b){
  b.box(0,-.201,0,2.459,.142,3.394,mill);
  b.box(0,-.116,0,2.409,.06,3.302,teal);
  for(const s of pair){
    b.box(0,-.061,1.251*s,2.327,.094,.19,rail);
    b.box(0,-.066,1.636*s,2.417,.101,.132,saffron);
    b.box(.55,-.074,s*.738,1.261,.104,.344,iron);
    b.box(.138,-.065,s*.738,1.931,.075,.304,brass);
  }
}
function wheel(b){
  for(const s of pair){
    b.cylinder([0,0,1.049*s],[0,0,1.217*s],.234,.234,12,ink);
    b.cylinder([0,0,.997*s],[0,0,1.062*s],.267,.261,12,mill);
    b.cylinder([0,0,1.215*s],[0,0,1.267*s],.164,.164,10,cold);
    b.cylinder([0,0,1.265*s],[0,0,1.318*s],.071,.071,8,brass);
  }
}
// Telescoping tines stay at rest clear of the moving vehicles.
function forks(b,t,corner,shift,table){
  function extend(x,y,base,w=0){
    const S=min(x,base-w);
    if(base-S<.077)return;
    for(const s of pair){
      const e=base-S;
      const k=s*.72;
      b.box(S+.5*e,y-.063,k,e,.083,.256,cold);
      b.box(S+.702*e,y-.084,k,.595*e,.089,.311,iron);
      b.box(S+.817*e,y-.055,k,.366*e,.104,.337,teal);
      if(e>.624)b.box(S+.311,y-.051,k,.604,.046,.257,brass);
    }
  }
  if(table==='lower'){
    extend(2.743-3.637*(smooth(1711,1718,t)-smooth(1726,1731,t)),0,2.743);
  }else if(table==='upper'){
    extend(2.743-3.637*(smooth(276,282,t)-smooth(284,291,t)),0,2.743);
    extend(corner-1.286,0,corner-.535);
  }else if(table==='dock'){
    extend(2.673-3.583*(smooth(998,1005,t)-smooth(1014,1019,t)),0,2.673);
  }else extend(.29-shift-1.111,0,.679);
}

function machinery(ctx,rig,r){
  const {lower,upper,track,dock,corner,rise}=r;
  const staticBeds=[
    [lower,0,-3.223,0,'Intake',t=>conveyor(t,2.254,12.876)],
    [upper,0,-3.223,0,'Belly',t=>conveyor(t,2.306,corner-2.036)],
    [track,0,0,0,'Incline',t=>ramp(t,r)],
    [dock,0,.945,.29,'Depot',t=>conveyor(t,1.787,13.774)]
  ].map(([m,x,y,z,name,make])=>{
    const prop=staticProp(ctx,'Rollers · '+name,b=>b.matrix(m,t=>t.at(x,y,z,0,1,make)));
    return {focus:at(m),prop};
  });
  const base=rig.hand('Underframe',trolley,true),plate=rig.hand('Swivel',turret,true);
  const axles=pair.map(s=>[rig.hand('Tram wheels',wheel),s*.946]);
  const hydraulics=dynamicProp(ctx,'Loading forks',3222);
  const isNear=(view,m,d=218)=>viewDistance(view,...at(m))<d;
  function draw(view,t){
    for(const {focus,prop} of staticBeds)prop.show(viewDistance(view,...focus)<412);
    const {crane,shift}=r.equipment(t),{x,y,z,yaw}=crane;
    const active=isNear(view,track);
    if(active){
      place(base,track,x,y,z);
      place(plate,track,x,y,z,yaw);
      for(const [m,d] of axles)place(m,track,x+d,rise(x+d)-.727,z,0,0,-x/.234);
    }
    hydraulics.draw(b=>{
      function slide(m,h,k,part){
        if(isNear(view,m))b.matrix(m,q=>q.at(0,h,k,0,1,t=>forks(t,clock,corner,0,part)));
      }
      const clock=t;
      slide(lower,-3.223,0,'lower');
      slide(upper,-3.223,0,'upper');
      slide(dock,.945,.29,'dock');
      if(active)b.matrix(track,c=>{
        c.at(x,y,z,yaw,1,q=>forks(q,t,corner,shift,null));
        for(const [,d] of axles)for(const s of pair){
          const bottom=rise(x+d)-.727;
          c.beam([x+d,bottom,z+s*.91],[x+d,y-.506,z+s*.91],.129,cold);
          c.cylinder([x+d,bottom,z],[x+d,bottom,z+1.105*s],.081,.081,6,iron);
        }
      });
    });
  }
  return draw;
}
export function handling(ctx,shop,frames){
  const rig=shop.rig('Travelling mail');
  const r=receivers(ctx.way,ctx.line);
  const basket=rig.add('Basket');
  const load=rig.hand('Parcels',freightLoad,true);
  const post=rig.hand('Satchel',satchel,true);
  const equipment=machinery(ctx,rig,r);
  sights(frames,r);
  function draw(view,{phase}){
    rig.hide();
    const q=r.shipment(phase);
    if(q&&viewDistance(view,...at(q.matrix))<555){
      const {matrix,x,y,z,yaw}=q;
      place(basket,matrix,x,y,z,yaw);
      place(load,matrix,x,y,z,yaw);
      if(!q.collected)place(post,matrix,x,y,z,yaw);
    }
    equipment(view,phase);
  }
  return {...r,draw,rig};
}
