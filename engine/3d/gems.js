// Oltin va olmos (2026-12-24): diamond (brilliant qirrali olmos), rough (xom olmos), sparkle (yaltirash), pencil (qalam, grafit uchi),
// lattice (uglerod atomlari panjarasi), goldBar (oltin quyma), nugget (oltin parcha), spool (oltin sim g'altagi), earthSlab (Yer qatlamlari kesimi)
import * as T from 'three';
import {mat,mesh,box,label,text} from '/e/parts.js';
const PI=Math.PI;
export const goldM=()=>mat(0xf2b531,.22,1,{clearcoat:.4,clearcoatRoughness:.15});
export const gemM=(c=0xe8f6ff)=>new T.MeshPhysicalMaterial({color:c,metalness:.85,roughness:.04,iridescence:.9,iridescenceIOR:2.0,iridescenceThicknessRange:[200,700],clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.2,flatShading:true});

// brilliant qirrali olmos: yuzi (table) tepada, uchi (culet) pastda, r — kamar radiusi
export function diamond(r=1,c){const n=16,v=[],tri=(a,b,d)=>v.push(...a,...b,...d);
 const P=(rad,y,k,off=0)=>[rad*Math.cos((k+off)/n*PI*2),y,rad*Math.sin((k+off)/n*PI*2)];
 const tY=.34*r,gY=0,gY2=-.05*r,cY=-.86*r,tR=.56*r,mR=.82*r;
 const top=[0,tY,0],cul=[0,cY,0];
 for(let k=0;k<n;k++){const k1=k+1;
  tri(top,P(tR,tY,k1),P(tR,tY,k));                                       // table
  tri(P(tR,tY,k),P(tR,tY,k1),P(mR,tY*.45,k+.5));                          // star
  tri(P(tR,tY,k),P(mR,tY*.45,k+.5),P(r,gY,k)); tri(P(tR,tY,k1),P(r,gY,k1),P(mR,tY*.45,k+.5)); // kite
  tri(P(mR,tY*.45,k+.5),P(r,gY,k1),P(r,gY,k));                            // upper girdle
  tri(P(r,gY,k),P(r,gY,k1),P(r,gY2,k1)); tri(P(r,gY,k),P(r,gY2,k1),P(r,gY2,k)); // girdle band
  tri(P(r,gY2,k),P(r,gY2,k1),P(r*.5,cY*.55,k+.5)); tri(P(r*.5,cY*.55,k+.5),P(r,gY2,k1),cul); tri(P(r,gY2,k),P(r*.5,cY*.55,k+.5),cul); // pavilion
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();
 const o=new T.Mesh(g,gemM(c));const gr=new T.Group();gr.add(o);gr.gem=o;return gr}

// xom olmos: notekis oktaedr, biroz xira
export function rough(r=1,seed=5){let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const geo=new T.OctahedronGeometry(r,1);const p=geo.attributes.position,q=new T.Vector3();
 const m=new Map();for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);const key=q.toArray().map(a=>a.toFixed(3)).join();if(!m.has(key))m.set(key,.82+rnd()*.3);q.multiplyScalar(m.get(key));q.y*=.92;p.setXYZ(i,q.x,q.y,q.z)}
 geo.computeVertexNormals();
 const o=new T.Mesh(geo,new T.MeshPhysicalMaterial({color:0xeae6d6,metalness:.7,roughness:.22,iridescence:.5,iridescenceIOR:1.8,clearcoat:.8,clearcoatRoughness:.3,flatShading:true,envMapIntensity:1.8}));
 const g=new T.Group();g.add(o);g.gem=o;return g}

// yaltirash yulduzchasi (4 nurli)
export function sparkle(s=.18,c='#ffffff'){const l=label(1,1,(x,W,H)=>{const g=x.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);g.addColorStop(0,c);g.addColorStop(.15,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.beginPath();x.moveTo(W/2,0);x.quadraticCurveTo(W/2,H/2,W,H/2);x.quadraticCurveTo(W/2,H/2,W/2,H);x.quadraticCurveTo(W/2,H/2,0,H/2);x.quadraticCurveTo(W/2,H/2,W/2,0);x.fill()},1);
 l.material.transparent=true;l.material.depthWrite=false;l.material.blending=T.AdditiveBlending;l.scale.setScalar(s);return l}

// qalam: sariq olti qirrali tana, yog'och konus, qora grafit uchi (+y tomonga), pastida o'chirg'ich
export function pencil(len=2.2){const g=new T.Group(),R=.12;
 const body=mesh(new T.CylinderGeometry(R,R,len,6),mat(0xf6c21c,.4,0,{clearcoat:.7}));g.add(body);
 const wd=mesh(new T.CylinderGeometry(.035,R,.34,6),mat(0xe9c08a,.75),0,len/2+.17,0);g.add(wd);
 const tip=mesh(new T.ConeGeometry(.036,.12,24),mat(0x2b2d31,.35,.6),0,len/2+.4,0);g.add(tip);g.tip=tip;
 g.add(mesh(new T.CylinderGeometry(R*1.02,R*1.02,.16,24),mat(0xc9ccd2,.25,.95),0,-len/2-.08,0));
 g.add(mesh(new T.CylinderGeometry(R*.98,R*.98,.2,24),mat(0xf08aa0,.7),0,-len/2-.25,0));
 const lb=label(1.2,.16,text('GRAFIT · C','#1b1b1b',.75),1);lb.position.set(0,0,R*.87);lb.rotation.z=PI/2;lb.scale.setScalar(.85);g.add(lb);
 return g}

// uglerod panjarasi: kind 'diamond' (3D tetraedr) yoki 'graphite' (qatlamlar)
export function lattice(kind='diamond',col=0x3a3f48){const g=new T.Group(),am=mat(col,.3,.2,{clearcoat:1}),bm=mat(0xb8c2cc,.4,.3);
 const atom=p=>{const o=mesh(new T.SphereGeometry(.075,24,18),am,...p);g.add(o)};
 const bond=(a,b)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const o=mesh(new T.CylinderGeometry(.02,.02,d.length(),10),bm);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(o)};
 if(kind=='graphite'){for(let L=0;L<3;L++){const y=(L-1)*.32,pts=[];for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=(i-1.5)*.26*1.5,z=(j-1)*.3+(i%2)*.15;pts.push([x+(L%2)*.13,y,z])}
   pts.forEach(p=>atom(p));pts.forEach((a,i)=>pts.forEach((b,k)=>{if(k>i&&Math.hypot(a[0]-b[0],a[2]-b[2])<.36)bond(a,b)}))}}
 else{const pts=[];const s=.36;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)if((i+j+k)%2==0)pts.push([i*s,j*s,k*s]);
  const ex=[];pts.forEach(p=>{const q=[p[0]+s/2,p[1]+s/2,p[2]+s/2];if(Math.max(...q.map(Math.abs))<s*1.05)ex.push(q)});
  [...pts,...ex].forEach(p=>atom(p));ex.forEach(a=>pts.forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<s*.9)bond(a,b)}))}
 return g}

// oltin quyma (trapetsiya), ustida yozuv
export function goldBar(w=1,s='999,9'){const g=new T.Group(),gm=goldM();
 const geo=new T.CylinderGeometry(Math.SQRT1_2,Math.SQRT1_2*1.25,1,4,1);geo.rotateY(PI/4);const o=new T.Mesh(geo,gm);o.scale.set(w,.28*w,.48*w);g.add(o);
 if(s){const l=label(.6,.18,text(s,'#7a4a05',.7),1);l.material.transparent=true;l.position.set(0,.142*w,0);l.rotation.x=-PI/2;l.scale.setScalar(w*.9);g.add(l)}
 return g}

// oltin parcha (tabiiy)
export function nugget(r=.4,seed=11){let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const geo=new T.IcosahedronGeometry(r,4),p=geo.attributes.position,v=new T.Vector3();
 const k=[rnd()*5,rnd()*5,rnd()*5];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+.22*Math.sin(v.x*7+k[0])*Math.cos(v.y*6+k[1])+.12*Math.sin(v.z*11+k[2]);v.multiplyScalar(n);v.y*=.75;p.setXYZ(i,v.x,v.y,v.z)}
 geo.computeVertexNormals();return mesh(geo,mat(0xe9a92a,.38,1))}

// oltin sim g'altagi: o.wire(p) — 0..1 qancha sim chiqqani (yoyilgan spiral)
export function spool(){const g=new T.Group(),gm=goldM(),wd=mat(0x3a2a20,.6,.1);
 const core=mesh(new T.CylinderGeometry(.26,.26,.5,40),gm);core.rotation.x=PI/2;g.add(core);
 for(const z of[-.28,.28]){const f=mesh(new T.CylinderGeometry(.42,.42,.06,48),wd);f.rotation.x=PI/2;f.position.z=z;g.add(f)}
 const pts=[];for(let i=0;i<=400;i++){const u=i/400,a=u*PI*14;const rr=.12+u*.9;pts.push(new T.Vector3(.3+u*1.9+Math.cos(a)*.06*u,Math.sin(a)*rr*.45-u*.25,Math.cos(a)*rr*.5))}
 const cu=new T.CatmullRomCurve3(pts);const geo=new T.TubeGeometry(cu,900,.016,8);const w=new T.Mesh(geo,gm);g.add(w);
 const N=geo.index.count;g.wire=p=>{geo.setDrawRange(0,Math.max(6,Math.floor(N*p/6)*6))};g.wire(0);g.curve=cu;return g}

// Yer kesimi: qatlamli plita (tepada yashil yer, pastda mantiya); o.pipe — kimberlit trubka
export function earthSlab(w=3.4,h=2.2,d=.9){const g=new T.Group();
 const L=[[.12,0x3f9a3a,.8],[.22,0x8a5a32,.85],[.4,0x6e4426,.85],[.5,0x9a4a1e,.8],[.96,0xd8641c,.6]];let y=h/2;
 L.forEach(([t,c,r])=>{const hh=h*t/ (L.reduce((a,b)=>a+b[0],0));const o=box(w,hh,d,.02,mat(c,r,0,{sheen:.2}),0,y-hh/2,0);g.add(o);y-=hh});
 const pipe=mesh(new T.CylinderGeometry(.16,.3,h*.93,24,1,true),mat(0x2f3a44,.85,0,{side:T.DoubleSide}),0,-h*.02,d/2-.12);g.add(pipe);g.pipe=pipe;
 const glow=mesh(new T.SphereGeometry(.38,32,20),new T.MeshBasicMaterial({color:0xffb347,transparent:true,opacity:.35,depthWrite:false}),0,-h*.36,d/2+.02);g.add(glow);g.glow=glow;
 return g}
