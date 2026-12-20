// The seven fragments are physical samples of the mechanisms and surfaces
// that will reappear later. z = 0 is the nominal front of the part.
void gear(X x,double r,int n,double twist,double gain=1.){
    x=x.rz(twist);
    ring(x,0,r*.95,Mat(EBONY,.6),n*2,.56);
    ring(x.offset(0,0,1),.6*r,r,Mat(STEEL,gain),2*n,1.55);
    ring(x.offset(0,0,.9),.49*r,.61*r,Mat(STEEL,.64*gain),2*n,.55);
    ring(x.offset(0,0,2.76),.84*r,.91*r,Mat(ALLOY,1.25*gain),2*n);
    for(int j=0;j<n;j++){
        X t=x.rz(j*tau/n);
        block(t.offset(1.02*r,0,2.55),.25*r,r*3.23/n,3,Mat(ALLOY,.98*gain),STEEL,.48);
        if(!(j%2))mark(t,{0,0,1.6},{r*.61,0,1.6},r*.155,Mat(PEARL,.95*gain));
    }
    ring(x.offset(0,0,1.6),0,r*.28,Mat(FOIL,gain),10,.81);
    screw(x.offset(0,0,2.61),.82);
    double shine=pow(sat(sin(.12*x.p.x+T*6)),9.);
    gleam(x.at({0,-.71*r,3.2}),cream*shine*.64,2.24,.22);
}
void motorBay(X x,Poly p){
    shard(x,p,11,Mat(ALLOY,.79),Mat(STEEL,.88),CASE,3.2);
    X t=x.offset(0,0,.51);
    facet(t,box(89,43,14),INK);
    for(int j=0;j<3;j++){
        double y=j==1?-5.8:5.;
        gear(t.offset((j-1)*28.,y,.48),j==1?11.7:15.5,j==1?10:14,(j==1?-1.4:1.)*T*.84);
    }
    for(int s:{-1,1}){
        X a=t.stretch(s,s);
        for(int k=0;k<3;k++)mark(a,{45.+k*4.,2.,.52},{57.+k*4.,14.,.52},2.,CASE);
        screw(a.offset(47,18,1.6),.76);
    }
}
void spoolTile(X x,const Poly& pts,double flash){
    shard(x,pts,8,EBONY,Mat(STEEL,.86),CASE,2.7);
    for(V v:pts)screw(x.pos(v*.82).offset(0,0,.41),.81);
    spool(x.offset(0,0,2.4),-.75*T-4.3*step(1.77,2.27)-7.4*step(2.44,3.45),.09+.5*flash);
    double l=1-step(1.99,2.37);
    double twinkle=pow(sat(cos(5*T+.28)),21.);
    gleam(x.at({20,-21,7.2}),V{203,174,135}*twinkle*.57,2.94,.38);
    if(l>.01)tape(x,[&](double t){
        double h=t*l;return V{-30+6*h+15*sin(5.8*h),-10+105*h,3+9*sin(6*h+T)*h};
    },22,9,6.1*l,T*.7);
}
void vacfilm(X x,int n,const Poly& p,double scale=1.){
    // Heat-welded metallic skin stretched over triangular facets. The shifted
    // centers and the raised creases keep the broken reflections coherent.
    auto uv=centroid(n)*(-U);
    shard(x,p,3,Mat(MYLAR,.86,uv),Mat(STEEL,.89),Mat(COBALT,.81),1.16);
    V high={2.2*sin(11*n),4*cos(n*1.93),6.75+1.7*cos(6.8*T+n)};
    int j=0;
    for(int i=0;i<(int)p.size();i++){
        V a=p[i],b=p[(i+1)%p.size()];
        V last=a*.968+V{0,0,1.};
        for(double t:{.292,.391,.728,.84,1.}){
            V end=mix(a,b,t)*.968+V{0,0,t==1?1.:.36+3.3*rnd(i+89,j,9+n)};
            double gain=scale*(.79+.29*rnd(i,j,7+n));
            tri(x,high,last,end,Mat(MYLAR,gain,uv,1.,i*1.27+n));
            if(j%5==2 || j%5==4){
                V start=mix(high,last,.18)+V{0,0,.13};
                mark(x,start,last,.66,Mat(PEARL,.86));
            }
            last=end;j++;
        }
        wire(x,a+V{0,0,.91},b+V{0,0,.91},1.45,Mat(CASE,.86));
        mark(x,a*.933+V{0,0,2.2},b*.933+V{0,0,2.2},1.29,Mat(FOIL,.98));
    }
}
void shellHalf(X x,const Poly& p,int n,double opacity){
    // A plated circuit and offset motor behind a real second front surface.
    // A local basis keeps the vents and fillets on the molded face.
    X base=x.offset(0,0,-8.);
    shard(base,p,5,Mat(BOARD,.81),STEEL,CASE,1.42);
    X a=base.rz(n==1?pi/2:0);
    if(n==1){
        gear(a.offset(-14,4,.5),29,22,-.81*T,.98);
        gear(a.offset(25,-12,.5),10,10,1.88*T,.99);
        gear(a.offset(-49,-14,.5),10,10,1.88*T,.83);
        block(a.offset(1.,45.,2),17,14,2,EBONY,STEEL,1,2);
        for(int j=0;j<6;j++)mark(a,{40.+j*5,-21,3},{32.+j*5,-12,3},1.7,Mat(STEEL,.91));
    }else{
        block(a.offset(0,4,1),63,32,1,EBONY,STEEL,1,3);
        for(int k=-6;k<=6;k++)mark(a,{k*4.,-8.,1.31},{k*4.,14.,1.31},1.7,ALLOY);
    }
    for(int j:{-1,1}){
        X v=a.stretch(j,1);
        for(int k=0;k<3;k++)mark(v,{9.+k*4,39.-k*4,1},{32.+k*4,16.-k*4,1},1.12,Mat(PEARL,.72));
        for(int k=0;k<6;k++)block(v.offset(26+6*k,-25,2),3.4,8,2,k%4==0?STEEL:CASE,STEEL,.46);
        ring(v.offset(85,-27,1),0,5.2,CASE,8);
    }
    for(int i=0;i<3;i++){
        V u=p[i],v=p[(i+1)%3];
        quad(x,u,v,v+V{0,0,-8},u+V{0,0,-8},glass(Mat(SMOKE,.76),.81));
    }
    facet(x,p,glass(Mat(SMOKE,1.07),opacity));
    for(int i=0;i<3;i++){
        V u=p[i],v=p[(i+1)%3];
        mark(x,u,v,2.04,Mat(FOIL,.89));
        mark(x,u*.924+V{0,0,.18},v*.924+V{0,0,.18},1.47,Mat(CASE,.92));
        mark(x,u*.886+V{0,0,.24},v*.886+V{0,0,.24},.9,Mat(ETCH,.84));
    }
    X t=x.rz(n==1?pi/2:0);
    for(int j:{-1,1})screw(t.offset(j*85,-27,.56),.97);
    double flash=.12+.65*pow(sat(sin(T*4.135-2.711)),7.);
    gleam(t.at({-85,-27,2}),silver*flash,2.37,.24);
    gleam(t.at({0,69,1}),silver*(.9*flash),2.38,.13);
    for(int j=0;j<5;j++)mark(t,{-16.+j*4,-24,.41},{-8.+j*4,-16,.41},1.41,Mat(PEARL,.78));
}
void armor(X x,const Poly& p){
    shard(x,p,13,Mat(CERAMIC,.99),Mat(CERAMIC,.67),CASE,4.12);
    // Circular recessed speaker ports cut through the ceramic.
    for(int row=0;row<5;row++)for(int col=0;col<5-row;col++){
        double u=-20.+col*13,v=19.-row*13.;
        double r=5.-.68*(row+col);
        X port=x.offset(u,v,.12);
        ring(port,0,r+1.86,Mat(CERAMIC,.5),9,.25);
        ring(port.offset(0,0,.31),0,r,INK,9,.46);
        ring(port.offset(0,0,.94),r,r+1.32,PEARL,7,0,.35,2.2);
    }
    mark(x,{-23,-49,.24},{47,21,.24},1.6,Mat(CERAMIC,.51));
    facet(x.offset(0,0,.43),{{-35,-32},{-23,-19},{-26,-12},{-35,-17}},Mat(CERAMIC,.49));
    for(int j:{0,1})screw(x.offset(j?45:-27,j?28:-46,.6),.78);
}
void folds(X x,const Poly& p){
    shard(x,p,6,CASE,Mat(STEEL,.65),CASE,2.);
    V apex=p[0]+V{0,0,2};
    for(int i=0;i<8;i++){
        auto seam=[&](int j){return mix(p[1],p[2],j/8.)+V{0,0,j%2?8.:.7};};
        tri(x,apex,seam(i),seam(i+1),Mat(NYLON,i%2?1.78:1.15,{},1,i*.67));
        if(i%2==1)wire(x,apex,seam(i),.66,Mat(STEEL,.81));
        wire(x,seam(i),seam(i+1),1.32,Mat(STEEL,.89));
    }
    ring(x.pos(apex*.76+V{0,0,4.8}),0,3.5,FOIL,9);
}
void connector(X x,const Poly& p){
    shard(x,p,11,Mat(BOARD,1.27),Mat(STEEL,.85),CASE,1.72);
    for(int j=0;j<9;j++){
        double width=14.+(4-abs(j-4))*6;
        X pin=x.offset(-14.,(j-4)*8.,1.);
        block(pin.offset(width*.34,0),width,4.4,1.3,Mat(ALLOY,1.15),STEEL,.76,1.);
        block(pin.offset(-2.,0,1.),6.,5.,1.,PEARL,STEEL,.5);
    }
    screw(x.offset(18,0,2.5),1.04);
}
void collection(X x,int n,const Poly& pts,double flash){
    switch(n){
    case 0:vacfilm(x,0,pts,.82);break;
    case 1:shellHalf(x,pts,1,.32);break;
    case 2:armor(x,pts);break;
    case 3:folds(x,pts);break;
    case 4:connector(x,pts);break;
    case 5:spoolTile(x,pts,flash);break;
    case 6:motorBay(x,pts);break;
    }
}
void deck(X x,const Poly& p,int n,double flash){
    if(n==5){spoolTile(x,p,flash);return;}
    if(n==0 || n==1){shellHalf(x,p,n,.52);return;}
    shard(x.offset(0,0,-6.1),p,4,Mat(BOARD,.94),CASE,CASE,2.);
    if(n==2){
        for(int k=0;k<4;k++){
            X motor=x.offset(-19.+k*12.,16.-k*9.,-3.8);
            block(motor,7.,14.,1.1,k%3==0?STEEL:CASE,STEEL,.6,1);
        }
        gear(x.offset(-14,-17,-5.5),15,12,T*2,.76);
    }
    if(n==6)for(int j=0;j<8;j++){
        X b=x.offset(j*10.-37,0,-3).rz(-.17);
        facet(b,box(6,18,2),ALLOY);
        facet(b.offset(-.7,.4,.1),box(5,16,1),INK);
    }
    facet(x,p,glass(Mat(SMOKE,n==3?.72:1.04),.5));
    for(int i=0;i<int(p.size());i++){
        V a=p[i],b=p[(i+1)%p.size()];
        wire(x,a,b,1.24,Mat(STEEL,.84));
        mark(x,a*.865+V{0,0,.14},b*.865+V{0,0,.14},1.25,Mat(ETCH,.79));
    }
    if(n==6){
        for(int j=0;j<12;j++)facet(x.offset(-17.+3.1*j,17.,.24),box(j%3?1.:2.,8.-j%2),Mat(PEARL,.82));
    }
}
void mirror(X x,const Poly& p,int n,double flash){
    // Stamped transport keys. A deep black anodized side, a milled channel,
    // a single brushed crown. The comb direction holds over both arrowheads.
    double dir=n<2?.75*pi:-.25*pi;
    double lift=pulse(n<2?3.245:3.134,.061);
    shard(x,p,13,Mat(CASE,.91),Mat(STEEL,.66),CASE,2.4);
    Poly rim,top;
    for(auto pt:p){rim.push_back(pt*.966);top.push_back(pt*.88);}
    X ledge=x.offset(0,0,2.1);
    shard(ledge,rim,3,Mat(STEEL,.72),Mat(FOIL,.84),CASE,2.63);
    Mat m(ALLOY,.83+.058*sin(n*2.2)+.22*lift,{},1,dir);
    shard(x.offset(0,0,4.8),top,3.25,m,Mat(FOIL,1.21),CASE,2.23,2.2);
    for(int j=0;j<int(p.size());j++){
        V v=p[j]*.91+V{0,0,2.59},u=p[(j+1)%p.size()]*.91+V{0,0,2.59};
        mark(x,v,u,1.55,Mat(CASE,.69));
        if(j==0 || j==2)mark(x,v*.914+V{0,0,3.15},u*.914+V{0,0,3.15},.94,Mat(FOIL,.92));
    }
    gleam(x.at(p[n%3]*.83+V{0,0,6}),silver*(.17*flash+.52*lift),3,.2*lift);
}
void kitePaper(X x,int n,const Poly& p){vacfilm(x,n,p,1.198);}
#include "fish.h"
