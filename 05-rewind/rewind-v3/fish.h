// The upper and lower ceramic shells share the same die. A graphite chassis
// shows at the joints. The eye keeps the six-key silhouette of a tape hub.
void fishplate(X x,int n,const Poly& p,double flash,double eye){
    if(n==5){
        shard(x,p,13,CASE,Mat(STEEL,.69),CASE,2.9);
        Poly shell;
        for(V pt:p)shell.push_back(pt*.95);
        shard(x.offset(0,0,3.4),shell,4.8,CERAMIC,Mat(CERAMIC,.68),CASE,3.1);
        // Nose sensor, flange holes and a small chip going through the glaze.
        for(int j:{-1,1}){
            ring(x.offset(0,j*42.,3.7),0,2.6,CASE,8);
            ring(x.offset(0,j*42.,3.9),0,1,STEEL,7);
        }
        mark(x,{-51,0,4},{-31,0,4},2.4,CASE);
        facet(x.offset(0,0,3.8),{{16,-35},{20,-32},{14,-29}},lit({66,65,59}));
        mark(x,{16,-32,4},{9,-25,4},.94,CASE);
        // The aperture sits in a stepped black rubber seat.
        X seat=x.offset(-1,-1,4);
        ring(seat,28,33,Mat(CERAMIC,.52),20,.2);
        ring(seat,0,31.8,CASE,24,.75);
        ring(seat.offset(0,0,1),24,29.8,Mat(STEEL,.8),24,1.9);
        X wheel=seat.offset(0,0,3).rz(.34*T+1.14*eye);
        ring(wheel,0,26.7,INK,24,.22);
        for(int j=0;j<6;j++){
            X lug=wheel.rz(j*pi/3);
            facet(lug.offset(25.7,0,.96),box(4.2,5.8,.85),Mat(ALLOY,.95));
            facet(lug.offset(26.,0,1.18),box(1.95,3.8),CASE);
        }
        if(eye<.015)return;
        X lensX=seat.offset(0,0,5).scale(.7+.3*eye);
        // The underside gathers transmitted light, the upper cap stays smoked.
        ring(lensX,0,22.6,LACQUER,21,.8);
        for(int j=0;j<24;j++){
            double a=j*tau/24;
            double tint=sat(.32+.49*sin(a)+.26*cos(a-.7-.24*sin(T*8.5)));
            V hue=mix({98,38,12},{238,134,43},tint);
            ring(lensX.offset(0,0,1),14.1,21.,lit(hue,.85+.16*rnd(j,8)),1,1.,a,tau/24);
            ring(lensX.offset(0,0,2),19.6,20.8,lit(hue,1.25),1,.2,a,tau/24);
            ring(lensX.offset(0,0,1),7,14.2,lit(hue,.39+.21*tint),1,.1,a,tau/24);
        }
        X pupil=lensX.offset(-1.85-.9*cos(6*T),-.87,3);
        ring(pupil,0,11.54,INK,16);
        ring(pupil.offset(0,0,.37),8,10,lit({62,39,27}),14,.2,1.63,2.5);
        ring(lensX.offset(0,0,4),15,18.7,lit({231,192,143},.78),7,.12,3.3+.2*sin(T*7),1.27);
        X glint=lensX.offset(-8+1.27*sin(7*T),-8,4.7);
        facet(glint.rz(.4),box(6.5,3.4,1),lit({250,246,218}));
        ring(glint.offset(7,-3,0),0,1.77,lit({201,221,224}),7);
        gleam(glint.p,V{246,205,155}*(.16+.1*flash),2.5,.11);
        return;
    }
    if(n<2){
        X body=x.rz(n==0?-pi:pi*.5).stretch(1,n==0?1:-1);
        shard(x,p,11.6,CASE,Mat(STEEL,.63),CASE,1.71);
        // Cut a sequence of swept, interleaved gill covers in the tile plane.
        // All the cuts are continuous across the lateral line.
        auto clip=[](Poly v,double u,double sense){
            Poly q;
            for(unsigned i=0;i<v.size();i++){
                V a=v[i],b=v[(i+1)%v.size()];
                auto d=[&](V pt){return sense*(pt.x+.30*(pt.y-34)-u);};
                double da=d(a),db=d(b);
                if(da>=0)q.push_back(a);
                if((da<0)!=(db<0))q.push_back(mix(a,b,da/(da-db)));
            }
            return q;
        };
        double cuts[]={-111,-48,-5,34,65,111};
        double level[]={.99,1.07,.91,1.025,.84};
        for(int i=4;i>=0;i--){
            auto v=clip(clip({{-105,34},{0,-71},{105,34}},cuts[i]+1.17,1),cuts[i+1]-.9,-1);
            if(v.size()<3)continue;
            double gain=level[i]*(n?1.14:1.);
            V uv{17.*i-38*n,-31.*n-12*i,0};
            X plate=body.offset(0,0,4.9-.46*i);
            shard(plate,v,5.4,Mat(CERAMIC,gain,uv),Mat(CERAMIC,.61*gain,uv),CASE,2.7,3.5);
            if(i>0){
                double u=cuts[i]+6.2;
                V a{u+.3*7,27,2.1};
                ring(plate.pos(a),0,2.1,CASE,7);
                ring(plate.pos(a+V{0,0,.12}),0,.87,STEEL,6);
            }
        }
        if(n==0){
            // Twin cooling slots at the shoulder and flaked leading edge.
            for(int j=0;j<2;j++){
                V a={-22.+6*j,-29,8.65},b={-27.+6*j,-12,8.65};
                mark(body,a,b,2.65,CASE);
            }
            facet(body.offset(0,0,7),{{30,-40},{34,-36},{27,-32}},lit({75,69,60}));
            mark(body,{30,-36,7.1},{21,-30,7.1},1.17,lit({94,85,70}));
            mark(body,{21,-30,7.1},{18,-22,7.1},.91,lit({114,95,76}));
        }
        return;
    }
    // Pleated titanium spans. Folds are actual ridges with alternating normals.
    shard(x,p,4.7,Mat(STEEL,.47),STEEL,CASE,1.3);
    int count=n==6?7:6;
    auto rail=[&](double t,bool trailing){
        if(n==6)return (trailing?mix(p[3],p[2],t):mix(p[0],p[1],t))*.96;
        int root=(n==4?0:n==3?1:2);
        V far=mix(p[(root+1)%3],p[(root+2)%3],t);
        return mix(p[root],far,trailing?.966:.09)*.99;
    };
    for(int i=0;i<count;i++){
        double a=i/double(count),b=(i+1.)/count,c=(a+b)*.5;
        V q{0,0,.31},peak{0,0,4.64};
        V e=rail(a,false)+q,f=rail(a,true)+q,g=rail(c,true)+peak,h=rail(c,false)+q*4;
        V k=rail(b,false)+q,l=rail(b,true)+q;
        quad(x,e,f,g,h,Mat(ALLOY,.97));
        quad(x,h,g,l,k,Mat(STEEL,.92));
        wire(x,h,g,.68,Mat(STEEL,1.23),1.1);
        if(i==0||i==count-1)
            wire(x,i?l:f,i?k:e,1.98,Mat(CERAMIC,.89),1.42);
    }
}

void pectoral(X wing){
    // A miniature folded blade on a rubber bushing.
    Poly wingShape={{-38,0},{17,-16},{46,-12},{28,14},{6,21}};
    shard(wing,wingShape,6,CASE,CASE,INK,1.36);
    V a={-34,0,1.1},b={39,-10,1},c={25,11,1},d={7,18,1},e={17,-13,1},p={3,0,8.1};
    tri(wing,a,e,p,Mat(CERAMIC,.90));tri(wing,e,b,p,Mat(CERAMIC,.82));
    tri(wing,b,c,p,Mat(ALLOY,.83));tri(wing,c,d,p,STEEL);tri(wing,d,a,p,Mat(STEEL,.82));
    wire(wing,a,p,1.2,STEEL);
    wire(wing,p,b,1.45,STEEL);
    X pivot=wing.offset(-22,-.2,4.65);
    ring(pivot,0,5.1,CASE,10,.54);
    ring(pivot.offset(0,0,.83),0,2.8,STEEL,8,.35);
}
