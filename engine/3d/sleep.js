// Uyqu mavzusi uchun 3D buyumlar (2026-12-18): karavot, uxlayotgan odam, beshik, ayiqcha, ryukzak, budilnik, oy, Zzz
import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mat,mesh,box,label,steel,dark,gold} from '/e/parts.js';
const sph=(r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=mesh(new T.SphereGeometry(r,40,30),m,x,y,z);o.scale.set(sx,sy,sz);return o};
const vc=(r1,r2,h,m,x=0,y=0,z=0,s=40)=>mesh(new T.CylinderGeometry(r1,r2,h,s),m,x,y,z);
export const wood=(c=0xa8703c)=>mat(c,.6,0,{clearcoat:.4,clearcoatRoughness:.4});
export const fabric=c=>mat(c,.8,0,{sheen:.35,sheenColor:new T.Color(c).lerp(new T.Color(0xffffff),.4),sheenRoughness:.7});
const SKIN=0xe8b08a;

// uxlayotgan bosh: yuz +y (tepaga) qaragan, yonboshlab yotadi; s - o'lcham
export function head(s=1,hair=0x3a2414,skin=SKIN){const g=new T.Group(),sk=mat(skin,.55,0,{sheen:.4});
 g.add(sph(.2*s,sk,0,0,0,1.05,.95,.92));
 g.add(sph(.215*s,mat(hair,.8,0,{sheen:.6}),-.045*s,-.035*s,0,1.02,.95,.98));
 const em=mat(0x3a2414,.6);for(const z of[-.068*s,.068*s]){g.add(box(.012*s,.012*s,.06*s,.004*s,em,-.005*s,.178*s,z))}
 g.add(sph(.03*s,mat(0xe39a7c,.5),.05*s,.19*s,0,1,1,.8));
 g.add(box(.012*s,.01*s,.05*s,.004*s,mat(0xb0504a,.5),.12*s,.15*s,0));
 for(const z of[-.1*s,.1*s])g.add(sph(.035*s,mat(0xf29c8c,.6,0,{transparent:true,opacity:.5}),.06*s,.13*s,z));
 return g}

// karavot: uzunligi x bo'ylab (bosh tomoni -x), kengligi z; o.blanket (adyol), o.sleepers
export function bed(len=2.2,wid=1.3,c=0x8a5a2e,bl=0x3d6fd6){const g=new T.Group(),w=wood(c);
 g.add(box(len,.18,wid,.05,w,0,-.25,0));
 for(const x of[-len/2+.08,len/2-.08])for(const z of[-wid/2+.08,wid/2-.08])g.add(box(.12,.3,.12,.03,w,x,-.42,z));
 g.add(box(.12,1.05,wid+.04,.05,w,-len/2,.2,0),box(.12,.5,wid+.04,.05,w,len/2,-.05,0));
 g.add(box(.06,.18,wid-.15,.03,wood(0xc48a52),-len/2+.02,.55,0));
 g.add(box(len-.14,.2,wid-.08,.08,mat(0xf6f3ee,.7,0,{sheen:.6}),0,-.08,0));
 const pil=box(.5,.14,wid*.62,.07,fabric(0xffffff),-len/2+.42,.08,0);pil.scale.set(1,1,1);g.add(pil);
 const bk=new T.Group();const b1=mesh(new RB(len*.68,.12,wid+.04,6,.05),fabric(bl));b1.position.set(len*.14,.08,0);bk.add(b1);
 const fold=mesh(new RB(.18,.13,wid+.05,6,.06),fabric(0xffffff));fold.position.set(len*.14-len*.34+.04,.09,0);bk.add(fold);
 const bump=sph(.3,fabric(bl),len*.12,.12,0,len*.95,.3,1.15);bk.add(bump);g.add(bk);g.blanket=bk;g.bump=bump;
 g.breathe=t=>{bump.scale.y=.3*(1+.12*Math.sin(t*2.2))};g.pillowX=-len/2+.42;return g}

// beshik (bolalar karavotchasi): panjarali; o.baby
export function crib(c=0xf3ede4){const g=new T.Group(),w=mat(c,.45,0,{clearcoat:.6}),L=1.7,W=.95;
 g.add(box(L,.08,W,.03,w,0,-.45,0),box(L-.1,.12,W-.1,.05,mat(0xffffff,.7,0,{sheen:.5}),0,-.36,0));
 for(const x of[-L/2,L/2])for(const z of[-W/2,W/2])g.add(vc(.04,.04,1.35,w,x,-.2,z,20),sph(.055,w,x,.48,z));
 for(const z of[-W/2,W/2]){g.add(box(L,.05,.05,.02,w,0,.38,z),box(L,.05,.05,.02,w,0,-.4,z));for(let i=1;i<12;i++)g.add(vc(.018,.018,.78,w,-L/2+i*L/12,-.01,z,10))}
 for(const x of[-L/2,L/2]){g.add(box(.05,.7,W,.03,mat(0xbfe0f5,.5),x,.0,0))}
 return g}

// beshikdagi chaqaloq (yo'rgaklangan)
export function baby(c=0xffc6dd){const g=new T.Group();const sw=mesh(new T.CapsuleGeometry(.17,.42,16,32),fabric(c));sw.rotation.z=Math.PI/2;sw.scale.set(1,1,.8);g.add(sw);
 const hd=head(.75,0x9a6a3a);hd.position.set(-.4,.04,0);hd.rotation.z=.05;g.add(hd);
 const cap=sph(.16,fabric(0xffffff),-.45,.06,0,1,1,1.02);cap.scale.x=.8;g.add(cap);
 g.add(sph(.08,fabric(c),.0,.12,0,1.4,.4,1.2));return g}

// ayiqcha
export function teddy(c=0xb07842){const g=new T.Group(),f=fabric(c),lt=fabric(0xe7c49a),bk=mat(0x15110e,.3,0,{clearcoat:1});
 g.add(sph(.3,f,0,0,0,1,1.1,.9),sph(.17,lt,0,-.02,.2,1,1.1,.5));
 g.add(sph(.23,f,0,.4,0),sph(.1,lt,0,.36,.19,1,.8,.8),sph(.035,bk,0,.4,.28));
 for(const s of[-1,1]){g.add(sph(.08,f,s*.17,.6,0,1,1,.6),sph(.045,lt,s*.17,.6,.04,1,1,.4),sph(.028,bk,s*.08,.47,.2));g.add(sph(.1,f,s*.3,.05,.06,.9,1.3,.9),sph(.12,f,s*.17,-.32,.12,1,.8,1.3))}
 return g}

// maktab ryukzagi: yuzi +z
export function backpack(c=0xe0402a,c2=0xffc23d){const g=new T.Group(),m=mat(c,.55,0,{sheen:.5}),m2=mat(c2,.55,0,{sheen:.5});
 g.add(box(.85,1.05,.38,.18,m));g.add(box(.62,.48,.16,.1,m2,0,-.2,.22));
 g.add(box(.5,.025,.02,.01,steel(),0,.06,.31),box(.05,.09,.03,.01,steel(),.18,.03,.32));
 const top=mesh(new T.TorusGeometry(.13,.035,12,30,Math.PI),mat(0x222,.5),0,.52,0);g.add(top);
 for(const s of[-1,1]){const st=box(.12,.9,.06,.03,mat(0x2a2a2a,.6),s*.24,0,-.22);g.add(st)}
 g.add(box(.86,.04,.39,.02,mat(0xffffff,.5),0,.33,0));return g}

// budilnik (ikki qo'ng'iroqli): yuzi +z; o.set(soat,daqiqa), o.ring(t)
export function alarmClock(c=0xe8343a){const g=new T.Group(),bd=mat(c,.25,.3,{clearcoat:1,clearcoatRoughness:.1}),st=steel();
 const body=new T.Group();g.add(body);const cy=mesh(new T.CylinderGeometry(.62,.62,.32,64),bd);cy.rotation.x=Math.PI/2;body.add(cy);
 const rim=mesh(new T.TorusGeometry(.6,.045,16,64),st,0,0,.17);body.add(rim);
 const face=label(1.14,1.14,(x,w,h)=>{x.fillStyle='#fffaf0';x.beginPath();x.arc(w/2,h/2,w/2,0,7);x.fill();x.fillStyle='#222';x.font=`900 ${w*.12}px Arial`;x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i*Math.PI/6;x.fillText(i,w/2+Math.sin(a)*w*.37,h/2-Math.cos(a)*h*.37)}for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=w*.47,r2=i%5?w*.45:w*.43;x.lineWidth=i%5?2:5;x.strokeStyle='#333';x.beginPath();x.moveTo(w/2+Math.sin(a)*r1,h/2-Math.cos(a)*r1);x.lineTo(w/2+Math.sin(a)*r2,h/2-Math.cos(a)*r2);x.stroke()}});face.position.z=.165;body.add(face);
 const glass=mesh(new T.SphereGeometry(.6,48,24,0,Math.PI*2,0,.35),mat(0xffffff,.02,0,{transparent:true,opacity:.15,clearcoat:1}),0,0,.0);glass.rotation.x=Math.PI/2;glass.position.z=.06;body.add(glass);
 const hm=mat(0x1a1a1a,.4,.5);const hH=new T.Group(),hM=new T.Group();hH.add(box(.05,.3,.02,.01,hm,0,.13,0));hM.add(box(.035,.44,.02,.01,hm,0,.2,0));hH.position.z=.18;hM.position.z=.19;body.add(hH,hM);body.add(cyl0(.045,.03,gold(),0,0,.2));
 const bells=[-1,1].map(s=>{const b=new T.Group();b.add(mesh(new T.SphereGeometry(.26,40,20,0,Math.PI*2,0,Math.PI/2),mat(0xd8dde3,.2,.95)));b.add(vc(.03,.03,.12,st,0,.3,0,12));b.position.set(s*.42,.58,0);b.rotation.z=-s*.55;g.add(b);return b});
 const ham=new T.Group();ham.add(box(.03,.22,.03,.01,st,0,.11,0),sph(.04,st,0,.23,0));ham.position.set(0,.62,0);g.add(ham);
 g.add(box(.3,.06,.06,.02,st,0,.7,0));
 for(const s of[-1,1]){const l=vc(.04,.02,.32,st,s*.4,-.65,0,12);l.rotation.z=s*.5;g.add(l)}
 g.set=(hh,mm)=>{hM.rotation.z=-mm/60*Math.PI*2;hH.rotation.z=-(hh%12+mm/60)/12*Math.PI*2};
 g.ring=(t,k=1)=>{g.rotation.z=k*.06*Math.sin(t*60);ham.rotation.z=k*.5*Math.sin(t*60)};g.set(7,0);return g}
function cyl0(r,h,m,x,y,z){const o=mesh(new T.CylinderGeometry(r,r,h,24),m,x,y,z);o.rotation.x=Math.PI/2;return o}

// yarim oy (o'roq): yuzi +z, nurli
export function moon(r=.5,c=0xffd34d){const s=new T.Shape();s.absarc(0,0,r,Math.PI*.5,Math.PI*1.5,false);s.absarc(-r*.45,0,r*.78,Math.PI*1.42,Math.PI*.58,true);
 const geo=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:6,curveSegments:48});geo.translate(r*.3,0,-.04);
 return mesh(geo,new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.55,roughness:.4}))}
// yulduz (5 burchak)
export function star(r=.15,c=0xfff0a8){const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,q=i%2?r*.45:r;i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}s.closePath();
 const geo=new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3});return mesh(geo,new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.5,roughness:.4}))}
// suzib chiqadigan "Z" harflari: upd(t) — p nuqtadan yuqoriga ko'tarilib so'nadi
export function zzz(G,p,n=3,col='#ffffff',sz=.32){const L=[...Array(n)].map((_,i)=>{const l=label(sz,sz,(x,w,h)=>{x.fillStyle=col;x.font=`900 ${h*.9}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('Z',w/2,h/2)},1);G.add(l);return l});
 return t=>L.forEach((l,i)=>{const q=((t/2.4)+i/n)%1;l.position.set(p[0]+q*.55+.12*Math.sin(q*7),p[1]+q*.6,p[2]);l.scale.setScalar(.5+q*.9);l.material.opacity=Math.min(1,q*5)*Math.min(1,(1-q)*2.5)})}

// tayyor sahna: karavot + uxlayotgan odam + Zzz. o:{len,wid,bl,hs(bosh o'lchami),hair,c}. qaytaradi {g,bed,upd}
export function bedScene(G,o={}){const g=new T.Group();G.add(g);const b=bed(o.len||2.2,o.wid||1.3,o.c||0x9a6434,o.bl||0x2fb3a8);g.add(b);
 const h=head(o.hs||1,o.hair||0x3a2414);h.position.set(b.pillowX+.08,.26+.02*(o.hs||1),0);g.add(h);
 g.rotation.set(.42,-.5,0);g.position.set(0,-.02,0);g.scale.setScalar(.95);
 const z=zzz(G,[-.1,.3,.6],3,'#ffe066',.36);
 return {g,bed:b,head:h,upd:t=>{b.breathe(t);h.position.y=.27+.008*Math.sin(t*2.2);z(t)}}}
