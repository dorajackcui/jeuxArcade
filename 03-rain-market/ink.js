// Little cut-paper passengers. Coordinates are relative to the middle of a portrait.
(() => {
  const B='#101010', W='#fff', tau=Math.PI*2;
  let c;
  const paths=new Map();
  function use(context){c=context;c.lineCap='round';c.lineJoin='round';}
  function paint(p,fill,weight=1.8,stroke=B){
    if(fill){c.fillStyle=fill;p?c.fill(p):c.fill()}
    if(weight){c.lineWidth=weight;c.strokeStyle=stroke;p?c.stroke(p):c.stroke()}
  }
  function p(d,f=null,w=1.8,s=B){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    paint(paths.get(d),f,w,s);
  }
  function o(x,y,r,h=r,f=B,w=0,s=B){
    c.beginPath();c.ellipse(x,y,r,h,0,0,tau);paint(null,f,w,s)
  }
  function line(x,y,u,v,w=1.8,s=B){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);paint(null,null,w,s)
  }
  function rect(x,y,w,h,f=W,r=0,b=1.65){
    c.beginPath();c.roundRect(x,y,w,h,r);paint(null,f,b)
  }
  function at(x,y,scale,angle,fn){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);fn();c.restore();
  }
  function eyes(x,y,d,blink=false,ink=B){
    for(const u of [x,x+d])o(u,y,blink?2.2:1.55,blink?.5:2.2,ink);
  }
  function leaf(){
    p('M-29 -12Q-9 -29 25 -29C21 -21 8 -7 -11 -9L-9 -13Q-20 -8 -29 -12Z',W,2);
    p('M-32 -9Q-5 -18 22 -28M-12 -19L-14 -15L-4 -13M1 -24L-2 -19L10 -18M14 -24L15 -22',null,1.45);
  }
  function draw(id,blink=false,t=0){
    if(id===0){
      p('M-13 11L-17 24Q-19 27 -14 28H-7L-8 23L-3 17L0 27Q1 31 13 28Q16 24 9 22L8 10Z',B);
      p('M-15 -1Q-17 5 -19 16Q-8 21 9 17L10 -1Z',W);
      p('M-1 5Q1 11 7 11M-14 4Q-18 8 -19 13M-3 6L-3 13',null,1.45);
      p('M-20 -5C-20 -28 15 -29 18 -9Q21 7 1 6C-13 6 -21 4 -20 -5Z',W,2);
      eyes(-3,-6,11,blink);
      p('M-17 -6q-6 -2 -4 4q1 3 5 2M18 9L22 -22',null,1.7);
      p('M8 6L16 8Q23 4 22 11Q21 15 16 13L9 14',W);
      at(2,-5,1,.1+Math.sin(t)*.08,leaf);
    }
    if(id===1){
      p('M-22 -7Q-30 -17 -25 -26L-10 -15M10 -19Q19 -20 22 -28Q28 -21 20 -10',B,5,W);
      p('M-22 -7Q-30 -17 -25 -26L-10 -15M10 -19Q19 -20 22 -28Q28 -21 20 -10',B,2);
      p('M-17 22C-31 22 -32 12 -27 -1C-27 -26 23 -31 25 -6C31 5 32 22 21 23L17 21Q8 26 -6 23Q-11 29 -18 26Z',W,2.4);
      p('M-22 7Q-21 22 -10 17M12 17Q21 17 22 6M-7 7l3 5l3-5l4 4l2-4M-12 -14l-3 3M-9 -14l-1 2',null,1.6);
      eyes(-10,-4,15,blink);p('M-25 -17l6 3M19 -17l3 -3',null,1,W);
    }
    if(id===2){
      p('M-12 -4Q-29 -27 -21 -31Q-14 -35 -8 -21L-4 0M2 -5C2 -23 10 -37 17 -30Q22 -24 9 -2',B,5,W);
      p('M-12 -4Q-29 -27 -21 -31Q-14 -35 -8 -21L-4 0M2 -5C2 -23 10 -37 17 -30Q22 -24 9 -2',B);
      p('M-21 -27l4 7 1 -4 5 8M13 -28L9 -19l5 -3 -5 9',null,1.4,W);
      p('M-21 2C-22 -15 18 -18 22 -1Q25 5 21 10L24 15L17 16L18 22L11 21Q9 29 3 24L-5 24Q-12 29 -15 22L-20 23L-19 17L-26 15L-21 10Z',W,2.2);
      eyes(-7,2,14,blink);p('M-3 7l3 1 2-2M-4 18Q-4 14 -10 14M3 18Q3 14 10 14',null,1.6);
    }
    if(id===3){
      p('M-4 15L-7 26L-13 27M8 15L10 25L4 27',null,2.3);
      p('M-20 -4Q-18 -26 0 -22Q14 -21 15 -6L32 -13L27 5Q20 20 0 19Q-22 19 -20 -4Z',W,2.1);
      p('M-18 -8L-31 -3L-18 1Z',B);
      p('M-2 0Q6 -11 31 -7L22 8Q8 8 -4 16Q-6 6 -17 5L-22 -9Q-12 -9 -2 0Z',W,1.65);
      p('M-2 0L-4 15M3 1L21 -4M3 5L15 1M-15 -4L-8 0M-14 0L-9 2',null,1.05);
      o(-10,-13,2,blink?.6:2);
    }
    if(id===4){
      p('M-12 8L-18 19Q-27 23 -20 27L-9 25L-2 12M3 9L4 22Q-3 23 1 28L14 27L13 9',B);
      p('M-22 16L-14 20M1 17L14 16',null,1.5,W);
      p('M-13 -16L-5 -26L9 -23L13 -13M15 -7L31 -19L28 -6L32 7L14 1',W,2);
      p('M-28 -5C-24 -24 9 -25 22 -5C11 16 -26 17 -28 -5Z',W,2);
      o(-16,-7,5,5,W,1.35);o(-17,-7,2.4,blink?.6:2.4);
      p('M-6 -14Q-1 -6 -5 1M1 0L10 6L8 -4ZM5 -12L7 -10M11 -8l2 2M22 -3L27 0M-28 -2L-22 -2',null,1.45);
    }
  }
  function passenger(id,x,y,s=1,a=0,blink=false,t=0){at(x,y,s,a,()=>draw(id,blink,t))}
  function portrait(canvas,id,paintFigure=passenger){
    use(canvas.getContext('2d'));c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,90,78);
    for(let i=0;i<10;i++)line(18+i*5.6,69+(i%3),23+i*5,66,1);
    paintFigure(id,45,38,1.05,[.03,-.06,.1,-.05,-.12][id]);
  }
  function car(canvas){
    use(canvas.getContext('2d'));c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,330,120);
    line(19,110,314,110,1.6);line(7,114,280,114,1);
    for(let i of [62,82,230,250])o(i,100,8);
    rect(24,24,272,78,W,12,2.6);rect(20,22,281,9,B,4,2);
    rect(28,74,265,22,B,5);line(28,83,292,83,2,W);
    p('M111 22L135 10L162 22M121 9L193 9M151 22L168 8L189 22',null,2.3);
    for(let i=0;i<5;i++){rect(36+51*i,35,45,35,B,4);passenger(i,58+51*i,56,.61);line(36+51*i,69,81+51*i,69,2)}
    for(let i=0;i<3;i++)line(302,63+i*7,326-i*6,63+i*7,1.4);
    o(24,83,6,6,W,2);o(295,83,5,5,W,2);
  }
  window.Ink={use,p,o,line,rect,at,eyes,leaf,passenger,portrait,car,B,W,tau};
})();
