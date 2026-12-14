// One source of truth for the grey model, sprite grid and the live room.
// A floor unit is 104 px before projection. z uses projected vertical pixels.
((root)=>{
  'use strict';
  const W=1586,H=992,origin=[793,174],unit=104,side=unit*Math.sqrt(3)/2;
  const project=(u,v,z=0)=>[origin[0]+side*(u-v),origin[1]+unit*(u+v)/2-z];
  const specimens=[];
  // position, plinth radius and height, artwork envelope, rig and duration.
  function exhibit(id,name,u,v,r,h,w,tall,base,ms,travel=0){
    specimens.push({id,name,u,v,r,h,w,tall,base,ms,travel,cell:specimens.length});
  }
  exhibit('echo','鹦鹉螺留声机',1.64,7.31,101,50,146,145,'octagon',1970,93);
  exhibit('kettle','鲸形大茶壶',4.63,4.63,158,58,284,198,'pool',2160);
  exhibit('aviary','浮空鸟笼',6.29,1.56,94,45,124,166,'round',1720,84);
  exhibit('boot','一只鞋的植物园',5.37,8.71,107,46,157,155,'drawer',2040);
  exhibit('diver','深水头盔',9.52,3.42,105,60,155,146,'tank',2120);
  exhibit('camera','甲虫相机',1.12,4.42,79,47,120,104,'drawer',1460);
  exhibit('chime','钟楼闹钟',1.58,9.32,75,34,106,154,'round',1890);
  exhibit('boat','轮船浴缸',7.5,4.88,111,50,166,122,'tank',2190);
  exhibit('geode','晶洞里的村庄',2.96,6.03,73,41,100,112,'round',1880);
  exhibit('owl','望远镜猫头鹰',8.32,1.2,87,57,119,102,'octagon',1590);
  exhibit('skeleton','独轮鱼骨',7.03,7.48,100,35,148,104,'drawer',2050);
  exhibit('type','打字机菌落',4.14,1.23,82,45,132,100,'drawer',1760);
  const extras=[];
  function prop(id,name,u,v,w,h,ms=1650){
    extras.push({id,name,u,v,w,h,ms});
  }
  prop('catalog','五格标本柜',1.96,1.54,260,100,1810);
  prop('keeper','拿着放大镜的馆长',2.92,5.14,64,100);
  prop('guide','读地图的访客',2.60,8.46,72,98);
  prop('child','拿着气球的孩子',5.24,7.06,63,145,2060);
  prop('porter','搬木箱的住民',8.78,5.37,68,94);
  prop('ghost','蒙着被单的客人',7.48,2.45,67,75);
  prop('sleep','长椅上的猫',3.65,9.49,147,86,2220);
  prop('drawer','修复师的抽屉',5.49,2.76,111,85);
  prop('bee','会跳舞的导览牌',3.93,6.57,58,78);
  prop('fountain','鲸鱼饮水台',9.24,4.74,72,94);
  prop('scope','投币望远镜',1.48,5.84,70,99);
  prop('hatch','藏品传送口',5.94,5.59,93,54,2090);
  prop('vacuum','打扫卫生的小车',6.25,3.00,68,55,1810);
  prop('bookbug','查阅图鉴的虫子',3.45,7.62,64,71,1700);
  prop('lamp','落地阅读灯',4.99,9.82,61,143);
  prop('fossil','有尾巴的导览员',6.42,8.59,77,106,1870);
  prop('stamp','纪念印章',8.58,6.6,70,90);
  // The suspended fossil, stair and door are scenery. Their visitors have
  // independent flight paths and need neither a cutout nor a clean-up patch.
  const architecture={suspension:[762,103],stair:[128,361],arch:[1375,396],ledge:[1106,115]};
  for(const [key,id,name,w,h,ms] of [
    ['suspension','shoal','骨架间的小鱼',799,150,3240],
    ['stair','stairs','楼梯上的脚步',209,186,2670],
    ['arch','portal','黑拱门里的眼睛',159,222,2630],
    ['ledge','moth','回廊里的飞蛾',170,167,1990]
  ]){
    const [x,y]=architecture[key],v=(y-origin[1])/unit-(x-origin[0])/(2*side);
    prop(id,name,v+(x-origin[0])/side,v,w,h,ms);
    extras[extras.length-1].hanging=true;
  }
  const objects=specimens.concat(extras);
  for(const [index,o] of objects.entries()){
    o.index=index;
    const [x,y]=project(o.u,o.v);
    o.x=Math.round(x);o.y=Math.round(y);
    o.anchor=o.y-(o.cell==null?0:o.h);
  }
  const cells={cols:4,rows:3,width:600,height:416};
  // The cabinet can face either aisle. The roof, keyframes, numbers, click
  // plane and the five occupants all follow the same signed floor direction.
  const cabinet=extras[0],pitch=45,k=1/Math.sqrt(3);
  Object.assign(cabinet,{dir:-1,half:pitch*2.5+6,depth:28});
  const windows=Array.from({length:5},(_,i)=>[cabinet.x+(i-2)*pitch,cabinet.y-57+cabinet.dir*(i-2)*pitch*k]);

  // Reserve the hanging skeleton's projected space, including its fins.
  // Coarse spans in the block model, relative to the suspension point.
  const reserve={gap:30,bands:[[-440,-220,86],[-230,-110,137],[-115,9,107],[9,70,65],[70,464,34]]};
  function clearance(a){
    const [sx,sy]=architecture.suspension;
    const roof=[];
    if(a===cabinet){
      const {half:r,dir:s,depth:d}=a;
      for(const [u,v] of [[-r,-r],[-r+d,-r-d],[r+d,r-d],[r,r]]){
        roof.push([a.x+s*u,a.y-a.h+k*v]);
      }
    }else{
      const top=a.anchor-(a.tall||a.h);
      roof.push([a.x-a.w/2,top],[a.x+a.w/2,top]);
    }
    let gap=Infinity;
    // Minimum separation from each reserved band along every roof edge.
    for(const [l,r,floor] of reserve.bands)for(let j=1;j<roof.length;j++){
      const [x,y]=roof[j-1],[u,v]=roof[j];
      const lo=Math.max(sx+l,Math.min(x,u)),hi=Math.min(sx+r,Math.max(x,u));
      if(lo>hi)continue;
      for(const X of [lo,hi])gap=Math.min(gap,y+(v-y)*(X-x)/(u-x)-sy-floor);
    }
    return gap;
  }
  const stops=[[-.67,-.33],[-.575,-.86],[0,-.15],[.54,-.18],[-.58,-.29]].map(([dx,dy],i)=>{
    const a=specimens[i];return [Math.round(a.x+dx*a.w),Math.round(a.anchor+dy*a.tall)]
  });
  // A hotspot is derived from its allocated envelope, including the stand.
  // An object's transform always uses its own foot, never the pointer radius.
  const places=objects.map(a=>{
    const art=a.cell!=null,top=art?a.anchor-a.tall:a.y-a.h*(a.hanging?.5:1),bottom=a.y+(art?a.r*.34:a.hanging?a.h/2:0);
    const w=art?Math.max(a.w,a.r*1.52):a.w;
    return {id:a.id,label:a.name,x:a.x,y:(top+bottom)/2,w,h:bottom-top,ms:a.ms,ax:a.travel||0}
  });
  const cellRect=a=>[a.cell%cells.cols*cells.width+cells.width/2-a.w,
    (1+Math.floor(a.cell/cells.cols))*cells.height-2-2*a.tall,2*a.w,2*a.tall];
  const drawOrder=objects.slice().sort((a,b)=>a.y-b.y);
  root.Gallery={architecture,reserve,clearance,W,H,project,side,origin,cellRect,specimens,extras,cells,objects,drawOrder,places,windows,stops,cabinet,pitch};
})(globalThis);
