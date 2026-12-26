import{A as e,M as t,f as n,gt as r,ht as i,j as a,k as o,rt as s,w as c,xt as l}from"./index-Dp2Ge6O8.js";import{t as u}from"./bits-BgmcCRVW.js";var d=e=>`vec3(${[1,3,5].map(t=>(parseInt(e.slice(t,t+2),16)/255).toFixed(4)).join(`,`)})`,f=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),p=[[`#ffffff`,0,`#ecc6e2`,`#fcf6c8`,`#7a63b4`],[`#d8784a`,.72,`#d98f7c`,`#f3d79a`,`#94405c`],[`#e59bb8`,.66,`#c9a6dc`,`#ffd9c8`,`#5c5fa8`],[`#6f7fc4`,.84,`#4d5aa8`,`#8fd0cc`,`#232a66`]].map(([e,t,n,r,i])=>({uT:[...f(e),t],uMd:f(n),uFr:f(r),uSd:f(i)})),m={table:{pull:.02,reach:3.7,lens:44,eye:1.55,tilt:-.04,crease:.8,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
vec3 look(Px g){const vec3 K=${d(`#060507`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,sky=abs(g.glow*255.-80.)<.5;if(!g.sky&&!ink&&!sky){float d=dot(g.N,MINE(g));float s=who?step(d,-.42):step(g.lit,.5);if(abs(g.glow*255.-81.)<.5&&dot(g.N,uSunW)<=.02)s=step(g.N.y,-.5);c=mix(c,K,s);}
  float l=ol(uv0,3.5*wob(g.W),.85,.75,4.,.35);vec4 k=sk(uv0);c=mix(c,K,k.r);c=mix(c,vec3(1.),k.g);return mix(c,K,l);}`},office:{pull:.024,reach:3.9,lens:44,eye:1.6,tilt:-.05,crease:.7,ref:5,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#0a080c`)};vec3 c=g.c;bool ink=g.unl>.97,shell=abs(g.glow*255.-80.)<.5;if(!g.sky&&!ink&&!(shell&&g.N.y<.5)&&(g.unl>.15&&g.unl<.25?drop(uv0,normalize(vec2(-.62,.78)),.020,.03,.15):drop(uv0,normalize(vec2(-.62,.78)),.034,.03+.008*g.z,.26))>.5)c=K;
  float l=ol(uv0,3.7,1.,1.,5.,.14);vec4 k=sk(uv0);return mix(c,K,max(l,k.r));}`},pastry:{pull:.02,reach:3.9,lens:46,eye:1.6,tilt:-.05,crease:.72,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
vec3 look(Px g){const vec3 K=${d(`#140a0c`)};vec3 c=g.c;bool ink=g.unl>.97,shell=abs(g.glow*255.-80.)<.5,who=g.unl>.15&&g.unl<.25;if(g.sky)return c;
  if(shell){if(g.N.y>.9&&g.lit<.5)c=K;}
  else if(!ink){float n=vn(g.W.xy*9.+g.W.z*7.)-.5,d=dot(g.N,MINE(g))+n*.16;bool red=g.c.g<g.c.r*.5;float cst=step(g.lit,.5)*step(.12,dot(g.N,uSunW))*(who?0.:1.);
    float s=max(step(d,who?-.40:-.34),cst);if(red&&s<.5){float r=mix(.20,.40,smoothstep(.42,-.30,d))*step(d,.42);vec2 q=fract(gl_FragCoord.xy/(6.4*uPx))-.5;c=mix(c,K,smoothstep(.06,-.06,length(q)-r)*step(.21,r));}c=mix(c,K,s);}
  else if(min(min(distance(c,K),distance(c,${d(`#ea4570`)})),distance(c,${d(`#ffd95a`)}))>.12){float L=Lu(c);vec2 q=fract(gl_FragCoord.xy/(4.4*uPx))-.5;float r=length(q);c=L<.16?K:L<.62?mix(${d(`#ea4570`)},K,step(r,.46*smoothstep(.46,.16,L))*step(L,.42)):${d(`#ffd95a`)};} // pictures are printed in the same three inks
  float l=ol(uv0,2.7*wob(g.W),.9,.75,4.,.35);vec4 k=sk(uv0);return mix(c,K,max(l,k.r));}`},cave:{pull:.02,reach:3.9,lens:46,eye:1.62,tilt:-.04,crease:.55,ref:5,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
float pts(vec3 W,float n){float a=(W.x+W.z)*n,f=fract(a),h=h1(vec2(floor(a),3.));return (1.-abs(f-.5)*2.)*(.35+.65*h);}
vec3 look(Px g){const vec3 K=${d(`#0d0a11`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,shell=abs(pt-80.)<.5,who=g.unl>.15&&g.unl<.25;if(g.sky)return c;
  if(!ink&&!shell){if(abs(pt-82.)<.5&&g.W.y>3.62-.85*pts(g.W,2.1)-.28*pts(g.W+7.,5.3))c=K;else if(!who&&g.N.y<-.72&&g.W.y<3.6)c=K;
    if(abs(pt-83.)<.5){float s=vn(vec2(g.W.x*.55+g.W.z*.25,g.W.z*.18))+(h1(floor(gl_FragCoord.xy/(1.6*uPx)))-.5)*.22;c=mix(c,${d(`#b48b96`)},smoothstep(.56,.80,s)*.8);}
    if(abs(pt-84.)>.5&&(who?drop(uv0,normalize(vec2(-.55,.83)),.016,.03,.13):drop(uv0,normalize(vec2(-.55,.83)),.030,.03+.008*g.z,.24))>.5)c=K;}
  float l=ol(uv0,2.9,1.,1.,5.,.12);vec4 k=sk(uv0);return mix(c,K,max(l,k.r));}`},staff:{lid:2.45,pull:.02,reach:3.7,lens:46,eye:1.62,tilt:-.06,crease:.62,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#0b0a0d`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(!g.sky&&!ink){if(!who&&g.N.y>.9&&g.W.y<.06&&g.lit<.5)c=K;else if(!(abs(pt-80.)<.5&&g.N.y<.5)&&(who?drop(uv0,normalize(vec2(.55,.83)),.012,.03,.12):drop(uv0,normalize(vec2(.55,.83)),.020,.03+.008*g.z,.20))>.5)c=K;}
  float l=ol(uv0,2.1*wob(g.W),.9,.72,4.,.22);vec4 k=sk(uv0);c=mix(c,vec3(1.),k.g);return mix(c,K,max(l,k.r));}`},freeze:{lid:7,span:13,pull:.02,reach:4,lens:50,eye:1.75,tilt:-.02,crease:.66,ref:5,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#1d2a2b`)},LT=${d(`#eef0de`)},MD=${d(`#a9c3ba`)},SH=${d(`#84a59c`)},PL=${d(`#cde2d8`)},SK=${d(`#98cfc0`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;
  float up=normalize(g.V).y;vec3 sky=mix(mix(PL,LT,.35),SK,smoothstep(-.02,.26,up));if(g.sky)c=sky;
  else if(!ink){float d=dot(g.N,uSunW),n=vn(g.W.xz*.9+g.W.y*.7)-.5,m=vn(g.W.xz*3.7+g.W.y*3.)-.5;
    if(abs(pt-60.)<.5){float s=d+n*.55+m*.16;c=s>.93?mix(MD,LT,.42):s<.50||g.lit<.5?SH:MD;}
    else if(abs(pt-64.)<.5){float s=d+n*.16+m*.12,f=smoothstep(10.,46.,g.z);c=s>.50?mix(mix(MD,LT,.5),LT,smoothstep(9.,20.,g.z)):mix(SH,mix(SH,PL,.45),f);c=mix(c,mix(PL,LT,.3),smoothstep(3.4,-2.5,g.W.y+n*2.5)*smoothstep(9.,17.,g.z));}
    else if(abs(pt-61.)<.5){float s=d+m*.34;c=s>.36&&g.lit>.5?${d(`#8f767f`)}:${d(`#6a525f`)};if(g.N.y>.80+m*.5&&g.W.y>.25)c=mix(MD,LT,.25);}
    else if(who){if(d+m*.12<-.30)c*=vec3(.80,.80,.86);}
    else if(d<.02||g.lit<.5)c*=vec3(.79,.81,.87);}
  float far=smoothstep(12.,40.,g.z),l=ol(uv0,2.5*wob(g.W*1.7),.9,.74,5.,.42);vec4 k=sk(uv0);c=mix(c,vec3(1.),k.g);c=mix(c,mix(K,SH,far*.55),max(l,k.r));
  vec2 q=gl_FragCoord.xy/uPx;float w=(h1(floor(q/1.1))-.5)*.075+(vn(q*.55)-.5)*.07;return c*(1.+w);}`},cinema:{lid:3.4,span:11,pull:.02,reach:2.7,side:.85,lens:50,eye:1.66,tilt:-.02,crease:.8,ref:4.5,tag:.2,reachPx:[8,4,2,1],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#0b080a`)},W1=${d(`#fbf5e4`)},PLM=${d(`#4b1c3d`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(g.sky)return K;
  vec3 V=normalize(g.V),R=normalize(vec3(-V.z,0.,V.x)),N=g.N;vec2 uv=abs(N.y)>.7?g.W.xz:vec2(g.W.x+g.W.z,g.W.y);float nx=dot(N,R),ny=N.y,sd=g.id*37.;vec2 px=gl_FragCoord.xy/uPx;float gr=h1(floor(px/1.5)),d=dot(N,normalize(-V*.45+vec3(0.,.75,0.)-R*.55));
  float q=nx+.05*(vn(vec2(g.W.y*26.,sd))-.5);vec3 L=mix(c,W1,.66),D=mix(K,c,.24);bool sh=g.lit<.5&&dot(N,uSunW)>.05;
  #define P(x) (abs(pt-(x))<.5)
  if(!ink){
    if(P(70.)||P(81.)){c=q<-.88||q>.76?D:q>.42?c*.58:c;if(q>-.72&&q<-.45&&vn(vec2(g.W.y*11.,sd))>.24)c=L;if(q>-.38&&q<-.32&&vn(vec2(g.W.y*17.,sd+3.))>.38)c=L;if(q>.84&&q<.91)c=mix(D,L,.55);if(ny>.34&&ny<.62&&q<.30)c=q<-.25?L:mix(c,L,.45);if(ny<-.4)c=D;}
    else if(P(71.)){vec3 G=c;if(abs(ny)<.16)c=q<-.86?K:q<-.62?G*.62:q<-.30?W1:q<.02?G:q<.30?K:q<.52?G*.45:q<.80?G:K;else{float t=ny+.10*(vn(uv*9.+sd)-.5);c=t>.86?G:t>.55?W1:t>.30?G:t>.0?G*.5:t>-.45?K:G*.38;}}
    else if(P(72.)){float a=fract(atan(N.z,N.x)*4.2);c=abs(ny)<.5?(a<.34||q>.55?K:q<-.2?c:c*.72):c;}
    else if(P(73.)){c=d<-.12?mix(K,c,.34):d<.30?c*.62:d>.86?mix(c,W1,.22):c;float s=step(.80,vn(vec2(uv.x*3.,uv.y*95.)))*step(.60,vn(uv*2.6+sd));c=mix(c,c*.36,s);if(sh)c=mix(K,c,.40);}
    else if(P(74.)){float dn=.05+.30*smoothstep(.45,.8,vn(uv*5.+sd))+.25*max(0.,d-.4);c=mix(mix(K,c,.35),mix(c,W1,.34),step(1.-dn,gr));}
    else if(P(79.)){float m=smoothstep(.52,.66,vn(uv*2.7+sd)),s=step(.66,vn(vec2(uv.x*60.,uv.y*230.)))*m;c=mix(c,c*.86,step(.5,vn(uv*1.3)));if(d<-.1||drop(uv0,normalize(vec2(-.9,.30)),.19,.05,.44)>.5)c=mix(PLM,c*.45,.30);c=mix(c,PLM*.8,s*.9);c=mix(c,PLM,step(gr,.16*smoothstep(.35,.0,fract(g.W.y*.8))));}
    else if(P(76.)){float s=step(.70,vn(vec2((g.W.x+g.W.z)*.9,(g.W.x-g.W.z)*30.)))*step(.60,vn(g.W.xz*.9+3.));c=mix(c,mix(c,W1,.34),s);if(g.lit<.5&&ny>.5)c=mix(K,c,.18);}
    else if(P(77.)){float n=vn(g.W.xy*13.+g.W.z*11.)-.5;c=d>.80+n*.12&&vn(uv*21.+sd)>.30?L:d<-.10+n*.3?D:d<.22+n*.3?c*.60:c;if(sh)c=mix(K,c,.4);}
    else if(P(75.)){c=d>.72?mix(c,W1,.5):d<.05?mix(K,c,.35):c;}
    else if(P(82.)){float w=vn(vec2(uv.x*2.2,uv.y*26.));c=w>.74?L:w<.22?c*.55:c;c=mix(c,c*.42,step(gr,smoothstep(1.9,1.4,g.W.y)*.6));}
    else if(P(80.)){c=mix(c,c*.62,step(gr,smoothstep(3.0,4.4,g.W.y)*.75));if(sh)c*=.52;}
    else if(who){bool blk=Lu(g.c)<.09;float n=vn(g.W.xy*15.+g.W.z*9.)-.5;if(blk&&!SKIN){float e=d+n*.22;c=e>.62&&e<.80?${d(`#7d4a94`)}:e>.80&&e<.86?${d(`#d7b4e6`)}:c;}else c=d<-.42+n*.2?K:d<-.02+n*.2?c*.60:d>.90+n*.1?mix(c,W1,.35):c;}
    else{c=d<-.25?mix(K,c,.30):d<.10?c*.62:c;if(sh)c=mix(K,c,.45);}
    if(!who&&!P(80.)&&!P(86.)&&drop(uv0,normalize(vec2(.5,.86)),.020,.02,.16)>.5)c=mix(K,c,.12);
  }
  if(g.unl>.8&&g.unl<.9){float m=Lu(c)+(gr-.5)*.10;vec3 h=mix(vec3(1.),c/max(Lu(c),.04),.9);c=m<.07?K:clamp(h*(m<.18?.14:m<.36?.30:m<.60?.56:.86),0.,1.);}
  vec4 e=textureLod(tL,uv0,0.);float r=length(e.xy)/uPx;if(!ink&&!who&&(P(73.)||P(74.)||P(79.)||P(70.))&&e.z>.3&&e.w<9.&&r>4.6&&r<5.9&&vn(uv*8.+sd)>.46)c=d>.1&&!P(79.)?mix(c,W1,.55):mix(K,c,.3);
  float l=ol(uv0,3.3*wob(g.W),.88,.62,4.5,.40);vec4 k=sk(uv0);c=mix(c,W1,k.g);return mix(c,K,max(l,k.r));}`},dishpit:{lid:6.2,span:12,pull:.02,reach:5.6,side:.55,lens:46,eye:1.75,tilt:-.44,crease:.74,ref:6,tag:.2,small:3,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 set_(vec2 w,float px){ // gap, chip, tone
  vec2 p=mat2(.94,-.34,.34,.94)*w;p+=.55*(vec2(vn(w*.62),vn(w*.62+9.))-.5)+.022*(vec2(vn(w*7.),vn(w*7.+5.))-.5);p.y+=.006*(vn(vec2(p.x*22.,p.y*3.))-.5)*2.;float R=p.y/.078,r=floor(R),fy=R-r;float off=h1(vec2(r,1.))*3.,X=p.x/.098+off,x=floor(X);float a=x+(h1(vec2(x,r))-.5)*.62,b=x+1.+(h1(vec2(x+1.,r))-.5)*.62;if(X<a){b=a;x-=1.;a=x+(h1(vec2(x,r))-.5)*.62;}else if(X>b){a=b;x+=1.;b=x+1.+(h1(vec2(x+1.,r))-.5)*.62;}
  vec2 d=vec2(min(X-a,b-X)*.098,min(fy,1.-fy)*.078),id=vec2(x,r);float rr=.012+.012*h1(id+4.);vec2 q=max(rr-d,0.);float e=min(min(d.x,d.y),rr-length(q)+0.);e=q.x>0.&&q.y>0.?rr-length(q):min(d.x,d.y);e+=.0030*(vn(w*95.)-.5)*2.;return vec3(e,h1(id+7.),h1(id+2.));}
float rag(Px g,float r){vec2 k=floor(gl_FragCoord.xy/(2.3*uPx));float a=h1(k)*6.283,l=h1(k+31.);l=l*l*r;vec3 W=g.W+g.N*.035;vec3 o=vec3(cos(a)*l,0.,sin(a)*l);if(abs(g.N.y)<.6)o=vec3(cos(a)*l*g.N.z,sin(a)*l,-cos(a)*l*g.N.x);return lamp(W+o);} // the sun, asked a little to one side of here: near its edge the black lets go in specks
vec3 look(Px g){const vec3 K=${d(`#08080d`)},W1=${d(`#f7f9f8`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(g.sky)return ${d(`#35a4fb`)};
  vec3 N=g.N;float d=dot(N,uSunW),px=g.z/uRes.y*1.0;vec2 S=gl_FragCoord.xy/uPx;float gr=h1(floor(S/1.6));
  #define P(x) (abs(pt-(x))<.5)
  if(!ink){
    if(P(43.)){vec2 w=g.W.xz;float fw=max(length(dFdx(w)),length(dFdy(w)));fw=min(fw,.03);vec3 s=set_(w,fw);float gap=.0068,t=smoothstep(gap-fw*.7,gap+fw*.7,s.x),far=smoothstep(.016,.030,fw);t=mix(t,.74,far);vec3 st=s.z>.93?mix(c,W1,.55):s.z<.07?c*.90:c;st=mix(st,K,step(.995,s.y)*step(.45,vn(w*130.)));c=mix(K,st,t);
      float l=rag(g,.17);if(l<.5)c=K;}
    else if(P(44.)){if(rag(g,.10)<.5)c=K;else if(drop(uv0,vec2(0.,1.),.10,.0,.0)>.5)c=K;}
    else if(P(46.)){vec2 w=abs(N.y)>.6?g.W.xz:vec2(g.W.x+g.W.z,g.W.y);c=abs(N.y)>.6?mix(c,W1,.10):c*.80;vec2 q=w/.036,i=floor(q),f=fract(q)-.5-(vec2(h1(i),h1(i+5.))-.5)*.6;float den=.16+.34*smoothstep(.5,.0,abs(N.y)>.6?.5:g.W.y),rr=(.06+.10*h1(i+9.))*max(1.,px/.0022);if(h1(i+3.)<den&&length(f*vec2(1.,1.+h1(i+1.)))<rr)c=K;if(rag(g,.09)<.5&&d>.05)c=K;}
    else if(P(45.)){vec3 w=g.W;float n=vn(vec2(w.x*46.+w.y*17.,w.z*46.+w.y*39.))*.62+vn(vec2(w.x*23.-w.y*31.,w.z*23.+w.y*11.))*.38,m=vn(vec2(w.x*39.-w.y*27.+5.,w.z*39.+w.y*21.))*.6+vn(vec2(w.x*19.+w.y*9.,w.z*19.-w.y*25.))*.4;float lo=vn(vec2(w.x*2.6+w.y*2.,w.z*2.6))-.5,s=d*.8+N.y*.25+lo*.4-(g.lit<.5?.50:0.);c=m<smoothstep(1.05,.10,s)*1.05?c:mix(c,W1,.86);if(n<smoothstep(.62,-.45,s)*.95)c=K;}
    else if(P(49.)){c=N.y>.7?mix(c,W1,.22):d>.12?c:mix(c*vec3(.72,.82,.92),c*vec3(.55,.62,1.05),clamp(1.-g.W.y*.42,0.,1.));if(d>.05&&g.lit<.5)c=K;}
    else if(P(42.))c=K;
    else if(P(80.)){}
    else if(who){float n=vn(g.W.xy*17.+g.W.z*11.)-.5;if(d+n*.18<-.30)c=mix(K,c,.12);else if(d+n*.2<.02)c*=.76;}
    else{float n=vn(g.W.xy*19.+g.W.z*13.)-.5;c=d+n*.2<-.10?c*.70:c;if(P(48.)?drop(uv0,normalize(vec2(-.6,.8)),.030,.025,.22)>.5:d>.06&&rag(g,.05)<.5)c=K;}
    if(who&&drop(uv0,normalize(vec2(-.6,.8)),.016,.03,.13)>.5)c=K;
  }
  if(g.unl>.8&&g.unl<.9){float m=Lu(c)+(gr-.5)*.10;vec3 h=clamp(mix(vec3(1.),c/max(Lu(c),.04),1.15),0.,2.);c=m<.13?K:clamp(h*(m<.30?.34:m<.58?.62:.95),0.,1.);}
  float l=ol(uv0,2.5*wob(g.W*1.6),.92,.68,6.,.38);vec4 k=sk(uv0);c=mix(c,W1,k.g);return mix(c,K,max(l,k.r));}`},cold:{lid:2.44,span:11,pull:.02,reach:3.7,side:.95,lens:42,eye:1.52,tilt:-.02,crease:.8,ref:5,tag:.2,small:3,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
const vec2 LX=vec2(-29.55,-26.45);const vec4 LZ=vec4(-4.3,-1.1,2.1,5.);
float br(vec3 W){return (vn(W.xz*1.3+W.y*1.7)-.5)*.6+(vn(vec2(W.x+W.z,W.y*2.)*3.1)-.5)*.4;} // the brush: broad and soft, never a grain
vec3 tubes(vec3 W,vec3 N){float e=0.,up=0.;for(int i=0;i<2;i++)for(int j=0;j<4;j++){vec3 c=vec3(LX[i],2.78,LZ[j]);vec3 q=c;q.z+=clamp(W.z-c.z,-.82,.82);vec3 d=q-W;float r2=dot(d,d);float k=max(dot(N,d/sqrt(r2))*.72+.28,0.);e+=k*k/(1.+r2*.62)*(j==3?.6:1.);up+=exp(-dot(d.xz,d.xz)*1.5)*(j==3?.6:1.);}return vec3(e,up,0.);}
float halo(vec3 ro,vec3 rd,float far){float a=0.;for(int i=0;i<2;i++)for(int j=0;j<4;j++){vec3 c=vec3(LX[i],2.78,LZ[j]),w=ro-c;float b=rd.z,d=dot(rd,w),e=w.z,D=max(1.-b*b,1e-3),s=clamp((e-b*d)/D,-.82,.82),t=clamp(b*s-d,0.,far);vec3 p=w+rd*t-vec3(0.,0.,s);a+=.0052/(dot(p,p)+.012);}return a;}
float shine(vec3 W,vec3 rd,float rough){vec3 r=vec3(rd.x,-rd.y,rd.z);if(r.y<.02)return 0.;float t=(2.78-W.y)/r.y;vec2 h=W.xz+r.xz*t;float a=0.,s=.05+t*rough;for(int i=0;i<2;i++)for(int j=0;j<4;j++){vec2 d=max(abs(h-vec2(LX[i],LZ[j]))-vec2(.09,.82),0.);a+=exp(-(d.x*d.x)/(s*s)-(d.y*d.y)/(s*s*9.))*min(1.,.14/s);}return a;}
vec3 hall(vec3 rd,float z,vec3 c,bool em){ // the cold store beyond the glass: everything goes into the haze, and the haze has a light in it
  vec3 F=normalize(rd);float a=length(vec2(F.x*.9,F.y*1.25+.02));vec3 LO=${d(`#2a4774`)},MID=${d(`#6f92ad`)},HI=${d(`#eef0b4`)};vec3 hz=mix(LO,MID,smoothstep(-.42,.10,F.y));hz=mix(hz,HI,exp(-a*a*26.)*.95);hz+=vec3(.30,.27,.10)*exp(-a*a*210.);float f=1.-exp(-max(z-9.,0.)/19.);if(em)return mix(c*1.05,hz+.18,f*.55);return mix(c*mix(.42,.62,smoothstep(-5.,7.,F.y*z)),hz,f);}
vec3 look(Px g){const vec3 K=${d(`#0c1119`)},LAMP=${d(`#f3fce6`)},AIR=${d(`#6d8aa3`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;vec3 rd=normalize(g.V),N=g.N;vec2 px=gl_FragCoord.xy/uPx;
  #define P(x) (abs(pt-(x))<.5)
  bool out_=P(55.)||g.sky,rnd=P(56.),cel=who||P(53.)||rnd,pic=g.unl>.8&&g.unl<.9;float d=dot(N,uSunW);bool sh=g.lit<.5;
  if(g.sky)c=hall(rd,60.,c,false);
  else if(P(55.))c=hall(rd,g.z,mix(c,c*.72,step(N.z,.5)*step(abs(N.y),.5)),ink);
  else if(ink&&Lu(c)>.90&&g.W.y>2.3)c=LAMP; // a lamp
  else if(cel||pic||ink){
    if(!ink&&!pic){float t=who?step(d+(vn(g.W.xy*7.+g.W.z*5.)-.5)*.10,.10):rnd?step(dot(N,normalize(vec3(.75,.35,.55))),.12):0.;if(!who&&!rnd){c*=N.y>.6?1.10:d<-.05?.70:abs(N.z)>abs(N.x)?1.:.84;t=step(.05,d)*(sh?1.:0.);}c=mix(c,c*vec3(.60,.62,.76),t);}
    float e=.70+.30*min(1.,tubes(g.W,vec3(0.,1.,0.)).x*1.5);c*=e*vec3(.94,.99,1.);}
  else{vec3 T=tubes(g.W+N*.02,N);float b=br(g.W);float E=T.x;
    if(P(54.)){c*=.40+.55*T.y+.10*b;} // the ceiling only gets what comes back up
    else{float s=(sh&&d>.0)?.50:1.;s=mix(s,1.,P(51.)?.55:0.);float amb=.30+.10*N.y+.05*(abs(N.z)>.5?1.:0.);c*=(amb+E*.86*s)*(1.+.14*b);c=mix(c,c*vec3(.86,.98,1.16),smoothstep(.55,.12,E*s)*.6);
      if(P(51.)||P(52.))c*=mix(.72,1.,smoothstep(0.,.9,g.W.y))*mix(1.,.66,smoothstep(2.2,3.2,g.W.y));}
    if(P(50.)){float w=.55+.45*vn(g.W.xz*vec2(5.,1.1));c+=LAMP*shine(g.W,rd,.075)*.62*w;vec3 r=vec3(rd.x,-rd.y,rd.z);float t=(-6.-g.W.z)/min(r.z,-.05),y=g.W.y+r.y*t,x=g.W.x+r.x*t+28.;c+=${d(`#dfe6a8`)}*.17*w*smoothstep(.65,1.1,y)*smoothstep(3.1,2.5,y)*smoothstep(.75,1.15,abs(x))*smoothstep(.10,.9,1.-abs(rd.y));}
    float o=0.;for(int i=0;i<8;i++){float a=float(i)*.785+h1(px)*.6;vec2 q=vec2(cos(a),sin(a))*(i%2==0?.13:.30)/g.z*uRes.y*1.2;float z=dz(uv0+q/uRes);float k=g.z-z;o+=smoothstep(.02,.12,k)*smoothstep(.9,.35,k);}c*=1.-.42*o/8.*1.4;}
  // lines
  vec4 l=textureLod(tL,uv0,0.);vec2 off=l.xy;float r=length(off)/uPx;vec2 dir=r>.01?off/length(off):vec2(0.);vec2 su=uv0+(off+dir*1.2)/uRes;vec4 nb=textureLod(t2,su,0.);float np=nb.g*255.;bool nc=(nb.a>.15&&nb.a<.25)||abs(np-53.)<.5||abs(np-56.)<.5;bool front=cel||(nc&&l.z>.9);
  if(!P(55.)&&!g.sky||front){float a=ol(uv0,front?1.8:1.7,front?.9:.8,front?.75:.62,5.,.35);if(!ink)c=mix(c,front?K:c*.36,a*(front?1.:.85));
    if(l.z>0.&&l.w<9.&&!ink&&r>1.1&&r<2.7&&dir.y>.6&&N.y<.5&&!out_&&!(sh&&d>0.))c=mix(c,LAMP,who?.0:.30); // the edge that faces the lamp catches it
    if(who&&l.z>.9&&r>1.2&&r<2.6&&dir.y>.55)c=mix(c,LAMP,.55);}
  vec4 k=sk(uv0);c=mix(c,c*.52,k.b*.9);c=mix(c,LAMP,k.g*.7);c=mix(c,K,k.r);
  if(!out_)c=mix(c,AIR,(1.-exp(-g.z*.020))*(cel?.5:1.));
  if(!(ink&&Lu(g.c)>.9))c+=LAMP*halo(uCam,rd,g.sky?60.:g.z/max(.2,1.))*(cel?.35:.55);
  vec2 q=uv0-.5;c*=1.-.62*smoothstep(.18,.62,dot(q,q)*1.35);c=mix(vec3(Lu(c)),c,1.10);c*=1.+(h1(px)-.5)*.022;return c;}`},terrace:{lid:40,span:13,pull:.02,reach:4.3,side:.75,lens:52,eye:1.7,tilt:.17,crease:.78,ref:5,tag:.2,small:3,drift:[{kind:`chip`,n:12,col:[`#fff4e0`,`#4a7de0`,`#8fd0c6`],size:[.03,.05],rise:-.05,wind:[.9,0,.25],life:7,spread:6,y:1.8}],look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
float bank(vec2 p,float S,float H,float sd,out float ed){ // round puffs heaped up to a line that rises and falls
  vec2 q=p*S,b=floor(q);float m=-9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=b+vec2(x,y);float h=h1(i+sd),h2=h1(i.yx*1.7+sd+3.);vec2 o=i+.5+(vec2(h,h2)-.5)*.75;float top=H*S*(.35+1.3*vn(vec2(o.x*.23/1.,sd*7.)));if(o.y>top)continue;float R=mix(.50,.92,h2);m=max(m,R-length(q-o));}ed=m/S;return m;}
vec3 air(vec3 rd){vec3 A=${d(`#ff9468`)},B=${d(`#e4604c`)};float e=rd.y/max(length(rd.xz),.05);vec3 c=mix(mix(A,B,smoothstep(.75,-.25,e)),B*.86,smoothstep(.9,1.8,e));vec2 p=vec2(atan(rd.x,rd.z)*1.4,e);const vec3 CR=${d(`#fff6e4`)},MI=${d(`#a9e4d6`)};
  for(int k=0;k<3;k++){float f=float(k),ed,S=mix(9.,6.,f*.5),H=mix(.42,.13,f*.5);vec2 q=p+vec2(f*3.7,.34);float a=0.;float m=bank(q,S,H,f*5.+1.,ed);float m2=bank(q,S*2.3,H*1.05,f*5.+1.,ed);m=max(m/S,m>-.30?m2/(S*2.3):-9.);float w=mix(.0012,.0045,smoothstep(.6,.8,vn(q*3.+9.)));a=smoothstep(-w,w,m);
    float e2;float in2=bank(q+vec2(-.030,.060),S*1.25,H*.86,f*5.+2.,e2);float s=smoothstep(-.02,.10,in2)*smoothstep(.40,.62,vn(q*vec2(3.1,4.2)+f*4.));vec3 cc=mix(CR,MI,s*.75);c=mix(c,k==0?mix(cc,A,.22):cc,a);}
  return c;}
vec3 look(Px g){const vec3 K=${d(`#12060a`)},T=vec3(.905,.470,.385);vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9;vec3 rd=normalize(g.V),N=g.N;if(g.sky)c=air(rd);
  else if(!ink||Lu(c)>.93){vec2 q=(g.W-uSunW*(g.W.y/uSunW.y)).xz;float n=vn(q*.42+3.)*.72+vn(q*1.15)*.28,pt=smoothstep(.505,.525+.03*vn(q*3.),n); // where the cloud lets the sun down
    float d=dot(N,uSunW)+(vn(g.W.xz*5.+g.W.y*4.)-.5)*.10,s=pt*smoothstep(.40,.56,g.lit)*smoothstep(.04,.10,d);if(who)s=smoothstep(.40,.56,g.lit)*smoothstep(.10,.16,d);
    float br=vn(vec2(g.W.x+g.W.z,g.W.y*1.3+g.W.z*.4)*1.5),deep=N.y<-.45&&!who?1.:0.;vec3 sh=c*T;float op=smoothstep(.0,.30,max(c.b,c.g)-c.r);sh=mix(sh,mix(${d(`#2a1636`)},${d(`#a45f78`)},smoothstep(.1,.9,Lu(c)))*mix(vec3(1.),c/max(Lu(c),.05),.22),op*.8);sh=mix(sh,${d(`#c9503f`)},.16*(1.-abs(Lu(sh)-.5)));sh*=mix(.90,1.10,br);sh*=N.y>.6?1.08:d>-.05?.98:.66;sh=mix(sh,sh*vec3(.74,.62,.86),smoothstep(1.4,-.1,g.W.y)*.45);
    if(!who&&!pic){float o=0.;for(int i=0;i<6;i++){float a=float(i)*1.047+.5;float z=dz(uv0+vec2(cos(a),sin(a))*.22/g.z*uRes.y/uRes),k=g.z-z;o+=smoothstep(.02,.06,k)*smoothstep(.30,.16,k);}sh*=1.-.34*smoothstep(1.,5.,o);}
    vec3 li=c*mix(vec3(1.),vec3(1.04,1.01,.94),.8);li=mix(li,li*vec3(.99,.88,.82),(1.-smoothstep(.0,.35,abs(s-.5)*2.))*.0);if(pic){sh=c*mix(vec3(1.),T,.34);s=max(s,.35);}
    c=mix(sh,li,s);if(deep>.5&&!pic&&g.z<14.)c=mix(sh*.34,K,step(.5,1.-g.lit)*.75);
    if(!who&&!pic&&drop(uv0,normalize(vec2(-.5,.85)),.030,.02+.006*g.z,.30)>.5&&N.y>.5)c=K;
    c=mix(c,air(normalize(vec3(rd.x,.02,rd.z))),smoothstep(12.,34.,g.z)*.62);}
  float brk=step(.30,vn(g.W.xz*3.1+g.W.y*2.7)),l=ol(uv0,2.9*wob(g.W),.92,.86*brk,5.,.30);vec4 k=sk(uv0);if(!(ink&&!pic&&Lu(g.c)<.93&&!g.sky))c=mix(c,g.z>13.?mix(K,c,smoothstep(13.,34.,g.z)*.7):K,l);else c=mix(g.c,K,l*step(.5,textureLod(tL,uv0,0.).z));c=mix(c,K,k.r);c=mix(c,vec3(1.),k.g);
  float gr=h1(floor(gl_FragCoord.xy/uPx));return c*(1.+(gr-.5)*.018);}`},spice:{lid:5.9,span:13,shadow:4096,pull:.02,reach:5.4,side:.95,lens:50,eye:1.72,tilt:-.05,crease:.86,ref:9,tag:.2,small:1,drift:[{kind:`speck`,n:60,col:[`#d8325a`,`#eec766`,`#2a2140`],size:[.005,.011],rise:.05,wind:[.12,0,.05],life:9,spread:6,y:1.5}],uniforms:Object.fromEntries(Object.entries(p[0]).map(([e,t])=>[e,{value:[...t]}])),tick(e){let t=p[this.hour||0],n=1-Math.exp(-e*1.6);for(let e in t){let r=this.uniforms[e].value;t[e].forEach((e,t)=>{r[t]+=(e-r[t])*n})}},look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
uniform vec4 uT;uniform vec3 uMd,uFr,uSd;
vec3 look(Px g){const vec3 K=${d(`#2a2140`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9;float d=dot(g.N,uSunW);
  if(g.sky)return uFr;
  c=mix(c,uT.rgb*(.26+1.0*Lu(c)),uT.a*(who?.55:pic?.3:.9));
  if(!(ink&&Lu(g.c)>.9)){float s=max(1.-step(.5,g.lit),1.-step(.17,d));if(who)s=max(1.-step(.5,g.lit),step(d,-.12));if(g.W.y>5.4)s=0.;if(abs(g.glow*255.-62.)<.5)s=1.-step(.17,d);
    vec3 sh=mix(c*mix(uSd,vec3(1.),.30)*1.12,uSd*(.34+.72*Lu(c)),.34);c=mix(c,sh,s*(pic?.25:1.));}
  float z=g.z,a=smoothstep(4.,12.,z)*.62,b=smoothstep(8.,19.,z);vec3 air=mix(uMd,uFr,smoothstep(9.,19.,z));air=mix(air,uFr,smoothstep(2.5,6.5,g.W.y)*.55);if(!ink||Lu(g.c)<.9)c=mix(c,air*mix(.88,1.,Lu(c)),min(.90,a*.8+b*.5)*(who?.45:pic?.4:1.));
  float l=ol(uv0,1.55,.95,.80,9.,.0);vec4 k=sk(uv0);vec3 ln=mix(K,c*.52,clamp(smoothstep(4.,20.,z)*.85+(who?0.:.12),0.,.82));ln=mix(ln,uSd*.45,uT.a*.5);if(!ink||pic)c=mix(c,ln,l);c=mix(c,ln,k.r*.92);return mix(c,uFr,k.g);}`},street:{lid:40,span:13,shadow:4096,pull:.02,reach:4.3,side:.8,lens:48,eye:1.62,tilt:-.01,crease:.58,ref:8,tag:.2,small:2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#0b0908`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;vec3 rd=normalize(g.V);float d=dot(g.N,uSunW);
  if(g.sky){float e=rd.y;c=mix(${d(`#d9c6bd`)},${d(`#9d8a92`)},smoothstep(.02,.75,e));float n=vn(vec2(atan(rd.x,rd.z)*3.,e*9.))*.7+vn(vec2(atan(rd.x,rd.z)*7.,e*22.))*.3;c=mix(c,${d(`#ece0d8`)},smoothstep(.56,.575,n)*.75);}
  else if(!ink){float s=max(1.-smoothstep(.44,.56,g.lit),1.-smoothstep(.0,.06,d));if(who)s=max(1.-smoothstep(.44,.56,g.lit),1.-step(-.05,d));
    bool gl=distance(g.c,${d(`#1d3238`)})<.03;if(gl){float q=fract((g.W.x*.9+g.W.y*.62)*.55);c=mix(c,c*1.9+.03,step(.62,q)*step(q,.80)+.6*step(.85,q)*step(q,.89));s*=.35;}
    if(!who)c*=mix(.86,1.05,smoothstep(-.45,.60,d));if(g.N.y>.7&&!who)c*=1.03;
    vec3 sh=c*vec3(.545,.52,.655)+vec3(.018,.014,.040);c=mix(c,sh,s);
    if(abs(g.glow*255.-63.)<.5){vec3 r=vec3(rd.x,abs(rd.y),rd.z);r.x+=.018*sin(g.W.z*46.+vn(g.W.xz*5.)*9.);float zf=r.z<0.?40.99:53.6,t=(zf-g.W.z)/(abs(r.z)<.02?-.02:r.z);vec3 H=g.W+r*t;vec4 p=inverse(uInvPV)*vec4(H,1.);vec2 u=p.xy/p.w*.5+.5;vec3 m=mix(${d(`#d9c6bd`)},${d(`#a5929a`)},smoothstep(3.,14.,H.y));if(H.y<9.5&&p.w>0.&&all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.))))m=textureLod(t0,u,0.).rgb*vec3(.86,.85,.95);else if(H.y<9.5)m=${d(`#8d7a80`)};
      c=mix(m,m*vec3(.62,.60,.74),.35);float rp=smoothstep(.93,.96,vn(vec2(g.W.x*2.2,g.W.z*26.)));c=mix(c,${d(`#f1e8e0`)},rp*.8);}
    float w=vn(vec2(g.W.x+g.W.z*.7,g.W.y*.6+g.W.z*.5)*.9);if(!who&&!gl)c*=mix(.95,1.05,w);c=mix(c,${d(`#b9a6a6`)},smoothstep(14.,60.,g.z)*.42);}
  float l=ol(uv0,1.75,.92,.85,8.,.35);vec4 k=sk(uv0);c=mix(c,mix(K,c*.45,smoothstep(12.,40.,g.z)*.7),(ink&&g.em<.05)?0.:l);c=mix(c,c*.34,k.r*.9);c=mix(c,vec3(1.),k.g);
  float gr=h1(floor(gl_FragCoord.xy/uPx));return c*(1.+(gr-.5)*.022);}`},line:{lid:1.85,pull:.02,reach:3.3,side:.75,lens:48,eye:1.62,tilt:-.1,crease:.72,ref:5,tag:.2,small:2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#0c0b0b`)};vec3 c=g.c;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25;if(g.sky)return c;
  if(!ink&&!who&&g.N.y>.6&&g.W.y<1.75&&g.lit<.5)c=K;if(!ink&&!who&&g.N.y<-.7&&g.W.y<1.7)c=K;
  if(!ink&&g.N.y>-.5&&!(abs(g.glow*255.-80.)<.5&&g.N.y<.5)&&(who?drop(uv0,normalize(vec2(-.5,.85)),.012,.03,.12):drop(uv0,normalize(vec2(-.5,.85)),.020,.03+.008*g.z,.20)*step(g.z,5.5))>.5)c=K;
  float l=ol(uv0,mix(2.9,1.35,smoothstep(3.,8.5,g.z)),mix(1.,.55,smoothstep(3.,7.,g.z)),.92,5.,.10);vec4 k=sk(uv0);c=mix(c,K,max(l,k.r*mix(1.,.6,smoothstep(5.,12.,g.z))));c=mix(c,vec3(1.),k.g);float n=(h1(floor(gl_FragCoord.xy/(1.3*uPx)))-.5);return c*(1.+n*.05);}`},market:{lid:4.8,span:12,pull:.02,reach:3.7,side:.75,lens:46,eye:1.55,tilt:-.05,crease:.6,ref:4,tag:.2,look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;vec3 MINE(Px g){return normalize(vec3(g.V.z,0.,-g.V.x)*.6+vec3(0.,.55,0.)-g.V*.5);}
float sq(float r,float n){vec2 p=fract(gl_FragCoord.xy/uPx/n)-.5;return 1.-smoothstep(r-.09,r+.09,length(p));}
vec3 look(Px g){const vec3 K=${d(`#120c10`)},C=${d(`#fff4e2`)},OR=${d(`#ff7a12`)},FR=${d(`#ffc98d`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,who=g.unl>.15&&g.unl<.25,pic=g.unl>.8&&g.unl<.9,shell=abs(pt-80.)<.5;if(g.sky)return ${d(`#ff93b5`)};
  bool rough=abs(pt-72.)<.5||abs(pt-73.)<.5,stone=abs(pt-74.)<.5;
  if(!ink&&!shell&&!pic){float d=dot(g.N,MINE(g)),n=(vn(g.W.xy*13.+g.W.z*9.)-.5);
    if(distance(c,FR)<.08)c=(who&&d<-.34)?K:mix(C,OR,sq(.33+(who?-.06+.10*step(d,.25):0.),4.6));
    else if(g.N.y>.9&&g.W.y<.06){if(g.lit<.5)c=K;}
    else if(Lu(c)>.10){bool pale=Lu(c)>.74;float sh=(!who&&!rough&&g.lit<.5&&dot(g.N,uSunW)>(stone?.42:.1))?1.:0.;float e=d+n*(rough?.42:stone?.10:.16);
      if(e<(who?-.40:-.30)||sh>.5)c=(pale&&!who)?mix(K,C,sq(.17,6.4)*step(-.75,e)):K;else if(e<(who?-.08:.10))c=pale?mix(C,K,sq(.27,4.6)):mix(c,K,sq(.27,4.6)*(rough?0.:1.));
      if(abs(pt-73.)<.5&&g.W.y<.16+.2*vn(g.W.xz*7.))c=K;}}
  float w=rough?3.5*(.45+1.1*vn(g.W.xy*17.+g.W.z*13.)):3.5*wob(g.W);float l=ol(uv0,w,.95,.72,4.,.30);vec4 k=sk(uv0);c=mix(c,K,max(l,k.r));return mix(c,C,k.g);}`},yard:{lid:3.1,span:13,shadow:4096,pull:.02,reach:5.2,lens:44,eye:2.25,tilt:-.34,side:.35,crease:.6,ref:5,tag:.2,small:2,heads:{guest:{Head:1.14,LeftHand:1.4,RightHand:1.4,LeftFoot:1.35,RightFoot:1.35},chef:{Head:1.2,LeftHand:1.45,RightHand:1.45,LeftFoot:1.35,RightFoot:1.35}},look:`#define SKIN (g.em>.015&&g.em<.06)
uniform vec3 uSunW;
vec3 look(Px g){const vec3 K=${d(`#0c0b0e`)},PA=${d(`#fffdf0`)};vec3 c=g.c;float pt=g.glow*255.;bool ink=g.unl>.97,shell=abs(pt-80.)<.5;if(g.sky)return PA;if(abs(pt-86.)<.5)return K;
  if(abs(pt-91.)<.5||abs(pt-93.)<.5){vec2 p=gl_FragCoord.xy/uPx/5.2;p.x+=.5*mod(floor(p.y),2.);c=mix(c,K,(1.-smoothstep(.15,.31,length(fract(p)-.5)))*.88);}
  if(!ink&&g.N.y>.6&&g.W.y<.05&&g.lit<.5)c=K;
  vec2 j=(vec2(vn(g.W.xy*4.+g.W.z*3.),vn(g.W.zy*4.+g.W.x*3.+9.))-.5)*3.4*uPx/uRes;float l=ol(uv0+j,2.15*(.75+.5*vn(g.W.xy*9.+g.W.z*8.)),1.,.85,5.,.30);vec4 k=sk(uv0);c=mix(c,PA,k.g);return mix(c,K,max(l,k.r));}`}},h=class extends n{constructor(t,n,r={}){super(t,n),this.D=c[n],this.sun=[...this.D.sun],this.span=11,this.shadow=3072,this.ss=1.7,this.pen3=1,this.lid=this.D.h-.06,this.spot=[this.D.chef[0],0,this.D.chef[1],this.D.chef[2]],Object.assign(this,r),this.uniforms={...this.uniforms,uSunW:{value:new l(...this.sun).normalize()},uShadow:o.uShadow,uShadowM:o.uShadowM},this.look=e+r.look}async load(e,n){await super.load(e,n),this.bits=new u(this,this.drift);let o=a(),c=async(e,n)=>{let a=n&&n.meshes.find(e=>e.isSkinnedMesh),c=await t(e,a&&{names:a.skeleton.bones.map(e=>e.name.replace(/^mixamorig:?/,``))}).catch(()=>null);if(!c)return;let u=a?new i(c,o):new s(c,o);a?(u.bind(a.skeleton,a.bindMatrix),a.parent.add(u)):(u.position.set((this.D.rect[0]+this.D.rect[2])/2,0,(this.D.rect[1]+this.D.rect[3])/2),this.scene.add(u)),u.frustumCulled=!1,u.boundingSphere=new r(new l,1e3),u.layers.set(5)};await Promise.all([this.has?.set!==0&&c(this.key),c(this.key+`-guest`,this.me),c(this.key+`-chef`,this.ck)])}frame(e,t,n,r){super.frame(e,t,n,r),this.bits?.step(t,r.still?0:n,e),this.tick?.(n)}burst(e,t){this.bits?.burst(e,t)}},g=e=>class extends h{static name=e;constructor(t){super(t,e,m[e])}};new Set(Object.keys(m));export{g as room};