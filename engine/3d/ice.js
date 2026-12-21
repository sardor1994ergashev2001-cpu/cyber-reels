// Qor va muz buyumlari: snowflake (6 qirrali qor parchasi), iceMat, iceCube, iceberg, glassCup, penguin
import * as T from 'three';
import * as P from '/e/parts.js';
import {fbm} from '/e/space.js';
export const iceMat=(op=.9,col=0xd6f1ff)=>P.mat(col,.08,0,{transparent:op<1,opacity:op,clearcoat:1,clearcoatRoughness:.05,emissive:0x7cc8f5,emissiveIntensity:.32,depthWrite:op>=1});
// 6 qirrali dendrit qor parchasi (XY tekislikda), r — radius
export function snowflake(r=1,col=0xeaf7ff,seed=0){const g=new T.Group(),m=P.mat(col,.12,0,{clearcoat:1,emissive:0x9fdcff,emissiveIntensity:.45});
 const th=r*.045,bar=(len,w,x,y,a)=>{const o=P.box(len,w,th,Math.min(w,th)*.45,m,0,0,0);o.position.set(x,y,0);o.rotation.z=a;return o};
 const hex=new T.Mesh(new T.CylinderGeometry(r*.16,r*.16,th*1.3,6),m);hex.rotation.x=Math.PI/2;g.add(hex);
 const hx2=new T.Mesh(new T.CylinderGeometry(r*.09,r*.09,th*1.8,6),P.mat(0xffffff,.05,0,{clearcoat:1,emissive:0xcff0ff,emissiveIntensity:.6}));hx2.rotation.x=Math.PI/2;g.add(hx2);
 const br=[[.38,.3],[.6,.22],[.8,.12]].map(([u,l])=>[u,l*(1+.15*Math.sin(seed*3+u*7))]);
 for(let k=0;k<6;k++){const a=k*Math.PI/3,arm=new T.Group();arm.rotation.z=a;g.add(arm);
  arm.add(bar(r*.98,r*.07,r*.5,0,0));
  const tip=new T.Mesh(new T.CylinderGeometry(r*.06,r*.06,th*1.2,6),m);tip.rotation.x=Math.PI/2;tip.position.x=r*.98;arm.add(tip);
  for(const[u,l]of br)for(const s of[1,-1]){const L=r*l,ang=s*Math.PI/3;arm.add(bar(L,r*.05,r*u+Math.cos(ang)*L/2,Math.sin(ang)*L/2,ang))}}
 return g}
// muz kubi
export function iceCube(s=.5,op=.82){const g=new T.Group();const b=P.box(s,s,s,s*.14,iceMat(op));g.add(b);
 const core=P.box(s*.55,s*.55,s*.55,s*.1,P.mat(0xffffff,.4,0,{transparent:true,opacity:.35,depthWrite:false}));g.add(core);return g}
// aysberg: notekis muz tog'i (markaz 0, balandlik h)
export function iceberg(w=1.1,h=2.1,seed=1){const geo=new T.IcosahedronGeometry(1,5),p=geo.attributes.position,v=new T.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=fbm(v.x*1.6+seed,v.y*1.6,v.z*1.6,4);const c=1+.38*(n-.5)+.12*Math.sin(v.y*6+seed)*Math.cos(v.x*5);
  let x=v.x*w*c,y=v.y*h/2,z=v.z*w*.8*c;if(y>h*.3){const q=(y-h*.3)/(h*.2);x*=1-.55*q;z*=1-.55*q;y+=.08*Math.sin(v.x*9)}if(y<-h*.35){x*=.85;z*=.85}
  p.setXYZ(i,x,y,z)}geo.computeVertexNormals();
 return new T.Mesh(geo,P.mat(0xe9f7ff,.35,0,{clearcoat:.6,emissive:0x8fd0f5,emissiveIntensity:.28,flatShading:true}))}
// shisha stakan (ochiq)
export function glassCup(r=.55,h=1.2){const pts=[[.001,0],[r*.92,0],[r*.94,.02],[r,h],[r*.96,h],[r*.9,.06],[.001,.06]].map(([x,y])=>new T.Vector2(x,y));
 return new T.Mesh(new T.LatheGeometry(pts,72),P.mat(0xf2fbff,.02,0,{transparent:true,opacity:.22,clearcoat:1,side:T.DoubleSide,depthWrite:false}))}
// pingvin
export function penguin(s=.3){const g=new T.Group(),bk=P.mat(0x15181f,.35,0,{clearcoat:.6}),wh=P.mat(0xf6f7f9,.5),or=P.mat(0xf2a01e,.4);
 const body=new T.Mesh(new T.SphereGeometry(.5,40,30),bk);body.scale.set(.8,1.15,.75);body.position.y=.55;g.add(body);
 const belly=new T.Mesh(new T.SphereGeometry(.43,40,30),wh);belly.scale.set(.72,1.05,.6);belly.position.set(0,.5,.12);g.add(belly);
 const head=new T.Mesh(new T.SphereGeometry(.28,32,24),bk);head.position.set(0,1.18,0);g.add(head);
 for(const x of[-.1,.1]){const e=new T.Mesh(new T.SphereGeometry(.06,16,12),wh);e.position.set(x,1.24,.22);g.add(e);const pp=new T.Mesh(new T.SphereGeometry(.03,12,8),bk);pp.position.set(x,1.24,.27);g.add(pp)}
 const bk2=new T.Mesh(new T.ConeGeometry(.07,.2,16),or);bk2.rotation.x=Math.PI/2;bk2.position.set(0,1.12,.3);g.add(bk2);
 for(const x of[-.15,.15]){const f=new T.Mesh(new T.SphereGeometry(.12,16,10),or);f.scale.set(1,.3,1.4);f.position.set(x,.03,.1);g.add(f)}
 const wings=[-1,1].map(s2=>{const w=new T.Mesh(new T.SphereGeometry(.2,20,14),bk);w.scale.set(.25,1.1,.6);w.position.set(s2*.4,.6,0);w.rotation.z=s2*.2;g.add(w);return w});
 g.wings=wings;g.scale.setScalar(s);return g}
