// The same 8 folding ribs form the umbrella and the jellyfish.
// The inner mechanism, distant film strips and lining render before the front glass.
struct Canopy{
    double open=step(5.617,5.99), spring=pulse(5.97,.097), dive=step(6.438,7.625);
    double motor=step(6.475,7.055), endPulse=pulse(9.773,.092);
    double wave=pulse(7.32,.239)+pulse(8.53,.26)+.52*pulse(9.629,.22);
    double relax=pulse(7.81,.30)+pulse(9.064,.33);
    double radius=36+139*open+14*spring-9*dive-33*wave+10*relax;
    double height=217-106*open-6*spring+34*dive+19*wave-5*relax;
    double top=-181+55*open+8*spring-94*dive-14*wave+5*relax+5*sin(5*T);
    double lean=.19+step(5.2,5.55)*(-.36)+.19*open+.068*cos(T*3.35)-.065*wave;
    double turn=.22+step(5.2,5.88)*1.1+T*.18+.7*step(6.52,7.83)+.18*sin(T*2.55);
    X base=X{}.offset(6*dive*sin(3*T),top,0).rz(lean).rx(-.106*open+.238*dive-.072*wave+.04*sin(5*T));
    X shell=base.ry(turn);
    // u counts 45-degree gores. t runs from apex to hem.
    double jag(double u){return cos(tau*fract(u)*2);}
    V point(double u,double t,double out=0){
        double a=u*pi/4,side=sin(pi*fract(u)),arch=sin(.5*pi*t);
        double lobe=pow(side,2.);
        double strength=sin(t*pi*.5);
        double dr=lerp(t,arch,.41+.35*open+.24*dive);
        double y=height*lerp(t,.94-.94*cos(t*1.57)+.06*t,open*(.49+.51*dive));
        y-=(19*open+8*(1-open))*pow(t,5)*lobe;
        y+=dive*(6*cos(7*a+5*T)*sq(t)+4.1*sin(4*a-5*T)*sq(t));
        // Pressure creases flatten into the smooth, pulsing membrane.
        double fold=(1-dive)*sq(sin(t*pi*.57))*(1-.55*open);
        y+=fold*(jag(u)*3.5+2.2*sin(9*t+u))*lobe;
        double r=radius*dr*(1+(.12*(1-open)-.051)*lobe+.021*dive*cos(5*a-3*T)*t);
        r+=fold*(3+7*(1-open))*lobe*jag(u);
        r+=out*strength+dive*t*3.4*sin(6*a+T*3);
        return {r*cos(a),y-out*(1-strength),r*sin(a)};
    }
    // A waterproof grip, moulded around a brushed titanium hook.
    void crook(X g){
        constexpr int n=10, turns=14;
        auto pos=[&](int j,int m){
            double a=max(0,j)*pi/turns, y=min(0,j)*4.;
            double c=cos(a),s=sin(a),b=m*tau/n;
            double r=j<-8?8.4:j==-8||j==-1||j>=13?10.2:9.1;
            return V{-28+(28+r*cos(b))*c,15+y+(28+r*cos(b))*s,r*sin(b)};
        };
        for(int j=-10;j<turns;j++)for(int m=0;m<n;m++){
            bool joint=j<-7||j==-1||j>=13;
            Mat skin=joint?Mat(ALLOY,j==-9?.69:1.04):Mat(NYLON,m%5==0?.59:.79);
            if(!joint && m==3)skin=Mat(ALLOY,.78);
            quad(g,pos(j,m),pos(j+1,m),pos(j+1,m+1),pos(j,m+1),skin);
        }
        for(int i=-7;i<-1;i++)
            wire(g,pos(i,1),pos(i,4),.74,Mat(CASE,.69));
        wire(g,{0,-25,0},{0,-27,0},8.8,STEEL);
        wire(g,{-56,15,0},{-56,11,0},10.4,ALLOY,6.2);
        wire(g,{-56,11,0},{-56,10,0},6.3,CASE,4.5);
    }
    void dome(bool near){
        constexpr int steps=32,rings=6;
        double shellT=step(6.415,7.453);
        for(int j=0;j<steps;j++){
            double u=j*.25,v=(j+1)*.25;
            bool front=sin((u+.125)*pi/4-turn)>0;
            if(front!=near)continue;
            for(int k=rings-1;k>=0;k--){
                double t=(k+1.)/rings,s=k/double(rings);
                V a=point(u,s),b=point(v,s),c=point(v,t),d=point(u,t);
                // Same vertices and creases throughout the transition.
                double shoulder=1+.13*cos(j*pi/2+.5)+.065*sin(j*3.5+k*.76);
                double alpha=front?.64:.69;
                if(k==rings-1)alpha+=.068;
                if(shellT>.003){
                    Mat bell=glass(Mat(BELL,(front?1.09:.62)*shoulder,{},1,u),alpha);
                    tri(shell,a,b,c,bell);
                    bell.gain*=.88+.09*cos(j*3.7+.34*k);
                    tri(shell,a,c,d,bell);
                }
                if(shellT<.999){
                    // The dense waterproof coating thins, exposing the same underlying shell.
                    double shrink=1-.23/lens;
                    X cover=shell.scale(shrink);
                    cover.p=shell.p*shrink+V{0,0,.23};
                    Mat panel=glass(Mat(NYLON,shoulder*(front?1.13:.73),{},1,u),1-shellT);
                    tri(cover,a,b,c,panel);
                    panel.gain*=.87+.08*cos(.72*j-.8*k);
                    tri(cover,a,c,d,panel);
                }
                V o=point(u,t,1.55),p=point(v,t,1.55);
                if(k==rings-1){
                    V e=point(u,t-.044,2.2),f=point(v,t-.044,2.2);
                    if(shellT<.98)quad(shell,o,p,f,e,glass(Mat(NYLON,.61),1-shellT));
                    wire(shell,o,p,1.3+1.5*dive,glass(Mat(RESIN,.57+.42*shellT),.74+.16*shellT));
                    if(dive>.005){
                        V l=o+V{0,dive*(9+6.5*sin(pi*u)),0};
                        V r=p+V{0,dive*(9+6.5*sin(pi*v)),0};
                        quad(shell,o,p,r,l,glass(Mat(SILK,1.02,{},1,u*4.5),.72));
                        wire(shell,l,r,1.06,glass(Mat(RESIN,.78),.66));
                    }
                }
                // Taped seam and a shadow gutter over the load-bearing rib.
                if(j%4==0){
                    V e=point(u,s,1.55);
                    if(shellT<.97){
                        wire(shell,e,o,2.84*(1-shellT),Mat(NYLON,.43));
                        wire(shell,point(u,s,4),point(u,t,4),1.05*(1-shellT),Mat(ALLOY,.78));
                    }
                    if(shellT>.01){
                        wire(shell,e,o,(2.96-.94*t)*shellT,glass(Mat(RESIN,front?1.04:.67),.74));
                    }
                }
            }
        }
    }
    // Air pockets trapped in the wall. The lit crescent stays opposite the
    // key reflection. Small companions sit near the same crease.
    void bubbles(){
        if(dive<.03)return;
        for(int j=0;j<41;j++){
            double p=rnd(j,86)*8., t=.29+.63*rnd(j,58);
            double facing=sin(p*pi/4-turn);
            if(facing<.38)continue;
            double radius=dive*smooth(.38,.76,facing)*(1.72+3.78*sq(rnd(j,14)));
            if(radius<.62)continue;
            V pos=shell.at(point(p,t,7.8));
            X b=X{}.pos(pos).scale(radius);
            ring(b,0,.81,glass(Mat(SILK,.58),.63),8);
            ring(b,.63,1.,glass(Mat(RESIN,1.23),.78),5,.17,.14,pi*.64);
            ring(b,.54,.92,glass(Mat(RESIN,.97),.62),4,.22,3.6,1.63);
            ring(b.offset(-.28,-.37,.36),0,.24,Mat(RESIN,1.14),5);
            if(j%3==0)ring(b.offset(1.,-1.3,.11),.18,.43,glass(Mat(RESIN,1.),.76),6);
        }
    }
    void fittings(){
        double shift=step(6.445,7.183);
        for(int j=0;j<8;j++){
            V a=point(j,1,2);
            if(shift<.95){
                V b=point(j,.943,2.4);
                wire(shell,a,b,3.76*(1-shift),Mat(ALLOY,.9),2.6*(1-shift));
                wire(shell,a,point(j,1.024,2),3.26*(1-shift),STEEL,2*(1-shift));
            }
            double q=step(6.456+.13*cos(j*8.),7.535+.19*sin(j));
            if(q<.015)continue;
            // Radial cartilage is embedded under the frosted shell. Fine forks
            // branch from the stressed crease and terminate inside the rim.
            for(int side:{-1,1}){
                V e=point(j,.34,-3.5);
                for(int k=1;k<=5;k++){
                    double s=q*k/5., t=.34+.54*s;
                    double u=j+side*(.078+.245*s+.04*sin(7*t+j));
                    V b=point(u,t,-4.5);
                    double width=(2.45-1.36*s)*q;
                    wire(shell,e,b,width,glass(Mat(RESIN,.94),.71),width*.8);
                    if(k==3){
                        V tip=point(u+.14*side,t+.174,-4.5);
                        wire(shell,b,tip,1.25*q,glass(Mat(RESIN,.94),.56),.44*q);
                    }
                    e=b;
                }
            }
        }
    }
    void mechanics(){
        double h=height;
        double slide=step(6.57,7.24),length=lerp(310.,273.,open);
        length=lerp(length,h*.85,slide);
        X stem=base;
        if(slide<.995){
            wire(stem,{0,2,0},{0,length,0},4.65*(1-slide),Mat(ALLOY,.92));
            wire(stem,{-1,2,4},{-1,length,4},1.18*(1-slide),STEEL);
            X g=stem.offset(0,length-26*(1-slide),0).scale(1-slide);
            crook(g);
        }
        V joint{0,h*(.83-.06*open),0};
        for(int j=0;j<8;j++){
            V p=point(j,.715,-5);
            Mat rib=slide>.41?glass(Mat(RESIN,.95),.78):Mat(ALLOY,.82);
            wire(shell,joint,p,1.42+1.51*dive,rib);
            wire(shell,p,point(j,1,-2),1.61+1.7*dive,rib);
        }
        double tip=1-step(6.477,6.93);
        if(tip>.02){
            X post=base.scale(tip);
            wire(post,{}, {0,-19,0},7.8,STEEL,4.1);
            wire(post,{0,-7,0},{0,-17,0},5.3,CASE,4.5);
            wire(post,{0,-17,0},{0,-22,0},4.5,ALLOY,2.6);
            wire(post,{0,-2,0},{0,5,0},8.,ALLOY,13.);
            wire(post,{0,5,0},{0,7,0},13.,CASE,13.);
        }
        if(open<.94){
            double w=1-step(5.658,5.82);
            double r=radius*.94+1;
            if(w>.01)for(int j=0;j<16;j++){
                auto belt=[&](int a,double y){return V{r*cos(a*tau/16),.71*h+y*w,r*sin(a*tau/16)};};
                quad(shell,belt(j,-10),belt(j+1,-10),belt(j+1,10),belt(j,10),j==9?Mat(ALLOY,.91):Mat(NYLON,.69));
                for(int sign:{-1,1})wire(shell,belt(j,sign*10),belt(j+1,sign*10),w*1.07,Mat(ALLOY,.67));
            }
        }
    }
    void heart(){
        // The spindle is sealed inside an amber resin lens. Only its core pulses.
        double u=motor,z=.34+.085*open+.465*dive;
        double boom=.31*wave+.36*endPulse+.28*pulse(7.68,.11);
        double h=height*(.893+.085*motor-.43*dive);
        X x=base.offset(0,h,5).rz(-lean).scale(z*(1+.17*boom));
        spool(x,-turn+T*2-18*step(6.4,7.72)+3*sin(5*T),.021+.03*u);
        if(motor<.01)return;
        X q=x.offset(0,0,9).scale(u);
        ring(q,0,35,glass(LACQUER,.91),16,2.4);
        ring(q.offset(0,0,2.6),28,34,Mat(EMBER,.87),16,2.4);
        ring(q.offset(0,0,5.3),24,28,Mat(LACQUER,.77),16,1);
        ring(q.offset(0,0,6.6),18,24,Mat(EMBER,.94),16,3.2);
        shard(q.offset(0,0,10),ngon(18,12),3,glass(Mat(EMBER,1.12),.96),LACQUER,CASE,1.7,6.);
        double warm=.83+.16*cos(4.6*T)+.37*wave+.36*endPulse;
        ring(q.offset(0,0,16.4),0,10,lit({240,150,57},warm),10,1.3);
    }
    void trails(){
        if(T<6.31){
            if(T>5.74){
                double q=step(5.74,6.05);
                tape(base,[&](double t){return V{.5+14*t*sin(5*t+4*T),height+118*t*q,7+8*sin(5*t)};},21,8,4,2.);
            }
            return;
        }
        // Each ribbon responds to the bell at its own delay. Farthest strands lead the skirt.
        for(int j=0;j<27;j++){
            double a=j*2.39996+.21*sin(T*.79+j*.155),drift=1.7*T+j*4.;
            bool center=j<5,film=(j<7 || j==9),strand=j>=17;
            double lag=.065*j+.2*sin(j*12.7);
            double birth=j?6.39+.51*rnd(j,51):5.78;
            double u=j?step(birth,birth+1.13+.77*rnd(j,32)):1;
            if(u<.012)continue;
            double q=step(6.52,7.98);
            double len=289+47*cos(j*2.61)-12*wave;
            if(!center)len*=.64+.33*rnd(j,38);
            if(strand)len*=.86;
            if(j==0)len=lerp(118.,333.,q);
            double start=(center?.18:film?.41:strand?.74:.58);
            double originX=radius*start*cos(a)*motor;
            double originZ=radius*start*sin(a)*motor;
            double amp=(center?.68:1.)*(.60+.24*q);
            auto path=[&](double t){
                double s=t*u,time=T-.53*s;
                double p=2.7*time+drift*.33+lag, f=1.22+sin(j*1.4)*.19;
                double ripple=sin(s*10*f-3.*T+j*.7);
                double arc=sin(s*pi*.83), last=sin(7.8*s+p);
                double x=originX+amp*(sin(a*5)*23*s+(film?16:20)*cos(a)*arc+24*last*arc+21*s*sin(p+2*s)+6*ripple+18*s*sin(2.9*T-6*s));
                double z=originZ+32*sin(p+s*7)*s;
                double y=height*(1-.22*motor)+len*s+9*s*cos(3*T-5*s+j);
                if(!j){
                    x=lerp(.5+14*t*sin(5*t+4*T),x,q);
                    z=lerp(7+8*sin(5*t),z,q);
                }
                return V{x,y,z};
            };
            if(strand){
                V last=path(0);
                for(int k=1;k<=34;k++){
                    V p=path(k/34.);
                    double w=(1.13+.53*sq(sin(j)))*(1-k/54.);
                    wire(base,last,p,w,glass(Mat(RESIN,.62+.13*cos(j)),.77));
                    last=p;
                }
            } else {
                double width=center?13.8:film?7.5:11.7+3.4*cos(j);
                if(!j)width=8+8*q;
                tape(base,path,43,width,film?8:13,j*3.7+1.18*T,(film?.92:1.1)+.09*sin(j+T*2),!film);
            }
        }
    }
    // Shift light paths inside the convex front, before drawing the front skin.
    // This small projected inset never reaches the silhouette or the black surround.
    void refract(){
        if(dive<.07)return;
        V a=project(base.at({0,.54*height,5}));
        V ex=project(base.at({.78*radius,.54*height,5}))-a;
        V ey=project(base.at({0,.96*height,5}))-a;
        double w=ex.len(),h=ey.len(); ex=ex.unit(); ey=ey.unit();
        int xl=max(0,int(a.x-1.28*w)),xr=min(W-1,int(a.x+1.28*w));
        int yl=max(0,int(a.y-1.39*h)),yr=min(H-1,int(a.y+1.39*h));
        static V field[H][W];
        for(int y=yl;y<=yr;y++)for(int x=xl;x<=xr;x++)field[y][x]=pixels[y][x];
        for(int y=yl;y<=yr;y++)for(int x=xl;x<=xr;x++){
            V ray={x-a.x,y-a.y,0};
            double u=ray.dot(ex)/w,v=ray.dot(ey)/h,d=u*u+v*v;
            if(d>=1)continue;
            double m=dive*(1-d);
            double shift=(noise(u*7.5+turn,v*4.5,19)-.5);
            double dx=(-4.6*u+shift*3.9)*m;
            double dy=(-3.8*v+shift*3.1)*m;
            int i=clamp(int(round(x+dx)),xl,xr),j=clamp(int(round(y+dy)),yl,yr);
            pixels[y][x]=mix(field[y][x],field[j][i],.69);
        }
    }
    void draw(){
        marine=dive;
        emberCenter=project(base.at({0,height*(.893+.085*motor-.43*dive),5}));
        dome(false);
        mechanics();
        trails();
        heart();
        fittings();
        refract();
        dome(true);
        bubbles();
        V core=base.at({0,height*(.893+.085*motor-.43*dive),5});
        core=V{core.x,core.y,0}*((lens-211)/(lens-core.z));
        double f=.26+.21*wave+.15*cos(4.6*T)+.32*endPulse;
        if(motor>.01){
            gleam({core.x,core.y,211},V{143,66,18}*motor*f,18,0);
            gleam({core.x,core.y,211},V{163,87,33}*motor*f,7.2,0);
        }
    }
};
void jelly(){Canopy c;c.draw();}
