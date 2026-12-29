import {dynamicProp} from '../core/batches.js';
import {viewDistance,scaleAt,sphereVisible} from '../core/spatial.js';
import {post} from './post.js';
import {riders} from './riders.js';
import {greetings} from './greetings.js';
import {cafe} from './cafe.js';
import {person} from './tailor.js';

function bench(cast,{sites:{veranda:v}},frames){
  const s=v.child(-4.151,-.07,9.517,0);
  for(const [i,key] of ['driver','rose','post','waiter','porter','girl','scout','fern','rain','cream'].entries())
    cast.actor(s,(i-2)*1.055,0,0,i===2?.125:i===4?2.334:-.276,key,
      {moving:i===5?1:0,step:.153,wave:i===3?1:0},[1.028,.98,1,.929,1.075,.678][i]||.913);
  Object.assign(frames,{
    cast:s.camera([.231,1.319,3.891],[0,1.064,0],36.629),
    coat:s.camera([1.549,1.365,2.088],[.349,1.277,.067],36.691),
    tests:s.ortho([2.56,1.23,0],-15.83,13.584,7.82)
  });
}
export function company(ctx,frames){
  const prop=dynamicProp(ctx,'Passengers • the last handover',74000);
  const locals=[],actions=[];
  function actor(site,x,y,z,yaw,who,pose,scale=1){
    locals.push([site.child(x,y,z,yaw),who,pose,scale]);
  }
  function cue(fn){actions.push(fn);}
  const cast={actor,cue};
  cafe(cast,ctx,frames);
  riders(cast,ctx,frames);
  post(cast,ctx,frames);
  greetings(cast,ctx,frames);
  ctx.costumes=()=>{bench(cast,ctx,frames)};
  function draw(view,t){
    let count=0;
    prop.draw(b=>{
      function play(s,who,pose,scale=1,offset=0,extra){
        const [x,y,z]=s.p(0,.92,0);
        if(viewDistance(view,x,y,z)>332||!sphereVisible(view.frustum,x,y,z,3.3))return;
        const dots=scale/scaleAt(view,x,y,z);
        if(dots<2.7)return;
        const l=dots<11?2:dots<31?1:0;
        b.matrix(s.matrix,g=>{
          g.at(0,0,0,0,scale,p=>person(p,t+offset,l,who,typeof pose==='function'?pose(t+offset,ctx):pose));
          extra?.(g,l);
        });
        count++;
      }
      for(const [i,row] of locals.entries())play(...row,i*1.336);
      for(const step of actions)step(play,ctx.travel,t,view,b);
    });
    ctx.stats.people=count;
  }
  return {draw};
}
