// A pose is shared. The parts and where they attach are designed per subject.
// Coordinates are construction points, not samples from a reference image.
const RillPose = (() => {
  const poses = [[0,0],[1,.08],[.28,1]];
  const ink = '#1c2225';
  const oval = (x,y,r,h=r) =>
    `M${x-r} ${y}a${r} ${h} 0 1 1 ${2*r} 0a${r} ${h} 0 1 1 ${-2*r} 0Z`;

  function kettle({lift:u,reach:v,radius:w,height:h,shift,floor}) {
    // Keep the base level. Move the lid with the shoulder and tilt the lip.
    const x=172-25*v, y=floor-h;
    const neck=w*.54, offset=shift*.31;
    const l=x-neck+offset, r=x+neck+offset;
    const top=y-71-u*26;
    const handleL=x-w*.84, handleR=x+w*.84;
    const a=x+offset-w*.05, b=x+offset+w*.05;
    const tipX=x+w+47+8*u+v*61, tipY=y+13-u*45+v*13;
    const lip=.23+v*.78;
    const dx=13*Math.cos(lip), dy=13*Math.sin(lip);
    const endX=x+w*.92+offset*.49;
    const handle=`M${handleL} ${y+h*.37}
      C${handleL-17} ${top-34} ${handleR+15} ${top-34} ${handleR} ${y+h*.37}
      L${handleR-14} ${y+h*.37}
      C${handleR+3} ${top-13} ${handleL-2} ${top-13} ${handleL+14} ${y+h*.37}Z`;
    const body=`M${l} ${y}
      Q${l+neck*.28} ${y-17} ${a} ${y-18}
      C${a-24} ${y-44} ${b+24} ${y-44} ${b} ${y-18}
      Q${r-neck*.28} ${y-17} ${r} ${y}
      Q${x+w*.83+offset} ${y+7} ${endX} ${y+h*.32}
      C${endX+23} ${y+h*.34} ${tipX-dx-21} ${tipY-dy+10} ${tipX-dx} ${tipY-dy}
      L${tipX+dx} ${tipY+dy}
      C${tipX+dx-15} ${tipY+dy+11} ${endX+43} ${y+h*.64} ${x+w*.97} ${y+h*.67}
      Q${x+w*.93} ${floor} ${x+w*.49} ${floor}
      H${x-w*.49}
      C${x-w*1.29} ${floor} ${x-w*1.11} ${y+17} ${l} ${y}Z`;
    const ornament=`M${l+7} ${y+1} Q${x+offset} ${y+6} ${r-7} ${y+1}
      M${x-w*.72} ${floor-14} H${x+w*.72}
      M${x-w*.77} ${y+h*.45}q1 -10 9 -18`;
    const steam = [0,1].map(i=>{
      const sx=tipX-8+i*17, sy=tipY-11-dy*.8;
      const rise=26+i*9+u*17;
      return `M${sx} ${sy}c${13+9*v} ${-rise*.4} ${-13+9*v} ${-rise*.6} ${1+15*v} ${-rise}`;
    }).join(' ');
    return {shapes:[handle,body], detail:ornament+steam};
  }

  function puffin({lift:u,reach:v,radius:w,height:h,shift,pitch,floor}) {
    const x=185-18*v, y=floor-7-35*u-18*v;
    const hx=x+w*.48+shift, hy=y-h+17-12*u+2*v;
    const radius=58-u*6-v*11;
    // The bill and eye rotate about the same head anchor.
    function head(a,b) {
      return [hx+Math.cos(pitch)*a-Math.sin(pitch)*b,hy+Math.sin(pitch)*a+Math.cos(pitch)*b];
    }
    const [ex,ey]=head(13,-8);
    const tip=head(radius+27+v*31,10);
    const [jawX,jawY]=head(radius*.78,18);
    const chestX=x+w*.79, chestY=y-h*.37;
    const drop=chestY-jawY;
    const tail=[x-w-31-18*v,y-h*.42-v*35];
    const body=`M${tail}
      C${x-w*.90} ${y-h*.54-v*43} ${x-w*.77} ${y-h*1.07} ${hx-radius-6} ${hy-radius*.35}
      C${hx-radius*.64} ${hy-radius*1.36} ${head(radius*.59,-radius*1.18)} ${head(radius*.81,-radius*.43)}
      Q${head(radius+20+v*24,-19)} ${tip}
      Q${head(radius+4,24)} ${jawX} ${jawY}
      C${jawX+drop*.22} ${jawY+drop*.5} ${chestX+drop*(.09+v*.46)} ${chestY-drop*.24} ${chestX} ${chestY}
      C${chestX-10-v*12} ${y-h*.10} ${x+w*.44} ${y} ${x} ${y}
      C${x-w*.63} ${y} ${x-w*.89} ${y-h*.23} ${tail}Z`;
    const legs=[-1,1].map(side=>{
      const foot=x+side*(w*.22+4)-v*19;
      const hip=x+side*w*.22;
      return `M${hip-6} ${y-9} L${foot-6} ${floor-3} Q${foot-6} ${floor+1} ${foot} ${floor+1}
        H${foot+23} Q${foot+18} ${floor-7} ${foot+5} ${floor-8} L${hip+5} ${y-9}Z`;
    });
    const wing=`M${x+w*.12} ${y-h*.36}
      C${x+w*.46} ${y-h*.88} ${x-w*.34} ${y-h*.92} ${x-w*.89} ${y-h*.44-v*26}
      Q${x-w*.44} ${y-h*.11} ${x+w*.04} ${y-h*.31}
      M${x-w*.63} ${y-h*.49-v*10} q12 11 28 10`;
    const face=`M${head(radius*.81,-radius*.43)} Q${head(radius*.53,3)} ${head(radius*.78,18)}
      M${head(radius*.97,-radius*.31)} Q${head(radius*.82,3)} ${head(radius*.96,18)}
      M${head(radius*.63,-radius*.56)}
      C${head(-9,-radius)} ${head(-radius*.89,radius*.25)} ${head(6,radius*.43)}
      Q${head(19,radius*.46)} ${head(radius*.62,18)}`;
    const asleep=u+v<.25;
    return {shapes:[...legs,body],detail:face+wing+(asleep ? `M${head(4,-8)} q8 10 18 4` : ''),
      eye:asleep ? '' : oval(ex,ey,4.2)};
  }

  function draw(subject,lift,reach,solid=false,paper='var(--paper)',draft=false) {
    const design=subject==='kettle' ? kettle : puffin;
    const {shapes,detail,eye}=design(Rill.stance(lift,reach));
    // The silhouettes of overlapping parts also mask hidden strokes.
    const pen=d=>draft ? d : Rill.path(d).map((points,i)=>Rill.inkPath(points,i+1,.44,0)).join('');
    const silhouette=shapes.map(d=>`<path d="${solid?d:pen(d)}" fill="${solid?ink:paper}"/>`).join('');
    const inside=solid ? '' : `<path d="${pen(detail)}"/>${eye?`<path d="${eye}" fill="${ink}"/>`:''}`;
    return `<g fill="none" stroke="${ink}" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round">${silhouette}${inside}</g>`;
  }
  return {poses,draw};
})();
