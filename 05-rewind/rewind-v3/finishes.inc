// Reflection bands travel across the objects. Dirt, injection flow and foil
// creases are tied to mesh-space coordinates, independent of camera motion.
case INK: return V{5.5,6,7}*m.gain;
case LIT:return m.origin*(m.gain*(1+.42*grime));
case CASE:{
    double gate=noise(x*.091,y*.095,7);
    C=V{24,29,31}*(.32+.86*light+.24*gate)+V{103,113,115}*(.26*refl+.26*side+wear*.47);
    break;}
case PEARL:
    C=V{205,202,187}*(.53+.46*light+.12*side)+V{104,103,99}*(refl*.78+wear);
    break;
case LACQUER: case EMBER:{
    double gl=ridge(12*(f-.085))+.5*shine;
    V body=m.type==LACQUER?V{92,38,13}:V{219,106,41};
    C=body*(.35+.78*light+.27*side)+V{213,147,81}*(.55*gl+.34*refl+.25*wear);
    break;}
case STEEL:case ALLOY:case CHROMIUM:case FOIL:{
    // Finely combed sheet, a pair of softbox strips and pitted oxide.
    double silver=m.type==ALLOY?1.:.64;
    double dir=m.rotation;
    double uu=x*cos(dir)+y*sin(dir),vv=-x*sin(dir)+y*cos(dir);
    double pit=noise(x*.093,y*.093,41),scuff=noise(x*.026,y*.026,72);
    double comb=rnd(int(floor(uu/38.))&127,int(floor(vv*.82))&127,11)-.5;
    double stria=comb*.19+(noise(uu*.046,vv*.81,52)-.5)*.19;
    double stain=smooth(.70,.96,pit)*(.12+.23*a)+.11*(scuff-.5);
    double speed=.64*pulse(3.175,.18)*(T-3.17)*7.;
    double axis=.0032*P.x+.0018*P.y+.73*n.x+.47*n.y+.071*sin(3*T)+speed;
    double field=axis+comb*.018+.04*(scuff-.5);
    double reflection=1.21*ridge(22*(field+.12))+.46*ridge(57*(field-.22))+.17*ridge(9*(field-.37));
    double shade=.187+.33*light+.095*cos(15*field)+stria-stain+.1*side;
    double gl=.14*shine+.37*refl+.74*reflection+.8*wear;
    if(m.type==FOIL)gl+=.32*side+.12;
    if(m.type==CHROMIUM)gl+=.25*ridge((field-.06)*30)+.11;
    C=V{165,177,181}*(shade*silver)+V{190,191,181}*(gl*(.66+.39*silver));
    C=C+V{13,19,24}*(1.1+.2*light);
    break;}
case CERAMIC:{
    // Warm porous alumina. Cold unglazed edges on the shadow side.
    double mott=noise(.05*x,.05*y,13),flecks=noise(.27*x,.27*y,13);
    double wash=noise(.014*x,.014*y,119);
    double pit=a<.028?(.16+.45*rnd(v,u)):0.;
    double craze=noise((x+flecks*2)*.045,(y+flecks*1.7)*.047,81);
    double cracks=(abs(craze-.47)<.014 && mott<.39)?.35:0.;
    double value=(.367+.663*light+.065*side)+.15*(mott-.5)+.12*(flecks-.5)-pit-cracks;
    V clay=mix({182,184,173},{235,225,196},wash);
    C=clay*value+V{63,65,62}*(.28*refl+.29*shine+.16*side+.59*wear);
    break;}
case SMOKE:{
    double marks=noise(x*.022,y*.021,55),pits=noise(.15*x,.15*y,58);
    double scratch=noise((x-.39*y)*.92,(y+.39*x)*.083,67);
    double haze=.17*marks+.06*pits+wear*1.3+.57*smooth(.78,.94,scratch);
    double h=.003*P.x-.002*P.y+.53*n.x-.75*n.y+.035*marks+.061*sin(3*T);
    double spec=.63*ridge((h+.17)*21)+.37*ridge((h+.29)*66)+.28*ridge((h-.385)*16)+.34*ridge((h-.325)*72);
    C=V{11,15,19}*(ld+.31)+V{104,123,132}*(haze+.17*ld+.38*side)+V{205,215,213}*(spec+.23*refl+.29*side);
    break;}
case BOARD:{
    double s=fract((u+v*.04)/7.),t=fract(v/22.);
    bool track=(s<.2 && t>.25),contact=(s<.41 && t<.21 && a>.14);
    C=V{13,26,26}*(.62+ld)+V{73,84,74}*(track*.41+.3*b+.22*refl)+V{125,114,90}*(contact*.73+.7*wear);
    break;}
case EBONY: case COIL:{
    double r=hypot(x,y);
    double phi=atan2(y,x)+1.82*env+.45*sin(3*T);
    double band=ridge(6*sin(2*phi+.2))+.23*ridge(7*sin(phi+.92));
    double groove=.5+.5*cos(r*2.38+.28*a);
    if(m.type==COIL)
        C=V{156,69,22}*(.67*ld+.29*groove+.099)+V{171,116,64}*(.21*side+.21*shine+.58*band+.34*wear);
    else C=V{21,23,25}*(ld+.26+groove*.7)+V{108,123,130}*(.22*refl+.18*groove+.6*band+.21*side+.36*wear);
    break;}
case TAPE:{
    double high=ridge(11*(env-.12+.15*cos(P.y*.029+2.2*T)))+.39*ridge(8*(env+.59));
    C=V{57,32,25}*(.55+.45*light+.31*side)+V{123,94,76}*(.21*ld+.39*refl+.94*high+.37*wear)+V{76,75,70}*shine;
    break;}
case MYLAR:{
    // Aluminized film. A short-wave crease and the backing layer catch
    // light in different directions.
    double q=noise(x*.04,y*.038,4),warp=noise(x*.076,y*.084,31);
    double crinkle=noise(.21*x,.198*y,2);
    double crack=abs(.5-noise(x*.072,y*.068,52));
    double tension=ridge(crack*42);
    double spec=env+.0029*P.x+.0024*P.y+.33*(q-.5)+.19*(warp-.5)+.165*(crinkle-.5)+.18*tension+.23*sin(9*T);
    double stripe=.53*ridge(14*(spec-.022))+.39*ridge(9*(spec+.57));
    double iridescence=sat(.43+.58*sin(8*spec+.65*m.rotation+.031*P.y));
    V alu=mix({215,216,207},{113,173,181},iridescence*.86);
    C=alu*(.36+.46*light+.17*q+.12*(warp-.5)+.11*sin(21*spec)+.14*tension)
        +V{190,205,199}*(stripe+.22*wear+.23*side+.2*shine);
    break;}
case COBALT:{
    double h=ridge((f-.17)*12);
    C=V{41,66,72}*(ld+.5)+V{151,177,171}*(.35*refl+.4*shine+.53*h+.67*side);
    break;}
case ETCH: {
    C=V{114,129,129}*(ld+.18+.26*refl)+V{114,112,94}*(.41*shine+.32*a+.19*side);
    break;}
