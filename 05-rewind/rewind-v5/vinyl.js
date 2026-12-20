// Viewed down the spindle. One winding from the label grows into
// a chambered shell; its gold lip terminates on the cut edge of the disc.
function vinyl(){
  center(360,451);record();end()
}
function record(angle=0,glint=1){
 const dark='#0b1425',ivory='#ffe9ad',fire='#fa5520', brass='#ffb441';
 dot(0,4,228,'#b1252a');dot(0,0,229,ivory);dot(0,0,224,dark);
 function polar(a,r){return [cos(a)*r,sin(a)*r]}
 function ray(a,b,col){
   const p=new Path2D();p.moveTo(0,0);p.arc(0,0,221,a,b);p.closePath();
   ctx.fillStyle=col;ctx.fill(p)
 }
 local(0,0,.09*sin(angle));
 for(let a of [-2.46,.68]){
   ray(a-.26,a+.13,'#273f52');ray(a+.05,a+.118,'#586877');ray(a+.185,a+.225,'#2d4458')
 }
 for(let j=0;j<22;j++){
   let r=78+6.63*j;
   arc(0,0,r,0,TAU,j%6===3?'#699497':j%2?'#203e53':'#374960',j%6===3?1.95:1.35);
   if(j%3===1) arc(0,0,r,-2.715,-2.40,'#91adac',1.65)
 }
 star(-144,-126,9*glint,milk);star(-155,-105,4*glint,milk);end();
 local(0,0,angle);
 const last=.49, first=-3.78;
 const P=(a,q)=>{
   const u=(a-first)/(last-first);
   const inner=70+17*u*u;
   return polar(a,inner+(11+123*Math.pow(u,1.55))*q)
 }
 function band(a,b,l,h,col){
   let pts=[];
   for(let j=0;j<=90;j++)pts.push(P(mix(a,b,j/90),h));
   for(let j=90;j>=0;j--)pts.push(P(mix(a,b,j/90),l));
   poly(pts,col);
 }
 band(first,last,-.04,1.005,ivory);
 for(let j=0;j<13;j++){
    const a=last-4.58*Math.pow((j+1)/13,1.17), b=last-4.58*Math.pow(j/13,1.17);
    let d=b-a, f=(t,v)=>P(Math.max(first,a+d*t),v);
    const p=new Path2D();
    p.moveTo(...f(0,.97));p.quadraticCurveTo(...f(-.52,.48),...f(.14,.025));
    p.quadraticCurveTo(...f(-.03,.54),...f(.93,.96));
    p.quadraticCurveTo(...f(.51,1.028),...f(0,.97));
    ctx.fillStyle=[red,fire,'#ff7b2a'][j%3];ctx.fill(p);
    if(j<9){
      const q=new Path2D();
      q.moveTo(...f(.085,.95));q.quadraticCurveTo(...f(-.17,.49),...f(.14,.025));
      ctx.strokeStyle='#ffb349';ctx.lineWidth=2.5;ctx.stroke(q);
    }
 }
 band(first,last,.964,1.014,ivory);
 band(first,last,.011,.045,'#ffa143');
 // The flared lip and the swept stripe meet along one arc.
 path('M182 -65Q230 20 204 93Q173 162 103 166Q43 164 12 117Q104 125 157 76Q205 31 182 -65Z',ivory);
 path('M204 0Q232 142 114 155Q67 159 31 126Q171 135 204 0Z',fire);
 path('M198 41Q174 162 39 129Q155 124 198 41Z',claret);
 path('M86 17Q82 80 39 111Q117 116 177 53Q108 72 86 17Z',fire);
 path('M73 64Q61 104 13 117Q91 127 139 95Q80 114 73 64Z',ivory);
 dot(0,0,78,red);dot(0,0,69,fire);dot(0,0,65,red);
 path('M-74 -24C-49 -94 59 -94 66 -9C72 66 -21 79 -32 21C-40 -26 22 -40 26 -2C27 12 14 23 3 18Q16 4 4 -2C-18 -9 -14 28 12 28C62 28 47 -56 -6 -59Q-50 -65 -74 -24Z',ivory);
 dot(0,0,12,brass);dot(0,0,7.5,dark);
 end()
}
