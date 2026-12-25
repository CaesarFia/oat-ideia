// The 3D world: sky, soil, oat plants, the big grain and the computer. Drawn by the graphics card (WebGL 2).
// Space is measured like the page: x to the right, y DOWN, z towards you. So a web page can stand inside it, lined up exactly.
const lin = h => hex(h).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
const mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// The camera. It looks at (x, y, z), turned by rx, ry, rz degrees, and s is how many screen pixels one unit takes there.
// P is the lens, and (cx, cy) the spot on the screen it looks through. The very same numbers make a CSS transform.
const lens = ({ W, H, P, cx, cy, x, y, z = 0, s, rx = 0, ry = 0, rz = 0 }) => {
  const r = Math.PI / 180, [a, b, g] = [rx * r, ry * r, rz * r], ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
  // Rows of rotateX * rotateY * rotateZ
  const R = [[cb * cg, -cb * sg, sb], [sa * sb * cg + ca * sg, -sa * sb * sg + ca * cg, -sa * cb], [-ca * sb * cg + sa * sg, ca * sb * sg + sa * cg, ca * cb]];
  const t = R.map(q => -s * (q[0] * x + q[1] * y + q[2] * z)), n = 24, f = 46000 * Math.max(s, .25), A = (f + n) / (f - n), B = -2 * f * n / (f - n);
  const row = i => [s * R[i][0], s * R[i][1], s * R[i][2], t[i]], vx = row(0), vy = row(1), vz = row(2), w = vz.map((v, i) => (i === 3 ? 1 : 0) - v / P);
  const X = vx.map((v, i) => (cx * w[i] + v) * 2 / W - w[i]), Y = vy.map((v, i) => w[i] - (cy * w[i] + v) * 2 / H), Z = w.map((v, i) => A * v + (i === 3 ? B / P : 0));
  const m = new Float32Array(16); [X, Y, Z, w].forEach((q, j) => q.forEach((v, i) => m[i * 4 + j] = v));
  const eye = [x, y, z].map((v, i) => v + R[2][i] * P / s);
  return { W, H, P, cx, cy, s, R, m, eye, far: P / s, see: p => { const q = [0, 1, 2].map(i => R[i][0] * p[0] + R[i][1] * p[1] + R[i][2] * p[2]).map((v, i) => s * v + t[i]), k = 1 - q[2] / P; return { x: cx + q[0] / k, y: cy + q[1] / k, k: s / k, d: k * P / s }; } };
};

const field3d = cv => {
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const HDR = !!gl.getExtension('EXT_color_buffer_float');

  // ---- Words the little programs share ----
  const HEAD = `#version 300 es
precision highp float;
uniform mat4 uVP; uniform vec3 uEye, uSun, uSunC, uZen, uHor, uGnd; uniform vec4 uLook; // distance to the subject, blur, haze, seconds
uniform vec4 uSky; // stars, clouds, hills, ground height
uniform vec4 uLamp; uniform vec3 uLampC;
float h1(float n){return fract(sin(n*127.1+11.7)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float fb3(vec2 p){float s=.5*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;s+=.25*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;return s+.125*ns(p)+.047;}
float sg(float p,float a,float b){return clamp((p-a)/(b-a),0.,1.);}
float ou(float t){return 1.-pow(1.-t,3.);}
`;
  const FRAG = HEAD + `
out vec4 o;
vec3 air(vec3 d){float up=max(-d.y,0.),m=max(dot(d,uSun),0.);vec3 mid=uZen*1.55+vec3(.035,.050,.062)*smoothstep(0.,.12,uZen.b);vec3 c=mix(uHor,mid,1.-exp(-up*8.5));c=mix(c,uZen,1.-exp(-up*2.4));return c+uSunC*(pow(m,7.)*.045+pow(m,48.)*.16);}
float blur(float D){return clamp((D-uLook.x)/max(D,1.)*uLook.y,-1.,1.);}
vec3 haze(vec3 c,vec3 p,float D){vec3 d=normalize(p-uEye);float low=smoothstep(0.,.35,d.y);d.y=min(d.y,-.03);float k=1.-exp(-max(D-1800.,0.)*uLook.z);return mix(c,air(normalize(d))*mix(.74,.4,low),k);}
// Light on something thin and papery: sun on the face, sun glowing through from behind, sky from above.
vec3 lit(vec3 N,vec3 V,vec3 c,float thin,float shine,float ao){
  float nl=dot(N,uSun),front=max((nl+.25)/1.25,0.),back=max(-nl,0.),thru=pow(max(dot(-V,uSun),0.),3.);
  vec3 sky=mix(uGnd,mix(uHor,uZen,.45),.5-.5*N.y);
  vec3 q=c*(sky*(.75+.25*ao)*ao+uSunC*front*mix(.35,1.,ao)*.9);
  q+=c*c*uSunC*thin*(back*.40+thru*.95)*mix(.25,1.,ao);
  vec3 Hf=normalize(uSun+V);q+=uSunC*shine*pow(max(dot(N,Hf),0.),38.);
  q+=mix(uHor,uSunC,.35)*pow(1.-max(dot(N,V),0.),4.)*.16*ao;
  return q;}
vec3 lamp(vec3 p,vec3 N,vec3 c){if(uLamp.w<=0.)return vec3(0);vec3 l=uLamp.xyz-p;float d=length(l);return c*uLampC*max(dot(N,l/d)*.6+.4,0.)*exp(-d/uLamp.w);}
`;
  // The plant, worked out in the graphics card. Sizes are parts of its height, and each one is a little different.
  const PLANT = HEAD + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
layout(location=2) in vec4 iA; // x, z, height, which plant
layout(location=3) in vec4 iB; // when it starts, which way it leans, how far, y
layout(location=4) in vec4 iC; layout(location=5) in vec4 iD;
uniform vec4 uGrow; // growth, ripeness, wind
uniform vec2 uPart; // plants this close to the camera sink away
out vec3 vN,vW,vK; out vec4 vQ; // vQ: along, across, ripeness, shade
float g,H; vec3 p0,p1,p2;
void plant(){
  g=clamp((uGrow.x-iB.x)/(1.-iB.x),0.,1.)*smoothstep(uPart.x,uPart.y,distance(uEye.xz,iA.xy)); float rise=pow(clamp(g/.92,0.,1.),1.1); H=iA.z*(.02+.98*rise);
  float t=uLook.w,w=(sin(t*.8-iA.x*.0013+iA.y*.0009+iA.w*.35)*.6+sin(t*1.9-iA.x*.004+iA.w)*.22)*.075*uGrow.z*clamp(g*2.,0.,1.);
  vec3 lean=vec3(cos(iB.y)*iB.z,0,sin(iB.y)*iB.z)*iA.z*rise*rise+vec3(w,0,w*.3)*iA.z;
  p0=vec3(iA.x,iB.w,iA.y); p1=p0+lean*.1+vec3(0,-H*.62,0); p2=p0+lean+vec3(0,-H,0);}
vec3 stem(float u){float v=1.-u;return p0*v*v+2.*v*u*p1+u*u*p2;}
void done(vec3 w,vec3 n,float al,float ac,float sh){vW=w;vN=n;vQ=vec4(al,ac,clamp(uGrow.y*1.5-h1(iA.w*3.1)*.5,0.,1.),sh);vK=aP;gl_Position=uVP*vec4(w,1);}
`;
  const VS = {
    seed: PLANT + `void main(){plant();float j=iD.w,pg=sg(g,.46,1.),q0=ou(sg(pg,j*.028,.5+j*.028)),sz=ou(sg(pg,.14+j*.026,.6+j*.026))*iD.z;
      if(sz<.03){gl_Position=vec4(2,2,2,1);return;}
      vec3 a=stem(iC.x),d=vec3(cos(iC.y),0,sin(iC.y));float l=iC.z*iA.z*q0,q=iD.y,v=1.-q;vec3 c=a+d*l*.5-vec3(0,l*iC.w*1.15,0),e=a+d*l+vec3(0,l*iD.x,0);
      vec3 p=a*v*v+2.*v*q*c+q*q*e;if(q<.9)p+=(d*.6+vec3(0,1,0))*iA.z*.022*q0;
      float sw=sin(uLook.w*1.5+j*2.+iA.w)*.09*uGrow.z;vec3 Y=normalize(vec3(0,1,0)+d*(.16*q)+vec3(sw,0,sw*.5)),X=normalize(cross(Y,vec3(cos(j*2.4+iA.w),0.,sin(j*2.4+iA.w)))),Z=cross(X,Y);
      mat3 M=mat3(X,Y,Z);done(p+M*(aP*vec3(.92,1.,.92)*iA.z*.082*sz),M*aN,aP.y,aP.z,1.-.62*sg(iC.x,.95,.42));}`,
    stem: PLANT + `void main(){plant();float u=aP.x,r=iA.z*.0062*(1.-u*.78)*(.4+.6*g);vec3 n=vec3(aP.y,0,aP.z);done(stem(u)+n*r,n,u,aP.y,.08+.92*u*u);if(g<=.004)gl_Position=vec4(2,2,2,1);}`,
    twig: PLANT + `void main(){plant();float j=iD.w,pg=sg(g,.46,1.),q0=ou(sg(pg,j*.028,.5+j*.028));vec3 a=stem(iC.x),d=vec3(cos(iC.y),0,sin(iC.y));float l=iC.z*iA.z*q0,q=aP.x,v=1.-q;vec3 c=a+d*l*.5-vec3(0,l*iC.w*1.15,0),e=a+d*l+vec3(0,l*iD.x,0);
      vec3 n=normalize(vec3(-d.z*aP.y,aP.z,d.x*aP.y));done(a*v*v+2.*v*q*c+q*q*e+n*iA.z*.0017,n,.8,aP.y,.9);if(q0<=0.)gl_Position=vec4(2,2,2,1);}`,
    leaf: PLANT + `void main(){plant();float q=ou(sg(g,.02+iC.w*.085,.36+iC.w*.11));if(q<=0.){gl_Position=vec4(2,2,2,1);return;}
      float u=min(iC.x*iA.z/H,.96),L=iA.z*iC.y*q,b=q*q,v=aP.x,k=1.-v;vec3 a=stem(u),d=vec3(cos(iC.z),0,sin(iC.z)),sd=vec3(-d.z,0,d.x);float fl=sin(uLook.w*1.1+iC.w+iA.w)*.03*uGrow.z;
      vec3 c=a+d*L*mix(.08,.24,b)-vec3(0,L*mix(.6,.86,b),0),e=a+d*L*(mix(.22,.62+.3*h1(iA.w+iC.w*5.),b)+fl)-vec3(0,L*mix(1.,.2+.4*h1(iA.w*3.+iC.w),b),0);
      vec3 p=a*k*k+2.*k*v*c+v*v*e,T=normalize(2.*k*(c-a)+2.*v*(e-c)),n=normalize(cross(sd,T));float w=iA.z*.0125*sin(3.1416*pow(v*.94+.03,.6))*(.45+.55*q);
      done(p+sd*aP.y*w-n*abs(aP.y)*w*-.45,normalize(n+sd*aP.y*.55),v,aP.y,.12+.62*u+.3*v);}`,
    husk: HEAD + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU;uniform mat4 uM;out vec3 vN,vW,vK,vT;out vec4 vQ;out vec4 vU;void main(){vec4 w=uM*vec4(aP,1);vW=w.xyz;mat3 m=mat3(uM);vN=normalize(m*aN);vT=normalize(m*vec3(0,1,0));vK=aP;vU=aU;vQ=vec4(aU.xy,1,1);gl_Position=uVP*w;}`,
    fly: HEAD + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 iA;layout(location=3) in vec4 iB;uniform float uGo;out vec3 vN,vW,vK;out vec4 vQ;
      mat3 rot(vec3 a){vec3 s=sin(a),c=cos(a);return mat3(c.z,s.z,0,-s.z,c.z,0,0,0,1)*mat3(c.y,0,-s.y,0,1,0,s.y,0,c.y)*mat3(1,0,0,0,c.x,s.x,0,-s.x,c.x);}
      void main(){float r=iA.w,q=sg(uGo,r*.5,.5+r*.5);if(q<=0.){gl_Position=vec4(2,2,2,1);return;}float e=q<.5?4.*q*q*q:1.-pow(-2.*q+2.,3.)/2.,a=sin(3.1416*e);vec3 p=mix(iA.xyz,iB.xyz,e);
      p+=vec3(sin(r*40.+e*4.)*520.,-a*420.*(.4+h1(r*9.)),cos(r*31.+e*3.)*760.)*a;p.y+=sin(uLook.w*1.1+r*50.)*3.;p.z+=sin(uLook.w*.7+r*70.)*7.;
      vec3 an=mix(vec3(r*17.,r*29.,r*37.)*1.4,vec3((h1(r*3.)-.5)*.8,h1(r*5.)*6.28,(h1(r*7.)-.5)*1.15),e)+vec3(0,sin(uLook.w*.6+r*60.)*.35,0);mat3 m=rot(an);float sz=iB.w*mix(.75,1.,e)*sg(q,0.,.06);
      vW=p+m*((aP-vec3(0,.5,0))*sz);vN=m*aN;vK=aP;vQ=vec4(aP.y,aP.z,1,1);gl_Position=uVP*vec4(vW,1);}`,
    card: PLANT + `uniform vec3 uSide;out vec2 vT;void main(){float gr=clamp((uGrow.x-.3)/.5,0.,1.)*smoothstep(uPart.x,uPart.y,distance(uEye.xz,iA.xy)),h=iA.z*(.25+.75*gr);float sw=sin(uLook.w*.8-iA.x*.0013+iA.y*.0009)*.04*(1.-aP.y)*h*uGrow.z;vec3 p=vec3(iA.x,iB.w+h*.02,iA.y)+uSide*(aP.x*h*.5116+sw)-vec3(0,(1.-aP.y)*h,0);vT=vec2((mod(iA.w,6.)+aP.x+.5)/6.,aP.y);vN=vec3(0,0,1);vK=aP;vW=p;vQ=vec4(1.-aP.y,0,clamp(uGrow.y*1.5-h1(iA.w*3.1)*.5,0.,1.),h1(iA.w));gl_Position=gr<=0.?vec4(2,2,2,1):uVP*vec4(p,1);}`,
    grass: PLANT + `void main(){float u=aP.x,h=iA.z*(.4+.6*sg(uGrow.x,0.,.3)),w=(sin(uLook.w*1.3-iA.x*.003+iA.w)*.12)*uGrow.z;vec3 d=vec3(cos(iB.y),0,sin(iB.y)),s=vec3(-d.z,0,d.x);vec3 p=vec3(iA.x,iB.w,iA.y)+d*(iB.z*u*u+w*u*u)*h+vec3(0,-h*u,0)+s*aP.y*h*.035*(1.-u);done(p,normalize(vec3(d.x*.5,-.9,d.z*.5)+s*aP.y*.4),u,aP.y,.25+.75*u);}`,
    flat: HEAD + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;uniform mat4 uM;out vec3 vN,vW,vK;void main(){vec4 w=uM*vec4(aP,1);vW=w.xyz;vK=aP;vN=normalize(mat3(uM)*aN);gl_Position=uVP*w;}`,
    root: HEAD + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU;uniform float uFront;out vec3 vN,vW;out vec2 vS;void main(){float left=uFront-aU.y;vec3 p=aP+aN*aU.x*smoothstep(-2.,150.,left+20.);vW=p;vN=aN;vS=vec2(left,aU.z);gl_Position=uVP*vec4(p,1);}`,
    full: `#version 300 es
      out vec2 vT;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vT=p*.5+.5;gl_Position=vec4(p,.99999,1);}`,
  };
  const PALETTE = `vec3 straw(float along,float ripe){vec3 a=mix(vec3(.040,.105,.022),vec3(.22,.40,.075),along),b=mix(vec3(.22,.125,.028),vec3(.61,.42,.16),along);return mix(a,b,ripe);}`;
  const FS = {
    plant: FRAG + PALETTE + `uniform float uSeed;in vec3 vN,vW,vK;in vec4 vQ;void main(){vec3 V=normalize(uEye-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float D=distance(uEye,vW),r=vQ.z;vec3 c;
      if(uSeed>.5){float a=atan(vK.z,vK.x),rb=.5+.5*cos(a*11.);c=mix(straw(.95,r),mix(vec3(.38,.50,.18),vec3(.88,.73,.42),r),smoothstep(.62,.05,vQ.x)*.55+rb*.28);c*=mix(.62,1.,rb)*mix(.72,1.08,smoothstep(0.,.25,vQ.x));c=mix(c,c*vec3(.75,.55,.4),smoothstep(.72,1.,vQ.x)*.6);}
      else c=straw(.25+.6*vQ.x,r*.85)*mix(.85,1.15,abs(vQ.y));
      c=lit(N,V,c,uSeed>.5?.85:.6,uSeed>.5?.10:.05,vQ.w)+lamp(vW,N,c);o=vec4(haze(c,vW,D),blur(D));}`,
    card: FRAG + PALETTE + `uniform sampler2D uTex;in vec3 vN,vW,vK;in vec4 vQ;in vec2 vT;void main(){vec4 k=texture(uTex,vT);if(k.a<.42)discard;vec3 V=normalize(uEye-vW);float D=distance(uEye,vW);vec3 c=straw(.35+.65*k.r,vQ.z)*(.35+1.1*k.r);float th=pow(max(dot(-V,uSun),0.),3.);c=c*(mix(uHor,uZen,.4)*.8+uSunC*(.42+.35*vQ.w))+c*uSunC*th*.8;c*=.10+.90*smoothstep(.1,.85,vQ.x);o=vec4(haze(c,vW,D),blur(D));}`,
    grass: FRAG + `in vec3 vN,vW,vK;in vec4 vQ;void main(){vec3 V=normalize(uEye-vW);float D=distance(uEye,vW);vec3 c=mix(mix(vec3(.03,.06,.02),vec3(.17,.26,.07),vQ.x),mix(vec3(.10,.06,.02),vec3(.5,.36,.12),vQ.x),vQ.z*.8);c=lit(normalize(vN),V,c,.5,.02,vQ.w)+lamp(vW,normalize(vN),c);o=vec4(haze(c,vW,D),blur(D));}`,
    ground: FRAG + `uniform vec4 uGrow,uBox;uniform vec3 uOpen;in vec3 vN,vW,vK;void main(){float D=distance(uEye,vW);vec3 V=normalize(uEye-vW);float n=fbm(vW.xz*.004),m=fbm(vW.xz*.03+9.);vec3 c=mix(vec3(.036,.050,.028),vec3(.085,.115,.042),n)*(.55+.8*m);c=mix(c,c*vec3(2.1,1.35,.6),uGrow.y*.8);
      vec3 q=c*(mix(uHor,uZen,.4)*.8+uSunC*max(-uSun.y,.05)*1.3);
      if(uBox.w>0.){vec2 a=vW.xz-uBox.xy;float sh=smoothstep(uBox.z*1.25,uBox.z*.2,abs(a.x))*smoothstep(620.,40.,abs(a.y-60.));q*=1.-.62*sh*uBox.w;}
      q*=mix(1.,.16,uOpen.z*smoothstep(uOpen.x,uOpen.y,length(vW.xz-uBox.xy)));q+=lamp(vW,vec3(0,-1,0),c);o=vec4(haze(q,vW,D),blur(D));}`,
    metal: FRAG + `uniform vec4 uTint;uniform vec2 uGlassy;in vec3 vN,vW,vK;void main(){vec3 V=normalize(uEye-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float D=distance(uEye,vW);float br=(ns(vec2(vK.x*.012,vK.y*2.))-.5)*.035;vec3 R=reflect(-V,normalize(N+vec3(br,br*.4,0)));
      vec3 e=R.y>0.?mix(uHor*.8,uGnd*.8,smoothstep(0.,.35,R.y)):air(R);float f=pow(1.-max(dot(N,V),0.),5.);vec3 dif=uTint.rgb*(mix(uGnd,mix(uHor,uZen,.4),.5-.5*N.y)*.55+uSunC*max(dot(N,uSun),0.)*.6);
      if(uTint.a>1.5){float sw=dot(vK.xy,vec2(.0011,.0017))+dot(V.xz,vec2(1.1,.4));e*=.42+.95*pow(.5+.5*sin(sw*2.6+.6),2.);}vec3 sp=e*mix(uTint.rgb,vec3(1),f)*mix(uGlassy.x,1.,f)+uSunC*pow(max(dot(R,uSun),0.),uGlassy.y)*.8;float ao=mix(.45,1.,sg(uSky.w-vW.y,0.,260.));if(vW.y>931.&&vW.z<-30.)ao*=mix(.22,1.,sg(vW.y,931.,1075.));if(uTint.a>1.5){float sh=.5+.5*sin(dot(vK.xy,vec2(.0016,.0024))+dot(V.xz,vec2(1.4,.5))*1.5+1.1);dif*=vec3(.62,.70,.80)*(.20+.62*sh*sh);}vec3 c=(dif+sp)*ao+lamp(vW,N,uTint.rgb)*.6;o=vec4(haze(c,vW,D),blur(D));}`,
    mark: FRAG + `uniform sampler2D uTex;in vec3 vN,vW,vK;void main(){float a=texture(uTex,vec2(.5-vK.x,vK.y+.5)).a;if(a<.5)discard;vec3 V=normalize(uEye-vW),R=reflect(-V,normalize(vN));float D=distance(uEye,vW);float sh=.5+.5*sin(vK.x*3.+dot(V.xz,vec2(2.,.7))*3.);vec3 c=mix(vec3(.24,.145,.03),vec3(.86,.60,.22),sh)*(.35+.75*dot(mix(uHor,uZen,.3),vec3(.33)))+uSunC*.02;o=vec4(haze(c,vW,D),blur(D));}`,
    // The big grain: papery husks with fine ribs, hairs of light at the edge, and sun glowing through them.
    husk: FRAG + PALETTE + `uniform float uGlow;in vec3 vN,vW,vK,vT;in vec4 vQ,vU;void main(){vec3 V=normalize(uEye-vW),N=normalize(vN);float D=distance(uEye,vW),part=vU.z;
      float al=vU.x,ac=vU.y,ribs=part<1.5?9.:14.,k=ac*ribs*3.1416,rb=cos(k),fine=ns(vec2(ac*190.,al*9.))-.5,fib=ns(vec2(ac*70.+3.,al*4.))-.5,sp=ns(vec2(ac*30.,al*60.));vec3 S=normalize(cross(N,vT));float fade=smoothstep(0.,.1,al)*smoothstep(1.,.86,al);
      N=normalize(N+S*(sin(k)*.34*fade+fine*.5+fib*.3)+vT*(sp-.5)*.08);if(dot(N,V)<0.)N=-N;
      vec3 pale=vec3(.86,.70,.42),mid=vec3(.55,.34,.12),dark=vec3(.24,.115,.03);vec3 c=mix(mid,pale,.30+.42*rb*fade+.25*fib);c=mix(c,dark,smoothstep(.72,1.02,al)*.7+smoothstep(.10,0.,al)*.5);c=mix(c,vec3(.62,.60,.22),smoothstep(.55,.05,al)*.18);if(part>1.5)c=mix(vec3(.34,.18,.05),vec3(.66,.42,.17),.5+.5*rb)*(.7+.5*sp);if(part>2.5)c=vec3(.30,.15,.05);c*=.9+.35*fine;
      float ao=part>1.5&&part<2.5?.55:1.;vec3 q=lit(N,V,c,part<1.5?.75:.3,.20,ao);vec3 Hf=normalize(uSun+V);float an=dot(vT,Hf);q+=uSunC*pow(max(1.-an*an,0.),46.)*max(dot(N,uSun)*.5+.5,0.)*.16*(.6+fine);
      q+=uSunC*pow(1.-abs(dot(normalize(vN),V)),3.)*max(dot(-V,uSun)*.5+.55,0.)*.42;q+=vec3(1.,.62,.18)*uGlow*(.35+.65*pow(1.-abs(dot(N,V)),1.5));o=vec4(q,blur(D));}`,
    fly: FRAG + PALETTE + `in vec3 vN,vW,vK;in vec4 vQ;void main(){vec3 V=normalize(uEye-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float a=atan(vK.z,vK.x),rb=.5+.5*cos(a*11.);vec3 c=mix(vec3(.46,.235,.045),vec3(.93,.66,.27),smoothstep(.75,.05,vQ.x)*.45+rb*.5)*mix(.55,1.,rb);float key=max(dot(N,normalize(vec3(-.45,-.65,.62))),0.);vec3 q=lit(N,V,c,.22,.22,1.)*.45+c*(vec3(1.,.90,.72)*key*1.25+vec3(.16,.19,.24));o=vec4(q,blur(distance(uEye,vW)));}`,
    // The ground cut open: bands of soil, stones, and tiny specks that catch the light.
    soil: FRAG + `uniform vec4 uSeedling;in vec3 vN,vW,vK;
      vec3 stones(vec2 p,float cell,float keep,out float m,out float id,out float sh){vec2 g=floor(p/cell);m=0.;id=0.;sh=1.;vec3 n=vec3(0,0,1);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=g+vec2(i,j);float r=h2(c+7.);if(r>keep)continue;vec2 q=(c+.25+.5*vec2(h2(c),h2(c+3.)))*cell,e=p-q;float an=h2(c+5.)*6.3;e=mat2(cos(an),sin(an),-sin(an),cos(an))*e;e.y*=1.25+.6*h2(c+9.);float R=cell*(.12+.24*h2(c+11.)),t=atan(e.y,e.x),w=1.+.09*sin(t*2.+r*40.)+.045*sin(t*3.+r*90.)+.02*sin(t*5.+r*60.),d=length(e)/(R*w);sh=min(sh,mix(.42,1.,smoothstep(.95,1.4,d)));if(d<1.){id=h2(c+17.);m=smoothstep(1.,.93,d)*(.6+.4*h2(c+13.));n=normalize(vec3(e.x,e.y,sqrt(max(1.-d*d,0.))*R));}}return n;}
      void main(){vec2 p=vW.xy;float D=distance(uEye,vW),dp=p.y,wp=fb3(p*vec2(.0016,.0028))*220.,y=dp+wp-110.;float b=fract(y/430.),id=floor(y/430.),r0=h1(id+3.),r1=h1(id+4.),e=smoothstep(.0,.05,b);
      vec3 ca=mix(vec3(.030,.042,.058),vec3(.060,.070,.080),r1),cb=mix(vec3(.030,.042,.058),vec3(.060,.070,.080),r0);vec3 c=mix(mix(cb,vec3(.115,.10,.075),.6),ca,e);if(mod(id,3.)==1.)c=mix(c,vec3(.085,.074,.060),.45);
      c=mix(vec3(.050,.045,.032),c,smoothstep(20.,150.,dp+fb3(p*.02)*60.));float gr=fbm(p*.045),fg=ns(p*.55);c*=.62+.55*gr+.35*(fg-.5);vec3 N=normalize(vec3((gr-.5)*1.1,(fb3(p*.045+vec2(0,.6))-.5)*1.1,1.));
      float m,m2,i1,i2,s1,s2;vec3 n1=stones(p+31.,330.,.40,m,i1,s1),n2=stones(p*1.+vec2(900.,70.),120.,.45,m2,i2,s2);c*=min(s1,s2);if(m2>0.){N=mix(N,n2,m2);c=mix(c,vec3(.075,.090,.105)*(.55+.8*i2),m2);}if(m>0.){N=normalize(mix(N,n1,m)+vec3(fg-.5,gr-.5,0)*.25);c=mix(c,mix(vec3(.075,.095,.12),vec3(.14,.125,.098),step(.62,i1))*(.70+.5*gr),m);}
      vec3 key=normalize(vec3(-.35,-.75,.55));vec3 q=c*(vec3(.50,.60,.74)*max(dot(N,key),0.)*1.15+vec3(.16,.20,.26));
      vec3 l=vec3(uSeedling.xy,60.)-vec3(p,0.);float d=length(l);q+=c*vec3(1.,.62,.22)*uSeedling.w*max(dot(N,l/d)*.7+.3,0.)*(3.4*exp(-d/uSeedling.z)+1.1*exp(-d/(uSeedling.z*3.4)));
      float s=h2(floor(p/7.)+3.);if(s>.9965){vec2 f=fract(p/7.)-.5;q+=vec3(1.,.74,.32)*smoothstep(.34,.0,length(f))*(.25+.75*pow(.5+.5*sin(uLook.w*1.4+s*9000.),4.))*.55*(1.+uSeedling.w);}
      q*=smoothstep(-2.,60.,dp)*.55+.45;o=vec4(q,0.);}`,
    root: FRAG + `in vec3 vN,vW;in vec2 vS;uniform vec4 uSeedling;void main(){if(vS.x<0.)discard;vec3 V=normalize(uEye-vW),N=normalize(vN);vec3 c=mix(vec3(.62,.50,.29),vec3(.20,.17,.11),vS.y);vec3 k=normalize(vec3(-.4,-.55,.75));vec3 q=c*(max(dot(N,k),0.)*1.25+.22);q+=vec3(1.,.66,.24)*(exp(-vS.x/130.)*1.5*(1.-vS.y*.6)+.03);q+=c*pow(1.-max(dot(N,V),0.),2.)*.5;o=vec4(q,0.);}`,
    sky: FRAG + `uniform vec2 uRes;uniform vec4 uEyeR;uniform mat3 uRi;in vec2 vT;void main(){vec2 p=vec2(vT.x,1.-vT.y)*uRes;vec3 d=normalize(uRi*vec3(p-uEyeR.xy,-uEyeR.z));float up=-d.y,m=max(dot(d,uSun),0.),t=uLook.w;vec3 c=air(d);
      c+=uSunC*(smoothstep(.99935,.9998,m)*5.+pow(m,420.)*1.1);
      if(uSky.x>0.&&up>0.){vec2 u=vec2(atan(d.x,-d.z)*170.,up*170.),g=floor(u);float h=h2(g);if(h>.982){vec2 f=fract(u)-.2-.6*vec2(h2(g+3.),h2(g+5.));c+=vec3(.9,.95,1.)*smoothstep(.13,0.,length(f))*(.35+.65*h2(g+8.))*(.7+.3*sin(t*1.5+h*4000.))*uSky.x*smoothstep(0.,.12,up);}}
      if(uSky.y>0.&&up>.015){vec2 u=d.xz/(up+.11);float f=fbm(u*.95+vec2(t*.012,0.)+fbm(u*2.1-t*.008)*.5);float k=smoothstep(.46,.86,f)*uSky.y*smoothstep(.015,.12,up);vec3 wh=vec3(dot(uHor,vec3(.3,.5,.2)))*vec3(.98,1.02,1.08);vec3 cl=mix(mix(uHor,wh,.62)*1.12+.03,uSunC*.40+uHor*.6,pow(m,3.)*.8+.06);cl*=.82+.3*smoothstep(.9,.5,f);c=mix(c,cl,k*.72);}
      float az=atan(d.x,-d.z);for(int i=0;i<3;i++){float fi=float(i),h=uSky.z*(.085-.027*fi)*(.45+1.25*fbm(vec2(az*(2.2+fi*1.6)+fi*13.7,fi*4.)))+(-.004*fi);float k=smoothstep(h+.0016,h-.0016,up);vec3 hc=mix(air(normalize(vec3(d.x,-.03,d.z))),mix(vec3(.050,.095,.15),uZen*.5,.35),.22+.19*fi);hc=mix(hc,air(normalize(vec3(d.x,-.02,d.z))),smoothstep(h,h-.07,up)*.55);c=mix(c,hc,k*step(.001,uSky.z));}
      o=vec4(c,.55*step(.001,uLook.y)*min(uLook.y,1.));}`,
    down: `#version 300 es
      precision highp float;uniform sampler2D uTex;uniform vec2 uPx;in vec2 vT;out vec4 o;void main(){vec4 a=texture(uTex,vT+uPx*vec2(-.5,-.5)),b=texture(uTex,vT+uPx*vec2(.5,-.5)),c=texture(uTex,vT+uPx*vec2(-.5,.5)),d=texture(uTex,vT+uPx*vec2(.5,.5));float n=min(min(a.a,b.a),min(c.a,d.a)),f=min(max(a.a,b.a),max(c.a,d.a));vec4 k=1./(1.+vec4(max(a.r,a.g),max(b.r,b.g),max(c.r,c.g),max(d.r,d.g)));o=vec4(min((a.rgb*k.x+b.rgb*k.y+c.rgb*k.z+d.rgb*k.w)/dot(k,vec4(1)),vec3(4)),n<-.05?n:f);}`,
    bokeh: `#version 300 es
      precision highp float;uniform sampler2D uTex;uniform vec2 uPx;uniform float uRad;in vec2 vT;out vec4 o;void main(){vec4 z=texture(uTex,vT);vec3 s=z.rgb*.6;float w=.6,near=0.,own=abs(z.a);for(int i=1;i<32;i++){float f=float(i),r=sqrt(f/32.)*uRad,a=f*2.39996;vec4 k=texture(uTex,vT+vec2(cos(a),sin(a))*r*uPx);float q=smoothstep(r-1.5,r+1.5,abs(k.a)*uRad);if(k.a>0.)q*=smoothstep(.0,.25,own);else near+=q;float l=q*(1.+.8*smoothstep(.9,2.4,max(k.r,k.g)));s+=k.rgb*l;w+=l;}o=vec4(s/w,clamp(near/14.,0.,1.));}`,
    glow: `#version 300 es
      precision highp float;uniform sampler2D uTex;uniform vec2 uPx;uniform float uCut;in vec2 vT;out vec4 o;void main(){vec3 s=vec3(0);float w=0.;for(int i=-6;i<=6;i++){float f=float(i),k=exp(-f*f/14.);vec3 c=texture(uTex,vT+uPx*f*1.5).rgb;if(uCut>0.)c*=smoothstep(uCut,uCut+.9,max(c.r,max(c.g,c.b)));s+=min(c,vec3(5))*k;w+=k;}o=vec4(s/w,1);}`,
    last: `#version 300 es
      precision highp float;uniform sampler2D uTex,uSoft,uGl;uniform vec4 uEnd;in vec2 vT;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec4 a=texture(uTex,vT),b=texture(uSoft,vT);float k=max(smoothstep(.05,.35,abs(a.a)),b.a)*uEnd.y;vec3 c=mix(a.rgb,b.rgb,k)+texture(uGl,vT).rgb*uEnd.z;c*=uEnd.x;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 q=vT-.5;c*=1.-dot(q,q)*.42*uEnd.w;c+=(h(gl_FragCoord.xy)-.5)/170.;o=vec4(c,1);}`,
  };
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src.replace(/^\s+#version/, '#version')); gl.compileShader(s); return s; };
  const link = (v, f) => { const p = gl.createProgram(), a = shader(gl.VERTEX_SHADER, VS[v]), b = shader(gl.FRAGMENT_SHADER, FS[f]); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); return { p, a, b, u: {}, name: v + '/' + f }; };
  const progs = { seed: link('seed', 'plant'), stem: link('stem', 'plant'), twig: link('twig', 'plant'), leaf: link('leaf', 'plant'), card: link('card', 'card'), grass: link('grass', 'grass'), ground: link('flat', 'ground'), metal: link('flat', 'metal'), mark: link('flat', 'mark'), husk: link('husk', 'husk'), fly: link('fly', 'fly'), soil: link('flat', 'soil'), root: link('root', 'root'), sky: link('full', 'sky'), down: link('full', 'down'), bokeh: link('full', 'bokeh'), glow: link('full', 'glow'), last: link('full', 'last') };
  for (const q of Object.values(progs)) if (!gl.getProgramParameter(q.p, gl.LINK_STATUS)) { console.error('3D program', q.name, gl.getShaderInfoLog(q.a), gl.getShaderInfoLog(q.b), gl.getProgramInfoLog(q.p)); return null; }
  const U = (q, n) => n in q.u ? q.u[n] : q.u[n] = gl.getUniformLocation(q.p, n);
  let on = null; const use = q => { if (on !== q) { gl.useProgram(q.p); on = q; } return q; };
  const set = (q, o) => { for (const k in o) { const l = U(q, k), v = o[k]; if (!l) continue; if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 9) gl.uniformMatrix3fv(l, false, v); else gl['uniform' + v.length + 'fv'](l, v); } };

  // ---- Shapes ----
  const buf = (d, t = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
  const grid = (nu, nv, f) => { const p = [], n = [], u = [], ix = [], e = 1e-3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const a = i / nu, b = j / nv, q = f(a, b), A = f(Math.min(1, a + e), b), B = f(Math.max(0, a - e), b), C = f(a, Math.min(1, b + e)), D = f(a, Math.max(0, b - e)); p.push(...q); n.push(...norm(cross(A.map((v, k) => v - B[k]), C.map((v, k) => v - D[k])))); u.push(a, b); if (i < nu && j < nv) { const s = i * (nv + 1) + j; ix.push(s, s + 1, s + nv + 1, s + 1, s + nv + 2, s + nv + 1); } } return { p, n, u, ix }; };
  const join = (...m) => { const o = { p: [], n: [], u: [], ix: [] }; let b = 0; for (const q of m) { o.p.push(...q.p); o.n.push(...q.n); o.u.push(...(q.u || [])); for (const i of q.ix) o.ix.push(i + b); b += q.p.length / 3; } return o; };
  // One papery husk, hanging from (0,0,0) down to y = 1. side: which half. w: how wide. open: how far it stands off.
  const shell = (side, w, len, open, wrap = 1.72) => (a, b) => { const v = a * .985 + .004, r = w * Math.sin(Math.PI * v ** .60) ** .9 * (1 - .28 * v), th = (b * 2 - 1) * wrap, x = side * (r * Math.cos(th) * .92 + .012), z = r * Math.sin(th) * .86, c = Math.cos(open), s = Math.sin(open) * side; const y = v * len, bend = side * open * .5 * v * (1 - v); return [x * c + y * s + bend, y * c - x * s, z]; };
  const flipOut = m => { for (let i = 0; i < m.p.length; i += 3) { /* point the light side outwards */ const x = m.p[i], z = m.p[i + 2]; if (m.n[i] * x + m.n[i + 2] * z < 0) { m.n[i] *= -1; m.n[i + 1] *= -1; m.n[i + 2] *= -1; } } return m; };
  const spike = (nu, nv, open) => flipOut(join(grid(nu, nv, shell(1, .165, 1, open)), grid(nu, nv, shell(-1, .16, .95, open * .8))));
  const tag = (m, k) => { const o = []; for (let i = 0; i < m.u.length; i += 2) o.push(m.u[i], m.u[i + 1] - .5, k, 0); m.u4 = o; return m; };
  const tubeAlong = (pts, rad, sides) => { const p = [], n = [], u = [], ix = []; pts.forEach((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], T = norm(b.map((v, k) => v - a[k])), X = norm(cross(T, Math.abs(T[2]) > .9 ? [0, 1, 0] : [0, 0, 1])), Y = cross(T, X); for (let j = 0; j <= sides; j++) { const t = j / sides * 6.28318, c = Math.cos(t), s = Math.sin(t), N = X.map((v, k) => v * c + Y[k] * s), r = rad(i / (pts.length - 1)); p.push(...q.map((v, k) => v + N[k] * r)); n.push(...N); u.push(i / (pts.length - 1), j / sides); if (i < pts.length - 1 && j < sides) { const o = i * (sides + 1) + j; ix.push(o, o + 1, o + sides + 1, o + 1, o + sides + 2, o + sides + 1); } } }); return { p, n, u, ix }; };
  // The long hair grows out of the tip of the kernel, and the stalk opens into a knuckle that holds both husks, so every part joins from every side.
  const bigGrain = () => { const awn = Array.from({ length: 72 }, (_, i) => { const f = i / 71, k = Math.max(0, f - .22); return [.008 + .012 * f + k * k * .95, .62 + f * 1.12 - k * k * .30, k * k * .46]; });
    const stalk = [[-.30, .0125], [-.16, .0135], [-.075, .017], [-.035, .029], [-.008, .043], [.022, .047], [.055, .036], [.09, .02], [.12, .008]];
    const m = [tag(flipOut(grid(150, 60, shell(1, .150, 1, .145))), 0), tag(flipOut(grid(150, 60, shell(-1, .144, .93, .10))), 1), tag(flipOut(grid(110, 60, (a, b) => { const v = a * .98 + .01, r = .092 * Math.sin(Math.PI * v ** .66) ** .85, t = b * 6.28318; return [r * Math.cos(t) * .9 + .015 * v, .05 + v * .78, r * Math.sin(t) * (.85 + .15 * Math.cos(t * 2))]; })), 2), tag(tubeAlong(awn, f => f < .19 ? .012 : Math.max(.0022, .0105 * (1 - (f - .19) * 1.02)), 9), 3), tag(tubeAlong(stalk.map(([y], i) => [.012 * Math.sin(i * .5) * (i < 4 ? 1 : 0), y, 0]), f => { const u = f * (stalk.length - 1), i = Math.min(stalk.length - 2, Math.floor(u)); return lerp(stalk[i][1], stalk[i + 1][1], u - i); }, 16), 3)];
    const o = join(...m); o.u4 = m.flatMap(q => q.u4); return o; };
  const strand = (n, k) => { const p = [], ix = []; for (let i = 0; i <= n; i++) for (let j = 0; j < k; j++) { const t = j / k * 6.28318; p.push(i / n, Math.cos(t), Math.sin(t)); if (i < n) { const a = i * k + j, b = i * k + (j + 1) % k; ix.push(a, b, a + k, b, b + k, a + k); } } return { p, n: p.map(() => 0), ix }; };
  const blade = n => { const p = [], ix = []; for (let i = 0; i <= n; i++) for (const s of [-1, 0, 1]) p.push(i / n, s, 0); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j; ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } return { p, n: p.map(() => 0), ix }; };
  // A slab with round corners and soft edges, w wide, h tall, d deep. Its front is at z = 0.
  const slab = (w, h, r, d, e) => { const O = []; for (let q = 0; q < 4; q++) for (let i = 0; i <= 9; i++) { const t = (q + i / 9) * Math.PI / 2, c = Math.cos(t), s = Math.sin(t); O.push([(c >= -1e-6 && q !== 1 && q !== 2 ? 1 : -1) * (w / 2 - r), (q < 2 ? 1 : -1) * (h / 2 - r), c, s]); }
    const rings = []; for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2; rings.push([e * (1 - Math.sin(t)), -e * (1 - Math.cos(t)), Math.sin(t), Math.cos(t)]); } for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2; rings.push([e * (1 - Math.cos(t)), -d + e * (1 - Math.sin(t)), Math.cos(t), -Math.sin(t)]); }
    const p = [], n = [], ix = [], N = O.length; rings.forEach(([i, z, a, b], k) => O.forEach(([x, y, c, s], j) => { p.push(x + c * (r - i), y + s * (r - i), z); n.push(c * a, s * a, b); if (k < rings.length - 1) { const A = k * N + j, B = k * N + (j + 1) % N; ix.push(A, B, A + N, B, B + N, A + N); } }));
    for (const [k, z, nz] of [[0, 0, 1], [rings.length - 1, -d, -1]]) { const c = p.length / 3; p.push(0, 0, z); n.push(0, 0, nz); O.forEach(([x, y, a, s], j) => { p.push(x + a * (r - e), y + s * (r - e), z); n.push(0, 0, nz); ix.push(c, c + 1 + j, c + 1 + (j + 1) % N); }); } return { p, n, ix }; };
  const free = o => { for (const b of o.bs || []) gl.deleteBuffer(b); gl.deleteVertexArray(o.v); };
  const vao = (m, extra) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); buf(new Float32Array(m.p)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); buf(new Float32Array(m.n)); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0); if (extra) { buf(new Float32Array(extra)); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0); } buf(new Uint32Array(m.ix), gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null); return { v, n: m.ix.length }; };
  // The same small shape many times over. data: 16 numbers for each one.
  const many = (m, data, per) => { const o = vao(m); gl.bindVertexArray(o.v); o.b = buf(data); o.per = per; o.count = data.length / per; for (let i = 0; i < per / 4; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribDivisor(2 + i, 1); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, per * 4, i * 16); } gl.bindVertexArray(null); return o; };
  const drawMany = (o, from = 0, n = o.count) => { if (n <= 0) return; gl.bindVertexArray(o.v); gl.bindBuffer(gl.ARRAY_BUFFER, o.b); for (let i = 0; i < o.per / 4; i++) gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, o.per * 4, (from * o.per + i * 4) * 4); gl.drawElementsInstanced(gl.TRIANGLES, o.n, gl.UNSIGNED_INT, 0, n); };
  const draw = o => { gl.bindVertexArray(o.v); gl.drawElements(gl.TRIANGLES, o.n, gl.UNSIGNED_INT, 0); };
  const place = (x, y, z, sx = 1, sy = sx, sz = sx) => new Float32Array([sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, x, y, z, 1]);
  const spin = (x, y, z, k, [ax, ay, az], o = [0, -.5, 0]) => { const [a, b, g] = [ax, ay, az], ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g), R = [[cg * cb, cg * sb * sa - sg * ca, cg * sb * ca + sg * sa], [sg * cb, sg * sb * sa + cg * ca, sg * sb * ca - cg * sa], [-sb, cb * sa, cb * ca]]; const m = new Float32Array(16); for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) m[j * 4 + i] = R[i][j] * k; m[12 + i] = [x, y, z][i] + k * (R[i][0] * o[0] + R[i][1] * o[1] + R[i][2] * o[2]); } m[15] = 1; return m; };

  const M = {}, mesh = (k, f) => M[k] ||= f();
  const tex = (c, mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t; };
  const cards = () => mesh('cardTex', () => { const a = canvas(1536, 500), c = a.getContext('2d'), P = tint('#b4b4b4'); for (let i = 0; i < 6; i++) oat(c, i * 256 + 122, 498, 470, (i % 2 ? 1 : -1) * (10 + i * 5), 60 + i, { P, key: 'card' }); return tex(a, true); });
  const markTex = () => mesh('markTex', () => { const a = canvas(1031 / 2, 300 / 2), c = a.getContext('2d'); c.scale(.5, .5); c.fillStyle = '#fff'; let x = 0; LETTERS.forEach((l, i) => { c.save(); c.translate(x, 16); c.fill(l.p, 'evenodd'); c.restore(); x += l.w + 74; if (i < 2) { c.beginPath(); c.arc(x - 37, 262, 13, 0, 7); c.fill(); } }); return tex(a, false); });

  // ---- Planting a field. clear(x, z) says where nothing may grow. ----
  const plantField = ({ list, box: [x0, x1, z0, z1] = [0, 0, 0, 0], gap, tall, y, clear, start, cardBox, cardGap, grassBox, blades = 0, seed = 0 }) => {
    const CH = 1700, chunks = new Map(), at = (x, z) => { const k = Math.floor(x / CH) + ',' + Math.floor(z / CH); if (!chunks.has(k)) chunks.set(k, { x: (Math.floor(x / CH) + .5) * CH, z: (Math.floor(z / CH) + .5) * CH, p: [] }); return chunks.get(k); };
    for (const q of list || []) at(q.x, q.z).p.push(q); let n = seed; for (let z = z0; z < z1; z += gap) for (let x = x0; x < x1; x += gap) { n++; const X = x + (rnd(n * 1.31) - .5) * gap * 1.15, Z = z + (rnd(n * 2.17) - .5) * gap * 1.15; if (clear(X, Z)) continue; at(X, Z).p.push({ x: X, z: Z, h: tall * (.78 + .42 * rnd(n * 3.7)), k: n % 997, b: start(X, Z, n), lean: rnd(n * 5.3) * 6.28, amt: .03 + .12 * rnd(n * 7.9) }); }
    const seeds = [], stems = [], twigs = [], leaves = [], parts = [];
    for (const c of chunks.values()) { const o = { x: c.x, z: c.z, s0: seeds.length / 16, p0: stems.length / 8, t0: twigs.length / 16, l0: leaves.length / 12 };
      for (const q of c.p) { const A = [q.x, q.z, q.h, q.k], B = [q.b, q.lean, q.amt, y]; stems.push(...A, ...B); shape(q.k % 24).forEach((b, j) => { const phi = j * 2.399 + q.k; twigs.push(...A, ...B, b.u, phi, b.L, b.up, b.fall, 0, 0, j); b.h.forEach(h => seeds.push(...A, ...B, b.u, phi, b.L, b.up, b.fall, h.t, h.z, j)); }); seeds.push(...A, ...B, 1, q.k, .001, 0, 0, 1, 1, 0); LEAVES.forEach(([u, l], i) => leaves.push(...A, ...B, u, l * (.95 + .4 * rnd(q.k * 7 + i)), q.k + i * 2.7, i)); }
      Object.assign(o, { s: seeds.length / 16 - o.s0, p: stems.length / 8 - o.p0, t: twigs.length / 16 - o.t0, l: leaves.length / 12 - o.l0 }); parts.push(o); }
    const far = []; if (cardBox) { const [a, b, c, d] = cardBox; for (let z = c; z < d; z += cardGap) for (let x = a; x < b; x += cardGap) { n++; const X = x + (rnd(n * 1.7) - .5) * cardGap, Z = z + (rnd(n * 2.9) - .5) * cardGap; if (X > x0 && X < x1 && Z > z0 && Z < z1 || clear(X, Z)) continue; far.push(X, Z, tall * (.8 + .4 * rnd(n * 3.3)), n % 997, 0, 0, 0, y); } }
    const gr = []; if (blades) { const [a, b, c, d] = grassBox; for (let i = 0; i < blades; i++) { const X = lerp(a, b, rnd(i * 1.13 + 5)), Z = lerp(c, d, rnd(i * 2.71 + 8)); gr.push(X, Z, tall * (.05 + .10 * rnd(i * 3.9)), i % 997, 0, rnd(i * 5.1) * 6.28, .25 + .7 * rnd(i * 4.3), y); } }
    const D = { seeds: new Float32Array(seeds), stems: new Float32Array(stems), twigs: new Float32Array(twigs), leaves: new Float32Array(leaves) };
    return { parts, CH, tall, hi: many(spike(10, 6, .13), D.seeds, 16), mid: many(spike(5, 4, .13), D.seeds, 16), lo: many(spike(3, 2, .13), D.seeds, 16), stem: many(strand(9, 5), D.stems, 8), twig: many(strand(4, 3), D.twigs, 16), leaf: many(blade(8), D.leaves, 12), card: far.length ? many({ p: [-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0], n: Array(12).fill(0), ix: [0, 1, 2, 1, 3, 2] }, new Float32Array(far), 8) : null, grass: gr.length ? many(blade(3), new Float32Array(gr), 8) : null };
  };

  // ---- The computer. Its screen is exactly 1440 by 900, and its foot stands at y = FLOOR. ----
  const FLOOR = 1140, computer = (glow = 0) => mesh('computer', () => {
    const body = vao(slab(1492, 952, 40, 26, 7)), glass = vao(slab(1484, 944, 36, 6, 1.5)), neck = vao(slab(270, 520, 26, 15, 6)), foot = vao(slab(470, 330, 46, 14, 5)), mark = vao({ p: [-.5, -.5, 0, .5, -.5, 0, -.5, .5, 0, .5, .5, 0], n: [0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1], ix: [0, 1, 2, 1, 3, 2] }), O = [0, 0, 0];
    return [{ mesh: body, m: spin(720, 450, -6, 1, O, O) }, { mesh: glass, m: spin(720, 450, -.5, 1, O, O), tint: [.012, .014, .018, 1], glassy: [.10, 260] }, { mesh: neck, m: spin(720, 890, -72, 1, [.20, 0, 0], O), tint: [.10, .105, .115, 1], glassy: [.22, 60] }, { mesh: foot, m: spin(720, FLOOR - 14, -70, 1, [Math.PI / 2, 0, 0], O) }, { mark: 1, mesh: mark, m: place(720, 400, -32.6, 330, 96, 1) }];
  });

  // ---- Pictures in the making: a sharp one, then soft and glowing copies of it ----
  let T = null, size = ''; const surf = (w, h) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, HDR ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, HDR ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
  const targets = (w, h) => {
    if (T) { for (const s of [T.sharp, T.half, T.soft, T.g1, T.g2]) { gl.deleteTexture(s.t); gl.deleteFramebuffer(s.f); } gl.deleteRenderbuffer(T.c); gl.deleteRenderbuffer(T.d); gl.deleteFramebuffer(T.ms); }
    const ms = gl.createFramebuffer(), c = gl.createRenderbuffer(), d = gl.createRenderbuffer(), n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)); gl.bindFramebuffer(gl.FRAMEBUFFER, ms); gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, HDR ? gl.RGBA16F : gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
    const a = w >> 1, b = h >> 1; T = { w, h, ms, c, d, sharp: surf(w, h), half: surf(a, b), soft: surf(a, b), g1: surf(a >> 1, b >> 1), g2: surf(a >> 1, b >> 1) };
  };
  const pass = (q, to, texs, u) => { use(q); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); Object.entries(texs).forEach(([k, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1i(U(q, k), i); }); set(q, u); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const empty = gl.createVertexArray(), sets = {};

  // ---- One picture. o says what is there and how the light falls. ----
  const render = (L, o) => {
    const w = cv.width, h = cv.height; if (size !== w + 'x' + h) { size = w + 'x' + h; targets(w, h); } on = null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.ms); gl.viewport(0, 0, w, h); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.depthMask(true); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
    const day = o.sky, sun = norm(day.sun), haze = o.haze ?? .00006, common = { uVP: L.m, uEye: L.eye, uSun: sun, uSunC: day.sunC, uZen: day.zen, uHor: day.hor, uGnd: day.gnd, uLook: [o.focus ?? L.far, o.blur ?? 0, haze, o.t], uSky: [day.stars || 0, day.clouds ?? .8, o.hills ?? 1, o.floor ?? 0], uLamp: o.lamp || [0, 0, 0, 0], uLampC: o.lampC || [0, 0, 0], uGrow: [o.G ?? 1, o.ripe ?? 0, o.wind ?? 1, 0], uBox: o.shadow || [0, 0, 0, 0], uOpen: o.open || [1500, 3400, 1], uSeedling: o.seedling || [0, 0, 1, 0], uPart: o.part || [-2, -1] };
    const go = q => { use(q); set(q, common); return q; };
    for (const r of o.roots || []) { const q = go(progs.root); set(q, { uFront: r.front }); draw(r.mesh); }
    if (o.grain) { const q = go(progs.husk), g = o.grain; set(q, { uM: spin(g.x, g.y, g.z || 0, g.size, g.turn), uGlow: g.glow || 0 }); draw(mesh('grain', () => { const m = bigGrain(); return vao(m, m.u4); })); }
    if (o.fly) { const q = go(progs.fly); set(q, { uGo: o.fly.go }); drawMany(o.fly.mesh); }
    for (const s of o.solids || []) { const q = go(s.mark ? progs.mark : progs.metal); if (s.mark) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, markTex()); gl.uniform1i(U(q, 'uTex'), 0); } set(q, { uM: s.m, uTint: s.tint || [.46, .52, .60, 2], uGlassy: s.glassy || [.78, 70] }); draw(s.mesh); }
    for (const F of o.fields || (o.field ? [{ set: o.field }] : [])) {
      const f = sets[F.set]; if (!f) continue; common.uGrow = [F.G ?? o.G ?? 1, F.ripe ?? o.ripe ?? 0, o.wind ?? 1, 0];
      const vis = []; for (const c of f.parts) { const dx = c.x - L.eye[0], dz = c.z - L.eye[2], d = Math.hypot(dx, dz), fwd = -(L.R[2][0] * dx + L.R[2][2] * dz), sideways = Math.abs(L.R[0][0] * dx + L.R[0][2] * dz), R = f.CH * .75 + f.tall * .2; if (fwd < -R || sideways > (fwd + R) * (L.W * .62 / L.P) * 1.12 + R) continue; vis.push([d, c]); } vis.sort((a, b) => a[0] - b[0]);
      let q = go(progs.seed); set(q, { uSeed: 1 }); for (const [d, c] of vis) drawMany(d < 2300 ? f.hi : d < 4600 ? f.mid : f.lo, c.s0, c.s);
      for (const [n, k, a, b] of [['leaf', 'leaf', 'l0', 'l'], ['stem', 'stem', 'p0', 'p'], ['twig', 'twig', 't0', 't']]) { q = go(progs[n]); set(q, { uSeed: 0 }); for (const [d, c] of vis) if (n !== 'twig' || d < 6500) drawMany(f[k], c[a], c[b]); }
      if (f.grass) { go(progs.grass); drawMany(f.grass); }
      if (f.card) { q = go(progs.card); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, cards()); gl.uniform1i(U(q, 'uTex'), 0); set(q, { uSide: norm([L.R[0][0], 0, L.R[0][2]]) }); drawMany(f.card); }
    }
    if (o.soil) { const q = go(progs.soil); set(q, { uM: place(o.soil.x, o.soil.h / 2, 0, o.soil.w, o.soil.h, 1) }); draw(mesh('quad', () => vao({ p: [-.5, -.5, 0, .5, -.5, 0, -.5, .5, 0, .5, .5, 0], n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], ix: [0, 1, 2, 1, 3, 2] }))); }
    if (o.ground !== false) { const q = go(progs.ground), z1 = o.cut ? 0 : 26000; set(q, { uM: place(L.eye[0], o.floor || 0, 0, 1, 1, 1) }); draw(mesh('floor' + z1, () => vao({ p: [-34000, 0, -34000, 34000, 0, -34000, -34000, 0, z1, 34000, 0, z1], n: [0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0], ix: [0, 1, 2, 1, 3, 2] }))); }
    gl.bindVertexArray(empty); if (!o.noSky) { const q = go(progs.sky); gl.depthFunc(gl.LEQUAL); set(q, { uRes: [L.W, L.H], uEyeR: [L.cx, L.cy, L.P, 0], uRi: new Float32Array(L.R.flat()) }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.sharp.f); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.disable(gl.DEPTH_TEST);
    const px = s => [1 / s.w, 1 / s.h]; pass(progs.down, T.half, { uTex: T.sharp }, { uPx: px(T.sharp) }); const soft = (o.blur ?? 0) > 0; if (soft) pass(progs.bokeh, T.soft, { uTex: T.half }, { uPx: px(T.half), uRad: Math.min(15, h / 100) });
    pass(progs.glow, T.g1, { uTex: T.half }, { uPx: [1 / T.half.w * 2, 0], uCut: .85 }); pass(progs.glow, T.g2, { uTex: T.g1 }, { uPx: [0, 1 / T.g1.h * 1.4], uCut: 0 }); pass(progs.glow, T.g1, { uTex: T.g2 }, { uPx: [1 / T.g1.w * 3, 0], uCut: 0 }); pass(progs.glow, T.g2, { uTex: T.g1 }, { uPx: [0, 1 / T.g1.h * 3], uCut: 0 });
    if (o.quiet) return; // only getting ready: nothing goes on screen
    pass(progs.last, null, { uTex: T.sharp, uSoft: soft ? T.soft : T.half, uGl: T.g2 }, { uEnd: [o.light ?? 1, soft ? 1 : 0, o.bloom ?? .55, o.edge ?? 1] });
  };
  return { gl, render, sets, plantField, computer, FLOOR, mesh, vao, many, slab, spike, place, tubeAlong, join, grid, free, spin, lost: () => gl.isContextLost() };
};
