// Daraxtlar (2026-12-20 "Daraxtlar rekordlari"): sekvoya, ulkan sekvoya, qadimiy qarag'ay, terak (aspen), bambuk, odam
import * as T from 'three'; import * as P from '/e/parts.js';
export const rnd=(s=1)=>()=>(s=(s*9301+49297)%233280)/233280;
// notekis barg to'dasi
export function blob(r,c,seed=1,det=1,amp=.28){const g=new T.IcosahedronGeometry(r,det),p=g.attributes.position,v=new T.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*7/r+seed)*Math.sin(v.y*6/r+seed*2.1)*Math.sin(v.z*8/r+seed*3.3);v.multiplyScalar(1+amp*n);p.setXYZ(i,v.x,v.y,v.z)}
 g.computeVertexNormals();return P.mesh(g,P.mat(c,.82,0,{flatShading:true}))}
// po'stloq tanasi (tagi y=0); flare — tagining kengayishi
export function trunk(h,r0,r1,c,seed=1,flare=0,grooves=22){const g=new T.CylinderGeometry(r1,r0,h,56,30),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),u=(y+h/2)/h;let k=1+.06*Math.sin(a*grooves+seed+y*1.5)+.03*Math.sin(a*7+y*9);
  k*=1+flare*Math.pow(1-u,4)*(1+.35*Math.sin(a*5+seed));p.setX(i,x*k);p.setZ(i,z*k)}
 g.translate(0,h/2,0);g.computeVertexNormals();return P.mesh(g,P.mat(c,.93))}
const LEAF=[0x1f5a2a,0x2b7034,0x174523,0x357d3a];
// sekvoya (baland ignabargli)
export function conifer(h=2,r=.06,o={}){const s=rnd(o.seed||3),G=new T.Group();G.add(trunk(h,r,r*.22,o.bark??0x9a4628,o.seed||1,o.flare||0));
 const c0=o.c0??.38,w=o.w??.32,n=o.n??16;
 for(let i=0;i<n;i++){const u=c0+(1-c0)*i/(n-1),y=h*u,rr=w*Math.pow(1-(u-c0)/(1-c0),.7)*(.75+.35*s())+.05;
  for(let j=0;j<4;j++){const a=s()*6.28+j*1.57,d=rr*.55;const b=blob(rr*.55,LEAF[(i+j)%4],i*3+j);b.position.set(Math.cos(a)*d,y,Math.sin(a)*d);b.scale.y=.55;G.add(b)}}
 const top=blob(.06,LEAF[1],9);top.position.y=h+.02;top.scale.y=1.4;G.add(top);return G}
// ulkan sekvoya (yo'g'on, qisqa toj)
export function giant(o={}){const s=rnd(o.seed||5),G=new T.Group(),h=o.h??1.55;G.add(trunk(h,o.r??.33,(o.r??.33)*.55,0xa44f2a,2,.55,30));
 for(const[a,y,l]of[[.4,.62,.35],[2.3,.75,.3],[4.1,.7,.33],[5.4,.85,.28]]){const cu=new T.CatmullRomCurve3([new T.Vector3(0,h*y,0),new T.Vector3(Math.cos(a)*l*.6,h*y+.12,Math.sin(a)*l*.6),new T.Vector3(Math.cos(a)*l,h*y+.3,Math.sin(a)*l)]);G.add(P.mesh(new T.TubeGeometry(cu,20,.045,10),P.mat(0x8f4325,.9)))}
 for(let i=0;i<34;i++){const u=s(),a=s()*6.28,y=h*(.55+.5*u),rad=(.42-.25*u)*(.6+.5*s());const b=blob(.17+.1*s(),LEAF[i%4],i);b.position.set(Math.cos(a)*rad,y,Math.sin(a)*rad);b.scale.y=.7;G.add(b)}
 const top=blob(.2,LEAF[1],77);top.position.y=h*1.08;G.add(top);return G}
// qadimiy qarag'ay: qiyshiq, buralgan, kumushrang tana
export function bristlecone(o={}){const G=new T.Group(),bm=P.mat(0xc49a6c,.75,0,{sheen:.5}),dm=P.mat(0x8a5a34,.85);
 const path=(pts,r,m)=>{const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const g=new T.TubeGeometry(cu,60,r,18),q=g.attributes.position;
  // uchiga qarab ingichkalash
  const N=61,R=19;for(let i=0;i<N;i++){const c=cu.getPoint(i/60),k=1-.65*i/60;for(let j=0;j<R;j++){const id=i*R+j,v=new T.Vector3(q.getX(id),q.getY(id),q.getZ(id)).sub(c).multiplyScalar(k*(1+.12*Math.sin(j*2.1+i*.5))).add(c);q.setXYZ(id,v.x,v.y,v.z)}}
  g.computeVertexNormals();G.add(P.mesh(g,m))};
 path([[0,0,0],[.12,.3,.05],[-.05,.6,-.05],[.1,.9,.04],[.02,1.15,0]],.17,bm);
 path([[.02,.3,.02],[.06,.5,.02],[.18,.75,.1],[.05,.95,-.02]],.08,dm);
 const br=[[[.05,.55,0],[.4,.75,.1],[.62,.95,.05]],[[0,.7,0],[-.35,.85,-.05],[-.55,1.05,.05]],[[.05,.95,0],[.3,1.15,-.1],[.42,1.32,-.05]],[[0,1.0,0],[-.25,1.2,.1],[-.3,1.38,.05]]];
 for(const b of br){path(b,.05,bm);const e=b.at(-1);for(let k=0;k<3;k++){const c=blob(.1,LEAF[(k+1)%4],k*5+e[0]*10,1,.35);c.position.set(e[0]+(k-1)*.07,e[1]+k*.03,e[2]+(k%2)*.05);c.scale.set(1.3,.6,.9);G.add(c)}}
 return G}
// oq tanali terak (aspen) — oltinrang kuzgi toj
let AT;function aspenTex(){if(AT)return AT;const c=document.createElement('canvas');c.width=128;c.height=512;const x=c.getContext('2d');x.fillStyle='#ece9df';x.fillRect(0,0,128,512);const s=rnd(4);
 for(let i=0;i<40;i++){x.fillStyle=`rgba(40,36,30,${.5+.4*s()})`;const y=s()*512,w=10+s()*40;x.beginPath();x.ellipse(s()*128,y,w/2,2+s()*4,0,0,6.3);x.fill()}
 AT=new T.CanvasTexture(c);AT.colorSpace=T.SRGBColorSpace;AT.wrapS=AT.wrapT=T.RepeatWrapping;return AT}
export function aspen(h=1.1,seed=1,cols=[0xf2b81c,0xe8961a,0xf5cf3a]){const s=rnd(seed),G=new T.Group();
 const tg=new T.CylinderGeometry(.022,.034,h,16);tg.translate(0,h/2,0);G.add(P.mesh(tg,new T.MeshStandardMaterial({map:aspenTex(),roughness:.7})));
 for(let i=0;i<6;i++){const b=blob(.11+.06*s(),cols[i%3],seed*7+i,1,.3);b.position.set((s()-.5)*.18,h*(.62+.38*s()),(s()-.5)*.18);b.scale.y=.85;G.add(b)}return G}
// bambuk poyasi: n bo'g'in; o.grow(0..1)
export function bamboo(h=2,n=10,c=0x5fa83a,seed=1){const s=rnd(seed),G=new T.Group(),m=P.mat(c,.35,0,{clearcoat:.8,clearcoatRoughness:.3}),nm=P.mat(0x3f7a26,.5);const L=[],seg=h/n;
 for(let i=0;i<n;i++){const r=.045*(1-.35*i/n),o=new T.Group();o.add(P.mesh(new T.CylinderGeometry(r*.97,r,seg*.97,24).translate(0,seg/2,0),m));const ring=P.mesh(new T.TorusGeometry(r*1.02,r*.14,8,24),nm);ring.rotation.x=Math.PI/2;ring.position.y=seg;o.add(ring);
  if(i>n*.45&&i%2==0)for(let k=0;k<3;k++){const lf=P.mesh(new T.SphereGeometry(.13,10,6),P.mat(LEAF[k%2?1:3],.6,0,{side:T.DoubleSide}));lf.scale.set(1,.06,.22);const a=s()*6.28;lf.position.set(Math.cos(a)*.13,seg,Math.sin(a)*.13);lf.rotation.y=-a;lf.rotation.z=-.4;o.add(lf)}
  o.position.y=i*seg;L.push(o);G.add(o)}
 G.grow=k=>L.forEach((o,i)=>{const q=Math.max(0,Math.min(1,k*n-i));o.visible=q>0;o.scale.set(1,Math.max(.001,q),1);o.position.y=0;let y=0;for(let j=0;j<i;j++)y+=seg*Math.max(0,Math.min(1,k*n-j));o.position.y=y});return G}
// kichik odam (o'lcham solishtirish uchun)
export function person(c=0xd8263a,s=.1){const g=new T.Group(),sk=P.mat(0xe2a47e,.5);g.add(P.mesh(new T.CapsuleGeometry(s*.17,s*.45,6,12),P.mat(c,.6),0,s*.42,0));g.add(P.mesh(new T.SphereGeometry(s*.13,16,12),sk,0,s*.88,0));
 for(const x of[-.07,.07])g.add(P.mesh(new T.CapsuleGeometry(s*.06,s*.3,4,8),P.mat(0x22324a,.6),x*s,s*.15,0));return g}
// o't bilan qoplangan yer diski
export function ground(r=1,c=0x4e7f34,th=.12){const g=new T.Group();g.add(P.mesh(new T.CylinderGeometry(r,r*.92,th,64),P.mat(0x6b4a2b,.95),0,-th/2,0));const top=new T.CircleGeometry(r,64);top.rotateX(-Math.PI/2);g.add(P.mesh(top,P.mat(c,.95),0,.002,0));return g}
// o'lchov chizg'ichi (pastdan tepaga), o.set(k)
export function ruler(h,col=0xffd23d){const g=new T.Group(),m=new T.MeshBasicMaterial({color:col,toneMapped:false});const bar=P.mesh(new T.BoxGeometry(.018,1,.018),m);g.add(bar);const tk=[];
 for(let i=0;i<=10;i++){const t=P.mesh(new T.BoxGeometry(i%5?.06:.12,.012,.012),m);tk.push(t);g.add(t)}
 g.set=k=>{bar.scale.y=Math.max(.001,h*k);bar.position.y=h*k/2;tk.forEach((t,i)=>{t.position.y=h*i/10;t.visible=i/10<=k+.001})};g.set(1);return g}
