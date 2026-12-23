import{D as e,F as t,O as n,T as r,f as i}from"./index-BpyAYEfI.js";var a=(e,t,n)=>Math.min(n,Math.max(t,e)),o=class extends i{static name=`Airbrush`;constructor(e){super(e,`office`),this.spot=[-17.2,.21,14.05,0],this.sun=[-.44,.62,.66],this.span=12,this.ss=1.6,this.lid=6.2,this.day=0,this.want=0,this.uniforms={uDay:{value:0}},this.look=`
uniform float uDay;
float sp(vec2 px){return h1(floor(px*1.15))*.6+h1(floor(px*.55)+7.)*.4;}
vec3 at(vec2 uv,out float z){float d=texture(tD,uv).r;z=lin(d);vec4 w=uInvPV*vec4(uv*2.-1.,d*2.-1.,1.);return w.xyz/w.w;}
vec3 look(Px g){vec2 px=gl_FragCoord.xy/uPx;vec3 nav=vec3(.055,.10,.20),crm=vec3(1.,.93,.77),ver=vec3(.86,.27,.15);if(g.sky)return nav;
  vec3 N=g.N,c=g.c;float gr=sp(px)-.5,un=g.unl;bool arch=un<.15,gold=un>.25&&un<.35,flatp=un>.4&&un<.6,ink=un>.95,pic=un>.8&&un<.9;
  float eve=uDay;vec3 sunc=mix(vec3(1.10,1.03,.90),vec3(1.12,.78,.54),eve),shc=mix(vec3(.40,.47,.66),vec3(.30,.28,.54),eve);
  float nl=dot(N,normalize(uSun)),turn=smoothstep(-.35,.95,nl);
  float L=smoothstep(.35,.65,g.lit)*step(.02,nl);
  // spray: a long gradient down every big face, a soft one round anything that bulges
  float hg=clamp(g.W.y/7.6,0.,1.);float wall=1.-abs(N.y);
  float t=arch?mix(.62,1.08,wall>.5?smoothstep(.0,1.,hg*.85+.18):1.-.5*smoothstep(13.,23.,g.W.z)):mix(.66,1.12,turn);
  t+=gr*mix(.20,.08,smoothstep(.4,1.,t));vec3 li=mix(shc,sunc,L)*t;
  if(gold){float h=N.y*.55+dot(N,normalize(vec3(.5,.1,.6)))*.45+(g.W.y*1.7-g.W.x*.5)*.22;h=abs(fract(h*1.15)-.5)*2.;c=mix(vec3(.36,.19,.07),vec3(.93,.64,.22),smoothstep(.1,.5,h+gr*.10));c=mix(c,vec3(1.,.93,.70),smoothstep(.72,.90,h+gr*.10));li=mix(vec3(.62,.58,.70),vec3(1.05),L);}
  if(flatp){float k=smoothstep(-1.,1.,sin(g.W.y*1.9+g.id*1.7)*.6+(g.W.y-2.8)*.55);li=mix(vec3(.80,.79,.86),vec3(1.10,1.06,.98),k)*(1.+gr*.16)*mix(.72,1.,L);}
  if(pic)li=vec3(mix(.86,1.,L))*(1.+gr*.05);
  if(ink)li=vec3(1.);
  vec3 o=c*li;
  // masks: behind anything nearer there is a breath of dark spray, along its own edge a breath of light
  if(!ink){float dk=0.,lt=0.;for(int i=0;i<10;i++){float a=float(i)*2.399+h1(floor(gl_FragCoord.xy))*1.2,r=(5.+float(i)*3.1)*uPx;float z=lin(texture(tD,uv0+vec2(cos(a),sin(a))*r/uRes).r);float d=g.z-z;dk+=smoothstep(.10,.45,d)*(1.-float(i)/12.);lt+=smoothstep(.30,1.2,-d)*(1.-float(i)/12.);}
    o=mix(o,o*mix(shc,vec3(.6),.3)*.9,clamp(dk/5.6,0.,1.)*.62*(1.+gr*.8));if(!flatp&&!pic)o=mix(o,mix(o,sunc,.42),clamp(lt/5.6,0.,1.)*.42*(1.+gr*.9)*step(.0,N.z+.4));}
  // polished stone
  if(arch&&N.y>.9&&g.W.y<.4){vec3 V=normalize(g.V);vec3 R=reflect(-V,vec3(0.,1.,0.));vec3 rc=vec3(0.);float hit=0.;for(int i=1;i<20;i++){float s=float(i)*float(i)*.028+.08;vec3 P=g.W+R*s;vec4 q=inverse(uInvPV)*vec4(P,1.);vec2 u=q.xy/q.w*.5+.5;if(u.x<0.||u.x>1.||u.y>1.)break;float z,z0=lin(q.z/q.w*.5+.5);vec3 W=at(u,z);if(z<z0-.02&&z0-z<.55+s*.12&&W.y>.05){rc=texture(t0,u).rgb;hit=1.-s*.08;break;}}
    o=mix(o,rc*mix(shc,sunc,.6),clamp(hit,0.,1.)*.34*(1.+gr*.5));}
  // the light out of the great window, in blades
  float bl=0.;for(int i=0;i<4;i++){float k=float(i);vec2 d=normalize(vec2(-.95+k*.62,-1.));vec2 w=vec2(g.W.x+17.2,g.W.y-4.6);float a=w.x*(-d.y)+w.y*d.x,b=dot(w,d);bl+=smoothstep(.0,.03,.16+b*.075-abs(a))*step(.6,b)*smoothstep(8.5,1.,b);}
  if(g.W.z<13.&&!ink&&!pic&&!flatp)o=mix(o,o*1.0+sunc*.13,min(bl,1.)*(1.+gr));
  o+=c*g.em*(.35+.5*eve);
  float l=Lu(o);o=mix(vec3(l),o,1.12);o=mix(nav*1.25,o,smoothstep(-.05,.30,l)*.30+.70);
  vec2 v=uv0-.5;o*=1.05-.55*dot(v,v)*(1.+gr*.5);return o*(1.+gr*.035);}`}build(i,a){let o=this.add(new r(.045,.6,.03).translate(0,.26,0),`#d8432a`);o.position.set(-22.45,3.02,12.27);let s=new t,c=(e,t,n,r)=>{let i=this.add(e,t,{unlit:1});i.position.set(n,r,0),s.add(i)};c(new e(.055,.5,4,14).rotateZ(Math.PI/2),`#fbf3dc`,0,0),c(new r(.15,.03,.06),`#d8432a`,.02,-.01),c(new r(.08,.16,.02),`#d8432a`,-.27,.09),this.scene.add(s);let l=Array.from({length:9},(e,t)=>({m:this.add(new n(.018+t%3*.01,14).rotateY(-.95),`#fbf3dc`,{unlit:1}),k:t/9}));this.ticks.push((e,t)=>{o.rotation.z=1.25-2.5*Math.min(1,e*.12%1.6);let n=e*.045%1;s.position.set(-20.4+n*6.4,6.5+Math.sin(n*3.14)*.42,12.14),s.rotation.z=Math.cos(n*3.14)*.2,s.visible=n>.06&&n<.94;for(let t of l){let n=(e*.16+t.k)%1,r=-.75+t.k*37%1*1.5+Math.sin(e*2+t.k*9)*.03;t.m.position.set(-11.9+r*Math.cos(.95)-Math.sin(.95)*.3,.98+n*.8,17.7+r*Math.sin(.95)+Math.cos(.95)*.3)}this.day+=(this.want-this.day)*Math.min(1,t*1.6),this.uniforms.uDay.value=this.day})}dusk(){this.want=this.want>.5?0:1}camera(e,t,n,{look:r,zoom:i,S:o,view:s,snap:c}){c&&(s.yaw=s.yawT=0,s.pitch=s.pitchT=-.07),s.yawT=a(s.yawT,-.34,.34),s.yaw+=(s.yawT-s.yaw)*(c?1:1-Math.exp(-n*8));let l=innerWidth<innerHeight,u=o.chat,d=u?{x:-17.2,y:1.75,z:14.4}:r,f=this.v||={},p=d?{x:d.x,y:d.y,z:d.z,d:u?5.2:6.8,h:u?1.75:Math.max(1.4,d.y)}:{x:-17.2+(t.x+17.2)*(l?.92:.62),y:l?2.5:2.35-(t.z-16)*.06,z:14+(t.z-16)*.55,d:(l?19:14.5)*a(i,.5,1.25),h:1.9},m=c?1:1-Math.exp(-n*4);for(let e in p)f[e]=f[e]===void 0||c?p[e]:f[e]+(p[e]-f[e])*m;let h=s.yaw,g=a(f.x+Math.sin(h)*f.d,-23.4,-11),_=f.z+Math.cos(h)*f.d;e.position.set(g,f.h,_),e.up.set(0,1,0),e.lookAt(f.x,f.h,f.z),e.fov=l?40:30,e.near=.5,e.far=60,e.updateProjectionMatrix(),e.projectionMatrix.elements[9]=(f.y-f.h)/f.d/Math.tan(e.fov*Math.PI/360),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}};export{o as default};