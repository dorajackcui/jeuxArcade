// The two soundboards and the shells of the scrolls carry the rewind silhouette.
function harps(t){
  center(360,449);
  const gold='#f8b141', honey='#cf6822', parchment='#fff1bb', peach='#ff8350';
  for(let j=0;j<2;j++){
    local(-258+j*274,-180);
    const age=Number.isFinite(t)?t-(j?3.245:3.084):-1;
    const glint=Math.exp(-Math.pow((age-.012)/.051,2));
    const main=j?'#ffe5a2':'#ee4730', low=j?'#e9a43d':'#a31d25';
    const gleam=j?'#fff4c8':'#ff8957', inlay=j?'#ca4925':parchment;

    // Tapered pillar, fluted foot and abacus.
    path('M204 35L239 30L235 131L239 315L199 312Q214 193 204 35Z',low);
    path('M205 40L233 41L227 163L233 313L202 313Q215 167 205 40Z',main);
    path('M210 52L217 142L212 273L208 293L211 167Z',gleam);
    path('M222 66L224 148L220 216L220 153Z',low);
    diamond(221,190,12,43,low);
    diamond(221,188,11,36,gold);
    star(221,188,8+2*glint,parchment,2.8);
    for(const y of [137,240])dot(221,y,2.6,inlay);
    path('M194 40L241 34L239 59L201 63Z',honey);
    path('M193 42L241 39L241 50L196 54Z',gold);
    path('M201 55L238 53L238 58L202 60Z',parchment);
    path('M204 291L239 289L241 303L201 305Z',gold);
    path('M202 291L238 288L238 293L202 295Z',parchment);

    // Curved neck. Each elevation gives an actual tuning-pin position.
    path('M0 180C33 138 69 150 111 95C137 61 153 14 215 6L218 45C174 46 157 98 125 128Q97 157 24 186Z',low);
    path('M0 180C33 138 69 150 111 95C137 61 153 14 215 6L215 36C176 37 147 97 121 119Q88 151 19 181Z',main);
    path('M0 180C33 138 69 150 111 95C137 61 153 14 215 6L211 12C159 21 141 65 116 98Q94 133 54 144Q19 155 0 180Z',gleam);
    path('M16 177C50 146 82 166 126 111C147 85 176 35 201 36Q179 39 136 109C112 149 67 160 16 180Z',gold);

    // Ten strings, with a pair of darker wound basses and two course markers.
    const pegs=[157,151,145,136,123,105,82,61,44,33];
    pegs.forEach((y,k)=>{
      const x=39+k*17.2;
      const c=k===2||k===7?peach:k%3===0?gold:parchment;
      // Travelling plectrum, pinned endpoints and a damped first mode.
      // The two courses sound from the short strings toward the bass.
      const d=age-(k-4.5)*.010;
      const x1=x+.7-.15*k,y1=170+.70*x;
      const bend=d<0?0:(4.1+.34*k)*Math.exp(-d*13)*sin((66-k*2.2)*d);
      const shine=Math.exp(-Math.pow((d-.025)/.027,2));
      const line='M'+x+' '+y+' Q'+((x+x1)*.5+2*bend)+' '+((y+y1)*.5)+' '+x1+' '+y1;
      path(line,c,(k<6?2.05:2.65)+shine*.70);
      if(shine>.05 && (k===4 || k===8)){
        star((x+x1)*.5+bend,(y+y1)*.5,shine*(k===4?6:8),parchment,1.7);
      }
      dot(x,y,4,low);dot(x-.35,y-.64,2.8,parchment);
    });

    // The soundboard flares toward the resonating foot.
    path('M0 180L22 167L205 295L239 297L238 360Q92 260 0 180Z',low);
    path('M0 180L23 167L208 301L237 302L237 352L160 301Z',main);
    path('M0 180L22 164L210 298L236 301L235 309L205 307L23 174Z',gold);
    path('M18 169L206 302L195 299Z',parchment);
    path('M40 212L155 294L231 348L168 308Z',gleam);
    for(let i=0;i<5;i++){
      const x=79+i*26.6,y=220.5+i*19.7;
      oval(x,y,8.8+i*.66,3.8+i*.32,low,.64);
      oval(x+.7,y-.48,6.9+i*.64,2.65+i*.3,'#381724',.64);
    }
    path('M197 293L241 294L239 360L204 335Z',honey);
    path('M198 294L238 295L235 349L207 331Z',gold);
    path('M202 296L236 296L236 302L204 301Z',parchment);
    path('M223 303L231 332L216 321Z',inlay);
    path('M0 180L23 165L40 182L21 197Z',gold);
    star(22,181,10+5*glint,parchment,1.18);

    // Gilt volute with a single broad cut curling into the peg box.
    path('M164 38C173 17 191 1 217 0C247 -1 249 44 219 48C195 52 192 23 209 18C226 14 233 34 218 37Q205 38 211 26Q214 33 218 30Q221 23 211 24C201 29 209 44 221 39C242 31 231 4 213 9Q190 12 164 38Z',gold);
    path('M158 39Q180 4 213 0C231 -2 239 9 240 18Q231 3 215 5Q187 6 158 39Z',parchment);
    path('M196 16Q167 19 153 44Q177 38 196 16Z',gold);
    path('M187 19L149 56L167 33Z',parchment);
    dot(216,28,4.4,inlay);
    end();
  }
  end();
}
