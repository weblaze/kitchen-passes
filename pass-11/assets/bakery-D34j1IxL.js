import{$ as e,K as t,P as n,Q as r,Z as i,f as a,lt as o,mt as s,nt as c,pt as l,vt as u,xt as d}from"./index-Dp2Ge6O8.js";import{t as f}from"./gantry-nkfleZUy.js";var p=class extends a{static name=`Brush and flats`;constructor(e){super(e,`pastry`),this.spot=[18.7,0,19.35,0],this.heads={chef:{Head:1},guest:{Head:1}},this.sun=[.75,.72,.28],this.span=11,this.ss=1.8,this.mix=0,this.rain=0,this.look=`
// crazy paving: nearest and second nearest stone
vec3 stones(vec2 p){vec2 n=floor(p),f=fract(p);float a=8.,b=8.;vec2 id=n;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j);vec2 o=.5+.40*(vec2(h1(n+g),h1(n+g+31.7))*2.-1.);float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}return vec3(b-a,h1(id),h1(id+5.));}
// the inks in the shop: anything else has to be mixed out of dots
const vec3 PAPER=vec3(.965,.925,.845),YEL=vec3(.990,.800,.030),RED=vec3(.930,.170,.125),TEA=vec3(.075,.480,.430),BLU=vec3(.250,.545,.790),INK=vec3(.055,.040,.036);
float dot45(vec2 px,float p){vec2 h=mat2(.7071,.7071,-.7071,.7071)*px/p;return .5+.25*(cos(6.2832*h.x)+cos(6.2832*h.y));}
float dotsq(vec2 px,float p){vec2 h=px/p;return .5+.25*(cos(6.2832*h.x)+cos(6.2832*h.y));}
void mixing(vec3 c,out vec3 A,out vec3 B,out float cov){float l=Lu(c),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),s=(mx-mn)/max(mx,.01),h=0.;B=RED;cov=0.;A=PAPER;
  if(l<.055){A=INK;return;}
  if(s<.24){B=INK;cov=clamp((.62-l)*.95,0.,.62);return;}
  if(mx==c.r)h=mod((c.g-c.b)/(mx-mn),6.);else if(mx==c.g)h=(c.b-c.r)/(mx-mn)+2.;else h=(c.r-c.g)/(mx-mn)+4.;h*=60.;
  if(h<17.||h>338.){if(s<.55&&l>.30){cov=.40;}else{A=RED;B=INK;cov=l<.11?.42:0.;}}
  else if(h<42.){if(s<.52&&l>.35)cov=.26;else if(l>.30){A=YEL;cov=.44;}else{A=RED;B=INK;cov=.36;}}
  else if(h<68.){A=s<.45?PAPER:YEL;B=YEL;cov=s<.45?.35:0.;}
  else if(h<190.)A=TEA;else if(h<262.)A=BLU;else{A=RED;B=BLU;cov=.45;}}
// a stroke laid down and lifted: fat in the middle, nothing at the ends
float lick(vec2 q,float k){float x=q.x*15.,n=floor(x);float y=q.y*(2.6+1.2*h1(vec2(n,2.)))+h1(vec2(n,7.))*5.;float m=floor(y),f=fract(y);float t=sin(3.1416*clamp((f-.06)/.86,0.,1.));float on=step(h1(vec2(n,m)),k*1.25);return on*step(abs(fract(x)-.5+.12*sin(y*6.)),.40*t*clamp(k*1.3,.25,1.));}
vec3 look(Px g){vec3 ink=INK;if(g.sky)return ink;vec2 px=gl_FragCoord.xy/uPx;
  vec2 j=(vec2(vn(px/15.),vn(px/15.+40.))-.5)*1.7*uPx/uRes;float wb=.62+.95*vn(px/24.);vec2 e=edgeP(uv0+j,1.5*uPx*wb,.72);vec2 o=edgeP(uv0+j*.6,2.7*uPx*wb,-1.);float line=max(max(e.x,e.y*.95),o.x);
  vec3 c=g.c;float pic=step(.8,g.unl)*step(g.unl,.9),ab=1.-step(.5,g.unl);if(pic>.5)c=mix(c,floor(c*6.+.5)/6.,.6)*1.04;
  vec2 q=flatten(g.W,g.N);float nl=dot(g.N,uSun);float floor_=step(.9,g.N.y)*step(g.W.y,.02);
  float sh=clamp((g.lit-.16-.06*g.N.y)/max(.92*nl,.05),0.,1.);
  vec2 k=q*21.;vec2 id=floor(k);vec2 f=fract(k)-.5-(vec2(h1(id),h1(id+7.))-.5)*.55;float d=length(f*vec2(1.,1.25));
  float deep=(1.-smoothstep(.30,.40,sh+.26*(vn(q*13.)-.5)))*step(.10,nl);float back=1.-step(.10,nl);
  if(ab>.5){
    vec3 A,B;float cov;
    if(abs(g.N.y)<.1&&g.W.y<1.09&&(g.W.z<12.07&&g.W.x>10.5||g.W.x<10.58)&&dot(c,vec3(1.))>2.2){vec2 t=vec2((g.W.z<12.07?g.W.x:g.W.z)*3.0,g.W.y*1.83);vec2 u=floor(vec2(t.x+t.y,t.x-t.y));float w=mod(u.x+u.y,2.);A=w>.5?YEL:RED;B=INK;cov=0.;vec2 r=fract(vec2(t.x+t.y,t.x-t.y));line=max(line,step(min(min(r.x,1.-r.x),min(r.y,1.-r.y)),.020));}
    else if(floor_>.5&&g.unl<.05&&dot(c,vec3(1.))>2.2){vec3 s=stones(q*5.6);A=PAPER;B=RED;cov=s.y>.68?.22:s.y<.08?.36:0.;if(s.z>.965){A=YEL;cov=0.;}float gap=1.-smoothstep(.055,.105,s.x+.05*(vn(q*40.)-.5));line=max(line,gap);float chip=step(.90,h1(id+3.))*step(d,.17);line=max(line,chip*.9);
      if(deep>.5&&!(s.x>.17&&s.y>.80&&vn(q*9.)>.42))A=B=INK;}
    else mixing(c,A,B,cov);
    // which way a tone is made depends on the ink under it
    float lp=Lu(A);bool red=distance(A,RED)<.05,pap=distance(A,PAPER)<.05;
    float base=B==INK?dotsq(px,5.2):dot45(px,6.4);c=mix(A,B,step(1.-cov,base));
    float gath=smoothstep(.36,.82,vn(q*vec2(2.3,3.1)+3.)+.34*smoothstep(.60,.0,g.W.y));
    float tone=floor_>.5?0.:max(back*(.34+.52*gath),(1.-deep)*step(.10,nl)*smoothstep(.95,.36,sh)*.62);
    if(floor_>.5){float fr=smoothstep(.96,.42,sh)*(1.-deep);line=max(line,step(d,.52*fr)*step(.16,vn(q*3.)));}
    else if(red)c=mix(c,ink,step(1.-tone,dotsq(px,5.2)));
    else if(pap){vec2 sq=px/5.4;vec2 si=floor(sq);float sd=length(fract(sq)-.5-(vec2(h1(si),h1(si+3.))-.5)*.42);float cv=tone;c=mix(c,ink,cv<.60?step(sd,.62*sqrt(cv)):1.-step(sd,.44*sqrt(max(1.-cv,0.))));}
    else if(lp>.03){c=mix(c,ink,lick(q,tone));c=mix(c,ink,step(.80,tone+.12*vn(q*9.)));}
    if(floor_<.5)c=mix(c,ink,deep*.98);
    float lf=smoothstep(.0,.10,g.c.g-max(g.c.r,g.c.b));if(lf>.5&&abs(g.N.x)<.98){vec2 v=vor(q*13.);c=mix(c,ink,step(.42,v.x+.35*(1.-nl)-.12*vn(q*4.)));}
    line=max(line,step(.945,h1(id+11.))*step(d,.15)*step(.52,vn(q*1.4))*(1.-floor_)*.9);
  }
  line=max(line,smoothstep(.12,.45,g.ink)*.92*ab);c=mix(c,vec3(1.,.95,.75),g.em*.35);return mix(c,ink,clamp(line*1.15,0.,1.));}`}build(a,f){let p=(e,t,n)=>{let r=new l;return r.moveTo(-e,0),r.quadraticCurveTo(-e*1.1,t*.5,n,t),r.quadraticCurveTo(e*1.1,t*.42,e,0),new s(r)};this.fl=[[`#d8261c`,.2,.56],[`#ee7a1c`,.15,.42],[`#f6b40e`,.1,.27]].flatMap(([e,t,n],r)=>[-2,-1,0,1,2].map(i=>{let a=this.add(p(t,n,0),e,{unlit:1,emit:.3,side:2});return a.position.set(22.2+i*.22,1.51,14.93+r*.02),a.userData={i,l:r},a})),this.ticks.push(e=>{let t=Math.floor(e*9);for(let e of this.fl){let n=Math.sin(t*1.7+e.userData.i*2.3+e.userData.l);e.scale.set(1,1+n*.25+(this.hot>0?.7:0),1),e.rotation.z=Math.cos(t*1.1+e.userData.i)*.12}}),this.ticks.push((e,t)=>{this.hot=Math.max(0,(this.hot||0)-t)});let m=this.whisk=new i;for(let e=0;e<4;e++){let t=this.add(new u(.19,.012,6,28).scale(1,1.4,1),`#fbf4e2`);t.rotation.y=e*Math.PI/4,m.add(t)}m.position.set(11.5,1.12,15.15),this.scene.add(m);let h=new e(new r(1,2),this.mat({color:`#fbf4e2`,unlit:.2}),26),g=new c,_=new o,v=new d,y=new d;h.layers.enable(1),h.frustumCulled=!1,this.scene.add(h),this.ticks.push((e,t)=>{this.mix=Math.max(0,this.mix-t),m.rotation.y+=t*(this.mix>0?17:.4),m.position.x=11.5+(this.mix>0?Math.sin(e*17)*.06:0);for(let t=0;t<26;t++){let n=(e*.55+t/26)%1,r=this.mix>0?Math.sin(n*3.14)*.14*(.6+t*7%5*.15):0;g.compose(v.set(11.5+Math.sin(t*2.4)*(.25+n*.7),1.15+n*1.1,15.2+Math.cos(t*2.4)*(.25+n*.7)),_,y.setScalar(r+1e-4)),h.setMatrixAt(t,g)}h.instanceMatrix.needsUpdate=!0,this.mix>0&&(this.bz=(this.bz||0)+t)>.5&&(this.bz=0,this.play.phys.boom(11.6,0,16.2,1.5,.5))});let b=new e(new n(.045,.016,.016),this.mat({color:`#ffffff`}),260),x=Array.from({length:260},()=>({x:0,y:-9,z:0,v:0,a:Math.random()*6})),S=new t,C=[`#d8261c`,`#f6b40e`,`#2f7d3a`,`#3a74c0`,`#f2a3a0`].map(t=>{let n=new e(b.geometry,this.mat({color:t}),52);return n.frustumCulled=!1,n.layers.enable(1),this.scene.add(n),n});this.sprinkle=e=>{for(let t of x){let n=Math.random()*6.28,r=Math.sqrt(Math.random())*1.5;t.x=e.x+Math.cos(n)*r,t.z=e.z+Math.sin(n)*r,t.y=2.2+Math.random()*2,t.v=0}},this.ticks.push((e,t)=>{x.forEach((e,n)=>{e.y>.02&&(e.v-=9*t,e.y=Math.max(.012,e.y+e.v*t),e.a+=t*7,e.y<=.012&&e.v<-2&&(e.v*=-.25,e.y=.021)),g.compose(v.set(e.x,e.y,e.z),_.setFromEuler(S.set(e.y>.03?e.a:0,e.a,0)),y.setScalar(e.y<-1?1e-4:1)),C[n%5].setMatrixAt(Math.floor(n/5),g)});for(let e of C)e.instanceMatrix.needsUpdate=!0}),_.identity()}work(e,t){let n=Math.sin(t*4);e.bend(`RightArm`,-38+5*n,0,66-e.drop),e.bend(`LeftArm`,-38-5*n,0,-(66-e.drop)),e.elbow(`Right`,56-8*n),e.elbow(`Left`,56+8*n),e.bend(`Head`,14,0,0)}camera(e,t,n,r){f(this,e,t,n,r,{yaw:.56,pitch:-.62,fov:11.5,tall:15,swing:.6})}};export{p as default};