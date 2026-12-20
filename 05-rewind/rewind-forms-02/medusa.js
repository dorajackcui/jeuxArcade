// The glass bell has the same seams and five rim points as the flower.
// The hook turns inward. A single length of tape feeds from the bobbin.
function glassBell(step){
 const redGone=step!==0;
 path('M-236 46Q-161 -189 0 -188Q165 -181 235 46Q200 19 161 73Q114 58 45 91L7 105L-32 93Q-85 65 -153 74Q-194 37 -236 46Z','#05525a');
 path('M-235 48Q-205 -59 -127 -119Q-50 -189 0 -188Q9 -186 82 -143C159 -132 230 -10 235 47 Q181 -18 124 75Q42 6 0 92Q-56 8 -128 74Q-199 -12 -235 48Z','#033b4d');
 if(!redGone){
   path('M-230 39Q-181 32 -147 70Q-57 38 0 99Q39 49 153 68Q191 25 219 45Q152 -9 0 54Q-172 -10 -230 39Z','#9d1a29');
 }
}
function glassFront(step){
 for(let s of [-1,1]){
   local(0,0,0,s,1);
   const side='M0 -188C119 -185 205 -104 236 46Q179 10 129 74Q65 9 0 92Z';
   path(side,s<0?'#47cab3cc':'#17aea9bf');
   path('M0 -188C130 -170 224 -92 236 46Q176 9 129 74Q128 -134 0 -188Z',s<0?'#88debfda':'#087f84d4');
   path('M0 -188Q135 -146 128 74Q114 -118 0 -188Z','#e2f6b994');
   if(s<0){
     path('M1 -187Q149 -182 196 -32Q159 -69 154 -42Q126 -147 1 -187Z','#b6e5ae');
     path('M11 -180Q124 -109 94 -79L86 -96Q85 -128 11 -180Z','#a8efd2');
     oval(181,-60,5,11,cream,-.58);
   }
   path('M.5 91Q62 7 129 74Q179 10 236 46',step===0?'#ffae64':'#fff2b9',5.6);
   path('M0 88Q64 0 129 70Q174 7 236 43',step===0?'#ff6136':'#6ec19f',3);
   // Interference between the two sheets at the hem.
   path('M0 76Q67 -3 128 62Q99 24 74 26Q35 24 0 76Z',step===0?'#ff9357':'#9beac3');
   dot(129,74,4.8,cream);dot(236,46,4.7,cream);
   end()
 }
 path('M0 -188Q-18 -89 -5 40L0 89Q10 -150 0 -188Z','#beebac66');
 dot(0,91,5,cream);
 star(-123,-52,9,milk);star(-140,-38,4,cream);
 star(155,8,5.1,cream);
}
function strand(s,k,stage){
 const x0=[48,114,187][k],y0=[49,40,33][k],
       L=[[112,97,78],[225,196,146],[302,253,203]][stage][k]+s*[8,-7,13][k];
 const freq=(k===1?7:10)-s*.68, phi=1.13+k*1.7+s*1.66;
 let coords=u=>[s*(x0-(17+stage*6)*u+(13+stage*13)*sin(u*freq+phi)*sin(u*2.5)+s*stage*11*sin(u*6)),y0+L*u];
 let pathStr='';
 for(let j=0;j<=55;j++){
   let [x,y]=coords(j/55);
   pathStr+=(j?'L':'M')+x+' '+y;
 }
 path(pathStr,k===1?'#ffe39e':k===2?'#72dfc9':'#37aeab',k===1?2.7:5.4);
 if(k===1&&stage>0)for(let j=1;j<8;j++){
   const v=(j-.2)/9;
   const [x,y]=coords(v);
   dot(x,y,2.8+(j%3)*.78,'#ffe5a3');
 }
 const [x,y]=coords(1);
 if(stage!==2||k===1)pollen(x,y,8-1.8*stage,s*(.32+.61*k));
 else oval(x,y,3,6,cream,s*.32);
}
function tapeCascade(s,stage){
  // Upper loop, crossing at the heart tip. Both ends leave the dome
  // through the clear ink and follow the same motion as the threads.
  if(stage===1){
    local(0,0,0,s,1);
    path('M-7 3C-38 18 -54 79 -34 113C-37 46 -16 38 8 28Z','#a31327');
    path('M-34 109Q-48 144 4 191Q11 157 -34 109Z',red);
    path('M4 191Q2 218 -35 248Q4 233 4 191Z',claret);
    end();return;
  }
  local(0,8,0,1,.886);
  if(s<0){
    path('M3 14C-28 68 -120 98 -60 195Q-59 130 20 39Z','#a90d2c');
    path('M-65 185Q-58 211 35 291Q15 218 -65 185Z','#fb2611');
    path('M35 291Q31 339 2 378Q53 336 35 291Z','#99192a');
    path('M3 378Q-17 400 -7 411L12 408Z','#ff3823');
  }else{
    path('M-4 16C25 57 101 128 63 180Q48 119 -22 38Z','#ef2216');
    path('M63 180Q44 200 -34 310C92 221 67 188 63 180Z','#97132a');
    path('M-34 310Q-49 343 -73 363Q-15 342 -34 310Z','#ff3719');
  }
  end();
}
function cassetteHeart(step){
  // Both red folds feed from the round hub. One is seen through the bell.
  local(0,-17,0,step===2?1.14:.92,step===2?.975:.866);
  if(step===2){
    for(let s of [-1,1]){
      local(0,0,0,s,1);
      path('M0 -14Q41 -71 68 -48Q47 -103 0 -55L-18 -22Z','#95162a');
      path('M0 -52Q37 -104 67 -61Q91 -34 41 12Q58 -32 44 -42Q28 -53 7 -28Z',red);
      path('M0 -52Q42 -104 68 -59Q53 -74 30 -61L7 -28Z','#ff6931');
      path('M61 -65Q73 -23 29 -2L-20 49Q77 -3 74 -38Q74 -52 61 -65Z',s<0?'#cb1225':'#fc3715');
      end();
    }
    path('M-27 33Q-56 67 -61 130Q-24 77 25 31L57 -7L47 -9Z','#a414292f');
    path('M-74 -42Q-67 -21 -43 -7Q15 49 52 85Q12 26 -38 -16Z','#ff491e');
    path('M-48 10Q-23 33 43 112Q35 60 -4 35Z','#f82613b5');
    path('M52 7Q2 48 -43 107Q-2 22 30 0Z','#b11426bb');
  }
  if(step===1){
    path('M-2 -24C-56 -84 -59 0 -18 4C-35 -12 -46 -37 -2 -24Z',red);
    path('M2 -24C56 -84 59 0 18 4C35 -12 46 -37 2 -24Z',red);
    path('M-13 -15Q-55 30 -41 107Q-29 36 6 18Z','#b91a26c8');
    path('M13 -15Q55 30 41 107Q29 36 -6 18Z','#f92316cc');
  }
  dot(0,-12,30,'#a91426');dot(0,-12,25,red);dot(0,-12,20,'#ffc256');
  local(0,-12,.13);
  for(let k=0;k<6;k++){ctx.rotate(TAU/6);rect(-2.2,-19,4.4,6,'#85152a',1.5)}
  dot(0,0,11,'#911222');star(.25,0,11,milk,1.25);
  end();end();
}
function medusa(step){
 center(361,[441,411,381][step]);ctx.rotate(.054-.049*step);
 ctx.scale(1-.069*step,1+step*.029);
 glassBell(step);
 for(let s of [-1,1]){
   for(let k=0;k<3;k++)strand(s,k,step);
   if(step===2){
      local(0,0,0,s,1);
      path('M217 25C207 132 103 57 185 165S247 229 163 288',s===1?'#1c999b':'#5bc7b6',4.2);
      path('M89 44Q139 98 73 193Q20 272 97 323','#268890',4);
      end()
   }
 }
 if(step>0){
   for(let s of [-1,1])tapeCascade(s,step);
 }else{
   path('M0 -106L0 110C0 173 -80 165 -71 118Q-66 99 -46 106','#f6b846',19);
   path('M-3 -101L-3 113C-4 158 -65 165 -75 125',cream,6);
   dot(-46,106,10,cream)
 }
 glassFront(step);
 if(!step){
   // The last little fold of the calyx.
   calyx(-188,.62,.55);
   star(0,-27,13.5,milk)
 }else if(step===1){
   cassetteHeart(1);
 }else{
   cassetteHeart(2)
 }
 end()
}
