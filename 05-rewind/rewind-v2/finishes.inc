// Each recipe uses the part's own UV coordinates, including when flipping.
// Raking light reveals growth rings, combed metal, tiny paper fibres, etc.
case WALNUT: {
    double d=x+.16*y+4*sin(.053*y+1.1)+.61*sin(.154*y)+.32*sin(.64*y+.7);
    double n=sqrt(sq((d-9)*1.38)+sq(.54*(y+19)));
    double dist=d+.85*n+8*exp(-.0027*(sq(x+9)+sq(.5*y-22)));
    double ring=dist*.55+.38*sin(.21*d)+.26*a;
    double pore=abs(sin(ring)), grooved=.17*sin(ring*1.95)+.17*sin(.72*ring)+.09*sin(ring*6+.3*x);
    double trough=exp(-6*pore)+.3*exp(-6*abs(sin(ring*2.6)));
    double filament=rnd(floor(3*dist),floor(v/9.));
    V wood=mix({91,37,15},{222,145,74},sat(.38+grooved+.32*filament-.44*trough));
    wood=wood*(.56+.58*light+.09*sin(ring*31)+.07*rnd(u,int(v/7))-.21*trough);
    return (wood+V{35,22,12}*ridge((env-.18)*5.))*m.gain;}
case AQUA: {
    double s=.035*P.x-.055*P.y+env*6.2+T*1.64;
    double caustic=.5+.5*sin(.091*u+.12*v+sin(.08*v)*1.22+.4*s);
    double sha=.5+.5*sin(.12*v-.025*u+.32*s);
    double glint=ridge(11*(s-.75))+ridge(6*(s-1.96))+.38*ridge(10*(s+3.24));
    V tone=mix({1,38,65},{14,218,210},.12+.23*sha+.21*caustic+.36*side+.11*ld);
    C=tone*(.62+ld*.28+.23*sin(10*env)) +V{115,212,252}*(.11*refl+.22*pow(sha,8.)+.23*shine+glint+.45*side);
    return C*m.gain*(1+.21*grime);}
case BURGUNDY: {
    double fire=.5+.5*sin(17*env+.03*P.x-.026*P.y+T*1.6);
    double l=.17+.51*light+.55*fire+.17*refl;
    V ruby=mix({112,2,24},{255,13,34},sat(l));
    return (ruby*l+V{227,144,123}*(.95*ridge((f-.26)*22)+.37*pow(fire,15.)))*m.gain;}
case SEED: {
    V s=(P-m.origin).unit();
    V q=(s*.78+n*.22).unit();
    double key=sat(q.dot({-.35,-.59,.72}));
    double silk=sat(.38+.6*key-.1*q.y+.13*abs(q.x));
    V color=mix({83,68,90},{248,219,168},silk);
    double rim=pow(1-abs(q.z),2.);
    double hue=sin(6*q.x+q.y*3+q.z*9);
    double lobe=pow(key,23.);
    V flash={.62,.33,.71};
    color=color+V{6,18,62}*(1.+.56*hue)+V{94,112,104}*rim
         +V{94,89,91}*(pow(sat(q.dot(flash)),14.))
         +V{160,164,172}*lobe;
    return color*m.gain*(.77+.19*s.z+.04*a);}
case SCORE: case WASHI: {
    double speckle=rnd(int(floor(x/3+sin(.31*y))),int(floor(y*1.2)));
    double fuzz=.89+.19*speckle+.05*sin(.29*u+sin(.128*y))+.055*grime;
    V rice={242,224,178};
    if(m.type==WASHI){
        // The ink is printed across the assembled kite, then splits when it folds.
        double X=(x-y)*.7071,Y=(x+y)*.7071;
        double dist=hypot(X-4,Y+39);
        if(dist<49+grime*5)rice={218,53,27};
        if(Y>9+6*sin(.071*X+1.4)){
            double j=floor((Y+4)/17);
            double xx=fract((X+22*j)/44)*44-22, yy=fract((Y+4)/17)*17-20.;
            double r=hypot(xx,yy);
            double wave=sin(r*1.26+.13);
            rice=wave<-.36?V{195,226,214}:mix({19,38,72},{15,109,126},sat(r*.029+.15));
        }
        if(Y<0 && abs(Y+52+14*sin(X*.051))<2 && abs(X)>39)rice={165,128,68};
    }
    return rice*(fuzz*(.62+.43*light+.04*side)*m.gain);}
case EBONY: {
    double r=hypot(x,y);
    double t=atan2(y,x)+T*.38+env;
    double band=ridge(7*sin(t*2))+.31*ridge(7*cos(t));
    double vinyl=.48+.52*cos(r*3.2);
    return (V{19,19,26}+V{86,90,110}*(.23*vinyl+band*(.43+vinyl*.53)+.12*ld+.21*side))*m.gain;}
case CLOCKWORK: case ALLOY: {
    double stria=.096*(rnd(int(floor(u/22.)),v)-.5)+.024*cos(v*2.35);
    double broad=ridge(12*(f-.20))+.29*ridge(28*(f+.21));
    double k=.18+.45*ld+.12*cos(16*f)+.67*broad+.28*shine+stria+.05*grime;
    if(m.type==ALLOY)return (V{172,194,201}*k+V{95,118,144}*(.38*side+.08))*m.gain;
    return (V{219,142,49}*k+V{147,119,81}*(.58*broad+.4*side+.33*shine+.09*ld))*m.gain;}
case PRISM: {
    double phi=.016*x-.027*y+env*6.35+.012*(P.x+P.y)+T*2.2;
    double ray=.5+.5*cos(phi*2.3);
    V hues={139+107*sin(phi+.8),165+76*sin(phi-1.34),201+48*sin(phi+2.9)};
    C=mix(hues,V{189,204,230},.08)*(.41+.44*ld+.28*ray)+V{151,159,170}*(ridge(8*cos(phi))+.43*shine);
    return C*m.gain;}
case SCALEMAIL: {
    double th=.084*P.x+env*3.7+T*4+.036*P.y;
    V base=mix({8,50,89},{30,184,162},.42+.31*cos(th)+.2*ld);
    double flake=ridge(5*cos(th*.45));
    return (base*(.57+.63*light)+V{101,145,126}*(.64*flake+.69*refl)+V{74,25,84}*(.52+.5*cos(th*1.4)))*m.gain;}
