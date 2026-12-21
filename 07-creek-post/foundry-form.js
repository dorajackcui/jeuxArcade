'use strict';

// The changes here are all geometry. Keep the existing pigments, light and
// material IDs. The assembly uses no random numbers, leaving debris and dust
// at the same coordinates for each exposure.
function sculptValve(pipe,iron,steel,red,rust) {
  const rim=(y,r)=>{
    cyl(pipe,rust,0,y,0,r+.06,r,.22,.85,52,14);
    cyl(pipe,iron,0,y-.113,0,r+.019,r-.04,.062,.794,51,14);
    for(let i=0;i<7;i++){
      const a=i*TAU/7+.33,x=sin(a)*(r-.108),z=cos(a)*(r-.108);
      cyl(pipe,steel,x,y+.078,z,.109,.133,.263,.809,51,6);
    }
  };
  turned(pipe,red,[[.45,0],[.84,.204],[.78,.421],[.695,.532],[.746,1.04],
    [.865,1.495],[.89,1.767],[.842,2.04],[.696,2.192],[.646,2.831],
    [.692,3.182],[.66,3.52],[.607,3.86]],.87,52);
  rim(.253,.962);
  rim(2.31,.979);
  tube(pipe,red,[[0,3.55,0],[.011,3.783,.017],[-.032,4.224,.039],
    [-.303,4.53,.056],[-.876,4.72,.08],[-2.75,4.53,.063]],.63,.85,52,24);
  cyl(pipe,rust,0,3.68,0,.751,.72,.169,.8,52);
  // Compress the wheel slightly and tip its stalk towards the viewer.
  const spindle=group(pipe,.012,1.435,.412);
  spindle.rotation.set(-.262,.236,.167);
  rod(spindle,rust,[0,0,0],[0,0,.68],.495,.37,.802,52,14);
  rod(spindle,steel,[0,0,.409],[0,0,.688],.538,.575,.834,51,12);
  rod(spindle,iron,[0,0,.641],[0,0,1.07],.183,.132,.759,51);
  const wheel=group(spindle,0,0,.976);
  wheel.scale.set(1.012,.931,1);
  shape(wheel,new T.TorusGeometry(.737,.126,9,21),0xff4a17,0,0,0,.949,52);
  for(let i=0;i<5;i++) {
    const a=i*TAU/5-.318;
    const arm=group(wheel);
    arm.rotation.z=a;
    slab(arm,0xd43211,[[-.147,.047],[.101,.09],[.063,.461],[.099,.73],[-.108,.73],[-.079,.43]],-.048,.12,.022,.812,52);
  }
  rod(wheel,0x692822,[0,0,-.101],[0,0,.15],.259,.223,.783,52,10);
  rod(wheel,0xdba15e,[0,0,.15],[0,0,.289],.15,.138,.729,51,6);

  // A single, off-centre dial instead of another row of small fittings.
  const dial=group(pipe,.082,3.024,.724);
  dial.rotation.set(-.35,.298,-.154);
  const disc=(colour,z,r,h,kind)=>rod(dial,colour,[0,0,z],[0,0,z+h],r,r,h>.1?.87:.15,kind,24);
  disc(iron,-.359,.557,.547,51);
  disc(steel,.168,.494,.096,51);
  disc(0xffecb2,.264,.424,.038,53);
  for(let i=-3;i<=3;i++){
    const tick=group(dial);
    tick.rotation.z=i*.596;
    box(tick,i===-3?red:iron,0,.338,.313,.037,i%2?.091:.064,.028,0,.27,51);
  }
  rod(dial,red,[0,-.049,.337],[.226,.212,.337],.056,.011,.546,52);
  disc(iron,.325,.075,.057,51);
}

function brokenCrown(pier,rust) {
  for(const [x,y,dx,h] of [[-.817,5.236,-.409,.797],[-.414,5.292,.189,.615],[.025,6.051,-.474,1.016],[.711,6.418,.416,.598]]){
    tube(pier,rust,[[x,y-.374,-.276],[x,y+.194,-.216],
      [x+dx*.36,y+h*.889,-.116],[x+dx,y+h,.04]],.079,.783,51);
  }
}

function sculptSign(pier,sign,steel,iron,rust) {
  sign.position.set(-.132,2.393,.242);
  sign.rotation.z=-.143;
  sign.scale.set(1.106,1.159,1);
  slab(sign,iron,[[-1.087,-.754],[-1.087,.527],[-.96,.747],[.91,.792],
    [1.093,.64],[1.079,-.59],[.962,-.699],[.701,-.692],[.636,-.787]],-.263,.224,.04,.943,51);
  box(sign,steel,0,.009,-.036,1.964,1.391,.062,.027,.791,51);
  for(const [x,y] of [[-.916,.565],[.907,.567],[-.916,-.54],[.933,-.545]]){
    rod(sign,rust,[x,y,-.058],[x,y,.058],.076,.062,.63,52,6);
  }
  box(pier,rust,0,1.331,-1,2.229,.105,2.267,.028,.783,52);
  box(pier,iron,0,.892,-1,2.19,.139,2.19,.048,.84,51);
  box(pier,0xe9a72c,0,1.113,-1,2.155,.423,2.141,.018,.543,59);
}

function sculptDock(mill,iron,steel,red,rust) {
  // Both broken ends are bent inwards. Leave the gap in front of the pool.
  for(const side of [-1,1]){
    const rail=group(mill,side<0?.212:4.089,.137,3.423);
    if(side<0) rail.rotation.y=PI;
    const posts=[[.13,.82,.227],[1.48,1.217,-.072],[3.281,1.293,.079],[5.061,1.037,.017]];
    for(const [x,h,dx] of posts) {
      rod(rail,rust,[x,0,0],[x+dx,h,0],.12,.091,.841,52);
      cyl(rail,iron,x,.109,0,.143,.18,.242,.83,51,8);
      ball(rail,red,x+dx,h,0,.138,.125,.134,.78,52,7);
    }
    for(const v of [.46,1]){
      tube(rail,red,[[-.08,.537*v,.07],...posts.map(([x,h,dx])=>[x+dx*v,h*v,0]),
        [6.7,1.13*v,-.052]],v===1?.098:.062,.843,52,22);
    }
  }
  for(const [z,r,h,dx] of [[1.38,.36,5.727,.36],[2.068,.213,4.741,-.217]]){
    const post=group(mill,6.74,0,z);
    post.rotation.z=dx/h;
    cyl(post,iron,0,h/2,0,r*.83,r*1.06,h,.812,51,12);
    for(const y of [.56,1.37,h-1.192,h-.371])
      cyl(post,rust,0,y,0,r+.062,r+.083,.197,.78,52,10);
    cyl(post,steel,0,h,0,r*.539,r*1.193,.276,.932,51,10);
    cyl(post,iron,0,h+.148,0,r*.38,r*.457,.123,.793,51,6);
  }
}

// Distort assembled parts in world space, including coincident seams and
// painted markings. Only the floor's horizontal coordinates are displaced.
function warpCastings(g) {
  const p=g.getAttribute('position');
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    // The pier and all of its lettering share a single affine shear
    // below the break, so the numbers cannot cross the front plate.
    if(x>1.935 && z<.24 && z> -3.07 && y>.006){
      p.setXYZ(i,x-.058*y-.155*max(0,y-3.26),y,z+.026*y);
      continue;
    }
    const wobble=.033*sin(4.1*x+2.6*z+1.5*y)+.023*sin(4.62*y+2.13*z);
    p.setXYZ(i,x+wobble+.078*sin(y*1.47+z*.77),
      y+clamp(y*.9,0,1)*(.056*cos(x*2.681+z+.59*y)+.021*sin(y*4.06+z*3.2)),
      z+.067*cos(x*1.82-y*1.25)+.032*sin(z*3.12+x*2.37));
  }
  g.computeVertexNormals();
}
