import {PI,min,sin,cos} from '../core/math.js';
import {staticProp,dynamicProp} from '../core/batches.js';
import {viewDistance} from '../core/spatial.js';
import {label} from '../town/street.js';
import {signals,indication,turnout} from './block.js';

const iron=0x45494b,silver=0x9c9e96,grey=0x747b79,paper=0xede4cc,ink=0x1d282e;
const colours=[0xfe2c26,0xffab15,0x36ff90];

function head(b,key,h){
  const oct=(z,w,r,c)=>{
    const p=[[-.236,.357],[.236,.357],[.319,.259],[.319,-.269],
      [.234,-.357],[-.234,-.357],[-.319,-.269],[-.319,.259]];
    const v=(k,j)=>[p[k][0]*r,2.768+p[k][1]*r,z+j];
    for(let i=0;i<8;i++){
      const u=(i+1)%8;
      b.tri(v(i,0),v(u,0),[0,2.768,z],c);
      b.quad(v(i,0),v(i,-w),v(u,-w),v(u,0),c);
    }
  };
  b.box(0,h-.176,0,.548,.725,.474,0x807e77);
  b.box(0,h+.183,0,.422,.14,.355,iron);
  b.box(0,1.545+.5*h,0,.137,2.773-h,.132,grey);
  b.box(.089,1.523+.5*h,.004,.036,2.697-h,.193,silver);
  b.box(0,1.228,-.089,.422,.574,.33,silver);
  b.box(0,1.514,-.096,.45,.041,.366,iron);
  b.box(.116,1.221,.115,.041,.19,.038,iron);
  b.box(0,1.936,.118,.417,.328,.046,paper);
  label(b,key,0,1.93,.148,.129,ink);
  b.box(0,2.765,-.046,.451,.657,.316,iron);
  oct(.134,.151,1.11,iron);
  oct(.151,.023,1.029,paper);
  oct(.161,.02,.965,ink);
  b.cylinder([0,2.772,.159],[0,2.772,.212],.199,.17,10,0x12181e);
  const hood=(a,z)=>[.171*cos(a),2.775+.171*sin(a),z];
  for(let i=0;i<6;i++){
    const k=i*PI/6,m=k+PI/6;
    b.quad(hood(k,.196),hood(k,.326+.122*sin(k)),hood(m,.326+.122*sin(m)),hood(m,.196),iron);
  }
}
function lamp(b,s){
  b.cylinder([0,2.772,.214],[0,2.772,.246],.127,.109,11,colours[s],2);
  b.cylinder([0,2.772,.246],[0,2.772,.254],.069,.062,9,[0xff7651,0xfce861,0xbaffb6][s],2);
}
function control(b,f,set){
  const [x,y,z]=f.at(1.793,.303,.434);
  b.at(x,y,z,f.yaw,1,t=>{
    t.box(0,0,0,.227,.171,.188,ink);
    for(const s of [-1,1]){
      t.box(set?-.04:0,.017,.096*s,.049,.121,.022,paper,0,0,set?.645:0,2);
      if(set)t.box(0,-.031,.094*s,.041,.079,.022,paper);
    }
    t.box(0,-.207,-.314,.399,.074,.163,grey,0,set?.494:-.494);
  });
}
export function blockSignals(ctx,way){
  const rows=signals.map(data=>{
    const f=data.id===1?way.branch.frame(way.siding(data.s)):way.main.frame(data.s);
    const p=f.at(data.x),yaw=f.yaw+(data.dir>0?PI:0);
    const h=min(.621,ctx.atlas.height(p[0],p[2])-p[1]);
    const fixed=staticProp(ctx,'Departure '+data.name,b=>b.at(...p,yaw,1,t=>head(t,data.name,h)));
    return {data,fixed,p,yaw};
  });
  const active=dynamicProp(ctx,'Aspects',4578,false);
  const points=[way.start+3.61,way.end-3.61].map(s=>way.main.frame(s));
  function draw(view,state){
    active.draw(b=>{
      for(const {data,fixed,p,yaw} of rows){
        const d=viewDistance(view,...p);
        fixed.show(d<582);
        if(d>423)continue;
        b.at(...p,yaw,1,t=>lamp(t,indication(data,state)));
      }
      for(const f of points)if(viewDistance(view,...f.p)<150)control(b,f,turnout(state,f.s));
    });
  }
  return {draw};
}
