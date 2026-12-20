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
const table=[[-1.18,-1.84,-107],[1.24,-1.72,186],[-.12,.17,-101],
 [-1.74,.43,117],[1.68,.18,-14],[1.08,1.63,72],[-1.06,1.76,-11]];
// Each group releases on the intake and locks on that note's transient.
const cues=[
 // in, out, extra quadratic-bezier control offsets in design units
 [[1.91,2.19,-0.38,-0.02],[1.97,2.246,0.45,-0.19],[2,2.298,-0.16,-0.36],[1.985,2.406,-0.26,0.08],[2.12,2.46,0.36,0.17],[2.19,2.52,-0.07,0.19],[2.04,2.428,-0.13,0.29]],
 [[2.76,3.084,-0.63,0.05],[2.78,3.09,-0.56,0.7],[2.86,3.165,-0.11,-0.56],[2.738,3.133,-0.13,1.84],[2.77,3.157,0.91,-0.13],[2.785,3.146,0.93,1.64],[2.71,3.133,0.37,-2.99]],
 [[3.325,3.58,-0.39,-0.59],[3.318,3.614,0.23,1.14],[3.336,3.583,-0.83,-1.58],[3.34,3.635,0.4,0.33],[3.35,3.6,0.74,-0.22],[3.31,3.552,0.45,0.39],[3.316,3.55,-0.95,0.57]],
 [[4.522,5.04,-0.74,-0.68],[4.615,5.097,-0.11,0.72],[4.56,5.204,0.51,-0.05],[4.661,5.248,-0.57,0.38],[4.674,5.29,0.63,-0.45],[4.735,5.138,-0.12,0.02],[4.647,5.194,-0.3,1.12]],
 [[5.548,5.885,1.25,-1.16],[5.59,5.95,-0.82,-0.37],[5.606,5.834,0.07,0.58],[5.61,5.915,-0.33,1.39],[5.571,5.804,1.13,0.91],[5.576,5.774,0.03,-0.18],[5.45,5.74,-0.83,1]]
 ];
function breath(t){
 return pulse(t,7.32,.148)+pulse(t,8.53,.178)+pulse(t,9.63,.16)
}
function rise(t){
 return 25*smooth(7.32,7.72,t)+24*smooth(8.53,8.96,t)+13*smooth(9.63,9.966,t)
}
function place(i,k,t){
 if(!k){
   let [x,y,r]=table[i],v=t*2.4+i*3.93;
   const q=1-smooth(1.65,2.04,t);
   let u=smooth(0,1.73,t),f=1.23-.23*u;
   return [x*f+.08*cos(v)*q,y*f+.10*sin(v)*q,r+(.76-u)*[45,-61,-86,-78,59,68,46][i]+7*q*sin(v)]
 }
 let m=layouts[k][i];
 if(k===3){
  const w=smooth(3.57,3.8,t)*(1-smooth(4.28,4.545,t)),s=sin(17*(t-3.59))*w;
  if(i===2||i===3)m=hinge(m,[2*rt,0],s*(i===2?9:12));
  if(i===5)m=hinge(m,[rt,0],-3.0*(w+s));
  if(i===6)m=hinge(m,[a,a],4.0*(w+s));
 }
 if(k===5){
   let d=smooth(6.28,6.95,t),b=breath(t);
   if(i==0||i==1){
     const sw=i===1?1:-1;
     const tip=[sw*-rt,a];
     m=hinge(m,tip,sw*((12.2+1.9*cos(t*5.5))*d+10*b+1.8*pulse(t,5.99,.061)));
   }
   if(i===3){
     const q=smooth(6.37,6.93,t);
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
 const beats=[smooth(1.68,2.49,t),smooth(2.725,3.123,t),smooth(3.29,3.602,t),smooth(4.55,5.205,t),smooth(5.535,5.927,t),smooth(6.28,7.135,t)];
 function v(...vals){return beats.reduce((s,u,i)=>mix(s,vals[i+1],u),vals[0])}
 const live=beats[2]*(1-beats[3]);
 const immersion=beats[5];
 const x=v(360,360,360,216,360,360,360)+live*6*sin(13*t)+immersion*11*sin(3.2*t);
 const y=v(475,532,475,466,470,205,212)+live*6*cos(10*t)-rise(t)+immersion*(9*cos(t*4.68)+10*breath(t));
 const tilt=v(0,0,0,-3.5,0,-7,0)+live*2.45*sin(11*t)-immersion*3*sin(t*3.97);
 const scale=v(109+5*t,131,126,101,154,104,97)*(1-.156*pulse(t,2.925,.136)-.103*pulse(t,4.88,.19)-.166*pulse(t,5.77,.104)+.029*pulse(t,2.542,.054)+.019*pulse(t,3.626,.06)+.026*pulse(t,5.305,.035)+.025*pulse(t,5.976,.062));
 return [x,y,tilt*D,scale/100]
}
