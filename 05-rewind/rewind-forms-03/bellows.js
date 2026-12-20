// The two triangles of the body share the corner of every bellows fold.
function ribs(left,right,pairs,h){
 const lit=['#70d0af','#1aa396','#0b7578','#025066'], dark=['#168777','#0b565b','#0b393e','#07232a'];
 const at=(i)=>{
   const u=i/pairs,top=h(u),off=(u-.5)*14;
   return [left+(right-left)*u,top,off];
 };
 for(let i=0;i<pairs;i++){
    const [x,y,v]=at(i), [xx,yy,vv]=at(i+1);
    const A=[x+v,-y], C=[x-5,-2], B=[x-v,y*.94];
    const D=[xx+vv,-yy], F=[xx-5,-2], E=[xx-vv,yy*.94];
    const P=[mix(A[0],D[0],.59),-(y+yy)*.5+22], R=[mix(x,xx,.64)+5,1], Q=[mix(B[0],E[0],.57),(y+yy)*.47-18];
    poly([A,D,E,B],dark[2]);
    poly([A,P,R,C],lit[1]);poly([P,D,F,R],dark[1]);
    poly([R,Q,B,C],lit[2]);poly([R,F,E,Q],dark[2]);
    poly([A,P,D],lit[0]);poly([Q,E,B],'#0c454b');
    poly([A,[A[0]+2,A[1]+3],[C[0]+5,-2],C],'#a4e7bb');
    poly([B,[B[0]+3,B[1]-2],[C[0]+5,-2],C],seafoam);
    poly([D,R,[F[0]-3,-2]],'#064750');
    poly([C,[C[0]+6,-6],R,[C[0]+6,3]],cream);
 }
}
function manual(h,w){
  rect(-4,-6,w+10,h+12,'#07242e',5);
  for(let i=0;i<10;i++){
    let y=i*h/10;
    rect(0,y,w,h/10-1.4,'#edac59',1.4);
    rect(0,y,w-4,h/10-2,milk,1.3);
  }
  for(let j of [1,2,4,5,6,8,9]){
    rect(-2,h*j/10-4.1,w*.73,8.2,'#10192a',1.5);
  }
}
function bellows(){
 local(353,462,-.092,1.035);
 const nearBlack='#091e28';
 // Dorsal and ventral folds.
 poly([[-113,-63],[44,-187],[30,-65]],'#097570');
 poly([[-113,-63],[44,-187],[-17,-65]],'#38b9a2');
 poly([[-88,-79],[44,-187],[26,-158]],'#ffe4a2');
 poly([[-90,74],[59,166],[23,66]],'#149386');
 poly([[-86,76],[59,166],[-10,81]],'#064350');
 // Two flukes made from folded red paper.
 for(let s of [-1,1]){
   local(127,1,0,s<0?1:.96,s);
   poly([[0,0],[132,7],[121,122]],'#a71523');
   path('M0 0L143 8Q112 45 128 128L42 54Z',red);
   path('M0 0L143 8L125 30Z','#ff6940');
   path('M0 0L128 128Q117 98 122 82Z','#cc1b18');
   path('M0 0L123 56L44 24Z','#ff9550');
   end()
 }
 // Folded right-hand end plate.
 poly([[58,-82],[149,0],[66,85],[31,16]],nearBlack);
 poly([[68,-92],[139,0],[79,87],[52,10]],'#00837b');
 poly([[84,-74],[146,0],[118,24]],'#82d8aa');
 for(let j=-1;j<2;j++)dot(102-Math.abs(j)*11,j*22,4.5,milk);
 ribs(-91,75,6,u=>80+54*(1-Math.abs(2*u-1)));
 // The square head carries the reed keys in place of gills.
 const shell=[[-255,-1],[-149,-109],[-42,-1],[-146,102]];
 poly(shell,'#f8bf58');
 path('M-255 -1L-149 -109L-72 -39L-119 21L-171 44Z','#ffe8a8');
 path('M-216 35L-125 12L-146 102Z','#e99a3d');
 path('M-255 -1L-233 -2L-226 0L-242 6Z',red);
 dot(-175,-10,31,'#de8a24');dot(-175,-12,28,nearBlack);
 dot(-182,-19,7,milk);
 local(-131,-89,-.03);
 manual(174,42);
 end();
 end();
}
