// Plate 06. A flared shell is the entire sounding horn, right down to the elbow.
function phonograph(){
 const lacquer='#a42022',vermilion='#ee361c', amber='#e87c28', gold='#ffbc44', bone='#ffebbb', soot='#0a1a28',rim='#ffcb69';
 center(360,454);ctx.scale(.94,.94);ctx.translate(-349,-413);
 // The elbow and the gramophone mount.
 const pipe='M492 553V513C492 479 558 483 558 426Q559 381 485 374';
 path(pipe,'#953d1c',38);
 path(pipe,gold,31);
 path('M485 529V512C485 474 550 484 550 425Q551 388 500 382',bone,6);
 path('M545 450Q532 472 512 480Q542 471 545 450Z',amber);
 rect(467,505,51,33,amber,4);
 rect(467,505,49,9,rim,2);
 rect(473,517,36,18,gold,1);
 // Small turned feet, lid, two lacquer panels, brass crank.
 for(let sx of [224,466]){
   path('M'+(sx-26)+' 650h52l-7 34h-38Z',lacquer);
   rect(sx-16,669,32,13,amber,3);
 }
 path('M168 566L208 512L485 512L521 568L506 659H182Z','#8d261e');
 path('M168 566L207 515H480L519 566Z','#e98c32');
 rect(178,566,333,93,'#721627',4);rect(185,571,318,79,vermilion,3);
 rect(202,579,285,62,soot,2);rect(206,582,277,56,cream,2);
 rect(216,587,257,46,'#702022',1);
 for(const s of [-1,1]){
   local(345,608,0,s,1);
   for(let i=0;i<5;i++){
     let x=34+i*18;
     path('M'+x+' -21l9 21 -9 22 19 -21Z','#d95a21');
   }
   path('M131 -22H102L126 1L103 21H132Z',marigold);
   end();
 }
 diamond(345,610,31,25,gold);diamond(345,610,23,20,vermilion);
 star(345,610,14,bone,1.21);
 rect(167,557,355,17,'#8d261e',3);rect(167,556,355,9,rim,3);
 rect(170,645,349,18,amber,3);rect(170,644,349,6,gold);
 rect(182,659,324,6,'#9e301d');
 path('M511 597L535 597L535 630L574 630',amber,12);
 path('M515 594H538V627H567',bone,4.4);
 rect(557,619,46,21,lacquer,9);rect(558,618,45,14,vermilion,8);rect(570,620,24,3.5,rim,1);
 // Lacquer record and spindle.
 oval(344,544,140,31,soot);oval(344,540,140,30,gold);
 oval(344,534,141,32,soot);
 for(const r of [123,113,81]){
   ctx.beginPath();ctx.ellipse(344,534,r,r*.213,0,0,TAU);ctx.strokeStyle='#395261';ctx.lineWidth=1.6;ctx.stroke()
 }
 path('M301 535L223 523Q235 518 241 518Z M378 540L450 554L433 556Z','#576d72');
 oval(344,534,43,11,vermilion);oval(344,534,30,8,gold);
 rect(340,518,8,18,amber,3);dot(344,520,4,bone);
 // The stylus reaches from the tube to the outer groove.
 path('M492 515L471 498L420 513L405 528',ochre,11);
 path('M492 512L470 495L421 509L405 524',milk,4);
 oval(407,527,14,10,amber,-.28);oval(406,524,11,8,gold,-.25);
 path('M404 529L402 540',milk,2.3);
 // Chambered horn. The back of the shell is a single spiral.
 local(0,2);
 path('M216 154C314 222 424 165 472 244Q502 278 492 324L528 385L478 394Q426 448 328 428L154 408Z',gold);
 path('M182 390Q327 379 395 397Q465 410 494 332L522 383L475 394Q431 453 314 426L147 411Z','#d55c25');
 path('M217 154C324 207 429 156 482 254Q409 190 381 262T207 355Z',bone);
 path('M203 162Q280 215 347 188L301 222L384 212L312 237L294 326L190 331Z','#ffdb92');
 path('M281 349Q329 438 454 391Q356 451 259 379Z','#fff0bf');
 // The orange partitions widen toward the mouth of the nautilus.
 const whorl='M304 349C286 247 339 177 401 194C506 202 538 346 448 404C401 438 314 416 298 352Z';
 path(whorl,bone);
 ctx.save();ctx.clip(new Path2D(whorl));
 for(const [i,a] of [-2.12,-1.72,-1.32,-.91,-.52,-.13,.29,.72,1.16,1.59,2.02,2.44].entries()){
   local(393,315,a);
   const color=i%3===0?'#df4920':i%3===1?'#f3782b':'#ee5621';
   path('M147 -36Q95 -26 58 7Q108 -19 148 13Z',color);
   if(i===1||i===4||i===8)path('M144 24Q109 10 74 5Q101 13 142 34Z',amber);
   end()
 }
 end();
 path('M295 349C315 428 459 437 473 323C484 246 394 214 351 265C307 314 355 375 394 360C432 347 422 306 397 304C379 302 371 313 376 326C371 299 407 306 404 326C401 347 360 345 358 310C355 250 445 254 449 317C451 396 350 416 295 349Z','#de4b1b');
 path('M333 297C349 217 450 243 461 299Q446 236 376 251Q347 257 333 297Z','#893222');
 path('M375 309Q389 284 412 306Q376 293 383 324Z',gold);
 path('M387 314Q405 308 399 327Q388 338 380 322Q389 328 387 314Z',lacquer);
 // A cuff on the narrow end.
 local(500,369,.27);rect(-10,-31,23,60,amber,4);
 rect(-9,-31,12,60,cream,4);rect(2,-29,8,58,gold,3);end();
 // The inner whorl is a deep mouth looking up and to the left.
 local(224,288,.47);
 const contour='M0 -158Q27 -164 52 -136Q90 -114 95 -77Q124 -46 106 0Q114 44 83 72Q73 116 31 128Q-5 157 -41 129Q-83 125 -92 85Q-117 58 -108 22Q-131 -20 -109 -52Q-116 -87 -82 -109Q-66 -146 -31 -141Q-18 -160 0 -158Z';
 path(contour,red);
 local(1,0,0,.931);path(contour,rim);end();
 local(4,1,0,.877,.885);path(contour,vermilion);
 ctx.save();ctx.clip(new Path2D(contour));
 path('M27 26Q-125 -28 -80 -164Q-134 -91 -158 -14L-75 146Q-68 109 27 26Z','#ff8b39');
 path('M18 32Q-2 -96 -70 -155L10 -168L59 -114Q11 -127 18 32Z','#ff6230');
 path('M22 43Q95 -6 100 -83Q80 -124 58 -125Q76 -88 22 43Z','#af1b21');
 path('M8 32Q112 11 105 -52L126 1Q86 47 8 32Z','#ce1c18');
 path('M15 36Q87 52 105 4L84 97Q78 47 15 36Z','#8b1423');
 path('M14 29Q-43 52 -45 146L68 121Z','#b51e1d');
 path('M-134 -69Q-80 28 20 35Q-73 17 -101 54L-125 30Z','#ff5f1c');
 path('M-107 113Q-56 26 24 31Q-35 37 -60 106Z','#ffb344');end();
 oval(19,28,43,56,'#80122a',.35);
 oval(22,31,29,40,'#310d23',.35);
 star(22,29,11,bone,1.6);
 end();end();end();end();
}
