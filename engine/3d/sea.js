// Dengiz jonzotlari (2026-12-22): octopus (sakkizoyoq), jelly (meduza), seahorse (dengiz oti), starfish (dengiz yulduzi), turtle (toshbaqa), heart3d, bubbles
import * as T from 'three';
import {mat,mesh} from '/e/parts.js';
import {tex,ell,body,fin} from '/e/animals.js';
const PI=Math.PI;
let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const eye=(r=.05,iris=0x101010)=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(r,24,18),mat(0xf4f1e6,.3)));g.add(mesh(new T.SphereGeometry(r*.62,20,14),mat(iris,.1,0,{clearcoat:1}),0,0,r*.5));
 g.add(mesh(new T.SphereGeometry(r*.2,10,8),new T.MeshBasicMaterial({color:0xffffff}),r*.2,r*.25,r*.95));return g};
// torayib boruvchi naycha: pts egri chiziq, rf(u) radius (u 0..1). g.set(pts) — shaklni yangilash
export function ttube(pts,rf,m,n=48,rs=14){const mk=p=>{const cu=new T.CatmullRomCurve3(p.map(q=>q.isVector3?q:new T.Vector3(...q)));const g=new T.TubeGeometry(cu,n,1,rs,false);const a=g.attributes.position;
  for(let i=0;i<=n;i++){const c=cu.getPointAt(i/n),r=rf(i/n);for(let j=0;j<=rs;j++){const k=i*(rs+1)+j;const v=new T.Vector3().fromBufferAttribute(a,k).sub(c).multiplyScalar(r).add(c);a.setXYZ(k,v.x,v.y,v.z)}}g.computeVertexNormals();g.curve=cu;return g};
 const o=new T.Mesh(mk(pts),m);o.set=p=>{o.geometry.dispose();o.geometry=mk(p)};return o}
// 3D yurak
export function heart3d(s=.3,c=0xe0263a){const h=new T.Shape();h.moveTo(0,-.5);h.bezierCurveTo(-.15,-.35,-.62,-.05,-.55,.25);h.bezierCurveTo(-.5,.5,-.15,.58,0,.32);h.bezierCurveTo(.15,.58,.5,.5,.55,.25);h.bezierCurveTo(.62,-.05,.15,-.35,0,-.5);
 const g=new T.ExtrudeGeometry(h,{depth:.18,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:6,curveSegments:32});g.translate(0,0,-.09);const o=new T.Mesh(g,mat(c,.25,0,{clearcoat:1,clearcoatRoughness:.1,emissive:c,emissiveIntensity:.25}));o.scale.setScalar(s);return o}
// pufakchalar
export function bubbles(G,n=26,box=[-2,2,-1.3,1.3,-.8,.4]){const m=mat(0xffffff,.02,0,{transparent:true,opacity:.35,clearcoat:1,depthWrite:false,emissive:0x9fdcff,emissiveIntensity:.25});
 const L=[...Array(n)].map((_,i)=>{const o=mesh(new T.SphereGeometry(.02+.035*((i*7)%5)/5,16,12),m);o.u=[(i*.618)%1,(i*.377)%1,(i*.291)%1,(i*.733)%1];G.add(o);return o});
 return t=>L.forEach(o=>{const[a,b,c,s]=o.u;const h=box[3]-box[2];o.position.set(box[0]+(box[1]-box[0])*a+.06*Math.sin(t*2+s*9),box[2]+((b*h+t*(.18+.18*s))%h),box[4]+(box[5]-box[4])*c)})}

// ---------- SAKKIZOYOQ ----------
export function octopus(c=0xe2572b){seed=21;const g=new T.Group();
 const sk=tex(1024,512,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f08a5a');gr.addColorStop(.5,'#d9502a');gr.addColorStop(1,'#f08a5a');x.fillStyle=gr;x.fillRect(0,0,w,h);
  for(let i=0;i<700;i++){x.fillStyle=rnd()>.5?'rgba(150,30,10,.35)':'rgba(255,190,150,.35)';x.beginPath();x.ellipse(rnd()*w,rnd()*h,2+rnd()*7,2+rnd()*5,rnd()*3,0,7);x.fill()}});
 const sm=mat(0xffffff,.42,0,{map:sk,clearcoat:.6,clearcoatRoughness:.3,sheen:.5,sheenColor:new T.Color(0xffc0a0)});const am=mat(c,.45,0,{clearcoat:.5,sheen:.4});const su=mat(0xffd2b8,.5);
 // mantiya (bosh)
 const man=new T.Group();g.add(man);const mt=ell(.42,.55,.4,sm,0,.38,0,64);man.add(mt);man.add(ell(.36,.28,.36,sm,0,.02,0,48));
 for(const s of[-1,1]){const e=eye(.075,0x1a1205);e.position.set(s*.2,.06,.3);e.rotation.y=s*.35;man.add(e);const lid=ell(.09,.05,.07,sm,s*.2,.12,.29);man.add(lid)}
 g.mantle=man;
 // 8 ta paypaslagich
 const arms=[];for(let i=0;i<8;i++){const a0=(i+.5)/8*PI*2;const o=ttube([[0,0,0],[0,-.2,0],[0,-.4,0],[0,-.6,0],[0,-.8,0]],u=>.11*(1-u*.88)+.006,am,60,14);g.add(o);
  const sc=[...Array(9)].map(()=>{const s=mesh(new T.SphereGeometry(1,12,8),su);g.add(s);return s});arms.push({o,a0,sc,ph:i*.9})}
 g.anim=t=>{man.scale.set(1+.03*Math.sin(t*2),1-.03*Math.sin(t*2),1+.03*Math.sin(t*2));
  for(const A of arms){const ca=Math.cos(A.a0),sa=Math.sin(A.a0);const p=[];for(let k=0;k<=6;k++){const u=k/6;const r=.18+u*.85,cu=u*u*(1.1+.5*Math.sin(t*1.6+A.ph));
    const ang=A.a0+.35*u*Math.sin(t*1.3+A.ph);const R=r*(1-cu*.18);p.push(new T.Vector3(Math.cos(ang)*R*1.25,-.12-u*.55+cu*.42*u+.06*Math.sin(t*2+A.ph+u*4),Math.sin(ang)*R*.8))}
   A.o.set(p);const cu=A.o.geometry.curve;A.sc.forEach((s,j)=>{const u=.15+j*.085;const q=cu.getPointAt(u);s.position.copy(q).add(new T.Vector3(0,-.11*(1-u*.88)*.8,0));s.scale.setScalar(.03*(1-u*.8))})}};
 g.anim(0);return g}

// ---------- MEDUZA ----------
export function jelly(c=0xff7ad9){const g=new T.Group();
 const bp=[];for(let i=0;i<=40;i++){const u=i/40,a=u*PI/2;bp.push(new T.Vector2(Math.max(.001,Math.sin(a)*.62*(1+.05*Math.sin(u*PI))),Math.cos(a)*.48))}for(let i=0;i<=10;i++){const u=i/10;bp.push(new T.Vector2(.62-u*.12,-u*.06))}
 const bell=new T.Mesh(new T.LatheGeometry(bp,96),mat(c,.05,0,{transparent:true,opacity:.55,clearcoat:1,emissive:c,emissiveIntensity:.55,side:T.DoubleSide,depthWrite:false,transmission:.2}));g.add(bell);
 const inner=ell(.36,.24,.36,mat(0xffd0f2,.1,0,{transparent:true,opacity:.6,emissive:0xff9ae6,emissiveIntensity:.8,depthWrite:false}),0,.12,0);g.add(inner);
 // gonadalar — 4 ta halqa
 for(let k=0;k<4;k++){const r=mesh(new T.TorusGeometry(.09,.025,10,30),mat(0xffffff,.2,0,{emissive:0xffb0ee,emissiveIntensity:1}),Math.cos(k*PI/2)*.15,.18,Math.sin(k*PI/2)*.15);r.rotation.x=PI/2;g.add(r)}
 const rim=mesh(new T.TorusGeometry(.6,.018,10,96),mat(0xffffff,.2,0,{emissive:0xff9ae6,emissiveIntensity:1.2,transparent:true,opacity:.9}),0,-.03,0);rim.rotation.x=PI/2;g.add(rim);
 const om=mat(0xffc2ee,.15,0,{transparent:true,opacity:.75,emissive:c,emissiveIntensity:.6,side:T.DoubleSide,depthWrite:false});const tm=mat(0xffe0f6,.2,0,{transparent:true,opacity:.7,emissive:0xff9ae6,emissiveIntensity:.9,depthWrite:false});
 const oral=[...Array(4)].map((_,i)=>({o:ttube([[0,0,0],[0,-.5,0],[0,-1,0]],u=>.07*(1-u*.7),om,40,10),a:i*PI/2+.4,ph:i}));oral.forEach(q=>g.add(q.o));
 const ten=[...Array(16)].map((_,i)=>({o:ttube([[0,0,0],[0,-.5,0],[0,-1,0]],u=>.012*(1-u*.6),tm,40,6),a:i/16*PI*2,ph:i*.7}));ten.forEach(q=>g.add(q.o));
 g.anim=t=>{const pu=Math.sin(t*2.4);bell.scale.set(1+.08*pu,1-.1*pu,1+.08*pu);inner.scale.set(.36*(1+.06*pu),.24*(1-.06*pu),.36*(1+.06*pu));rim.scale.setScalar(1+.08*pu);
  for(const q of oral){const p=[];for(let k=0;k<=5;k++){const u=k/5;p.push(new T.Vector3(Math.cos(q.a)*.08+.1*u*Math.sin(t*1.5+q.ph+u*3),-.02-u*1.05,Math.sin(q.a)*.08+.1*u*Math.cos(t*1.3+q.ph+u*3)))}q.o.set(p)}
  for(const q of ten){const R=.57*(1+.08*pu);const p=[];for(let k=0;k<=5;k++){const u=k/5;p.push(new T.Vector3(Math.cos(q.a)*R*(1-u*.15)+.08*u*Math.sin(t*1.8+q.ph+u*4),-.04-u*1.25,Math.sin(q.a)*R*(1-u*.15)+.08*u*Math.cos(t*1.6+q.ph+u*4)))}q.o.set(p)}};
 g.anim(0);return g}

// ---------- DENGIZ OTI ---------- (yuzi +x, boshi tepada)
export function seahorse(c=0xf2a81e,sc=1){const g=new T.Group();
 const sk=tex(512,512,(x,w,h)=>{x.fillStyle='#f2b23a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(150,80,10,.55)';x.lineWidth=6;for(let i=0;i<34;i++){x.beginPath();x.moveTo(0,i*h/34);x.lineTo(w,i*h/34);x.stroke()}
  x.fillStyle='rgba(255,240,200,.6)';for(let i=0;i<120;i++){x.beginPath();x.arc(Math.random()*w,Math.random()*h,2+Math.random()*3,0,7);x.fill()}});sk.repeat.set(4,1);
 const sm=mat(0xffffff,.45,0,{map:sk,clearcoat:.5,sheen:.4});const fm=mat(0xffd27a,.3,0,{transparent:true,opacity:.75,side:T.DoubleSide,emissive:0xffa040,emissiveIntensity:.25});
 // tana + dum (S shakl, pastda spiral)
 const sp=[[.02,.62],[.1,.45],[.14,.2],[.1,-.05],[0,-.25],[-.06,-.42],[-.02,-.58],[.08,-.66],[.13,-.6],[.1,-.52],[.04,-.53]];
 const tor=ttube(sp.map(([x,y])=>[x,y,0]),u=>u<.12?.13+u*.4:u<.42?.18*(1-((u-.12)/.3)*.3)+.0:Math.max(.012,.125*(1-(u-.42)/.58)*1.05),sm,90,20);g.add(tor);
 // qorin (ota xaltasi)
 const pouch=new T.Group();pouch.position.set(.16,.05,0);pouch.add(ell(.15,.17,.13,sm,0,0,0));g.add(pouch);g.pouch=pouch;
 // halqalar
 const cu=tor.geometry.curve;for(let i=1;i<26;i++){const u=i/30;const p=cu.getPointAt(u);const r=mesh(new T.TorusGeometry(1,.12,6,24),mat(0xd88a14,.5));const tg=cu.getTangentAt(u);r.position.copy(p);r.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),tg);
  const rr=u<.12?.13+u*.4:u<.42?.18*(1-((u-.12)/.3)*.3):.125*(1-(u-.42)/.58);r.scale.setScalar(rr*1.02);g.add(r)}
 // bosh va tumshuq
 const head=new T.Group();head.position.set(.04,.68,0);g.add(head);head.add(ell(.15,.13,.11,sm,0,0,0));
 const sn=ttube([[.08,-.02,0],[.22,-.06,0],[.36,-.08,0]],u=>.055-u*.012,sm,20,14);head.add(sn);head.add(ell(.03,.05,.05,sm,.37,-.08,0));
 for(const s of[-1,1]){const e=eye(.04,0x2a1a05);e.position.set(.04,.03,s*.09);e.rotation.y=s*.9;head.add(e)}
 // toj
 for(let i=0;i<5;i++){const k=mesh(new T.ConeGeometry(.025,.1,8),sm,-.06+i*.03,.13+.02*Math.sin(i),0);k.rotation.z=.4-i*.2;head.add(k)}
 // orqa qanot
 const df=fin([[0,0],[-.06,.12],[-.1,.22],[-.04,.25],[.02,.1]],.01,fm);df.position.set(-.1,.18,0);df.rotation.z=-.3;g.add(df);g.dfin=df;
 g.scale.setScalar(sc);g.anim=t=>{df.scale.x=1+.25*Math.sin(t*14);head.rotation.z=.06*Math.sin(t*1.2)};return g}

// ---------- DENGIZ YULDUZI ---------- (XY tekislikda, oldi +z)
export function starfish(c=0xf06a28){seed=4;const g=new T.Group();const sm=mat(c,.55,0,{clearcoat:.3,sheen:.6,sheenColor:new T.Color(0xffc28a)});const bm=mat(0xffd9a8,.5);
 g.add(ell(.3,.3,.13,sm,0,0,0));g.arms=[];
 for(let k=0;k<5;k++){const a=new T.Group();a.rotation.z=PI/2+k*PI*2/5;g.add(a);const b=body([[0,.2],[.2,.19],[.45,.14],[.7,.08],[.88,.035],[.92,.0]],sm,1,.48,40);a.add(b);
  for(let i=0;i<14;i++){const u=.08+rnd()*.75;const w=.17*(1-u*.9);const y=(rnd()-.5)*w*1.2;const bb=mesh(new T.SphereGeometry(.022+.015*rnd(),10,8),bm,u,y,Math.sqrt(Math.max(0,w*w*.24-y*y*.2))+.03);a.add(bb)}g.arms.push(a)}
 for(let i=0;i<10;i++){const a=i/10*PI*2,r=.13+.08*(i%2);g.add(mesh(new T.SphereGeometry(.025,10,8),bm,Math.cos(a)*r,Math.sin(a)*r,.12))}
 return g}

// ---------- DENGIZ TOSHBAQASI ---------- (boshi +x, tepasi +y)
export function turtle(sc=1){seed=8;const g=new T.Group();
 const shT=tex(1024,512,(x,w,h)=>{x.fillStyle='#5b4320';x.fillRect(0,0,w,h);const cs=['#7a5a2a','#8c6a32','#6a4c22','#9a7438'];
  for(let r=0;r<5;r++)for(let i=0;i<8;i++){const cx=(i+(r%2)*.5)*w/8,cy=r*h/4.2+20;x.fillStyle=cs[(r+i)%4];x.beginPath();for(let k=0;k<6;k++){const a=k*PI/3;x.lineTo(cx+Math.cos(a)*60,cy+Math.sin(a)*52)}x.closePath();x.fill();
   const gr=x.createRadialGradient(cx,cy,5,cx,cy,60);gr.addColorStop(0,'rgba(240,200,120,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fill();x.strokeStyle='#3a2810';x.lineWidth=7;x.stroke()}});
 const shm=mat(0xffffff,.4,0,{map:shT,clearcoat:.7,clearcoatRoughness:.25});const skm=mat(0x7f9a4a,.6,0,{sheen:.5});const pl=mat(0xe8dca0,.6);
 const shell=new T.Mesh(new T.SphereGeometry(1,64,40,0,PI*2,0,PI/2),shm);shell.scale.set(.62,.26,.48);g.add(shell);
 const pls=ell(.6,.07,.46,pl,0,-.01,0);g.add(pls);
 const head=new T.Group();head.position.set(.62,.02,0);g.add(head);head.add(ell(.13,.09,.1,skm,.06,0,0),ell(.09,.08,.08,skm,-.04,0,0));
 for(const s of[-1,1]){const e=eye(.022,0x111111);e.position.set(.12,.03,s*.065);e.rotation.y=s*.8;head.add(e)}
 g.fl=[];for(const[x,s,f]of[[.3,1,1],[.3,-1,1],[-.42,1,0],[-.42,-1,0]]){const p=new T.Group();p.position.set(x,-.01,s*.38);g.add(p);
  const fm=f?fin([[0,.0],[-.12,.08],[-.55,.06],[-.62,.0],[-.2,-.06]],.03,skm):fin([[0,0],[-.1,.08],[-.28,.06],[-.3,0],[-.1,-.05]],.03,skm);fm.rotation.x=PI/2;fm.rotation.z=0;fm.rotation.y=s*(f?.9:.5);p.add(fm);g.fl.push({p,s,f})}
 const tl=mesh(new T.ConeGeometry(.04,.14,10),skm,-.66,0,0);tl.rotation.z=PI/2;g.add(tl);
 g.scale.setScalar(sc);g.anim=t=>{g.fl.forEach(q=>{q.p.rotation.x=q.s*(q.f?.55:.25)*Math.sin(t*2.2);});head.rotation.y=.12*Math.sin(t*.9)};return g}
// tuxum
export const egg=(r=.08)=>{const g=new T.Group();g.add(ell(r,r*1.02,r,mat(0xfaf6ec,.45,0,{clearcoat:.4})));return g};
