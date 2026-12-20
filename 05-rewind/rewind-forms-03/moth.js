// Both spines are kite sticks. They divide the forewings from the hindwings.
function moth(){
  const dusk='#0c142b', honey='#ffbd47', clay='#da702b', light='#ffdf8a', shadow='#8c1821';
  center(360,395);ctx.rotate(.133);
  mothTail();mothWings(1);end()
}
function mothTail(){
  const shadow='#8c1821';
  // The turn of the spine runs out in a single wet ribbon, twisted twice.
  path('M-4 224Q-11 248 15 264L49 278Q22 253 4 229Z',shadow);
  path('M15 264C46 290 40 307 5 328Q73 300 49 278Z',red);
  path('M5 328C-8 333 -35 350 -36 365L-11 358Q-11 343 5 328Z',shadow);
  path('M-36 365Q-29 389 -1 380Q-16 372 -11 358Z',red);
  path('M-4 257L26 265 0 279Z',pink);path('M23 265L41 246 48 266Z',red);
  path('M-19 315L1 330 -25 335Z',pink);path('M-1 328L19 321 14 343Z',red);
 }
function mothWings(f=1){
  const dusk='#0c142b', honey='#ffbd47', clay='#da702b', light='#ffdf8a', shadow='#8c1821';
  local(0,-195,0,f);ctx.translate(0,195);
  // The two short feathery antennae turn outwards in opposite directions.
  for(const s of [-1,1]){
    ctx.save();ctx.scale(s,1);
    path('M3 -196Q9 -246 57 -266Q18 -239 9 -191Z',honey);
    path('M17 -232Q40 -274 72 -266Q53 -238 17 -232Z',honey);
    path('M24 -238L67 -264M43 -248L45 -261M50 -252L60 -250',dusk,2.1);
    ctx.restore();
  }
  end()
  // Kite paper, alternating the two print faces across each fold.
  path('M0 -232L205 -12 0 237 -205 -12Z',honey);
  for(const s of [-1,1]){
    ctx.save();ctx.scale(s,1);
    const amber=s===1?'#f5a333':honey;
    path('M0 -229L202 -12 0 235Z',amber);
    // Saw-toothed welt. The apex and the outer points carry the spars.
    path('M0 -213L193 -12 0 223 0 204 173 -13 0 -189Z',dusk);
    path('M0 -200L184 -13 0 212',light,3.5);
    // The leading and trailing edges taper to the lower end of the diamond.
    path('M0 -12L175 -12 0 211Z',dusk);
    path('M5 192Q46 144 51 111Q82 117 94 70Q121 73 127 35Q154 32 176 -12L186 -12 5 211Z',clay);
    path('M10 175Q40 148 49 95Q81 103 91 58Q117 65 124 21Q149 24 173 -12L181 -12Q154 35 128 31Q122 75 94 69Q83 113 53 107Q39 158 10 191Z',light);
    // A small vermilion moon sits inside each hindwing.
    path('M19 -2Q79 23 65 63Q57 95 25 119Q40 80 29 54Z',amber);
    path('M27 9Q75 36 57 69L38 98Q53 53 27 9Z',red);
    path('M12 18Q31 66 15 132Q25 60 12 18Z',honey);
    star(47,53,8.6,milk,1.65);
    star(91,20,5.2,honey,1.45);
    // The dark velvet field of each eye is cut from the wing itself.
    path('M4 -167Q17 -126 56 -115Q98 -109 115 -75Q131 -46 168 -16L74 -14Q23 -19 18 -75Z',dusk);
    oval(76,-64,46,47,dusk,-.17);
    oval(76,-64,32.5,33.5,light,-.17);
    oval(85,-70,27,28,dusk,.04);
    star(87,-65,13,milk,1.23);
    dot(104,-82,2.2,honey);
    // Tip feathers and scale flecks follow the diamond border.
    path('M27 -141L55 -123 37 -127ZM120 -68L146 -39 129 -48Z',red);
    path('M27 -29L43 -19 23 -23Z',clay);
    path('M43 -30Q57 -20 93 -25L119 -18H58Z',honey);
    path('M8 -12L193 -12',dusk,3.5);
    path('M9 -10L178 -10',light,2.6);
    path('M23 -6L139 -6L72 1Z',clay);
    path('M178 -12L198 -21 206 -12 198 -2Z',red);
    ctx.restore();
  }
  // Body and the central spar are the same elongated form.
  path('M0 -230L21 -177 13 -118 28 -55 16 4 5 112 2 224H-2L-5 112 -16 4 -28 -55 -13 -118 -21 -177Z',dusk);
  path('M0 -207L16 -180 0 -139 -15 -178Z',red);
  path('M0 -172L12 -154 0 -106 -11 -152Z',light);
  path('M0 -135L21 -60 0 3 -20 -60Z',red);
  path('M0 -117L3 -66 11 -52 1 -38 0 -11 -5 -42 -12 -54 -4 -67Z',honey);
  star(0,-56,9,milk,1.88);
  for(let i=0;i<5;i++){
    const r=12-1.53*i,y=3+18*i;
    poly([[-r,y],[0,y+8],[r,y],[0,y+15]],i%2?clay:honey);
  }
  path('M0 90L3 158 0 215 -3 159Z',light);
  path('M0 205L10 226 0 241 -10 226Z',red);
}
