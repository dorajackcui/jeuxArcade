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
    V point(double u,double t,double out=0){
        double a=u*pi/4,side=sin(pi*fract(u)),arch=sin(.5*pi*t);
        double lobe=pow(side,2.);
        double strength=sin(t*pi*.5);
        double dr=lerp(t,arch,.41+.35*open+.24*dive);
        double y=height*lerp(t,.94-.94*cos(t*1.57)+.06*t,open*(.49+.51*dive));
        y-=(19*open+8*(1-open))*pow(t,5)*lobe;
        y+=dive*(6*cos(7*a+5*T)*sq(t)+4.1*sin(4*a-5*T)*sq(t));
        double r=radius*dr*(1+(.12*(1-open)-.051)*lobe+.021*dive*cos(5*a-3*T)*t);
        r+=out*strength+dive*t*3.4*sin(6*a+T*3);
        return {r*cos(a),y-out*(1-strength),r*sin(a)};
    }
    void dome(bool near){
        const int M=32,N=6;
        for(int j=0;j<M;j++){
            double u=j*.25,v=(j+1)*.25;
            bool front=sin((u+.125)*pi/4-turn)>0;
            if(front!=near)continue;
            int gore=j/4;
            for(int k=N-1;k>=0;k--){
                double t=(k+1.)/N,s=k/double(N);
                V a=point(u,s),b=point(v,s),c=point(v,t),d=point(u,t);
                double g=(gore%2?.735:1.025)*(j%4==2?1.13:1)*(.8+t*.27);
                Mat m(BELL,g,{},1,(gore*1.4+t*.83));
                if(k==N-1)m.gain*=1.11;
                if(gore==6)m.gain*=1.15;
                double alpha=(front?.84:.73)-dive*(front?.36:.22);
                alpha+=.087*sin(m.rotation*4+T)+.045*(j%2);
                if(!front) m.gain*=.66;
                tri(shell,a,b,c,glass(m,alpha));
                m.gain*=.83+.17*sin(.8*k+j*.72);
                tri(shell,a,c,d,glass(m,alpha));
                V o=point(u,t,1.4),p=point(v,t,1.4);
                if(k==N-1){
                    V e=point(u,t-.032,1.8),f=point(v,t-.032,1.8);
                    quad(shell,o,p,f,e,Mat(FOIL,1.08));
                    wire(shell,o,p,1.34+1.25*dive,lit(mix(silver,cyan,.54),.9+.23*sin(j+T*3)));
                    if(dive>.01){
                        V l=o+V{0,dive*(8+6*sin(pi*u)),0};
                        V r=p+V{0,dive*(8+6*sin(pi*v)),0};
                        quad(shell,o,p,r,l,glass(Mat(SILK,1.04,{},1,u*4.5),.82));
                        wire(shell,l,r,.87,lit(violet,1.31));
                    }
                }
                if(j%4==0){
                    V e=point(u,s,1.4);
                    wire(shell,e,o,1.78,Mat(STEEL,1.19));
                    wire(shell,point(u,s,3.1),point(u,t,3.1),.86,lit(mix(silver,cyan,dive),.8+.16*wave));
                }
                if(k==1 && j%4!=0)
                    mark(shell,point(u,s,1),point(v,s,1),2,FOIL);
            }
        }
    }
    void veins(){
        for(int j=0;j<8;j++){
            double depth=sin(j*pi/4-turn);
            V a=point(j,1,2);
            X bead=shell.pos(a);
            shard(bead,ngon(4.4,7),4,FOIL,STEEL,INDIGO,.8,3);
            if(depth>-.05){
                gleam(bead.at({0,0,4}),cyan*(.43+.2*dive+.19*cos(j+5*T)),3.2,.49);
                for(int k=0;k<6;k++){
                    double t=.52+.068*k;
                    V p=point(j-.086,t,3.9);
                    diamond(shell.pos(p),1.35+.46*sin(k*2+4*T),k%2?PEARL:GOLD);
                }
            }
            for(int s:{-1,1}){
                double u=j+.47*s;
                double q=step(6.456+.13*cos(j*8.),7.535+.19*sin(j));
                if(q<.005)continue;
                double delta=.096*s;
                V e=point(u,.12,3.3);
                for(int k=1;k<=14;k++){
                    double t=.12+.81*k/14*q;
                    double z=u+delta*floor(k/4.)+.017*sin(7*t+j+T*3);
                    V b=point(z,t,4.1);
                    double bulb=pulse(6.97+.2*j+.054*k,.18)+.62*pulse(8.6+.045*k,.2);
                    V color=mix({101,150,250},{109,252,255},.5+.5*cos(7*t+j));
                    wire(shell,e,b,.75+.37*bulb,lit(color,.54+.7*bulb+.23*dive));
                    if(k%4==2){
                        V tip=point(z-.118*s,t+.076,4.5);
                        wire(shell,b,tip,.64,lit(cyan,.67));
                        diamond(shell.pos(tip),2.1,lit(cyan,.78+bulb));
                    }
                    if(k%3==0)diamond(shell.pos(b),1.45,lit(silver,.94+bulb));
                    if(bulb>.42)gleam(shell.at(b),cyan*.41*bulb,3.5,.09);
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
        wire(stem,{0,2,0},{0,length,0},4.05,FOIL);
        wire(stem,{2,2,3},{2,length,3},1.2,lit(silver));
        if(slide<.995){
            X g=stem.offset(0,length-26*(1-slide),0).scale(1-slide);
            block(g,15,44,14,INDIGO,STEEL,2,5);
            for(int j=0;j<5;j++)wire(g,{-7.,2.+j*3.,1.},{7.,2.+j*3,1},.9,ICE);
            V a{0,15,1};
            for(int i=1;i<=13;i++){
                double th=i*pi/13;
                V b={-25+25*cos(th),15+25*sin(th),1};
                wire(g,a,b,7.2,Mat(i>10?EMBER:INDIGO,1.11));
                wire(g,a+V{0,-1,6},b+V{0,-1,6},1.62,i>10?GOLD:FOIL);a=b;
            }
            for(int i:{-1,1})ring(g.offset(i<0?-50:0,15,5),0,5.4,STEEL,10);
        }
        V joint{0,h*(.83-.06*open),0};
        for(int j=0;j<8;j++){
            V p=point(j,.715,-5);
            wire(shell,joint,p,1.24+.9*dive,STEEL);
            wire(shell,p,point(j,1,-2),1.51,STEEL);
        }
        double tip=1-step(6.477,6.93);
        if(tip>.02){
            X post=base.scale(tip);
            wire(post,{}, {0,-19,0},7.8,STEEL,4.1);
            wire(post,{0,-8,0},{0,-18,0},5.3,EMBER,4.5);
            light(post.offset(0,-17,4),3.62,.64+1.44*pulse(5.62,.063),ember,pulse(5.62,.093)*1.2);
            ring(post.offset(0,3,6),0,9,STEEL,10);
        }
        if(open<.94){
            double w=1-step(5.658,5.82);
            double r=radius*.75+1;
            if(w>.01)for(int j=0;j<16;j++){
                auto belt=[&](int a,double y){return V{r*cos(a*tau/16),.71*h+y*w,r*sin(a*tau/16)};};
                quad(shell,belt(j,-10),belt(j+1,-10),belt(j+1,10),belt(j,10),j%3?CASE:STEEL);
                wire(shell,belt(j,-11),belt(j+1,-11),1.2,FOIL);
            }
        }
    }
    void heart(){
        // A cassette hub behind the translucent dome. Its LED splits into a corona.
        double u=motor,z=.34+.085*open+.465*dive;
        double boom=.31*wave+.36*endPulse+.28*pulse(7.68,.11);
        double h=height*(.978-.43*dive);
        X x=base.offset(0,h,5).rz(-lean).scale(z*(1+.17*boom));
        spool(x,-turn+T*2-18*step(6.4,7.72)+3*sin(5*T),.32+.16*u+.3*boom);
        if(motor<.01)return;
        X q=x.offset(0,0,8);
        ring(q,0,30*u,glass(LACQUER,.88),24,2.4);
        for(int j=0;j<10;j++){
            double a=j*tau/10+T*1.46;
            X r=q.rz(a);
            V end{(39+7*sin(4*T+j))*u,0.,3};
            shard(r,{{12,-6,1},end,{12,6,1}},2,Mat(EMBER,.89+boom),GOLD,CASE,.6,5);
            diamond(r.pos(end),2.7,lit(cream));
        }
        ring(q.offset(0,0,6),12*u,22.5*u,Mat(LACQUER,.8),18,2.8);
        ring(q.offset(0,0,9),20*u,23*u,lit(ember,1.12),18,2.8);
        for(int j=0;j<6;j++)facet(q.offset(0,0,9).rz(j*pi/3-T*2).offset(17*u,0),box(5*u,4*u),Mat(GOLD,.92));
        shard(q.offset(0,0,10),ngon(11*u,10),5,lit({255,171,32},1.2+boom),lit(ember),GOLD,1.5,7);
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
            bool center=j<5,film=(j<12),strand=j>=17;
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
                    double w=(.63+.51*sin(j)*sin(j))*(1-k/60.);
                    wire(base,last,p,w,lit(mix(violet,cyan,.5+.5*sin(j+T*2+k*.18)),.73+.31*sin(3*T+j)));
                    last=p;
                }
                diamond(base.pos(last),2.1,lit(cyan,1.4));
                gleam(base.at(last),cyan*.62,2.1,.25);
            } else {
                double width=center?13.:film?6.5:11.5+3.4*cos(j);
                if(!j)width=8+7*q;
                tape(base,path,43,width,film?8:13,j*3.7+1.18*T,1.07+.23*sin(j+T*2),!film);
                if(u>.55 && q>.16){
                    double loc=fract((T-6.77)*.73+.3*rnd(j)+.34*j);
                    V point=path(loc);
                    double energy=sin(loc*pi)*q;
                    if(energy>.3){
                        V color=j%5==0?ember:cyan;
                        diamond(base.pos(point).offset(0,0,6),1.84*energy,lit(color,1.55));
                        gleam(base.at(point+V{0,0,6}),color*(.68*energy),3.3,.35);
                    }
                }
                if(film && j%3==0 && q>.25){
                    V end=path(1);
                    diamond(base.pos(end),3.,lit(ember));
                    gleam(base.at(end),warm*.58,3,.23);
                }
            }
        }
    }
    void draw(){
        marine=dive;
        emberCenter=project(base.at({0,height*(.978-.43*dive),5}));
        dome(false);
        mechanics();
        trails();
        heart();
        dome(true);
        veins();
        V core=base.at({0,height*(.978-.43*dive),5});
        core=V{core.x,core.y,0}*((lens-211)/(lens-core.z));
        double f=.48+.33*wave+.23*pulse(7.69,.16)+1.71*endPulse;
        if(motor>.01){
            gleam({core.x,core.y,211},V{195,26,1}*motor*f,20+7*endPulse,.26+endPulse);
            gleam({core.x,core.y,211},V{211,69,11}*motor*f,9,1.4*endPulse);
        }
    }
};
void jelly(){Canopy c;c.draw();}
