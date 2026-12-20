// The passenger island. The fin is a dark headland. A rotating beam and
// three rising star bubbles are timed to the old underwater accents.
function rise(t){return smooth(3.49,3.699,t)*(1-smooth(4.395,4.555,t))}
function lightHouse(t,spine){
    const life=rise(t);
    if(life<.01)return;
    const a=project(spine,...pieces[2][0]),b=project(spine,...pieces[2][1]);
    const x=mix(a[0],b[0],.68),y=mix(a[1],b[1],.68);
    local(x,y,.025+.048*sin(12.8*t),life);
    // The sweep goes over the bow and the clouds, well above the eye.
    local(0,-88,.20*sin((t-3.76)*5.92)-.04);
    const glow=ctx.createLinearGradient(-274,0,0,0);
    glow.addColorStop(0,'#ffcf5708');glow.addColorStop(.66,'#ffd55968');glow.addColorStop(1,'#ffdc87ba');
    poly([[1,-5],[-263,-43],[-286,32],[0,4]],glow);end();
    // A little island grows out of the dorsal triangle.
    path('M-109 68 L-89 35 L-70 32 L-60 12 L-23 8 L-7 -10 L12 -25 L39 -26 L68 -33 L64 3 L51 26 L-36 65Z','#17554e');
    path('M-102 60L-72 24L-31 15L-8 -8L36 -30L67 -33L29 -7L15 15L-39 41Z','#50ac82');
    for(const [x,y,h] of [[-87,42,48],[-70,27,39],[39,-18,60],[55,-23,42]]){
      local(x,y,0,h/53);
      rect(-2,-28,4,32,ochre);
      path('M0 -59Q-23 -13 -10 -9Q0 -1 11 -9Q15 -24 0 -59Z','#092f37');
      path('M0 -55Q-20 -14 -8 -10L-2 -8Z','#228168');end();
    }
    path('M-54 21L-54 -6L-32 -17L-17 -3L-17 16Z',cream);
    path('M-61 -2L-38 -25L-11 -5L-21 -3L-37 -12Z',red);
    rect(-45,-1,9,15,navy,1.5);rect(-31,-1,6,8,ochre);
    path('M-23 11L-13 -69H13L23 4L7 11Z',cream);
    path('M4 -69H13L23 4L7 11Z','#e6a45a');
    for(let j=0;j<2;j++){
      let u=14+3.8*j,b=-59+27*j;
      poly([[-u,b+8],[u,b-6],[u+1.8,b+7],[-u-1.7,b+21]],red);
    }
    path('M-6 9L-6 -3Q0 -13 6 -3L6 9Z',navy);
    rect(-22,-72,44,7,navy,1);rect(-16,-102,32,31,'#122634',1);
    rect(-13,-100,26,26,ochre,2);rect(-8,-100,15,26,marigold);
    path('M-23 -101L0 -123L22 -101Z',red);path('M0 -123L22 -101L11 -101Z',claret);
    path('M0 -122V-146',cream,2);
    local(0,-145,.108*sin(16*t),.97+.066*cos(t*15));
    path('M0 0Q11 -3 17 1T38 0L27 8L36 15Q21 17 13 13L0 14Z',red);end();
    dot(0,-147,3.2,cream);
    star(0,-87,10+2.7*sin(11*t)+6*pulse(t,4.18,.085),milk,1.22);
    end()
}
function finTail(n,t,m){
    const z=rise(t);if(z<.01)return;
    const P=pieces[n].map(v=>project(m,...v)),a=P[2],b=P[n===3?0:1],inner=P[n===3?1:0],d=n===3?-1:1;
    // The two pennants travel with the tips of the old two tail triangles.
    let u=14.2*(t-3.66)+(d<0?.3:-.3);
    const x=Math.min(666,a[0]+(59+17*sin(u)) *z),y=a[1]+d*(d>0?18+12*cos(u):33+17*cos(u))*z;
    const x2=Math.min(668,b[0]+(36+11*sin(u-.89))*z),y2=b[1]+d*(9+14*cos(u))*z;
    const cx=mix(x,x2,.48)-24*z,cy=mix(y,y2,.57);
    const f=(k)=>k.join(' ');
    const p='M'+f(a)+' Q'+(x-36*z)+' '+(a[1]+d*7*z)+' '+x+' '+y+
       ' C'+(x-11*z)+' '+(y-d*24*z)+' '+cx+' '+(cy+d*16*z)+' '+cx+' '+cy+' Q'+cx+' '+(cy-d*32*z)+' '+x2+' '+y2+' Q'+(b[0]+15*z)+' '+(b[1]+6*d*z)+' '+f(b)+'L'+f(inner)+'Z';
    layer(z);path(p,d<0?red:'#df2519');
    path('M'+f(a)+' Q'+(x-41*z)+' '+(a[1]+d*6*z)+' '+x+' '+y+' Q'+(x-41)+' '+(y-d*19*z)+' '+f(inner)+'Z',d<0?'#ff8351':'#a41528');
    end()
}
function swimmer(n,p,t){
   const alive=rise(t);
   if(n===2){
     ctx.save();clipPoly(p);poly(p,'#073d46');poly([p[0],p[1],[5,20]],'#248377');
     for(let j=0;j<4;j++)path('M-24 '+(-46+16*j)+'l41 28','#55a88c',1.7);
     end();
   }else if(n===6){
     ctx.save();clipPoly(p);poly(p,'#13696a');poly([p[0],p[1],[45,-9],[-43,11]],'#123549');
     for(let i=0;i<5;i++)path('M'+(-44+i*17)+' -8 l21 26','#74c9a7',2.6);
     star(41,10,6.4,cream);end();
   }else if(n<2){
     poly(p,n===0?'#fbb656':'#2aada3');
     ctx.save();clipPoly(p);ctx.rotate(n===0?pi:pi/2);
     if(n===0){
        path('M-122 8L-70 -39L-23 -14L12 -53L54 -17L77 -18L122 27L115 56H-116Z','#ffdd86');
        path('M-116 30Q-92 -8 -60 5 Q-26 -21 4 2 Q33 21 53 6 Q73 -13 102 9 L124 36H-111Z','#1f9981');
        path('M-101 29Q-44 4 -25 21Q-5 36 14 16Q40 0 63 18L89 22L111 33V67H-111Z','#126363');
        waveBand(-106,30,212,4,5*t,'#b4e6b5',2.62);
        star(-40,-17,4.6,cream);star(7,-32,6,cream);
     }else{
        path('M-114 -39H114L79 -10Q55 -19 27 -1L-10 8Q-36 -12 -78 1Z','#087f81');
        path('M-76 -2 Q-31 18 8 1 Q53 -24 80 -12L21 64L-16 83L-75 32Z','#65c9ae');
        path('M-36 41L46 16L20 61L-7 79Z',cream);
        for(let j=0;j<4;j++)waveBand(-100,-24+j*17,207,4.2,4.3*t+.58*j,j%2?cream:'#45afa3',j%2?1.75:2.34);
        star(49,-17,7,cream);
     }
     end()
   }else if(n===3||n===4){
     const root=p[n===3?1:0],out=p[n===3?0:1],tip=p[2];
     poly(p,n===3?red:'#d71f14');
     poly([root,out,[2,9]],claret);
     for(let i=1;i<=3;i++){
        let u=i*.23,v=[mix(out[0],tip[0],u),mix(out[1],tip[1],u)];
        path('M'+mix(root[0],v[0],.31)+' '+mix(root[1],v[1],.31)+' L'+mix(root[0],v[0],.91)+' '+mix(root[1],v[1],.91),i===2?cream:'#ff8c52',1.56)
     }
   }else{
     // The spool becomes a glass porthole framing a waxing moon.
     poly(p,cream);
     poly([p[0],p[3],p[2],[4,25]],'#eca54f');
     path('M-54 0L-38 3L-32 0L-37 6L-46 8Z','#ba421d');
     path('M0 -54L54 0L0 54Q57 -4 0 -54Z','#e7903d');
     path('M27 -12Q36 -1 28 14 M34 -9Q41 -1 35 9',ochre,1.9);
     const open=1-.8*pulse(t,3.93,.046);
     local(-5,-5,-.09,1,open);
     dot(0,0,26,red);dot(-1,-1,21,navy);
     moon(-2,-1,14,-.59+t*.092);
     star(6,-5,5.5+1.51*cos(7*t),milk);dot(9.5,5,1.35,cream);
     end();
     for(let k=0;k<3;k++)oval(-16+6*k,24+1.4*Math.sin(k*2),1.58,2.99,pink,.45);
   }
}
function fishLife(t,root) {
    const a=rise(t);if(a<.01)return;
    onPlane(root,plane);
    // Three luminous bubbles leave the same point on the same sounds.
    for(let [j,birth] of [3.848,4.036,4.16].entries()){
       let age=t-birth;
       if(age<=0||age>.62)continue;
       const z=age/.62,scale=smooth(0,.085,age)*(1-smooth(.43,.612,age));
       const r=[11,7.2,4.5][j]*scale;
       const x=-145-51*age-12*sin(age*7+j*1.22),y=-7-197*age;
       arc(x,y,r,.08,TAU-.45,'#f7ddb0',1.21*scale);
       dot(x-r*.54,y-r*.59,r*.15,milk);star(x,y,r*.46,milk,1.33);
       if(z>.53)star(x+r*1.04,y-r,2.7*sin(pi*z),cream)
    }
    local(5,2,-.07+.12*sin(12.8*t),smooth(3.55,3.75,t)*(1-smooth(4.36,4.56,t)));
    path('M-39 -1Q-7 -7 9 -19L62 -29L31 0L44 -1Q21 41 -16 23Z','#0c5e60');
    path('M-39 -1Q-5 -13 18 -17L59 -29Q32 6 0 7L-23 9Z',marigold);
    path('M-39 -1 Q12 -29 42 -28 L58 -29 L10 -9L-37 3Z',cream);
    path('M-37 2L43 -5Q25 30 -13 21Z',ochre);
    path('M-26 4L31 0Q17 15 -14 15Z','#ffdc78');
    end();end();
}
