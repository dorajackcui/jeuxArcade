'use strict';

// An eye-level lighting study, separate from the overhead street camera.
// The same courier, camera shader and ink passes are used for both.
function cover(renderer) {
  document.body.classList.add('cover');
  canvas.setAttribute('aria-label','草丛里的猫邮差和信箱上的蓝鸟');
  uniforms.coverView.value=1;
  const backdrop=group(background);
  shape(backdrop,new T.PlaneGeometry(14,6),0xffffff,0,1,-7,0,13);
  shape(backdrop,new T.PlaneGeometry(14,5),0xffffff,0,1,-5,0,14);
  bake(backdrop);
  const kitty=makeCourier();
  kitty.root.position.set(-.378,0,0);
  kitty.root.rotation.y=.291;
  uniforms.courier.value=kitty.root.position;
  // A second, larger mailbox in the field, turned toward the courier.
  const stand=group(background,.772,0,-.29);
  stand.rotation.set(.015,-.223,-.038);
  box(stand,0x64473b,0,.384,0,.192,1.176,.142,.016,.956,5);
  box(stand,0x354938,0,.873,0,.816,.131,.498,.027,.99);
  box(stand,0xc5462c,0,1.135,0,.757,.543,.461,.106,1);
  box(stand,0xde6437,0,1.386,0,.881,.097,.553,.043,1);
  box(stand,0x452129,0,1.254,.215,.537,.073,.056,.013,.94);
  box(stand,0xf68f51,0,1.304,.274,.599,.048,.157,.009,.974);
  envelope(stand,0,1.055,.241,.338);
  for(const s of [-1,1]) {
    ball(stand,0xd39a4a,s*.284,1.02,.233,.023,.023,.012,.43);
    for(let i=0;i<2;i++) box(stand,linen,s*(.23-.027*i),1.103-i*.052,.235,.09-.022*i,.029,.017,.004,.16);
  }
  bake(stand);
  bakeSun(renderer);
  const perch=group(scene,.858,1.437,-.2);
  perch.rotation.y=-.18;
  const birdMount=group(perch,-2,-1.68,-1.46);
  const bird=bluebird(birdMount);
  coverGrass();
  function resize() {
    const aspect=canvas.clientWidth/canvas.clientHeight;
    const height=max(2.05,2.765/aspect);
    camera.top=height*.5;
    camera.bottom=-camera.top;
    camera.right=camera.top*aspect;
    camera.left=-camera.right;
    camera.updateProjectionMatrix();
    camera.position.set(0,1.161,8);
    camera.lookAt(0,1.161,0);
    const h=Math.round(min(730,240*height/2.05,1100/aspect));
    resizePrint(renderer,Math.round(aspect*h),h);
    uniforms.scale.value=h/height/44;
  }
  addEventListener('resize',resize);
  resize();
  function frame(now) {
    const t=now*.001;
    uniforms.clock.value=t;
    kitty.pose(t,.016,false,0,.039);
    bird(t,.016,5,false);
    draw(renderer);
    canvas.dataset.ready='yes';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function coverGrass() {
  // Three strips per blade: a lit edge, a dark fold, and a midtone.
  // Vary the depth to let blades cross each other and the courier.
  const xyz=[],rgbas=[];
  function triangle(a,b,c,color){
    xyz.push(...a,...b,...c);
    const v=rgb(color);
    for(let j=0;j<3;j++) rgbas.push(...v,0);
  }
  function blade(x,z,h,lean,curve,width){
    const deep=pick([0x315725,0x436827,0x54712f,0x35561d]);
    const folds=[deep,pick([0xb4bc5e,0xffee9f,0xede78b]),0x869939];
    function point(t,w) {
      const tip=x+h*(lean*t+curve*t*t);
      return [tip+w*width*(1-t*t),h*t,z+.097*sin(PI*t)];
    }
    const span=[-.52,-.08,.3,.52];
    for(let i=0;i<7;i++) {
      const t=i/7, u=(i+1)/7;
      for(let j=0;j<3;j++){
        const a=span[j],b=span[j+1];
        triangle(point(t,a),point(t,b),point(u,a),folds[j]);
        triangle(point(t,b),point(u,b),point(u,a),folds[j]);
      }
    }
  }
  for(let i=0;i<409;i++) {
    const x=random(-3.8,3.8), back=i<211;
    const h=back?random(.62,1.081):random(.27,.94)+.199*sin(6.256*x);
    blade(x,back?random(-2.2,-.92):random(.84,1.47),h,random(-.16,.158),
          random(-.578,.663),back?random(.026,.052):random(.046,.098));
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('kind',new T.Float32BufferAttribute(new Float32Array(xyz.length/3).fill(15),1));
  g.setAttribute('pigment',new T.Float32BufferAttribute(rgbas,4));
  g.computeVertexNormals();
  scene.add(new T.Mesh(g,paint));
}
