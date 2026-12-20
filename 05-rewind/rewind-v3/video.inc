// Depth cues stay on the native grid. Darken the recessed part of a joint,
// with a short secondary contact shadow down and to the right of its lip.
V accum[H][W];
void expose(int sample) {
    constexpr int offsets[][2]={{-1,0},{0,-1},{1,0},{0,1},{-2,-2},{2,2},{-2,2},{2,-2},{-4,-2},{3,-4},{0,5},{5,0}};
    for(int y=5;y<H-5;y++)for(int x=5;x<W-5;x++){
        double z=depth[y][x]; if(z<-10000)continue;
        double sum=0,shadow=0;
        for(auto& d:offsets){
            double dx=d[0],dy=d[1],dz=depth[y+d[1]][x+d[0]]-z;
            if(dz<.54)continue;
            double length=hypot(dx,dy);
            sum+=sat((dz-.56*length)/(1.9*length))*sat((52.-dz)/32.);
            if(dx<=0&&dy<=0)shadow+=smooth(.75*length,2.3*length,dz)*sat((35-dz)/28.);
        }
        pixels[y][x]=pixels[y][x]*max(.38,1.-sum*.048-.043*shadow);
    }
    for(auto [pt,col,r,s]:glints){
        int xx=int(pt.x), yy=int(pt.y);
        if(r<.01||xx<0||yy<0||xx>=W||yy>=H||depth[yy][xx]>pt.z+6)continue;
        int w=ceil(4*r+16*s);
        for(int j=max(0,yy-w);j<=min(H-1,yy+w);j++)
        for(int i=max(0,xx-w);i<=min(W-1,xx+w);i++){
            double dx=i+.5-pt.x,dy=j+.5-pt.y;
            double f=ridge((dx*dx+dy*dy)/sq(r));
            if(s>0)f+=.56*s*(ridge(dy*1.7)*ridge(dx/(r*2))+ridge(dx*1.7)*ridge(dy/r));
            pixels[j][i]=pixels[j][i]+col*f;
        }
    }
    for(int y=0;y<H;y++)for(int x=0;x<W;x++)accum[y][x]=sample?mix(accum[y][x],pixels[y][x],.5):pixels[y][x];
}
void render(int frame){
    // Bloom comes from the brightest portions of the signal.
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){
        V a=accum[y][x];
        double l=a.dot({.25,.64,.11}),mx=max({a.x,a.y,a.z});
        blurA[y][x]=a*(.081+.76*smooth(82,229,mx));
        V b=mix(a*V{.922,.938,.949},a*V{.994,.967,.944},smooth(52,185,l));
        double peak=max({b.x,b.y,b.z});
        if(peak>158)b=b*((158+82*(1-exp((158-peak)/96)))/peak);
        pixels[y][x]=b;
    }
    for(int r:{1,2,4,6}){
        for(int y=0;y<H;y++){
            V sum{};
            for(int x=-r;x<W;x++){
                if(x+r<W)sum=sum+blurA[y][x+r];
                if(x-r-1>=0)sum=sum-blurA[y][x-r-1];
                if(x>=0)blurB[y][x]=sum/(2*r+1);
            }
        }
        for(int x=0;x<W;x++){
            V sum{};
            for(int y=-r;y<H;y++){
                if(y+r<H)sum=sum+blurB[y+r][x];
                if(y-r-1>=0)sum=sum-blurB[y-r-1][x];
                if(y>=0){
                    blurA[y][x]=sum/(2*r+1);
                    if(r==2||r==6)pixels[y][x]=pixels[y][x]+blurA[y][x]*(r==2?.192:.181)*(.17+.83*sat(1.-pixels[y][x].y/225.))*V{1.09,.97,.85};
                }
            }
        }
    }
    constexpr int dmat[4][4]={{0,8,2,10},{12,4,14,6},{3,11,1,9},{15,7,13,5}};
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){
        V c=pixels[y][x];
        double l=c.dot({.26,.62,.12});
        if(l<1.){pixels[y][x]={};continue;}
        double d=(dmat[y%4][x%4]-7.5)*.72+(rnd(x,y,frame+71)-.5)*14;
        double amp=smooth(0.,55.,l);
        auto q=[&](double z){return max(0.,8.*round((z+d*amp)/8.));};
        pixels[y][x]={q(c.x),q(c.y),q(c.z)};
    }
    // Resolve the two 360x480 field samples, retaining pixel edges. The fine
    // luminance grain belongs to the optical transfer, not to the surface.
    static unsigned char out[H*2][W*2][3];
    for(int j=0;j<H*2;j++)for(int i=0;i<W*2;i++){
        int x=i/2,y=j/2;
        int xx=clamp(x+2*(i&1)-1,0,W-1),yy=clamp(y+2*(j&1)-1,0,H-1);
        V s=pixels[y][x],a=pixels[y][xx],b=pixels[yy][x],ab=pixels[yy][xx];
        V c=s*.766+(a+b)*.107+ab*.020;
        double l=c.dot({.22,.70,.08}),g=sqrt(sat(l/102.));
        double dust=((rnd(i,j,frame)-.5)+(rnd(j,i,frame+40)-.5))*21*g;
        double transfer=1.-.028*(j%2);
        c.x+=.092*(pixels[y][max(0,x-1)].x-s.x);
        c.z+=.087*(pixels[y][min(W-1,x+1)].z-s.z);
        auto byte=[&](double z){return (unsigned char)clamp(round(transfer*z+dust),0.,255.);};
        out[j][i][0]=byte(c.x);out[j][i][1]=byte(c.y);out[j][i][2]=byte(c.z);
    }
    fwrite(out,1,sizeof(out),stdout);
}
