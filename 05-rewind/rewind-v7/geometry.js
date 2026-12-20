// Each sheet owns its outline, not a pre-cut triangle or a slice of a quad.
// The key positions in the rig are sockets on the stamp, not vertices.
// Each pair of adjacent pieces uses the same seam in reverse order.
const rt=Math.SQRT2,a=1/rt,D=pi/180;
const turn=([x,y],deg)=>[x*cos(deg*D)-y*sin(deg*D),x*sin(deg*D)+y*cos(deg*D)];
const add=([x,y],[u,v])=>[x+u,y+v];
const cross=(x,y)=>x[0]*y[1]-x[1]*y[0];
const ctrs=[[.66,.64],[.66,.66],[.46,.46],[.31,.31],[.32,.37],[.5,.5],[1,.5]];
const transform=([x,y,r],v)=>add([x,y],turn(v,r));
const centre=(i,m)=>[...transform(m,ctrs[i]),m[2]];
const pivotMarks=[[16,18],[20,18],[12,18],[15,14],[15,14],[14,15],[31,13]];
function hinge(m,pt,r){
 const q=turn([m[0]-pt[0],m[1]-pt[1]],r);return [q[0]+pt[0],q[1]+pt[1],m[2]+r]
}
const owl=[[-2,0,-90],[2,0,180],[0,0,-135],[0,0,90],[1,0,0],[1,0,90],[-2,0,0]];
const hgap=.115;
const chord=[[-hgap,0,180],[-hgap,0,90],[hgap,0,-45],[2+hgap,1,90],[2+hgap,0,180],[1+hgap,0,0],[1+hgap,0,-90]];
const fish=[[-rt,0,-45],[rt,0,135],[rt*2+rt*cos(19*D),-rt*sin(19*D),161],
            [rt*2+cos(14*D),sin(14*D),104],[3*a,-a,45],[a,-a,-45],[a,a,-45]];
const lp=[[0,0,180],[0,0,90],[2,0,135],[0,0,0],[0,-1,-90],[0,-1,0],[0,2,-90]].map(m=>hinge(m,[0,0],45));
const bell=[[rt,a,45],[-rt,a,45],[0,a,90],[0,4*a,-135],[a,rt,135],[a,0,45],[a,0,135]];
const layouts=[owl,owl,chord,fish,lp,bell,bell];
const faceCut=[
 'M0 14Q-82 -4 -95 -108L-124 -114L-200 -179L-186 -109L-201 -123L-201 -36Q-201 2 -177 14Q-113 2 -65 24Z',
 'M0 14Q82 -4 95 -108L124 -114L200 -179L186 -109L201 -123L201 -36Q201 2 177 14Q113 2 65 24Z',
 'M-95 -108Q-82 -4 0 14Q82 -4 95 -108L52 -104V-126Q0 -135 -52 -126V-104Z',
 'M0 14L-65 24Q-26 51 -24 98L-6 107L15 98L15 68Z',
 'M106 12Q140 7 177 14L166 48L111 97L90 93L90 47Z',
 'M0 14L65 24Q84 15 106 12L90 47L90 93Q55 117 15 98L15 68Z',
 'M-177 14Q-113 2 -65 24Q-26 51 -24 98L-87 98L-162 64Z'
];
const harpCut=[
 'M-209 0C-151 -29 -157 -68 -92 -131Q-48 -173 -18 -167Q-4 -165 -7 -119L-14 0L-97 -8Z',
 'M-209 0L-97 -8L-14 0L-7 144Q-5 173 -31 168L-137 76Z',
 'M15 0Q51 -18 87 -77L130 -59Q97 -13 132 37L99 69L66 42Z',
 'M99 69L132 37L175 79L209 90Q224 160 193 167L162 139Z',
 'M130 -59Q97 -13 132 37L157 22L196 12L203 -68L164 -85Z',
 'M132 37L157 22L196 12L206 54L209 90L175 79Z',
 'M87 -77Q141 -157 183 -166Q223 -175 203 -68L164 -85L130 -59Z'
];
const swimmerCut=[
 'M-145 -2Q-110 -80 -42 -112L6 -132L6 41L-3 41L-3 124Q-92 94 -136 16L-120 7Z',
 'M6 -132Q57 -140 78 -98L133 -50L157 -16L153 10L100 49L74 52L71 90L-3 124L-3 41L6 41Z',
 'M277 1C292 -68 343 -140 433 -166L394 -101L444 -113Q431 -62 414 -39C368 -8 320 -20 277 1Z',
 'M277 1C316 17 370 10 406 47Q360 45 332 38Q372 62 363 105Q315 84 277 1Z',
 'M157 -16Q178 -35 210 -43L255 -24L277 1L215 23L153 10Z',
 'M78 -98C78 -128 125 -169 202 -169L169 -132L209 -145Q191 -101 137 -61L133 -50Z',
 'M71 90L74 52L100 49L153 10L215 23L277 1Q225 57 167 72L182 80L127 80Q95 94 71 90Z'
];
// Crescent-shaped pieces coiling around the spindle. The pressed record has
// no square sleeve. Groove and colour arrive in a second pass.
const shellCut=[
 'M-120 -72A140 140 0 0 1 99 -99Q73 -47 16 -30Q-32 -5 -120 -72Z',
 'M-120 -72Q-32 -5 16 -30Q-39 3 -60 63L-94 104A140 140 0 0 1 -120 -72Z',
 'M137 29A140 140 0 0 1 10 139C56 117 96 58 92 46Z',
 'M16 -30Q9 23 58 50L33 71L-60 63Q-39 3 16 -30Z',
 'M99 -99A140 140 0 0 1 137 29L102 5Q85 -17 83 -73Z',
 'M83 -73Q55 -42 16 -30Q9 23 58 50L92 46L137 29L102 5Q85 -17 83 -73Z',
 'M-94 104L-60 63L33 71L58 50L92 46C96 58 56 117 10 139A140 140 0 0 1 -94 104Z'
];
const sailCut=[
 'M122 45Q251 89 286 225C249 185 211 175 152 217Q123 172 57 188L0 228Q22 130 74 106Z',
 'M-122 45Q-251 89 -286 225C-249 185 -211 175 -152 217Q-123 172 -57 188L0 228Q-22 130 -74 106Z',
 'M-122 45Q-68 85 8 64L-6 143L0 228Q-22 130 -74 106Z',
 'M-54 204L0 228L54 204Q50 266 0 286Q-50 266 -54 204Z',
 'M0 228Q22 130 74 106L47 111L8 64L-6 143Z',
 'M8 64Q35 41 64 24L122 45L74 106L47 111Z',
 'M-122 45Q-43 10 0 9Q28 13 64 24Q35 41 8 64Q-68 85 -122 45Z'
];
const cutsByStamp=[null,faceCut,harpCut,swimmerCut,shellCut,sailCut];
// Paths are sampled by distance and registered in local paper coordinates.
// Fit the starting point once, preserving orientation and the full planar area.
const count=128;
function cutAt(k,i,previous){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','path');
 svg.setAttribute('d',cutsByStamp[k][i]);
 const length=svg.getTotalLength(),[x,y,r]=layouts[k][i];
 let pts=Array.from({length:count},(_,n)=>{
    const p=svg.getPointAtLength(n*length/count);
    return turn([p.x-x*100,p.y-y*100],-r)
 });
 if(pts.reduce((s,p,n)=>s+cross(p,pts[(n+1)%count]),0)<0)pts.reverse();
 if(previous){
  let score=Infinity,begin=0;
  for(let j=0;j<count;j++){
    let w=0;
    for(let n=0;n<count;n++){
     const [a,b]=previous[n],[c,d]=pts[(j+n)%count];w+=(a-c)**2+(b-d)**2
    }
    if(w<score){score=w;begin=j}
  }
  pts=pts.slice(begin).concat(pts.slice(0,begin))
 }
 return pts
}
const skins=ctrs.map((_,i)=>{
 let p;return [1,1,2,3,4,5].map(k=>p=cutAt(k,i,p))
});
function paperEdge({i,k,u}){
 const p=skins[i][k];
 if(!u)return p;
 const q=skins[i][k+1];
 const loop=p.map(([x,y],j)=>[mix(x,q[j][0],u),mix(y,q[j][1],u)]);
 // Snip tiny folded corners where two adjacent notches shrink past each other.
 const side=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
 for(let n=0;n<count;n++){
    for(let d=2;d<7;d++){
      const a=loop[n],b=loop[(n+1)%count],c=loop[(n+d)%count],e=loop[(n+d+1)%count];
      if(side(a,b,c)*side(a,b,e)<0 && side(c,e,a)*side(c,e,b)<0){
        for(let j=1;j<=d;j++)loop[(n+j)%count]=[mix(a[0],e[0],j/(d+1)),mix(a[1],e[1],j/(d+1))]
      }
    }
 }
 return loop
}
// Unbound pieces carry the owl plate before the first latch.
const table=[[-1.32,-1.84,-107],[1.34,-1.72,186],[-.12,.17,-101],
 [-1.74,.43,117],[1.68,.18,-14],[1.08,1.63,72],[-1.06,1.76,-11]];
// Each group releases on the intake and locks on that note's transient.
// Release and landing times are in seconds. The final pair of numbers
// sets the horizontal and vertical bend of each trajectory, in paper units.
const cues=[
 [[.84,1.194,-.32,-.08],[.93,1.257,.37,-.20],[.99,1.328,-.10,-.23],
  [.945,1.433,-.22,.04],[1.093,1.488,.32,.13],[1.151,1.55,-.075,.17],[1.01,1.39,-.13,.27]],
 [[2.044,2.42,-.53,.06],[2.058,2.448,-.41,.68],[2.148,2.52,-.10,-.58],
  [2.018,2.49,-.17,1.55],[2.078,2.511,.83,-.09],[2.082,2.50,.88,1.28],[1.991,2.435,.26,-2.13]],
 [[2.967,3.469,-.47,-.51],[3.028,3.531,.18,.89],[3.094,3.565,-.67,-1.49],
  [3.147,3.607,.4,.26],[3.151,3.579,.67,-.28],[3.084,3.478,.43,.35],[3.057,3.517,-.82,.48]],
 [[4.371,4.894,-.66,-.58],[4.401,4.966,-.11,.70],[4.446,5.086,.42,-.04],
  [4.496,5.123,-.52,.39],[4.54,5.164,.59,-.42],[4.583,5.016,-.13,.02],[4.524,5.102,-.32,1.02]],
 [[5.633,6.104,1.03,-.98],[5.692,6.152,-.69,-.31],[5.684,6.026,.02,.50],
  [5.731,6.174,-.32,1.26],[5.656,6.059,.93,.75],[5.673,6.016,.02,-.16],[5.597,5.948,-.79,.88]]
];
function breath(t){
 return pulse(t,7.32,.148)+pulse(t,8.53,.178)+pulse(t,9.63,.16)
}
function rise(t){
 return 25*smooth(7.32,7.72,t)+24*smooth(8.53,8.96,t)+13*smooth(9.63,9.966,t)
}
function place(i,k,t){
 if(!k){
   let [x,y,r]=table[i],v=t*2.15+i*3.93;
   const q=1-smooth(0.74,1.085,t);
   let u=smooth(0,.99,t),f=1.135-.135*u;
   return [x*f+.08*cos(v)*q,y*f+.10*sin(v)*q,r+(.67-u)*[29,-39,-51,-45,35,41,32][i]+7*q*sin(v)]
 }
 let m=layouts[k][i];
 if(k===3){
  const w=smooth(3.57,3.8,t)*(1-smooth(4.13,4.356,t)),s=sin(17*(t-3.59))*w;
  if(i===2||i===3)m=hinge(m,[2*rt,0],s*(i===2?9:12));
  if(i===5)m=hinge(m,[rt,0],-3.0*(w+s));
  if(i===6)m=hinge(m,[a,a],4.0*(w+s));
 }
 if(k===5){
   let d=smooth(6.83,7.61,t),b=breath(t);
   if(i==0||i==1){
     const sw=i===1?1:-1;
     const tip=[sw*-rt,a];
     m=hinge(m,tip,sw*((12.2+1.9*cos(t*5.5))*d+10*b+1.8*pulse(t,6.18,.095)));
   }
   if(i===3){
     const q=smooth(6.897,7.595,t);
     m=hinge(m,[0,10*a/3],180*q);
     m[1]+=q*.245+.38*sin(q*pi)+b*.055;
   }
 }
 return centre(i,m)
}
function pieceAt(i,t){
 let k=0;
 while(k<5&&t>=cues[k][i][1])k++;
 const A=place(i,k,t);
 if(k===5||t<=cues[k][i][0])return {i,k,u:0,x:A[0],y:A[1],r:A[2],lift:0};
 const [start,finish,cx,cy]=cues[k][i],B=place(i,k+1,t);
 const p=clamp((t-start)/(finish-start)),q=smooth(0,1,p);
 const bump=sin(pi*q);
 const delta=(B[2]-A[2]+900)%360-180;
 const angle=delta===-180&&[0,4,6].includes(i)?180:delta;
 return {i,k,u:smooth(.21,.91,p),x:mix(A[0],B[0],q)+cx*bump,y:mix(A[1],B[1],q)+cy*bump,r:A[2]+q*angle,
    lift:bump*(1+.33*sin(i*31.33+k*13.2))}
}
// All seven parts share an orthographic camera. Its zoom is applied once.
function camera(t){
 const beats=[smooth(.704,1.515,t),smooth(2.014,2.487,t),smooth(2.976,3.53,t),smooth(4.4,5.113,t),smooth(5.595,6.13,t),smooth(6.83,7.653,t)];
 function v(...vals){return beats.reduce((s,u,i)=>mix(s,vals[i+1],u),vals[0])}
 const live=beats[2]*(1-beats[3]);
 const immersion=beats[5];
 const x=v(360,360,360,216,360,360,360)+live*6*sin(13*t)+immersion*11*sin(3.2*t);
 const y=v(475,532,475,466,470,205,212)+live*6*cos(10*t)-rise(t)+immersion*(9*cos(t*4.68)+10*breath(t));
 const tilt=v(0,0,0,-3.5,0,-7,0)+live*2.45*sin(11*t)-immersion*3*sin(t*3.97);
 const scale=v(112+4*t,131,126,101,154,104,97)*(1-.14*pulse(t,2.255,.154)-.096*pulse(t,4.716,.204)-.145*pulse(t,5.9,.148)+.017*pulse(t,1.668,.092)+.015*pulse(t,2.525,.069)+.014*pulse(t,3.594,.074)+.012*pulse(t,5.247,.071)+.013*pulse(t,6.217,.083));
 return [x,y,tilt*D,scale/100]
}
