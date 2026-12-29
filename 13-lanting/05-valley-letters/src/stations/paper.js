import {inlay,label} from '../town/street.js';
import {disc} from '../town/dials.js';
import {random} from '../core/geometry.js';
import {pair,cream,wood,iron,ink,gold,indigo,teal,red,grey,blue,tomato,pewter,slate} from './kit.js';

// Paper on the wall, in the scene's own pigments. A few cuts change
// the snowy triangles above, the valley beneath and one silhouette.
export function print(b,x,y,z,scale=1,number=0,lod=0){
  b.at(x,y,z,0,scale,t=>{
    const sheet=(x,y,z,w,h,c)=>inlay(t,x,y,z,w,h,c,14);
    const variant=number%3,day=variant===0,dusk=variant===1;
    const sky=day?0x4c9caa:dusk?0x5c5d85:0xe49d5f;
    const rock=day?0x405478:dusk?0xb96961:0x49667b;
    const dark=day?0x184755:dusk?0x263851:0x29504a;
    const base=day?0x98ad54:dusk?0xe5a357:0xb7b662;
    const text=['MÜRREN','TALBAHN','WINTEREGG'][variant];
    t.box(0,0,0,1.041,1.454,.072,wood);
    sheet(0,0,.042,1.005,1.422,cream);
    sheet(0,.084,.046,.926,1.158,sky);
    if(lod>0)return;
    disc(t,.21,.386,.05,.147,day?0xffdc67:0xffeabe,14,14);
    t.tri([-.462,.036,.055],[-.162,.51,.055],[.321,-.171,.055],rock,14);
    t.tri([-.322,.256,.056],[-.162,.51,.056],[.078,.167,.056],cream,14);
    t.tri([-.201,.257,.057],[-.162,.51,.057],[.321,-.171,.057],0x7091a4,14);
    t.tri([.462,-.209,.058],[.462,.31,.058],[-.241,-.21,.058],rock,14);
    const r=random(number+3718);
    t.quad([-.462,-.47,.061],[-.462,.08,.061],[.462,-.121,.061],[.462,-.47,.061],dark,14);
    t.quad([-.462,-.505,.064],[-.462,-.469,.064],[.462,-.159,.064],[.462,-.505,.064],base,14);
    if(dusk){
      t.beam([-.457,-.125,.071],[.453,.253,.071],.018,ink,.012,14);
      t.beam([.124,.11,.076],[.124,-.015,.076],.018,ink,.012,14);
      sheet(.124,-.096,.081,.267,.19,0xffc536);
      sheet(.124,-.059,.086,.223,.091,ink);
      sheet(.128,-.059,.09,.016,.094,0xffc536);
    }else if(day){
      sheet(.029,-.165,.076,.145,.291,cream);
      t.tri([-.079,-.056,.079],[.028,.27,.079],[.139,-.056,.079],0x353444,14);
      disc(t,.031,-.12,.081,.039,rock,14,9);
    }else{
      sheet(.153,-.097,.074,.026,.531,cream);
      sheet(.246,.093,.076,.181,.154,red);
      sheet(.246,.093,.079,.099,.032,cream);
      sheet(.246,.093,.081,.032,.098,cream);
    }
    for(let i=0;i<6;i++){
      const u=-.398+i*.068,l=.126+.254*r();
      t.tri([u-.057,-.493,.084],[u,-.486+l,.084],[u+.057,-.493,.084],i%2?dark:teal,14);
    }
    label(t,text,0,-.593,.089,.091,dark);
  });
}
export function departures(b,x,y,z,scale=1,lod=0){
  b.at(x,y,z,0,scale,t=>{
    t.box(0,0,0,1.796,1.28,.135,iron);
    inlay(t,0,0,.073,1.727,1.179,0xf7e8bb);
    inlay(t,0,.476,.078,1.723,.213,indigo);
    if(lod)return;
    label(t,'ABFAHRT',-.328,.478,.081,.108,cream);
    label(t,'POST',.576,.47,.081,.091,0xffbc2d);
    for(let i=0;i<7;i++){
      const h=.291-i*.122;
      inlay(t,0,h-.043,.082,1.653,.009,0xc2a884);
      inlay(t,-.731,h,.085,.136,.071,i===2?tomato:teal);
      inlay(t,-.536,h,.086,.137,.037,slate);
      inlay(t,-.179,h,.086,.367-i%3*.071,.032,ink);
      inlay(t,.412,h,.085,.227-(i%4)*.03,.023,slate);
      inlay(t,.691,h,.085,.117,.036,ink);
    }
    t.box(0,.672,.044,1.905,.105,.31,0x5e6869);
  });
}
export function machine(b,lod,name='BILLETT'){
  b.box(0,1.017,0,.834,2.031,.615,blue);
  b.box(0,1.911,0,.866,.276,.626,indigo);
  b.box(0,.189,0,.796,.361,.683,iron);
  b.box(0,1.015,.311,.762,1.379,.104,0x81857e);
  inlay(b,-.044,1.382,.369,.563,.462,ink);
  inlay(b,-.046,1.388,.374,.482,.358,0xaddcd4,1);
  inlay(b,0,.788,.369,.553,.14,ink);
  if(lod)return;
  label(b,name,0,1.919,.328,.101,cream);
  b.box(-.048,1.073,.427,.647,.036,.263,pewter);
  inlay(b,-.04,1.49,.381,.418,.082,blue);
  for(const k of pair){
    inlay(b,-.152,1.336+k*.047,.381,.159,.056,teal);
    inlay(b,.064,1.336+k*.047,.381,.199,.056,k<0?gold:teal);
  }
  b.box(.266,.932,.378,.113,.076,.102,red);
  b.box(-.062,.691,.436,.533,.044,.226,grey);
  b.light(0,1.486,.737,1.598,.423);
}
export function lockers(b,lod){
  b.box(0,1.089,0,1.826,2.23,.638,ink);
  if(lod>1)return;
  for(let i=-2;i<=2;i++)for(let j=0;j<4;j++){
    const x=i*.358,y=.339+j*.529;
    b.box(x,y,.323,.329,.494,.03,i%2?0x5f706c:0x505f60);
    if(lod===0){
      inlay(b,x+.078,y,.346,.068,.132,cream);
      b.box(x+.079,y,.365,.029,.062,.048,ink);
      inlay(b,x-.045,y+.14,.347,.114,.036,gold);
    }
  }
}
