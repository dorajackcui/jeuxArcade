// The pole carries both the moving crank and the position of the
// worker's hand. No frame integrator, so the same gesture plays in reverse.
import {PI,smooth,sin,cos,tau} from '../core/math.js';
import {folding,crank,shades} from '../stations/terrace.js';
import {walk} from './route.js';

const Q=PI/2;
export function cafe(cast,ctx,frames){
  const {veranda:v}=ctx.sites;
  const [x,z,,yaw]=shades[0];
  const pole=v.child(x,-.065,z,yaw);
  const scale=.948;
  // Leave gaps with the best views empty for the player.
  for(const [table,side,dye,size] of [
    [1,1,'sea',1.04],[1,-1,'cream',.961],[3,-1,'guard',1.017],[4,-1,'old',1.03],
    [4,1,'plum',.987],[6,1,'sky',.841],[6,-1,'porter',1.022],[8,1,'poppy',.991]
  ]){
    const [x,z,,a]=shades[table];
    const seat=v.child(x,-.069,z,a);
    const talk=(t)=>({
      sitting:true,nod:.067+.038*sin(t*.718),
      turn:.114*sin(t*.491)+side*.261,tilt:.039*cos(.62*t),
      hands:[[.073,.819,.425],[-.035,.826,.429]].map(([u,h,d],i)=>[u+(i?1:-1)*.222,h/size,d,.84])
    });
    cast.actor(seat,.019+side*.846,.503-.494*size,-.759,-Q*side,dye,talk,size);
  }
  const stand=[x+.674,-.069,z+.121,-Q+yaw];
  const way=walk(v,[
    [627.717,-8.244,-.046,8.924,0],
    [631.73,-8.053,-.069,13.421],
    [633.722,-8.062,-.069,15.257,-.547],
    [634.606,...stand],[644.816,...stand],
    [645.445,-8.058,-.069,15.113,-PI+.183],
    [647.267,-8.056,-.069,13.312],
    [651.535,-8.24,-.045,8.922,PI]
  ],{scale});
  cast.cue((play,{phase})=>{
    const sec=phase%900-4.2;
    const time=sec>680?sec-61.451:sec;
    const w=way(time);
    if(!w)return;
    const use=smooth(634.64,635.88,time)-smooth(643.26,644.696,time);
    const s=w.site;
    const open=folding(phase);
    const at=(p,k)=>[...s.inside(...pole.p(...p)).map(n=>n/scale),k];
    const lean=use*(.135-.023*cos(tau*4*open));
    const grip=crank(open);
    const hello=smooth(632.71,633.414,time)-smooth(634.12,635.013,time);
    play(s,'waiter',{...w.base,lean,wave:hello,turn:-.52*hello+.11*use,
      tilt:.092*use,nod:use*(.21+.071*sin(time*2.6)),drop:.034*use,
      hands:[at(grip,use),at([.063,1.146,.036],use)]},scale);
  });
  Object.assign(frames,{
    folding:pole.camera([-1.795,1.244,2.928],[.211,1.857,-.027],60.728),
    crank:pole.camera([-1.182,1.408,1.006],[.365,1.148,-.016],47.326),
    chores:pole.camera([-3.048,1.519,-2.645],[.318,1.733,.634],53.61),
    barista:pole.camera([.905,1.456,1.712],[.397,.92,-.214],48.1)
  });
}
