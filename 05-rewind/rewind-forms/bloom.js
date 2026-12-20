// Fuchsia. The four nearest petals share three low points with the ribs.
// The filament anchors are retained under the glass in the last three plates.
const coralInk='#ff4c22', leaf='#36ad80', leafDark='#076354', poppy='#ec2714', oxblood='#850f28';
function calyx(y,w,h,closed=false){
 local(0,y,0,w,h);
 path('M-7 1 Q-9 -45 2 -58 Q13 -67 16 -56 Q5 -32 7 3Z',leaf);
 path('M1 -57Q17 -70 16 -52L8 -46Z','#99d590');
 path('M-71 36Q-36 -2 -4 -6Q30 -6 69 36Q43 17 18 20L2 56L-17 17Q-41 18 -71 36Z',leafDark);
 path('M-71 36Q-41 5 -19 3L-3 -9L0 6L-16 16Q-35 13 -71 36Z',leaf);
 path('M-4 -4Q15 -9 47 19Q20 6 9 14L2 54L-12 11Z','#128767');
 path('M-4 -3Q10 1 7 13L2 49L-3 15Z','#82ca7b');
 end()
}
function crook(y,s){
 local(0,y,0,s,s);
 path('M0 -65L1 0C2 74 -94 77 -95 10','#b17333',24);
 path('M-1 -67L-2 -1C1 63 -91 73 -97 9','#ffbb41',21);
 path('M-6 -55L-4 1Q-9 45 -48 46Q-13 48 -2 21Q7 2 3 -54Z','#ffe497');
 path('M-87 10Q-77 44 -50 47Q-88 46 -87 10Z','#fee6a2');
 oval(-97,8,12.8,15,cream,-.15);
 end()
}
function pollen(x,y,r,a){
 oval(x,y,r*1.6,r*.77,'#de7826',a);
 oval(x-1,y-2,r*1.54,r*.69,'#ffca43',a);
 oval(x-3,y-4,r*.61,r*.32,milk,a);
}
function bloom(open){
 center(open?360:365,open?432:442);ctx.rotate(open?.112:-.128);
 const apex=open?-162:-224;
 const handle=open?210:208;
 path('M0 '+apex+'V'+(handle+5),ochre,15);
 path('M-2 '+apex+'V'+handle,cream,10.7);
 crook(handle,open?1:.94);
 if(open){
    // Back whorl in shadow.
    path('M-259 7Q-137 -155 -17 -144Q149 -154 262 5Q226 1 212 53Q168 32 119 66Q86 42 47 61L-2 47L-77 68Q-98 36 -144 59Q-192 30 -219 53Q-232 9 -259 7Z','#8f1230');
    path('M-229 -7Q-163 -38 -126 -15Q-64 -44 -7 -19Q77 -51 163 -6L225 8Q201 10 188 39Q100 11 77 46Q5 15 -58 44Q-135 10 -199 38Z','#541029');
    // Six anthers. All six thread through the sides of the bell later.
    for(let s of [-1,1]){
      local(0,0,0,s,1);
      for(let [xx,yy,bow,a] of [[144,90,201,-.52],[98,126,137,.79],[39,150,20,.51]]){
        if(s>0)yy-=13;
        path('M'+(.37*xx)+' -52 Q'+(.71*xx)+' 14 '+(.80*xx)+' 45 T'+xx+' '+yy, '#ee8628',4.1);
        path('M'+(.42*xx)+' -40 Q'+(.71*xx-3)+' 15 '+(.81*xx-1)+' 46 T'+(xx-2)+' '+(yy-2),cream,2.4);
        pollen(xx,yy,8.2,a);
      }
      end()
    }
    for(let side of [1,-1]){
      local(0,0,0,side,1);
      // Opening flower. The turned lip follows the scalloped hem.
      path('M0 -162C116 -149 193 -109 276 0Q245 6 232 32Q191 6 151 56L72 8Z',side<0?poppy:'#bd1428');
      path('M0 -162Q153 -155 276 0Q197 -53 164 8Q124 -100 0 -162Z',side<0?'#ff4d1d':'#ec2814');
      path('M60 -139Q145 -115 206 -45Q151 -96 60 -139Z',side<0?'#ff9933':'#ff5628');
      path('M0 -162C106 -144 152 -21 166 64Q124 28 82 38Q34 42 0 85Z',side<0?'#ff431c':'#f21e14');
      path('M0 -162Q94 -125 148 18Q123 -98 0 -162Z',side<0?'#ff8a3e':'#ff5725');
      path('M164 60Q142 25 110 16Q59 -1 0 78L0 88Q67 7 164 60Z',side<0?poppy:'#bf0f23');
      path('M0 -154Q112 -99 165 62Q126 -62 0 -154Z',oxblood);
      path('M0 -133Q42 -77 58 6Q41 -55 0 -108Z',side<0?'#ff7f35':'#ffc260');
      path('M32 -101Q81 -56 96 -10Q69 -63 32 -101Z',side<0?'#ffad48':'#ff6741');
      path('M0 86Q64 5 165 62Q72 15 0 90Z','#ffc259');
      path('M164 58Q201 -11 275 0Q215 -3 164 62Z','#ffbf4d');
      for(let [x,y] of [[165,61],[274,0]])dot(x,y,5.3,cream);
      end()
    }
    path('M0 -162 Q10 -54 -1 87Q-10 -60 0 -162Z','#b11127');
    dot(0,88,5.4,cream);
    calyx(apex,1,.93);
    star(-78,-47,9,milk,1.4);star(-62,-62,4.1,milk);
 }else{
    // Bud. Folded petals lap around the ferrule and expose the same hook.
    for(let s of [-1,1]){
      local(0,0,0,s,1);
      for(let [x,y] of [[44,63],[34,86],[18,108]]){
        path('M0 -85Q'+(x*1.45)+' 35 '+x+' '+y,cream,3);
        pollen(x,y,7.4,x*.019);
      }
      end()
    }
    path('M0 -224C-55 -184 -89 -3 -64 42Q-48 27 -26 60Q0 34 29 57Q50 27 65 45C87 -22 55 -177 0 -224Z','#a61226');
    path('M0 -224Q-101 -47 -66 45Q-33 20 10 60L40 -41Z',poppy);
    path('M0 -221C57 -145 69 -27 30 67Q12 52 0 77Q-18 47 -34 62Q-63 -50 0 -221Z','#ff481e');
    path('M0 -220C57 -131 59 -14 31 66Q6 61 0 79Q18 -60 0 -220Z','#d91d17');
    path('M-2 -210Q-11 -95 -33 62Q-37 -100 -2 -210Z','#ff8b35');
    path('M6 -175Q22 -62 -1 77Q34 -64 6 -175Z','#a91027');
    path('M44 -100Q57 -51 32 52Q58 -5 44 -100Z','#f65822');
    path('M-65 46 Q-54 26 -34 62Q-10 51 0 79 Q9 54 30 67Q47 23 65 45','#ffb842',3.2);
    for(let [x,y] of [[-65,46],[-34,62],[0,79],[30,67],[65,45]])dot(x,y,4.6,milk);
    calyx(apex,.68,1.30,true);
    star(-21,-34,8,milk);star(-17,-57,3.5,cream)
 }
 end()
}
