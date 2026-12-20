// Seven reliefs, all cut to the same unit grid. No common metal outlines.
void mineral(X x,const Poly& p,bool ruby,double sparkle){
    const Finish m=ruby?BURGUNDY:AQUA;
    int n=ruby?4:6;
    V d{0,0,ruby?-10.:-16.};
    Mat side(m,.75);
    facet(x.pos(d),p,side);
    for(int i=0;i<3;i++){
        V a=p[i],b=p[(i+1)%3];
        quad(x,a,b,b+d,a+d,side);
        quad(x,a,b,b*.91+V{0,0,4},a*.91+V{0,0,4},Mat(m,.7+i*.37));
    }
    auto vertex=[&](int r,int c){
        V t=(p[0]*(n-r-c)+p[1]*c+p[2]*r)*(1./n);
        if(r*c*(n-c-r)==0)return t*.91+V{0,0,4};
        return t*.91+V{(rnd(r,c,2)-.5)*11.,(rnd(r,c,5)-.5)*8.,5.+rnd(r,c,14)*(ruby?10.:7.)};
    };
    for(int r=0;r<n;r++)for(int i=0;i<n-r;i++){
        V a=vertex(r,i),b=vertex(r,i+1),c=vertex(r+1,i);
        double s=rnd(r,i,4);
        tri(x,a,b,c,Mat(m,.6+s*.69));
        if(i<n-r-1)tri(x,c,b,vertex(r+1,i+1),Mat(m,1.25-s*.65));
        V z{0,0,.23};
        if(!ruby && (s>.74||i==0||i==n-r-1)){
            wire(x,a+z,c+z,.45,lit(cyan,.85));
            if(s>.84)wire(x,a+z,mix(a,b,.44)+z,.66,lit({217,252,255},.87),.2);
        }
        if(s>.65 && ruby)wire(x,a+z,b+z,.61,lit({255,143,116}),.29);
        if((i==1&&r==2)||(i==n-2&&r==0)){
            double b=pow(sat(cos(T*4.7+.16*a.x+1.4)),15.)+.35*sparkle;
            gleam(x.at(a+z),V{234,255,247}*b,3.1,.73*b);
        }
    }
    if(!ruby){
        for(int j=0;j<17;j++){
            V a=vertex(1+j%3,j%2+1);
            a=a+V{15*rnd(j,15)-8,14*rnd(j,23)-7,1.3};
            ring(x.pos(a),.7,1.4,lit(cyan),7);
        }
    }
}
void walnut(X x,const Poly& p){
    // Vary the bevel, then cut shallow parallel grooves down the end grain.
    shard(x,p,17,Mat(WALNUT,1.06),Mat(WALNUT,.82),Mat(WALNUT,.72),4.1);
    for(int i=0;i<3;i++){
        V a=p[i],b=p[(i+1)%3];
        wire(x,a+V{0,0,-12},b+V{0,0,-12},.85,lit({61,29,11}));
    }
    for(int i=0;i<4;i++){
        double y=-48+i*28.;
        double xx=15+7*sin(i*.85);
        V a={xx,y,.29};
        for(int j=1;j<9;j++){
            V b={xx+1.5*sin(.73*j+i)+1.6*j/9.,y+j*3.1,.29};
            wire(x,a,b,.56,lit({59,27,15}));
            a=b;
        }
    }
}
void bead(X x,double r,double brightness){
    int sides=r>7?10:7, rings=r>7?6:4;
    auto sphere=[&](int i,int j){
        double a=tau*i/sides,h=pi*(double(j)/rings-.5);
        return polar(a,r*cos(h),r*sin(h));
    };
    Mat pearl(SEED,brightness*.86,x.p);
    for(int k=0;k<sides;k++)for(int h=0;h<rings;h++)
        quad(x,sphere(k,h),sphere(k+1,h),sphere(k+1,h+1),sphere(k,h+1),pearl);
}
struct Pearl {V p; double r;};
vector<Pearl> makePearls(){
    vector<Pearl> group;
    for(int k=0;k<1450;k++){
        double u=105*rnd(k,26),v=105*rnd(k,91);
        if(u+v>=107)continue;
        V spot={u-35.7,35.7-v,0};
        double r=min({u+.8,v+.8,(107.-u-v)*.707+.8,12.+4*rnd(k,72)});
        for(auto q:group)r=min(r,(q.p-spot).len()-q.r+.48);
        if(r>1.65 && (k>70 || r>6.3))group.push_back({spot,r});
    }
    return group;
}
void pearls(X x,const Poly& p){
    static auto group=makePearls();
    shard(x,p,4,lit({69,57,63}),Mat(CLOCKWORK,.77),CASE,2);
    for(auto beadlet:group){
        double r=beadlet.r;
        V pt=beadlet.p;
        X b=x.pos(pt+V{0,0,.47*r+.8});
        bead(b,r,.84+.18*rnd(int(pt.x),int(pt.y)));
        double spec=pow(sat(sin(T*3.68+pt.y+pt.x*.35)),23.);
        if(r>6 && spec>.015)gleam(b.at(V{-.35,-.59,.72}*r),cream*spec*.8,2.2,spec*.64);
    }
}
void sheetMusic(X x,Poly p){
    // Fold a paper corner into a raised ridge. Staves and notes sit on the flat leaf.
    shard(x,p,3,Mat(SCORE,.91),Mat(SCORE,.68),SCORE,.7);
    V a=mix(p[0],p[2],.62), b=mix(p[1],p[2],.41), ridge=mix(a,b,.59)+V{0,1,6};
    tri(x,p[2],a,ridge,Mat(SCORE,.81));tri(x,p[2],b,ridge,SCORE);
    tri(x,a,b,ridge,Mat(SCORE,1.24));
    for(int i=0;i<2;i++){
        X leaf=x.offset(-16.5,-24.+i*19,.25);
        for(int k=0;k<5;k++){
            double end=26.+k*3+i*8;
            mark(leaf,{0.,k*3.,0},{end,k*3.,0},1.,lit({77,59,41}));
        }
        for(int k=0;k<3;k++){
            X note=leaf.offset(5.+k*10,(k==1?4:8)+i*1.4,.2);
            ring(note.stretch(1.35,1).rz(.3),0,2.3,INK,7);
            mark(note,{1.7,0,0},{1.7,-11,0},1.42,INK);
            if(k==0)mark(note,{1.6,-11.,0},{11.,-15.,0},2.7,INK);
        }
    }
    diamond(x.offset(-12,22,3.4),4.,lit({178,29,13}));
}
void gear(X x,double r,int n,double twist){
    x=x.rz(twist);
    ring(x,.6*r,r,CLOCKWORK,2*n,1.55);
    ring(x,.49*r,.61*r,Mat(CLOCKWORK,.71),2*n,.55);
    ring(x.offset(0,0,1.65),.84*r,.9*r,lit({250,204,103}),2*n);
    for(int j=0;j<n;j++){
        X t=x.rz(j*tau/n);
        block(t.offset(1.02*r,0,1.53),.25*r,r*3.17/n,3,CLOCKWORK,GOLD,.48);
        if(!(j%2))mark(t,{0,0,1.},{r*.61,0,1.},r*.155,Mat(CLOCKWORK,1.13));
    }
    ring(x.offset(0,0,1.3),0,r*.26,GOLD,10,1.);
    screw(x.offset(0,0,2.53),.82);
}
void brass(X x,const Poly& p){
    shard(x,p,10,Mat(CLOCKWORK,.9),Mat(CLOCKWORK,1.13),Mat(CLOCKWORK,.7),2.);
    facet(x.offset(0,0,.24),box(90,43,13),lit({57,30,15}));
    for(int j=0;j<3;j++){
        double y=j==1?-6.:5.;
        gear(x.offset((j-1)*29.,y,1),j==1?12.:16.,j==1?10:14,(j==1?-1.4:1.)*T*.71);
    }
    for(int s:{-1,1}){
        X a=x.stretch(s,s);
        for(int k=0;k<3;k++)mark(a,{48.+k*4.,3.,.52},{61.+k*4.,16.,.52},2.3,lit({72,34,9}));
        screw(a.offset(49,19,1.6),.76);
    }
}
void spoolTile(X x,const Poly& pts,double flash,double watch){
    shard(x,pts,8,EBONY,CASE,EBONY,2.);
    for(int i=0;i<4;i++)screw(x.pos(pts[i]*.82).offset(0,0,1),.82);
    spool(x.offset(0,0,2.4),-.75*T-4.3*step(1.77,2.27)-7.4*step(2.44,3.45)-6*step(4.43,5.45),.095+.65*flash,watch);
    double l=1-step(1.99,2.37);
    if(l>.01)tape(x,[&](double t){
        double h=t*l;return V{-30+6*h+15*sin(5.8*h),-10+105*h,3+9*sin(6*h+T)*h};
    },21,8,6.1*l,T*.7);
}
void collection(X x,int n,const Poly& pts,double flash){
    switch(n){
    case 0: mineral(x,pts,false,flash); break;
    case 1: walnut(x,pts); break;
    case 2: pearls(x,pts); break;
    case 3: mineral(x,pts,true,flash); break;
    case 4: sheetMusic(x,pts);break;
    case 5: spoolTile(x,pts,flash,0);break;
    case 6: brass(x,pts);break;
    }
}

// The silhouettes remain tangrams. When the pieces spin, a new material
// catches the light on the far side: brushed metal, dichroic foil, scales, paper.
void deck(X x,const Poly& p,int n,double flash){
    if(n==5){spoolTile(x,p,flash,0);return;}
    Finish face[]={ALLOY,ALLOY,WALNUT,BURGUNDY,WALNUT,EBONY,EBONY};
    shard(x,p,10,Mat(face[n],n==0?1.22:1),STEEL,EBONY,1.75);
    if(n==6){
        for(int j=0;j<8;j++){
            X b=x.offset(j*10.-37,0,.7).rz(-.17);
            facet(b,box(6,18,2),ALLOY);
            facet(b.offset(-.7,.4,.1),box(5,16,1),INK);
        }
    }
    if(n==0 || n==1){
        X a=x.rz(n==1?pi/2:0);
        mark(a,{-86,-29,.26},{86,-29,.26},2,lit({37,40,44}));
        for(int i=0;i<5;i++){
            mark(a,{-44.+i*4,-3,.21},{-33.+i*4,8,.21},2.5,lit({44,46,52}));
        }
        for(int j:{-1,1})screw(a.offset(j*87,-30,1),.72);
    }
}
void mirror(X x,const Poly& p,int n,double flash){
    shard(x,p,12,Mat(PRISM,.86),Mat(ALLOY,.94),PRISM,3.6,4);
    V mid{6,-4,14.};
    for(int i=0;i<int(p.size());i++){
        V a=p[i]*.87+V{0,0,1.55};
        V b=p[(i+1)%p.size()]*.87+V{0,0,1.55};
        V c=mix(a,b,.5)+V{0,0,4};
        tri(x,a,c,mid,Mat(PRISM,1.05,{},1.7));
        tri(x,c,b,mid,Mat(PRISM,.76,{},1.3));
        wire(x,p[i]*.955+V{0,0,.3},p[(i+1)%p.size()]*.955+V{0,0,.3},.83,PEARL);
    }
    double speed=pulse(3.103+.018*n,.053)+pulse(3.264-.011*n,.04);
    gleam(x.at(p[n%3]*.905+V{0,0,4}),silver*(.24*flash+.46*speed),4.9,.69*speed);
}
void scalePlate(X x,double r,double shine,double tint){
    // Rounded metal scales with a raised middle and a brass lip.
    V c={-r*.04,0,r*.26},base{-r,0,.1};
    for(int i=0;i<5;i++){
        V u=polar(-pi*.5+i*pi/5,1)*V{r*.92,r*.81,1};
        V v=polar(-pi*.5+(i+1)*pi/5,1)*V{r*.92,r*.81,1};
        tri(x,c,u,v,Mat(SCALEMAIL,shine+.12*cos(i)));
        if(i==0)tri(x,base,c,u,Mat(SCALEMAIL,shine*.82));
        if(i==4)tri(x,base,c,v,Mat(SCALEMAIL,shine*.94));
        mark(x,u+V{0,0,.38},v+V{0,0,.38},1.37,lit(mix({36,103,100},{238,193,84},tint),shine));
    }
}
void fishplate(X x,int n,const Poly& p,double flash,double eye){
    if(n==5){
        shard(x,p,9,Mat(SCALEMAIL,1.22),CLOCKWORK,ALLOY,3.65);
        ring(x.offset(0,0,1),35,38,CLOCKWORK,21,2.2);
        spool(x.offset(0,0,2.4),T*.94,.07+.35*flash,eye);
        return;
    }
    if(n<2){
        shard(x,p,10,Mat(SCALEMAIL,.94),Mat(CLOCKWORK,.98),EBONY,1.87);
        X body=x.rz(n==0?-pi:pi*.5).stretch(1,n==0?1:-1);
        for(int row=0;row<=5;row++){
            double y=27-15*row,span=108-(36-y)-9;
            int extent=int(span/20);
            double stagger=(row%2==0?0:.38);
            for(int col=extent;col>=-extent;col--){
                double pos=(col+stagger)*20;
                if(abs(pos)>span) continue;
                double shine=.73+.42*rnd(row,col,n)+.11*cos(row+T*6);
                scalePlate(body.offset(pos,y,1.2),10.85,shine,.36+.48*rnd(row,21));
            }
        }
        for(int s:{-1,1}){
            V a{-s*101.,34,1},b{0,-68,1};
            mark(body,a,b,2.,CLOCKWORK);
            for(int i=0;i<8;i++){
                X d=body.pos(mix(a,b,.08+.11*i)).offset(0,0,1);
                diamond(d,1.58,lit({235,234,174}));
            }
        }
        for(int j=0;j<3;j++){
            V l={45.*(j-1),16-13.*(j%2),5.15};
            double k=pow(sat(sin(6*T+2.1*j+4.67*n)),15.);
            gleam(body.at(l),cyan*k,3.6,.48*k);
        }
        return;
    }
    // Rays of copper and lacquer over the three thin fins.
    shard(x,p,5,n==2?Mat(CLOCKWORK,1.12):Mat(BURGUNDY,1.1),CLOCKWORK,EBONY,2);
    if(n==6){
        for(int j=0;j<10;j++)
            mark(x,mix(p[0],p[1],.1+.09*j)*.86+V{0,0,1},mix(p[3],p[2],.1+.09*j)*.86+V{0,0,1},2.5,CLOCKWORK);
    }else{
        for(int j=0;j<9;j++){
            V src=p[n==3?2:0],a=p[n==3?0:1],b=p[n==3?1:2];
            V end=mix(a,b,(j+1.)/10);
            wire(x,mix(src,end,.13)+V{0,0,.5},mix(src,end,.94)+V{0,0,.45},.45,j%2?CLOCKWORK:Mat(GOLD,1.34),1.49);
        }
    }
}
void kitePaper(X x,int n,const Poly& p){
    shard(x,p,3,Mat(WASHI,1.,centroid(n)*(-U)),Mat(WALNUT,.83),SCORE,1.1,n==5?4.:7.);
    for(int i=0;i<int(p.size());i++){
        V a=p[i],b=p[(i+1)%p.size()];
        wire(x,a,b,1.15,Mat(WALNUT,1.29));
    }
}
