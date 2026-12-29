// The valley floor. The photograph's apricot gable is the part to
// remember: olive shutters, open timberwork and an exceptionally long
// eave. Low wings leave a view past them to the falling water.
import {PI} from '../core/math.js';
import {tint,random} from '../core/geometry.js';
import {inlay,seat,postbox,geraniums} from '../town/street.js';
import {disc} from '../town/dials.js';
import {ink,iron,pewter,wood,honey,bark,pair,teal,cedar,
  blue,indigo,board,clockCase,needles,trash,sash,pendant,wallLamp,
  hanging,vent,woodWall,counter} from './kit.js';
import {pitch,leanTo,door,wing} from './houses.js';
import {print,departures,machine,lockers} from './paper.js';
const apricot=0xe4ab64,almond=0xf0cf91,shutters=0x236755;
const tiles=0x655146,roofGreen=0x555853,creamWall=0xe7dec2;
const mainW=12.922,H=6.794,D=9.403;
const clock=[-6.41,2.489,D*.5+1.456,-.397,.464];

function whiteGable(b,ctx,lod){
  const w=10.348,d=9.137;
  b.at(-14.841,0,-.361,0,1,q=>{
    q.box(0,2.094,0,w,4.251,d,creamWall,0,0,0,22);
    const r=[
      [0,7.972],[3.292,5.858],[4.208,4.388],[5.146,3.992],[5.942,3.881]];
    for(const k of pair){
      const front=k*d*.5;
      for(const s of pair)for(let i=0;i<r.length-1;i++){
        const [x,y]=r[i],[a,c]=r[i+1];
        const u=[s*x,y,front],v=[s*a,c,front];
        q.tri(u,v,[0,3.995,front],i%2?0xf2e8d3:creamWall,22);
        if(lod<2)q.beam(u,v,.227,0xb3a788,.293);
      }
      q.at(0,0,front,k<0?PI:0,1,t=>{
        if(lod<3){
          for(const j of [-1,0,1])sash(t,lod,j*1.783,4.971,0,.878,1.293,
            {shutter:shutters,hot:j===1,flowers:j<0?753:0});
          disc(t,0,6.504,.031,.362,wood);
          disc(t,0,6.506,.042,.243,0x343630);
          if(!lod)for(let i=-1;i<=1;i++)inlay(t,0,6.506+.118*i,.052,.388,.032,honey);
          t.box(0,3.742,.084,10.411,.194,.194,tint(creamWall,.657));
          counter(t,lod,-1.438,1.728,0,5.69,1.77,false,teal);
          door(t,lod,2.934,0,0,1.492,2.491,teal);
          if(!lod)t.at(-1.466,.762,.331,0,1,f=>geraniums(f,4.718,57));
        }
      });
    }
    for(const s of pair){
      for(let j=0;j<r.length-1;j++){
        const edge=(i,k)=>[s*r[i][0],r[i][1]+.083,k*(d*.5+.68)];
        const n=lod<2?Math.ceil(Math.hypot(r[j+1][0]-r[j][0],r[j+1][1]-r[j][1])/.649):1;
        const a=edge(j,-1),c=edge(j+1,-1);
        const rng=random(763+j*17);
        for(let i=0;i<n;i++){
          const p=(u,k,h)=>[a[0]+(c[0]-a[0])*u/n,a[1]+(c[1]-a[1])*u/n+h,k*(d*.5+.68)];
          const count=lod<2?15:1;
          for(let k=0;k<count;k++){
            const u=k/count*2-1,v=(k+1)/count*2-1;
            q.quad(p(i,u,.034),p(i,v,.034),p(i+1,v,.071),p(i+1,u,.071),tint(roofGreen,.888+rng()*.289));
          }
          if(!lod)q.quad(p(i+1,-1,.073),p(i+1,1,.073),p(i+1,1,.032),p(i+1,-1,.032),wood);
        }
        for(const k of pair)q.beam(edge(j,k),edge(j+1,k),.193,creamWall,.166);
      }
    }
    q.box(0,8.101,0,.251,.151,10.596,0x756454);
    q.box(-3.902,1.986,0,2.755,4.056,d-.033,creamWall);
    if(lod<2)q.at(-w*.5-.148,0,0,-PI/2,1,t=>{
      for(const k of [-1,0,1])sash(t,lod,k*2.413,1.85,0,1.127,1.56,{hot:k===0,shutter:teal});
    });
  });
}

function stationHall(b,lod){
  // Walk-through passage, ticket windows, a bench looking at the tracks.
  const h=D*.5;
  b.box(0,3.534,0,mainW,.355,D,honey);
  b.box(0,3.354,0,mainW-.132,.123,D,creamWall);
  for(const s of pair){
    b.box(s*4.753,1.69,0,3.429,3.406,D,apricot,0,0,0,22);
    b.at(0,0,h*s,s>0?0:PI,1,t=>{
      for(const k of pair){
        t.box(k*5.805,1.623,.064,.884,3.392,.256,apricot);
        t.box(k*5.381,1.741,.111,.159,3.579,.291,wood);
        t.box(k*3.087,1.767,.091,.226,3.573,.272,wood);
        counter(t,lod,k*4.07,1.55,.066,2.192,1.534,true,bark);
        wallLamp(t,k*5.807,2.162,.063,.895,lod);
        t.box(k*2.194,1.456,.002,1.468,2.939,.169,iron);
        inlay(t,k*2.196,1.731,.102,1.314,2.054,0x455451);
        t.box(k*1.44,1.487,.131,.101,2.999,.174,ink);
        if(!lod){
          t.box(k*2.19,1.32,.137,1.48,.119,.055,0xf1ca79);
          t.box(k*1.557,1.208,.257,.037,.649,.054,0xb38849);
          inlay(t,k*2.217,.688,.156,1.311,.047,pewter);
          t.box(k*4.159,.716,.233,2.261,.132,.515,cedar);
        }
      }
      t.box(0,3.023,.043,10.741,.628,.232,ink);
      board(t,lod,'BILLETT',0,2.932,.201,.174,{width:2.98,background:indigo});
      if(!lod){
        for(const k of pair){
          board(t,lod,k<0?'POST':'INFO',k*3.991,2.913,.201,.136,{width:1.842});
          t.box(k*2.521,2.811,.214,.736,.044,.126,pewter);
        }
      }
      for(const q of [-1,1])t.box(.037*q,0,.191,2.878,.071,.702,0x928575);
    });
    if(lod>=1)continue;
    b.at(3.019*s,0,0,-s*PI*.5,1,t=>{
      woodWall(t,lod,0,.575,.022,9.326,1.151,cedar);
      t.box(0,1.132,.036,9.37,.112,.163,wood);
      if(s>0){
        for(let i=-1;i<=1;i++)print(t,i*1.643,2.131,.124,1.136,i+1);
        t.at(0,0,.507,0,1,x=>seat(x,1.156));
        t.at(3.416,0,.492,0,1,x=>seat(x,.956));
      }else{
        counter(t,lod,0,2.092,0,5.874,1.646,true);
        t.box(0,1.09,.305,6.489,.156,.693,wood);
        t.box(0,1.172,.314,6.587,.051,.733,honey);
        for(const j of pair){
          t.box(j*1.75,1.813,.479,.096,1.218,.093,wood);
          board(t,lod,j<0?'1':'2',1.216*j,2.429,.169,.21);
        }
        departures(t,3.696,1.89,.182,.711);
      }
    });
  }
  if(lod)return;
  for(let j=-2;j<=2;j++){
    const a=j*1.68;
    b.box(0,3.214,a,6.213,.186,.221,wood);
    b.box(0,.001,a,6.213,.017,.071,0x807466);
    if(j%2===0)pendant(b,0,3.172,a,.87,.178);
  }
}
function apricotGable(b,ctx,lod){
  const rise=4.088;
  if(lod<2)stationHall(b,lod);
  else b.box(0,1.76,0,mainW,3.689,D,apricot);
  b.box(0,(H+3.547)*.5,0,mainW,H-3.545,D,apricot,0,0,0,22);
  pitch(b,lod,{w:mainW,d:D,h:H,rise,colour:apricot,slates:tiles,
    eave:ctx.cfg.eaveDepth*.974,truss:true,chimney:true});
  for(const k of pair){
    b.at(0,0,k*D*.5,k>0?0:PI,1,t=>{
      if(lod<3){
        for(const j of [-1,0,1]){
          sash(t,lod,j*3.386,5.231,.009,1.416,2.031,{hot:j===0||k<0&&j<0,shutter:shutters,
            flowers:j<0?291:0,sill:wood});
        }
        sash(t,lod,0,8.354,.201,1.32,1.651,{hot:k>0,shutter:null,sill:wood});
      }
      board(t,lod,'LAUTERBRUNNEN',0,6.86,.337,.271,{background:blue,lit:2,height:.62});
      if(lod>=2)return;
      for(const s of pair){
        t.box(6.39*s,5.101,.082,.202,3.468,.175,wood);
        t.box(2.414*s,7.722,.068,.118,2.053,.149,wood);
        t.beam([s*6.362,6.123,.098],[s*6.377,6.761,1.286],.121,wood);
        if(!lod){
          t.box(s*2.422,8.528,.49,.207,.198,.962,wood);
          t.box(s*2.422,8.544,.973,.164,.16,.074,honey);
        }
      }
      t.box(0,3.817,.463,2.779,.193,1.176,wood);
      t.box(0,4.075,.953,2.677,.45,.117,almond);
      t.box(0,4.332,.959,2.761,.083,.154,wood);
      for(const s of pair)t.box(1.292*s,4.109,.532,.127,.533,1.015,cedar);
      if(!lod)t.at(0,4.181,.669,0,1,q=>geraniums(q,2.388,345));
    });
    if(lod<=1)b.at(mainW*.5*k,0,0,k*PI*.5,1,t=>{
      for(const s of pair)vent(t,1.965*s,6.197,0,1.16,.544,lod);
    });
  }
}


function building(b,ctx,lod){
  apricotGable(b,ctx,lod);
  whiteGable(b,ctx,lod);
  wing(b,lod,11.617,-.339,10.784,8.717,3.756,1.891,apricot,tiles);
  wing(b,lod,-8.11,-.351,4.083,8.736,3.669,1.649,almond,tiles);
  b.box(-1.562,-.237,0,38.563,.475,18.079,0x9e907b);
  if(lod<2)for(const k of pair){
    b.at(11.697,0,-.339+k*4.359,k===1?0:PI,1,t=>{
      woodWall(t,lod,0,1.783,.037,10.338,3.573,0xd99955);
      for(const s of pair)sash(t,lod,3.516*s,1.754,.035,1.224,1.62,{hot:s===1,shutter:null});
      door(t,lod,-.175,.019,.036,1.398,2.418,wood);
    });
  }
  for(const k of pair){
    b.at(-1.289,0,k*4.059,k>0?0:PI,1,t=>{
      leanTo(t,lod,38.01,k>0?4.335:2.086,3.799,.405,0x796a5d,0x533b2e,13);
      if(lod>1)return;
      for(const i of [-3,-2,-1,0,1,2,3])pendant(t,5.392*i+.41,3.34,1.415,.798,.084,lod);
    });
  }
  if(lod>1)return;
  clockCase(b,lod,...clock);
  b.box(-6.412,3.135,clock[2],.064,.493,.064,iron);
  if(lod===0){
    hanging(b,lod,'1',.039,2.838,7.373,.349);
    b.at(8.8,0,4.464,0,1,t=>lockers(t,lod));
    b.at(14.321,0,4.512,0,1,t=>machine(t,lod));
    b.at(-3.906,0,5.577,0,1,t=>seat(t));
    b.at(-11.55,0,5.653,0,1,t=>seat(t,1.2));
    b.at(3.811,0,5.535,0,1,t=>seat(t,1.095));
    trash(b,15.962,0,5.251,lod);
    b.at(-8.125,0,4.682,0,1,postbox);
    departures(b,5.808,1.393,4.847,.722);
    b.at(7.686,0,-4.851,PI,1,t=>{for(let i=0;i<2;i++)print(t,-.475+i*1.168,1.724,.021,.954,i)});
  }
}
export function valleyOffice({ctx,sites,frames,add}){
  const {office}=sites;
  add('Lauterbrunnen',office,building,(b,c,t,d)=>{
    if(d<92)needles(b,c,t,...clock);
  });
  Object.assign(frames,{
    apricot:office.camera([12.172,2.123,20.31],[0,4.677,4.552],45),
    stationSeat:office.camera([-13.01,1.714,8.569],[-1.771,1.949,5.331],48.61),
    raincheck:office.camera([-10.484,1.689,8.236],[-6.268,2.137,5.654],42.9),
    hour:office.camera([-3.112,2.067,7.35],[-6.384,2.538,6.178],35),
    ticket:office.camera([-1.822,1.733,2.9],[2.96,1.918,-.135],42),
    travel:office.camera([.664,1.781,-1.089],[2.92,1.977,-1.409],49),
  });
}
