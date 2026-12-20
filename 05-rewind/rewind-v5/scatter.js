// Seven cutouts. Their corners are the projected tangram at 1.30 seconds.
// Each carries part of a later construction, cut off at the actual edge.
const loosePaper=[
  [[208,219],[521,241],[346,384]],
  [[583,324],[582,634],[432,478]],
  [[140,549],[314,677],[171,706]],
  [[419,491],[483,584],[328,554]],
  [[126,315],[209,360],[157,458]],
  [[222,497],[272,398],[366,453],[318,551]],
  [[333,624],[486,654],[548,747],[394,716]]
 ];
function scatter(piece,t){
 const plates=loosePaper;
 const cut=(n,c,fn)=>{
   if(n!==piece)return;
   const p=plates[n];
   poly(p.map(([x,y])=>[x+1,y+6]),'#0b1931');poly(p,c);
   ctx.save();clipPoly(p);fn();end()
 };
 // Wing cut obliquely by the top seam.
 cut(0,marigold,()=>{
   path('M230 228L484 246L346 364Z','#0b1829');
   path('M275 244L448 255L341 342Z',cream,2.7);
   path('M268 240Q349 307 460 241L417 212Z','#0c142b');
   path('M260 224L364 351L316 320Z','#da4320');
   moon(348,281,37,-.6);star(361,271,10.4,cream);
   star(402,273,5.4,marigold);
 });
 // Accordion and a pair of gold reeds.
 cut(1,'#13434a',()=>{
   local(518,478,.002,.99,1.13);
   ribs(-82,75,5,u=>33+u*120);
   end()
 });
 cut(2,poppy,()=>{
   path('M138 550Q192 672 171 711Q227 685 259 707Q207 655 138 550Z','#ff5a21');
   path('M139 549Q187 644 277 684Q249 629 144 553Z','#c41321');
   path('M144 556Q251 632 254 677Q241 630 140 574Z','#ff7f2f');
   path('M162 704Q218 669 264 692Q288 662 320 664','#ffc663',4);
   star(190,637,7,milk);
 });
 local(-3,7);
 cut(3,'#75d9c0',()=>{
   path('M329 542Q410 478 496 533L475 587L343 601Z','#136b76');
   path('M328 552Q402 473 485 550L494 592L361 611Z','#29b39e');
   path('M332 560Q426 478 482 571',cream,3);
   path('M417 495L420 577L444 564Z','#97ebc1');
   dot(414,530,6,cream);dot(437,534,4,milk);dot(457,542,3,milk);
 });
 end();
 cut(4,milk,()=>{
    local(135,310,-.176,1.25,1);manual(153,40);end()
 });
 local(-26,-16);
 cut(6,'#0b3d45',()=>{
    local(330,624,.194);
    for(let j=1;j<7;j++){
      let x=16+20*j;
      path('M'+x+' 0l56 79',cream,2.8);
      dot(x+6,8,4,marigold);
    }
    rect(-20,0,202,11,marigold);rect(-8,57,260,30,'#b54119');rect(-7,58,260,12,'#ffae34');
    end()
 });
 end();
 if(piece===5){
   const drift=t-1.30;
   const left=1-smooth(1.91,2.35,t);
   if(left>.01){
     local(294,474,.28+.086*sin(3.3*drift));
     ribbon(u=>[6+15*sin(7*u-.75-3.37*drift),22+111*u],left,9.5,6.55,.15-3*drift);end()
   }
 }
 cut(5,petrol,()=>{
   path('M215 505L315 436L313 565Z','#139883');
   spool(294,474,52,-.27-1.07*(t-1.30)-3.6*smooth(1.79,2.37,t));
 });
}
