// 3D buyumlar kutubxonasi. Ko'rinadigan maydon taxminan x: -1.9..1.9, y: -1.2..1.2. Yangi buyum kerak bo'lsa shu yerga qo'sh.
import * as T from 'three'; import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const mat=(c,r=.35,m=0,x={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...x});
export const gold=()=>mat(0xe0a526,.28,.9),steel=()=>mat(0xc3cad3,.25,.95),dark=()=>mat(0x1b1f27,.35,.3);
export const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
export const box=(w,h,d,r,m,x,y,z)=>mesh(new RB(w,h,d,5,r),m,x,y,z);
export const cyl=(r,h,m,x,y,z)=>{const o=mesh(new T.CylinderGeometry(r,r,h,64),m,x,y,z);o.rotation.x=Math.PI/2;return o};
export const grp=(...o)=>{const g=new T.Group();g.add(...o);return g};
export const ease=(t,a,d=.6)=>{const p=Math.max(0,Math.min(1,(t-a)/d));return p*p*(3-2*p)};
// tekis yozuv/rasm: draw(ctx,w,h)
export function label(w,h,draw,glow=0){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
 const m=glow?new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.4});const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.redraw=f=>{x.clearRect(0,0,c.width,c.height);f(x,c.width,c.height);tx.needsUpdate=true};o.redraw(draw);return o}
export const text=(s,col='#fff',size=.5)=>(x,w,h)=>{x.fillStyle=col;x.font=`900 ${h*size}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2)};
// qulf: o.open(0..1)
export function padlock(c){const b=box(.95,.8,.36,.13,c||gold()),sh=new T.Group();
 const cu=new T.CatmullRomCurve3([[-.3,-.25],[-.3,.2],[-.28,.34],[-.2,.45],[0,.52],[.2,.45],[.28,.34],[.3,.2],[.3,0]].map(p=>new T.Vector3(p[0]+.3,p[1],0)));sh.add(mesh(new T.TubeGeometry(cu,80,.085,20),steel()));sh.position.set(-.3,.4,0);
 const k=grp(cyl(.11,.02,dark(),0,.03,.18),box(.07,.24,.02,.01,dark(),0,-.1,.18));const g=grp(b,sh,k);g.open=p=>{sh.position.y=.4+.17*Math.min(1,p*2);sh.rotation.y=-Math.max(0,p-.5)*2*1.1};return g}
export function key(c){const m=c||gold();const ring=mesh(new T.TorusGeometry(.2,.07,20,48),m,-.5,0,0);const g=grp(ring,(()=>{const o=mesh(new T.CylinderGeometry(.055,.055,.85,24),m,.1,0,0);o.rotation.z=Math.PI/2;return o})(),box(.09,.2,.07,.02,m,.3,-.11,0),box(.09,.26,.07,.02,m,.46,-.13,0));return g}
export function shield(c=0x22a565){const s=new T.Shape();s.moveTo(0,.75);s.bezierCurveTo(.25,.6,.45,.55,.62,.53);s.bezierCurveTo(.66,-.1,.45,-.5,0,-.78);s.bezierCurveTo(-.45,-.5,-.66,-.1,-.62,.53);s.bezierCurveTo(-.45,.55,-.25,.6,0,.75);
 const e=(d,b)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:6,curveSegments:40});const r=mesh(e(.12,.06),steel(),0,0,-.1),f=mesh(e(.1,.04),mat(c,.3,.1,{clearcoat:.8}),0,0,.03);f.scale.set(.86,.86,1);
 const cu=new T.CatmullRomCurve3([new T.Vector3(-.26,.02,0),new T.Vector3(-.07,-.18,0),new T.Vector3(.29,.24,0)],false,'catmullrom',0);return grp(r,f,mesh(new T.TubeGeometry(cu,40,.06,14),mat(0xffffff,.3),0,0,.22))}
export function phone(draw){const b=box(.98,1.95,.11,.05,dark()),f=box(1.02,1.99,.09,.045,steel());const s=label(.9,1.85,draw||(()=>{}),1);s.position.z=.06;const g=grp(f,b,s);g.screen=s;return g}
export function card(c=0x2456c7){const g=grp(box(1.5,.95,.04,.02,mat(c,.3,.1,{clearcoat:1})),box(.24,.19,.02,.01,gold(),-.45,.08,.02));const t=label(1.3,.14,text('0000 0000 0000 0000','#fff',.7),1);t.position.set(0,-.2,.03);g.add(t);return g}
export function laptop(draw){const b=box(1.9,.08,1.25,.03,mat(0x9aa3ad,.3,.8)),kb=box(1.6,.02,.6,.01,dark(),0,.04,-.15),lid=grp(box(1.9,1.2,.06,.03,mat(0x9aa3ad,.3,.8),0,.6,0));const s=label(1.78,1.08,draw||(()=>{}),1);s.position.set(0,.6,.035);lid.add(s);lid.position.set(0,.03,-.6);lid.rotation.x=-.25;const g=grp(b,kb,lid);g.screen=s;return g}
export function router(){const g=grp(box(1.5,.26,.8,.1,mat(0xf1f4f8,.35,0,{clearcoat:.5})));for(const x of[-.6,0,.6]){const a=mesh(new T.CapsuleGeometry(.05,.85,8,20),dark(),x,.5,-.35);a.rotation.z=-x*.35;g.add(a)}g.leds=[];for(let i=0;i<5;i++){const l=mesh(new T.SphereGeometry(.028,16,12),new T.MeshBasicMaterial({color:0x39ff88}),-.4+i*.2,.0,.4);g.leds.push(l);g.add(l)}return g}
// seyf: o.dial, o.door (rotation.y bilan ochiladi)
export function safe(){const st=mat(0x46505e,.38,.75),g=grp(box(1.7,1.6,1,.08,st));const inn=mesh(new T.BoxGeometry(1.36,1.26,.02),mat(0x11151b,.8),0,0,.5);const door=new T.Group();door.position.set(-.7,0,.53);const d=grp(box(1.4,1.3,.14,.05,mat(0x667283,.32,.8)));d.position.x=.7;
 const dial=new T.Group();dial.add(cyl(.3,.1,steel(),0,0,0),cyl(.2,.16,dark(),0,0,.02));for(let i=0;i<24;i++){const a=i*Math.PI/12,o=mesh(new T.BoxGeometry(.018,i%6?.04:.08,.02),dark(),Math.sin(a)*.25,Math.cos(a)*.25,.055);o.rotation.z=-a;dial.add(o)}dial.add(box(.03,.16,.02,.01,mat(0xff4d3d),0,.1,.11));dial.position.set(-.18,.1,.12);
 const wh=new T.Group();for(let i=0;i<3;i++){const o=mesh(new T.CapsuleGeometry(.035,.48,8,16),gold());o.rotation.z=i*Math.PI/3;wh.add(o)}wh.position.set(.38,.1,.15);d.add(dial,wh);door.add(d);g.add(inn,door);g.door=door;g.dial=dial;g.wheel=wh;return g}
// ko'rsatkich barmoqli qo'l: ko'rsatkich uchi (0,0,0) da, qo'l pastga (-y) cho'ziladi, orqa tomoni +z ga qaragan
export function hand(sleeve=0x2456c7){const sk=mat(0xe2a47e,.5,0,{sheen:.4}),g=new T.Group();const seg=(pts,r)=>{const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));g.add(mesh(new T.TubeGeometry(cu,40,r,24),sk));for(const p of[pts[0],pts.at(-1)])g.add(mesh(new T.SphereGeometry(r,24,18),sk,...p))};
 seg([[0,-.13,0],[0,-.45,.03],[.01,-.8,.02],[.05,-1.15,-.02]],.13);const nail=mesh(new T.SphereGeometry(.085,24,18),mat(0xffd9cc,.2,0,{clearcoat:1}),0,-.14,.075);nail.scale.set(.85,1.1,.75);g.add(nail);
 [[.27,.135],[.51,.13],[.73,.115]].forEach(([x,r],i)=>seg([[x,-1.0-i*.05,-.2],[x,-.86-i*.06,-.12],[x,-.83-i*.06,.02],[x,-1.0-i*.04,.09],[x-.03,-1.3,.02]],r));
 seg([[.12,-.98,-.2],[-.12,-1.0,-.12],[-.2,-1.2,-.04],[.02,-1.5,0]],.13);
 g.add(box(.86,.8,.34,.16,sk,.35,-1.4,0));const a=mesh(new T.CylinderGeometry(.3,.33,.9,40),sk,.36,-2.0,0);a.scale.z=.7;const c=mesh(new T.CylinderGeometry(.42,.5,1.6,40),mat(sleeve,.7),.36,-2.95,0);c.scale.z=.75;g.add(a,c);return g}
// mikrochip
export function chip(s='CHIP',n=7){const g=grp(box(.9,.9,.14,.04,dark()));const st=gold();for(let i=0;i<n;i++)for(const k of[-1,1]){const q=(i-(n-1)/2)*.8/n;g.add(box(.14,.05,.05,.015,st,k*.5,q,-.03),box(.05,.14,.05,.015,st,q,k*.5,-.03))}const l=label(.8,.4,text(s,'#e8edf5',.55),1);l.position.z=.076;g.add(l);return g}
// ---- Ixtirolar (2026-12-10) ----
export const wood=(c=0x9a6332)=>mat(c,.72,0,{sheen:.2});
const vcyl=(r1,r2,h,m,x=0,y=0,z=0,s=48)=>mesh(new T.CylinderGeometry(r1,r2,h,s),m,x,y,z);
// yog'och yaxlit g'ildirak (taxtalardan), yuzi +z ga qaragan; aylantirish: o.rotation.z
export function woodWheel(r=.6){const g=new T.Group(),w=wood();g.add(cyl(r,.16,w,0,0,0));g.add(mesh(new T.TorusGeometry(r,.035,14,64),wood(0x6e4220)));
 for(const s of[-1,1]){for(const x of[-r*.36,r*.36]){const L=2*Math.sqrt(r*r-x*x)*.98;g.add(box(.025,L,.02,.008,wood(0x4a2a12),x,0,s*.085))}g.add(box(r*1.5,.11,.05,.02,wood(0x7a4a22),0,r*.42,s*.1),box(r*1.5,.11,.05,.02,wood(0x7a4a22),0,-r*.42,s*.1))}
 g.add(cyl(r*.2,.3,wood(0x5a3518),0,0,0));for(let i=0;i<6;i++){const a=i*Math.PI/3;g.add(cyl(.025,.32,dark(),Math.cos(a)*r*.12,Math.sin(a)*r*.12,0))}return g}
// lampochka: o.on(0..1)
export function bulb(){const g=new T.Group();const pts=[[.2,-.18],[.2,-.02],[.27,.14],[.46,.36],[.56,.6],[.52,.84],[.38,1.0],[.2,1.08],[.001,1.1]].map(([x,y])=>new T.Vector2(x,y));
 const gm=new T.MeshPhysicalMaterial({color:0xfff6dd,roughness:.04,transparent:true,opacity:.12,clearcoat:1,depthWrite:false,side:T.DoubleSide,emissive:0xffb63a,emissiveIntensity:0});
 const glass=mesh(new T.LatheGeometry(pts,64),gm);
 const base=new T.Group();base.add(vcyl(.21,.21,.36,mat(0xd6dbe2,.22,.95),0,-.36,0));for(let i=0;i<5;i++){const o=mesh(new T.TorusGeometry(.212,.022,12,48),mat(0xd6dbe2,.22,.95),0,-.24-i*.065,0);o.rotation.x=Math.PI/2;base.add(o)}
 base.add(vcyl(.17,.08,.08,dark(),0,-.58,0),vcyl(.05,.05,.04,gold(),0,-.63,0));
 const wm=mat(0x8a8f96,.3,.9);const st=vcyl(.07,.1,.36,new T.MeshPhysicalMaterial({color:0xeef3f5,roughness:.1,transparent:true,opacity:.5}),0,0,0);
 const sup=[-.13,.13].map(x=>{const cu=new T.CatmullRomCurve3([new T.Vector3(x*.4,-.1,0),new T.Vector3(x,.2,0),new T.Vector3(x,.55,0)]);return mesh(new T.TubeGeometry(cu,20,.01,8),wm)});
 const fm=new T.MeshStandardMaterial({color:0x3a2a1a,emissive:0xffa62a,emissiveIntensity:0,toneMapped:false});
 const fc=new T.CatmullRomCurve3([[-.13,.55],[-.09,.68],[-.045,.56],[0,.69],[.045,.56],[.09,.68],[.13,.55]].map(p=>new T.Vector3(p[0],p[1],0)));const fil=mesh(new T.TubeGeometry(fc,60,.014,8),fm);
 const hm=new T.MeshBasicMaterial({color:0xffc04a,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});const halo=[1,1.4,1.8].map((s,i)=>{const o=mesh(new T.SphereGeometry(.42*s,32,24),hm.clone(),0,.6,0);o.k=[.35,.17,.08][i];return o});
 const pl=new T.PointLight(0xffb84d,0,6,1.5);pl.position.set(0,.62,.2);
 g.add(base,st,...sup,fil,glass,...halo,pl);g.on=k=>{fm.emissiveIntensity=k*6;fm.color.setRGB(.23+.77*k,.17+.6*k,.1+.3*k);gm.emissiveIntensity=k*.5;halo.forEach(o=>o.material.opacity=o.k*k);pl.intensity=k*4};g.on(0);return g}
// eski (stol) telefon: o.receiver
export function oldPhone(){const g=new T.Group(),bk=mat(0x15171c,.25,.4,{clearcoat:1}),br=gold();
 g.add(vcyl(.5,.58,.16,bk,0,-.92,0),vcyl(.3,.48,.1,bk,0,-.8,0),vcyl(.07,.07,1.25,bk,0,-.15,0),vcyl(.12,.07,.12,br,0,-.72,0));
 const dial=new T.Group();dial.add(cyl(.2,.03,mat(0xf2ead8,.4),0,0,0));for(let i=0;i<10;i++){const a=i*.55-1.2;dial.add(mesh(new T.TorusGeometry(.03,.008,8,20),br,Math.cos(a)*.13,Math.sin(a)*.13,.02))}dial.position.set(0,-.82,.42);dial.rotation.x=-.9;g.add(dial);
 const mp=new T.Group();mp.add(vcyl(.09,.06,.18,bk,0,0,0),vcyl(.2,.09,.2,bk,0,.17,0),vcyl(.15,.15,.025,mat(0x050506,.9),0,.27,0),(()=>{const o=mesh(new T.TorusGeometry(.19,.02,12,48),br,0,.27,0);o.rotation.x=Math.PI/2;return o})());mp.rotation.x=Math.PI/2.3;mp.position.set(0,.5,.12);g.add(mp,vcyl(.08,.1,.12,br,0,.47,0));
 g.add(box(.08,.06,.25,.02,br,.14,.15,0));const rc=new T.Group();rc.add(vcyl(.065,.065,.55,bk,0,0,0),vcyl(.07,.17,.16,bk,0,.33,0),vcyl(.17,.17,.02,br,0,.41,0),vcyl(.07,.07,.04,br,0,-.29,0));const rg=new T.Group();rc.position.set(0,-.18,0);rg.add(rc);rg.position.set(.27,.2,0);g.add(rg);
 const cu=new T.CatmullRomCurve3([[0,-.95,.1],[.35,-.9,.35],[.6,-.7,.25],[.42,-.45,.05],[.27,-.32,0]].map(p=>new T.Vector3(...p)));g.add(mesh(new T.TubeGeometry(cu,40,.02,8),mat(0x3a2a1c,.6)));g.receiver=rg;return g}
// eski samolyot (ikki qanotli, itaruvchi parraklar): burni +z, qanot x bo'ylab; o.props
export function biplane(){const g=new T.Group(),cl=mat(0xf3e7c9,.6,0,{sheen:.5}),wd=wood(0x8a5a2b),wire=mat(0x2a2a2a,.4,.6);
 for(const y of[-.22,.22])g.add(box(2.6,.035,.42,.015,cl,0,y,0));
 for(const x of[-1.25,-.85,-.45,.45,.85,1.25])for(const z of[-.17,.17])g.add(vcyl(.012,.012,.44,wd,x,0,z,8));
 for(const y of[-.06,.06])g.add(box(.42,.025,.025,.006,wd,0,y,.9));g.add(box(.035,.035,.75,.01,wd,-.1,-.22,.55),box(.035,.035,.75,.01,wd,.1,-.22,.55));
 for(const y of[-.03,.03])g.add(box(.6,.02,.22,.008,cl,0,y*4,.95));
 for(const x of[-.12,.12])g.add(box(.02,.36,.2,.006,cl,x,0,-1.05));g.add(box(.035,.035,.75,.01,wd,-.12,.0,-.7),box(.035,.035,.75,.01,wd,.12,0,-.7));
 g.add(box(.22,.16,.22,.03,mat(0x4a4f57,.4,.6),.25,-.12,-.05),box(.12,.08,.38,.04,mat(0x3a2a1c,.7),-.1,-.17,.0));
 g.props=[-.5,.5].map(x=>{const p=new T.Group();for(const s of[-1,1]){const b=box(.06,.36,.025,.01,wd,0,s*.18,0);b.rotation.y=.4*s;p.add(b)}p.add(cyl(.035,.06,dark(),0,0,0));p.position.set(x,0,-.28);g.add(p);return p});
 for(const x of[-.5,.5]){const cu=new T.LineCurve3(new T.Vector3(.2,-.08,-.05),new T.Vector3(x,0,-.26));g.add(mesh(new T.TubeGeometry(cu,4,.006,6),wire))}
 return g}
// vintli bosma dastgoh: o.set(k: 0 yuqori..1 bosilgan), o.paper (label)
export function press(){const g=new T.Group(),wd=wood(0x7a4a22),dk=wood(0x5a3518);
 for(const x of[-.75,.75])g.add(box(.18,2.2,.3,.03,wd,x,0,0));g.add(box(1.85,.22,.36,.04,dk,0,1.0,0),box(1.85,.16,.36,.04,dk,0,.45,0),box(1.95,.2,.9,.04,dk,0,-.95,.15));
 g.add(box(1.25,.06,.75,.02,mat(0x2a2d33,.5,.6),0,-.82,.15));const paper=label(1.0,.62,()=>{},0);paper.rotation.x=-Math.PI/2;paper.position.set(0,-.785,.15);g.add(paper);
 const sc=new T.Group();sc.add(vcyl(.07,.07,.8,mat(0xb8bec6,.25,.95)));const hx=new T.Curve();hx.getPoint=(t,o=new T.Vector3())=>o.set(Math.cos(t*44)*.075,-.38+t*.76,Math.sin(t*44)*.075);sc.add(mesh(new T.TubeGeometry(hx,300,.018,8),mat(0x9aa1aa,.25,.95)));
 const bar=new T.Group();bar.add(vcyl(.035,.035,1.3,mat(0x3a3f46,.3,.8)));bar.children[0].rotation.z=Math.PI/2;bar.children[0].position.x=.45;bar.add(mesh(new T.SphereGeometry(.07,20,16),dk,1.1,0,0));bar.position.y=-.3;sc.add(bar);
 const pl=box(1.1,.12,.62,.03,mat(0x6b5236,.6),0,-.5,0);sc.add(pl);g.add(sc);
 g.set=k=>{sc.position.y=.68-.42*k;sc.rotation.y=-k*Math.PI*1.4};g.paper=paper;g.screw=sc;g.set(0);return g}
// tanga: yuzi +z ga qaragan; draw(ctx,w,h) yuz rasmi; o.rotation.y bilan aylantiriladi
export function coin(r=.5,c=0xe0a526,draw,th=.07,hole=0){const m=mat(c,.3,.9),g=new T.Group();
 let geo;if(hole){const s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2);const h=new T.Path();const q=r*hole;h.moveTo(-q,-q);h.lineTo(q,-q);h.lineTo(q,q);h.lineTo(-q,q);h.lineTo(-q,-q);s.holes.push(h);geo=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,curveSegments:48});geo.translate(0,0,-th/2)}
 else{geo=new T.CylinderGeometry(r,r,th,64);geo.rotateX(Math.PI/2)}g.add(new T.Mesh(geo,m));
 const rim=mesh(new T.TorusGeometry(r*.97,th*.28,10,64),m);rim.scale.z=1.4;g.add(rim);
 if(draw)for(const s of[1,-1]){const l=label(r*1.86,r*1.86,draw);l.material=new T.MeshPhysicalMaterial({map:l.material.map,transparent:true,roughness:.35,metalness:.35,color:0xffffff});l.position.z=s*(th/2+.004);if(s<0)l.rotation.y=Math.PI;g.add(l)}
 return g}
// qog'oz pul: draw(ctx,w,h) old tomoni; o.rotation bilan egiladi
export function banknote(w=1.6,h=.75,c='#d9e6c9',draw){const g=new T.Group();const l=label(w,h,(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);draw&&draw(x,W,H)});l.material=new T.MeshStandardMaterial({map:l.material.map,roughness:.8,side:T.DoubleSide});g.add(l);g.face=l;return g}
// ---- Powerbank (2026-12-12) ----
// powerbank: old yuzi +z, USB porti tepada; o.level(0..1) chiroqlar; o.shell (korpus, shaffof qilish mumkin)
export function powerbank(c=0x1f6fd6){const g=new T.Group(),sm=mat(c,.3,.25,{clearcoat:1,clearcoatRoughness:.15,transparent:true});
 const sh=box(1.0,1.85,.34,.14,sm);g.add(sh);g.add(box(.94,1.79,.02,.08,mat(0x0e1a2e,.25,.3,{transparent:true}),0,0,.165));
 const leds=[0,1,2,3].map(i=>{const l=mesh(new T.CylinderGeometry(.045,.045,.02,20),new T.MeshBasicMaterial({color:0x1d3a2a,toneMapped:false}),-.27+i*.18,-.6,.18);l.rotation.x=Math.PI/2;g.add(l);return l});
 for(const x of[-.18,.18])g.add(box(.22,.06,.1,.02,mat(0x0b0d12,.6),x,.93,0));
 const btn=cyl(.06,.04,steel(),.38,-.6,.17);g.add(btn);
 const lg=label(.6,.22,text('POWER','#cfe3ff',.55),1);lg.position.set(0,.45,.18);g.add(lg);
 g.level=k=>leds.forEach((l,i)=>l.material.color.setHex(k>i/4+.01?0x3dff8a:0x1d3a2a));g.shell=[sh,g.children[1]];g.leds=leds;g.level(0);return g}
// litiy-ion element (18650): uzunligi y bo'ylab
export function cell(c=0x2b9a4a){const g=new T.Group();const b=mesh(new T.CylinderGeometry(.16,.16,1.0,40),mat(c,.35,.1,{clearcoat:.8}));g.add(b);
 for(const s of[-1,1])g.add(mesh(new T.CylinderGeometry(.155,.155,.04,40),steel(),0,s*.51,0));g.add(mesh(new T.CylinderGeometry(.06,.06,.04,20),steel(),0,.55,0));
 const l=label(.3,.5,(x,w,h)=>{x.fillStyle='#fff';x.font='900 '+w*.32+'px Arial';x.textAlign='center';x.save();x.translate(w/2,h/2);x.rotate(-Math.PI/2);x.fillText('Li-ion',0,w*.1);x.restore()},1);l.position.z=.165;g.add(l);return g}
// USB kabel: from->to (Vector3 massivlari), o.curve; o.flow(t) zarrachalar
export function cable(pts,col=0x22262e,glow=0xffd84d,n=10){const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const g=grp(mesh(new T.TubeGeometry(cu,80,.045,14),mat(col,.45,.1)));
 const pm=new T.MeshBasicMaterial({color:glow,toneMapped:false});const ps=[...Array(n)].map(()=>{const o=mesh(new T.SphereGeometry(.05,12,10),pm);g.add(o);return o});
 for(const e of[0,1]){const p=cu.getPoint(e),q=cu.getTangent(e);const h=box(.14,.26,.09,.03,mat(0xdfe3e8,.3,.4),p.x,p.y,p.z);h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.clone().multiplyScalar(e?1:-1));g.add(h)}
 g.flow=(t,on=1)=>ps.forEach((o,i)=>{o.visible=on>0;o.position.copy(cu.getPoint((t*.45+i/n)%1))});g.curve=cu;return g}
// ---- QR-kod (2026-12-12) ----
// qrDraw(seed)(ctx,w,h): 25x25 QR-ga o'xshash naqsh (haqiqiy havola emas)
export const qrDraw=(seed=1,fg='#111',bg='#fff')=>(x,w,h)=>{const n=25,c=Math.min(w,h)/(n+2),ox=(w-c*n)/2,oy=(h-c*n)/2;x.fillStyle=bg;x.fillRect(0,0,w,h);let s=seed*9301+49297;const r=()=>(s=(s*9301+49297)%233280)/233280;x.fillStyle=fg;
 const fin=(i,j)=>i<7&&j<7||i>=n-7&&j<7||i<7&&j>=n-7;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!fin(i,j)&&r()>.52)x.fillRect(ox+i*c,oy+j*c,c+.5,c+.5);
 for(const[i,j]of[[0,0],[n-7,0],[0,n-7]]){x.fillRect(ox+i*c,oy+j*c,7*c,7*c);x.fillStyle=bg;x.fillRect(ox+(i+1)*c,oy+(j+1)*c,5*c,5*c);x.fillStyle=fg;x.fillRect(ox+(i+2)*c,oy+(j+2)*c,3*c,3*c)}};
// to'lov taxtachasi (stend): yuzi +z; o.face label
export function qrPlate(title='TO\'LOV',seed=1,col='#1e6fd9'){const g=new T.Group();g.add(box(1.25,1.65,.08,.05,mat(0xdfe4ea,.3,.7)));
 const f=label(1.12,1.52,(x,w,h)=>{x.fillStyle=col;x.beginPath();x.roundRect(0,0,w,h,30);x.fill();x.fillStyle='#fff';x.font='900 '+w*.13+'px Arial';x.textAlign='center';x.fillText(title,w/2,h*.13);x.fillStyle='#fff';x.beginPath();x.roundRect(w*.1,h*.2,w*.8,w*.8,18);x.fill();x.save();x.translate(w*.13,h*.2+w*.03);qrDraw(seed)(x,w*.74,w*.74);x.restore();x.font='700 '+w*.07+'px Arial';x.fillText('Skanerlang',w/2,h*.93)});
 f.position.z=.045;g.add(f);g.face=f;return g}
// ---- Ovqat (2026-12-12) ----
// asal bankasi: o.lid (qopqoq), o.honey; balandligi ~1.3, markazi 0
export function honeyJar(){const g=new T.Group();const pr=[[.001,-.62],[.5,-.62],[.56,-.55],[.58,-.3],[.58,.3],[.52,.46],[.44,.52],[.44,.62]].map(([x,y])=>new T.Vector2(x,y));
 const gl=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.05,transmission:.0,transparent:true,opacity:.14,clearcoat:1,depthWrite:false,side:T.DoubleSide});
 const hp=[[.001,-.6],[.53,-.6],[.555,-.3],[.555,.28],[.5,.4],[.001,.4]].map(([x,y])=>new T.Vector2(x,y));
 const hm=new T.MeshPhysicalMaterial({color:0xd47a00,roughness:.1,clearcoat:1,emissive:0x7a3200,emissiveIntensity:.45});
 const honey=new T.Mesh(new T.LatheGeometry(hp,64),hm);const jar=new T.Mesh(new T.LatheGeometry(pr,64),gl);
 const lid=new T.Group();lid.add(vcyl(.5,.5,.18,mat(0xc8902a,.35,.85),0,0,0));for(let i=0;i<24;i++){const a=i/24*Math.PI*2,o=box(.03,.16,.03,.01,mat(0xa0701a,.35,.85),Math.cos(a)*.5,0,Math.sin(a)*.5);lid.add(o)}lid.position.y=.71;
 const lb=label(.9,.42,(x,w,h)=>{x.fillStyle='#fff3d1';x.beginPath();x.roundRect(4,4,w-8,h-8,24);x.fill();x.strokeStyle='#8a4a00';x.lineWidth=8;x.stroke();x.fillStyle='#8a4a00';x.font='900 '+h*.5+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('ASAL',w/2,h/2+4)});
 lb.geometry=new T.CylinderGeometry(.585,.585,.42,48,1,true,-.7,1.4);lb.material.side=T.DoubleSide;
 g.add(honey,jar,lid,lb);g.lid=lid;g.honey=honey;return g}
// banan: egri, 5 qirrali, uchlari jigarrang; uzunligi ~1.5, x bo'ylab
export function banana(c=0xf5cf2a,len=1.5){const cu=new T.CatmullRomCurve3([[-len/2,.18,0],[-len/4,-.04,0],[0,-.1,0],[len/4,-.04,0],[len/2,.2,0]].map(p=>new T.Vector3(...p)));
 const ts=60,rs=5,geo=new T.TubeGeometry(cu,ts,.17,rs,false);const p=geo.attributes.position,v=new T.Vector3();
 for(let k=0;k<p.count;k++){const i=Math.floor(k/(rs+1)),u=i/ts,c0=cu.getPointAt(u);v.fromBufferAttribute(p,k).sub(c0);const tp=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,(u*.94+.03)))),.55);v.multiplyScalar(.15+.85*tp);v.add(c0);p.setXYZ(k,v.x,v.y,v.z)}geo.computeVertexNormals();
 const g=grp(new T.Mesh(geo,mat(c,.45,0,{clearcoat:.3,flatShading:false})));
 const st=vcyl(.045,.06,.22,mat(0x6b8a2a,.6),len/2+.06,.3,0);st.rotation.z=-.7;const tip=mesh(new T.SphereGeometry(.05,12,10),mat(0x3a2a14,.8),-len/2-.01,.17,0);g.add(st,tip);return g}
// qulupnay: o'tkir uchi pastga; urug'lar sirtida
export function strawberry(s=1){const g=new T.Group();const pts=[];for(let i=0;i<=24;i++){const u=i/24;pts.push(new T.Vector2(Math.max(.001,.48*Math.sin(Math.PI*u*.92)*Math.pow(u,.35)*1.05),-.6+1.0*u))}
 const body=new T.Mesh(new T.LatheGeometry(pts,64),mat(0xd8142a,.28,0,{clearcoat:1,clearcoatRoughness:.15,sheen:.3}));g.add(body);
 const sm=mat(0xf6d55a,.4,.1);for(let i=1;i<20;i++){const u=i/22,y=-.6+u,r=Math.max(.001,.48*Math.sin(Math.PI*u*.92)*Math.pow(u,.35)*1.05);const n=Math.max(3,Math.round(r*26));for(let j=0;j<n;j++){const a=j/n*Math.PI*2+i*.4;const sd=mesh(new T.SphereGeometry(.018,8,6),sm,Math.cos(a)*r*1.0,y,Math.sin(a)*r*1.0);sd.scale.set(1,1.6,1);g.add(sd)}}
 const lm=mat(0x2f8a2a,.5,0,{side:T.DoubleSide});for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const lf=new T.Mesh(new T.ConeGeometry(.09,.42,8),lm);lf.scale.z=.25;lf.position.set(Math.cos(a)*.17,.36,Math.sin(a)*.17);lf.rotation.set(Math.sin(a)*1.25,0,-Math.cos(a)*1.25);lf.rotateY(a);g.add(lf)}
 g.add(vcyl(.03,.04,.25,mat(0x3f7a22,.6),0,.48,0));g.scale.setScalar(s);return g}
// yeryong'oq po'stlog'i: x bo'ylab, ikki "bo'g'in"li
export function peanutPod(s=1){const pts=[];for(let i=0;i<=30;i++){const u=i/30,y=-.5+u;const r=.2*Math.sqrt(Math.max(0,Math.sin(Math.PI*u)))*(1-.28*Math.exp(-Math.pow((u-.5)/.09,2)))+.001;pts.push(new T.Vector2(r,y))}
 const geo=new T.LatheGeometry(pts,40);const p=geo.attributes.position,v=new T.Vector3();for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k);const a=Math.atan2(v.z,v.x),f=1+.035*Math.sin(a*12)+.03*Math.sin(v.y*40);p.setXYZ(k,v.x*f,v.y,v.z*f)}geo.computeVertexNormals();
 const o=new T.Mesh(geo,mat(0xd9b27a,.85,0,{sheen:.4}));o.rotation.z=Math.PI/2;const g=grp(o);g.scale.setScalar(s);return g}
// pomidor: bo'lakli shar + yashil kosacha
export function tomato(s=1,c=0xe0261b){const geo=new T.SphereGeometry(.5,64,48);const p=geo.attributes.position,v=new T.Vector3();
 for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k);const a=Math.atan2(v.z,v.x),h=v.y/.5;const f=1+.05*Math.cos(a*6)*(1-h*h);v.x*=f;v.z*=f;v.y*=.78;if(h>.85)v.y-= .06*(h-.85)/.15;p.setXYZ(k,v.x,v.y,v.z)}geo.computeVertexNormals();
 const g=grp(new T.Mesh(geo,mat(c,.2,0,{clearcoat:1,clearcoatRoughness:.1})));const lm=mat(0x2f7d24,.55,0,{side:T.DoubleSide});
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const lf=new T.Mesh(new T.ConeGeometry(.06,.32,6),lm);lf.scale.z=.22;lf.position.set(Math.cos(a)*.13,.37,Math.sin(a)*.13);lf.rotation.set(Math.sin(a)*1.45,0,-Math.cos(a)*1.45);lf.rotateY(a);g.add(lf)}
 g.add(vcyl(.03,.035,.16,mat(0x3a7a22,.6),0,.45,0));g.scale.setScalar(s);return g}
// ---- Kir yuvish mashinasi (2026-12-13) ----
// teshikli po'lat baraban: o'qi z bo'ylab, old tomoni ochiq. g.spin = aylanadigan qism
export function drum(r=.52,d=.85){const g=new T.Group(),sp=new T.Group();g.add(sp);g.spin=sp;
 const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#b9c1cb';x.fillRect(0,0,512,256);x.fillStyle='#2a3038';for(let i=0;i<24;i++)for(let j=0;j<10;j++){x.beginPath();x.arc(10+i*21.3+(j%2)*10,13+j*25,5,0,7);x.fill()}
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(2,1);
 const wm=new T.MeshPhysicalMaterial({map:tx,roughness:.3,metalness:.85,side:T.DoubleSide});const w=mesh(new T.CylinderGeometry(r,r,d,64,1,true),wm);w.rotation.x=Math.PI/2;sp.add(w);
 const bk=mesh(new T.CircleGeometry(r,64),mat(0x9aa3ad,.3,.9,{side:T.DoubleSide}),0,0,-d/2);sp.add(bk);
 const lip=mesh(new T.TorusGeometry(r,.035,14,64),steel(),0,0,d/2);sp.add(lip);
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3,l=box(.12,.16,d*.9,.04,steel());l.position.set(Math.cos(a)*(r-.07),Math.sin(a)*(r-.07),0);l.rotation.z=a+Math.PI/2;sp.add(l)}
 return g}
// old tomondan yuklanadigan kir mashina: g.drum, g.door, g.water(k 0..1), g.screen
export function washer(){const g=new T.Group(),wh=mat(0xf4f6f9,.3,0,{clearcoat:.8,clearcoatRoughness:.2});
 const W=1.5,H=1.85,D=1.1,rr=.1,s=new T.Shape();s.moveTo(-W/2+rr,-H/2);s.lineTo(W/2-rr,-H/2);s.quadraticCurveTo(W/2,-H/2,W/2,-H/2+rr);s.lineTo(W/2,H/2-rr);s.quadraticCurveTo(W/2,H/2,W/2-rr,H/2);s.lineTo(-W/2+rr,H/2);s.quadraticCurveTo(-W/2,H/2,-W/2,H/2-rr);s.lineTo(-W/2,-H/2+rr);s.quadraticCurveTo(-W/2,-H/2,-W/2+rr,-H/2);
 const cy=-.15,hole=new T.Path();hole.absarc(0,cy,.56,0,Math.PI*2,true);s.holes.push(hole);
 const body=mesh(new T.ExtrudeGeometry(s,{depth:D,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:64}),wh,0,0,-D/2);g.add(body);
 g.add(mesh(new T.CircleGeometry(.6,64),mat(0x1a1e25,.6),0,cy,-D/2+.01));
 const dr=drum(.53,.9);dr.position.set(0,cy,-.02);g.add(dr);g.drum=dr;
 // suv: old tekislikdagi segment
 const wm=new T.MeshPhysicalMaterial({color:0x3aa7ff,roughness:.1,transparent:true,opacity:.55,side:T.DoubleSide});const wa=mesh(new T.BufferGeometry(),wm,0,cy,.38);g.add(wa);
 g.water=k=>{wa.visible=k>.01;if(!wa.visible)return;const r=.52,y=-r+2*r*Math.min(.98,k),a=Math.asin(y/r);const sh=new T.Shape();sh.absarc(0,0,r,-Math.PI-a,a,false);sh.lineTo(-Math.cos(a)*r,y);wa.geometry.dispose();wa.geometry=new T.ShapeGeometry(sh,48)};
 // eshik
 const door=new T.Group();door.position.set(-.58,cy,D/2+.06);const dd=new T.Group();dd.position.x=.58;door.add(dd);
 dd.add(mesh(new T.TorusGeometry(.55,.075,24,80),mat(0xd6dce3,.2,.9)));dd.add(mesh(new T.TorusGeometry(.47,.03,16,80),dark()));
 dd.add(mesh(new T.SphereGeometry(.48,48,24,0,Math.PI*2,0,.55),new T.MeshPhysicalMaterial({color:0xbfe3ff,roughness:.05,transmission:.0,transparent:true,opacity:.12,clearcoat:1,depthWrite:false}),0,0,-.38));
 dd.children[2].rotation.x=Math.PI/2;dd.add(box(.1,.3,.1,.03,mat(0xd6dce3,.2,.9),.6,0,.02));g.add(door);g.door=door;
 // panel
 const pz=D/2+.035;g.add(box(1.4,.36,.03,.02,mat(0xe3e8ee,.3),0,.68,pz));
 const kn=cyl(.13,.1,steel(),-.45,.68,pz+.05);g.add(kn);g.knob=kn;g.add(box(.1,.04,.02,.01,dark(),-.45,.75,pz+.11));
 const scr=label(.5,.2,text('40°  1:20','#7dffb0',.6),1);scr.position.set(.22,.68,pz+.02);g.add(scr);g.screen=scr;
 const sl=box(.3,.16,.03,.02,mat(0xd9dee5,.3),.58,.82,pz);g.add(sl);
 for(const x of[-.55,.55])g.add(box(.18,.06,.3,.02,dark(),x,-H/2-.03,.2));
 return g}
// kiyim bo'lagi (yumshoq)
export function cloth(c){const geo=new T.IcosahedronGeometry(.13,3),p=geo.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.multiply(new T.Vector3(1.4,.7,1)).multiplyScalar(1+.15*Math.sin(v.x*20+v.y*13));p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals();return mesh(geo,mat(c,.85,0,{sheen:1,sheenColor:new T.Color(0xffffff)}))}
// ---- Wi-Fi (2026-12-13) ----
// Wi-Fi belgisi: 3 yoy + nuqta; g.pulse(t) yoylar navbat bilan yonadi
export function wifiSign(c=0x39d0ff){const g=new T.Group(),ms=[];for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color:c,transparent:true,toneMapped:false});const a=mesh(new T.TorusGeometry(.22+i*.2,.05,14,48,Math.PI/2),m);a.rotation.z=Math.PI/4;g.add(a);ms.push(m)}
 const dm=new T.MeshBasicMaterial({color:c,toneMapped:false});g.add(mesh(new T.SphereGeometry(.07,20,14),dm));g.pulse=t=>ms.forEach((m,i)=>m.opacity=.25+.75*Math.max(0,Math.sin(t*4-i*.9)));return g}
// ma'lumot paketi: yozuvli kubik
export function packet(s,bg='#ffd23d',fg='#111'){const g=grp(box(.5,.3,.12,.04,mat(0xf3f5f8,.35)));const l=label(.46,.26,(x,w,h)=>{x.fillStyle=bg;x.beginPath();x.roundRect(0,0,w,h,20);x.fill();x.fillStyle=fg;x.font='900 '+h*.45+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2+2)},1);l.position.z=.065;g.add(l);return g}
// yumaloq yorliq (tag)
export const pill=(s,w=1,h=.3,col='#ffd23d',bg='rgba(10,14,20,.88)')=>label(w,h,(x,W,H)=>{x.fillStyle=bg;x.beginPath();x.roundRect(4,4,W-8,H-8,H/2-4);x.fill();x.fillStyle=col;x.font='900 '+H*.5+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(s,W/2,H/2+3)},1);
// ---- Quyosh paneli (2026-12-14) ----
// solarPanel(cols,rows): alyumin ramka, shisha ostida ko'k kremniy elementlar; o.glow(k) — nurda yaltiraydi
export function solarPanel(cols=6,rows=4){const g=new T.Group(),w=cols*.3+.1,h=rows*.3+.1;g.add(box(w+.08,h+.08,.08,.025,mat(0xc9d0d8,.28,.9)));
 const cm=label(w,h,(x,W,H)=>{x.fillStyle='#d9dee5';x.fillRect(0,0,W,H);const cw=(W-12)/cols,ch=(H-12)/rows;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const X=6+i*cw+3,Y=6+j*ch+3,gr=x.createLinearGradient(X,Y,X+cw,Y+ch);gr.addColorStop(0,'#1d3f8f');gr.addColorStop(.5,'#132c6b');gr.addColorStop(1,'#0c1f52');x.fillStyle=gr;x.fillRect(X,Y,cw-6,ch-6);
  x.strokeStyle='rgba(200,215,240,.55)';x.lineWidth=1.2;for(let k=1;k<4;k++){x.beginPath();x.moveTo(X+k*(cw-6)/4,Y);x.lineTo(X+k*(cw-6)/4,Y+ch-6);x.stroke()}x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y+(ch-6)/2);x.lineTo(X+cw-6,Y+(ch-6)/2);x.stroke()}});
 cm.material=new T.MeshPhysicalMaterial({map:cm.material.map,roughness:.18,metalness:.3,clearcoat:1,clearcoatRoughness:.05,emissive:0x2a5cff,emissiveIntensity:0});cm.position.z=.045;g.add(cm);
 const lg=mat(0x9aa3ad,.35,.8);const l1=box(.06,.9,.06,.02,lg,-w*.35,-.45,-.35),l2=box(.06,.9,.06,.02,lg,w*.35,-.45,-.35);l1.rotation.x=l2.rotation.x=-.5;g.add(l1,l2);
 g.glow=k=>{cm.material.emissiveIntensity=.35*k};g.W=w;g.H=h;return g}
// SIM karta: kesilgan burchak, oltin kontaktlar
export function simCard(c=0xf3f5f8){const s=new T.Shape(),w=.62,h=.82,cc=.16;s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2-cc);s.lineTo(w/2-cc,h/2);s.lineTo(-w/2,h/2);s.closePath();
 const g=grp(mesh(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:3}),mat(c,.3,0,{clearcoat:.8})));
 const ct=label(.36,.3,(x,W,H)=>{const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#f6d36b');gr.addColorStop(1,'#b8851f');x.fillStyle=gr;x.beginPath();x.roundRect(0,0,W,H,30);x.fill();x.strokeStyle='#7a5512';x.lineWidth=6;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.moveTo(0,H/3);x.lineTo(W*.4,H/3);x.moveTo(0,H*2/3);x.lineTo(W*.4,H*2/3);x.moveTo(W*.6,H/3);x.lineTo(W,H/3);x.moveTo(W*.6,H*2/3);x.lineTo(W,H*2/3);x.stroke()});
 ct.material=new T.MeshPhysicalMaterial({map:ct.material.map,roughness:.25,metalness:.8});ct.position.set(0,-.08,.045);g.add(ct);return g}
// uy: devor, tom, deraza (o.light(k) — derazada chiroq yonadi)
export function house(){const g=new T.Group();g.add(box(1.1,.75,.8,.03,mat(0xf1e6d2,.6),0,0,0));const rs=new T.Shape();rs.moveTo(-.68,0);rs.lineTo(0,.5);rs.lineTo(.68,0);rs.closePath();
 const rf=mesh(new T.ExtrudeGeometry(rs,{depth:.9,bevelEnabled:false}),mat(0xb5432c,.55),0,.37,-.45);g.add(rf);g.add(box(.24,.42,.03,.01,mat(0x7a4a22,.6),-.25,-.16,.41));
 const wm=new T.MeshStandardMaterial({color:0x2b3442,emissive:0xffc85a,emissiveIntensity:0});const wi=box(.28,.24,.03,.01,wm,.22,.05,.41);g.add(wi,box(.32,.03,.04,.01,mat(0xffffff,.5),.22,.05,.42),box(.03,.28,.04,.01,mat(0xffffff,.5),.22,.05,.42));
 g.light=k=>{wm.emissiveIntensity=4*k;wm.emissive.setHex(0xffb020);wm.color.setRGB(.17+.83*k,.2+.7*k,.26+.2*k)};return g}
// ---- Changyutgich (2026-12-15) ----
// gofra shlang: pts bo'ylab trubka + halqalar
export function hose(pts,r=.07,c=0x3a3f48){const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const m=mat(c,.5,.1),g=grp(mesh(new T.TubeGeometry(cu,90,r,18),m));
 const L=cu.getLength(),n=Math.floor(L/.07);for(let i=1;i<n;i++){const u=i/n,o=mesh(new T.TorusGeometry(r*1.02,r*.22,8,24),m);o.position.copy(cu.getPointAt(u));o.lookAt(cu.getPointAt(u).add(cu.getTangentAt(u)));g.add(o)}g.curve=cu;return g}
// changyutgich korpusi: g.dust — shaffof idishdagi chang (aylantirish mumkin), g.inlet — shlang ulanadigan nuqta
export function vacuum(c=0xd9302b){const g=new T.Group(),bm=mat(c,.22,.15,{clearcoat:1,clearcoatRoughness:.08});
 const b=mesh(new T.SphereGeometry(.5,64,48),bm);b.scale.set(1.35,.72,.9);g.add(b);g.add(mesh(new T.SphereGeometry(.5,64,48),dark()).translateY(-.06));g.children[1].scale.set(1.3,.62,.86);
 const bin=mesh(new T.CylinderGeometry(.27,.29,.36,48),mat(0xcfefff,.05,0,{transparent:true,opacity:.35,clearcoat:1}),-.12,.43,0);g.add(bin);g.add(mesh(new T.CylinderGeometry(.29,.29,.05,48),dark(),-.12,.63,0));
 const d=new T.Group();d.position.set(-.12,.38,0);g.add(d);const dm=mat(0x8a7a66,.9);for(let i=0;i<70;i++){const a=i*2.4,r=.05+.17*((i*37)%100)/100;d.add(mesh(new T.SphereGeometry(.018+.012*((i*13)%7)/7,8,6),dm,Math.cos(a)*r,-.14+.12*((i*53)%100)/100,Math.sin(a)*r))}g.dust=d;
 const hd=mesh(new T.TorusGeometry(.2,.045,16,40,Math.PI),dark(),-.12,.66,0);g.add(hd);
 for(const z of[-.42,.42]){const w=cyl(.22,.09,dark(),-.25,-.24,z);g.add(w,cyl(.1,.1,steel(),-.25,-.24,z*1.04))}
 const inl=mesh(new T.CylinderGeometry(.11,.13,.22,32),dark(),.68,.02,0);inl.rotation.z=Math.PI/2;g.add(inl);g.inlet=new T.Vector3(.78,.02,0);
 for(let i=0;i<4;i++)g.add(box(.03,.18,.02,.01,mat(0x22262e,.6),-.62+i*.06,-.02,.43));return g}
// pol cho'tkasi (nasadka): og'zi pastda, ustida quvur ulagichi
export function vacHead(){const g=new T.Group();g.add(box(1.0,.12,.36,.05,mat(0x2a2f37,.35,.3,{clearcoat:.6})));g.add(box(.94,.04,.06,.01,mat(0xf2a33a,.6),0,-.07,.1));g.add(box(.94,.04,.06,.01,mat(0xf2a33a,.6),0,-.07,-.1));
 const n=mesh(new T.CylinderGeometry(.075,.1,.22,32),mat(0x3a3f48,.4,.4),0,.14,-.02);g.add(n);return g}
// ventilyator g'ildiragi (yuzi kameraga qaragan): egilgan parraklar
export function impeller(r=.6,n=9){const g=new T.Group(),m=steel();g.add(cyl(r,.04,mat(0xaab3bf,.25,.95),0,0,-.06));g.add(cyl(r*.22,.2,gold(),0,0,0));
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,bl=box(r*.62,.04,.16,.015,m);bl.position.set(Math.cos(a)*r*.58,Math.sin(a)*r*.58,.04);bl.rotation.z=a+.6;g.add(bl)}return g}
// GPS sun'iy yo'ldoshi: oltin folgali korpus, ikki tomonda quyosh qanotlari, pastda antenna. g.panels — qanotlar
export function satellite(s=1){const g=new T.Group();const foil=mat(0xd9a63a,.35,.95,{clearcoat:.4}),wh=mat(0xe8ecf2,.35,.2);
 g.add(box(.42,.42,.5,.04,foil));g.add(box(.44,.08,.52,.02,wh,0,.24,0));g.add(cyl(.06,.24,steel(),0,-.3,0).rotateX(Math.PI/2));
 const dish=mesh(new T.SphereGeometry(.16,32,16,0,Math.PI*2,0,Math.PI/2.4),mat(0xf3f5f8,.3,.3,{side:T.DoubleSide}),0,-.44,0);dish.rotation.x=Math.PI;g.add(dish);
 g.panels=[];for(const k of[-1,1]){const p=new T.Group();p.add(mesh(new T.CylinderGeometry(.02,.02,.3,12),steel(),k*.36,0,0).rotateZ(Math.PI/2));
  const pn=grp(box(.92,.44,.03,.01,mat(0xc9d0d8,.3,.9)));for(const z of[.017,-.017]){const l=label(.88,.4,(x,W,H)=>{x.fillStyle='#cfd6df';x.fillRect(0,0,W,H);for(let i=0;i<6;i++)for(let j=0;j<3;j++){const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2a55b8');gr.addColorStop(1,'#0e2460');x.fillStyle=gr;x.fillRect(4+i*W/6,4+j*H/3,W/6-6,H/3-6)}},1);l.material=new T.MeshPhysicalMaterial({map:l.material.map,roughness:.2,metalness:.3,clearcoat:1,side:T.DoubleSide});l.position.z=z;if(z<0)l.rotation.y=Math.PI;pn.add(l)}pn.position.x=k*.97;p.add(pn);g.add(p);g.panels.push(p)}
 g.scale.setScalar(s);return g}
// signal halqasi (kengayuvchi): r o'zgartiriladi, opacity bilan so'nadi
export function ring(c=0x5ee7ff,th=.025){const m=new T.MeshBasicMaterial({color:c,transparent:true,toneMapped:false,side:T.DoubleSide});return mesh(new T.TorusGeometry(1,th,10,96),m)}
// sovg'a qutisi: g.lid — qopqoq (ochiladi), g.body
export function giftBox(c=0xd8263a,rb=0xffd23d){const g=new T.Group(),bm=mat(c,.3,.1,{clearcoat:1,clearcoatRoughness:.15}),rm=mat(rb,.25,.85);
 const body=grp(box(1.1,.85,1.1,.05,bm),box(.18,.86,1.12,.02,rm),box(1.12,.86,.18,.02,rm));body.position.y=-.2;g.add(body);
 const lid=new T.Group();lid.add(box(1.2,.22,1.2,.05,bm),box(.19,.23,1.22,.02,rm),box(1.22,.23,.19,.02,rm));
 for(const k of[-1,1]){const b=mesh(new T.TorusGeometry(.17,.055,16,40),rm,k*.17,.26,0);b.rotation.set(0,k*.5,k*.6);b.scale.set(1,.75,1);lid.add(b)}lid.add(mesh(new T.SphereGeometry(.08,20,14),rm,0,.16,0));
 const lw=new T.Group();lw.position.set(0,.25,-.55);lid.position.set(0,0,.55);lw.add(lid);g.add(lw);g.lid=lw;g.body=body;return g}
// ---- Elektr choynak (2026-12-17) ----
// shisha choynak: g.water (suv), g.coil (spiral qizdirgich, heat(k) bilan qizaradi), g.led (yoniq chiroq materiali), g.spout (jo'mrak uchi), g.base
export function kettle(){const g=new T.Group(),st=steel(),bk=mat(0x15171c,.35,.2,{clearcoat:.8});
 const base=new T.Group();base.add(vcyl(.66,.7,.1,bk,0,-.86,0,64));base.add(vcyl(.4,.4,.03,mat(0x9aa3ad,.3,.8),0,-.8,0,48));g.add(base);g.base=base;
 g.add(vcyl(.57,.6,.18,st,0,-.69,0,64));
 const pr=[[.57,-.6],[.56,-.3],[.53,.1],[.49,.5],[.47,.56]].map(([x,y])=>new T.Vector2(x,y));
 g.add(mesh(new T.LatheGeometry(pr,64),mat(0xd2f1ff,.04,0,{transparent:true,opacity:.26,clearcoat:1,side:T.DoubleSide,depthWrite:false})));
 const wm=mat(0x5fc0ff,.1,0,{transparent:true,opacity:.42,clearcoat:.6,depthWrite:false}),water=vcyl(.545,.5,.78,wm,0,-.21,0,64);g.add(water);g.water=water;
 g.add(vcyl(.48,.5,.1,st,0,.6,0,64));const lid=mesh(new T.SphereGeometry(.47,48,16,0,Math.PI*2,0,Math.PI/2),bk,0,.64,0);lid.scale.y=.28;g.add(lid);g.add(vcyl(.1,.12,.08,st,0,.8,0,24));
 const sp=new T.Shape();sp.moveTo(0,-.16);sp.lineTo(.34,.06);sp.lineTo(.3,.12);sp.lineTo(0,.14);sp.closePath();const sg=mesh(new T.ExtrudeGeometry(sp,{depth:.26,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4}),st,.4,.48,-.13);g.add(sg);g.spout=new T.Vector3(.76,.62,0);
 const hc=new T.CatmullRomCurve3([[-.47,.5,0],[-.78,.48,0],[-.92,.2,0],[-.9,-.25,0],[-.72,-.55,0],[-.57,-.6,0]].map(p=>new T.Vector3(...p)));g.add(mesh(new T.TubeGeometry(hc,60,.075,20),bk));
 g.add(box(.2,.14,.16,.04,bk,-.84,-.5,0));const lm=new T.MeshBasicMaterial({color:0x3aa8ff,toneMapped:false});g.add(mesh(new T.SphereGeometry(.045,16,12),lm,-.84,-.5,.085));g.led=lm;
 const cp=[];for(let i=0;i<=160;i++){const u=i/160,a=u*Math.PI*2*3.2,r=.1+.33*u;cp.push(new T.Vector3(Math.cos(a)*r,-.55+.012*Math.sin(u*40),Math.sin(a)*r))}
 const cm=mat(0x8d949d,.35,.85,{emissive:0xff2a00,emissiveIntensity:0});const cg=new T.TubeGeometry(new T.CatmullRomCurve3(cp),300,.035,10);g.add(mesh(cg,cm));g.coil=cm;const gm=new T.MeshBasicMaterial({color:0xff4a1a,transparent:true,opacity:0,toneMapped:false,depthWrite:false});const gl=mesh(cg,gm);gl.scale.set(1,1,1);gl.renderOrder=2;g.add(gl);
 g.heat=k=>{cm.emissiveIntensity=1.6*k;cm.color.setRGB(.55*(1-k)+.35*k,.58*(1-k)+.05*k,.62*(1-k));cm.metalness=.85*(1-k);gm.opacity=Math.min(1,k*1.1);gm.color.setRGB(1,.25+.25*k,.05)};return g}
// pufakchalar: n ta shar, upd(t,kuch) — pastdan suv yuzasigacha ko'tariladi
export function bubbles(G,n=30,r=.45,y0=-.5,y1=.15){const m=mat(0xffffff,.05,0,{transparent:true,opacity:.7,clearcoat:1});const bs=[...Array(n)].map((_,i)=>{const o=mesh(new T.SphereGeometry(.03+.025*((i*7)%5)/5,12,10),m);G.add(o);return o});
 return(t,k=1)=>bs.forEach((o,i)=>{const s=Math.sin(i*91.7)*43758.5,q=s-Math.floor(s),f=(t*(.35+.3*q)+q*3)%1,a=i*2.39;const rr=r*Math.sqrt((i*37%100)/100);o.position.set(Math.cos(a)*rr+.03*Math.sin(t*6+i),y0+(y1-y0)*f,Math.sin(a)*rr);o.visible=q<k;o.scale.setScalar(.6+.8*f)})}
// bug' bulutchalari: upd(t,kuch) — nuqtadan yuqoriga ko'tarilib so'nadi
export function steam(G,p,n=14){const ms=[];const os=[...Array(n)].map(()=>{const m=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0,roughness:1,depthWrite:false});ms.push(m);const o=mesh(new T.SphereGeometry(.1,16,12),m);G.add(o);return o});
 return(t,k=1)=>os.forEach((o,i)=>{const f=(t*.5+i/n)%1;o.position.set(p.x+.25*f+.08*Math.sin(t*2+i),p.y+1.0*f,p.z+.1*Math.sin(i));o.scale.setScalar(.6+2.2*f);ms[i].opacity=.55*k*Math.sin(f*Math.PI)})}
// ---- Soxta ish (2026-12-17) ----
// pasport kitobchasi (umumiy, haqiqiy gerb emas): g.cover — ochiladigan muqova (y o'qi atrofida), ichida rasm joyi va qatorlar
export function passport(c=0x1d4f3a){const g=new T.Group(),cm=mat(c,.55,0,{sheen:.4}),pg=mat(0xf4efe2,.8);
 g.add(box(1.0,1.36,.05,.03,cm,0,0,-.03));const pl=label(.92,1.28,(x,w,h)=>{x.fillStyle='#f4efe2';x.fillRect(0,0,w,h);x.fillStyle='#c9d6e6';x.fillRect(w*.08,h*.1,w*.36,h*.36);x.fillStyle='#8a9bb0';x.beginPath();x.arc(w*.26,h*.22,w*.08,0,7);x.fill();x.fillRect(w*.13,h*.32,w*.26,h*.14);x.fillStyle='#9aa3ad';for(let i=0;i<4;i++)x.fillRect(w*.5,h*(.12+i*.09),w*.42*(1-i*.12),h*.03);for(let i=0;i<4;i++)x.fillRect(w*.08,h*(.58+i*.09),w*.84*(1-i*.1),h*.03);x.fillStyle='#555';x.font='700 '+h*.035+'px monospace';x.fillText('P<<<<<<<<<<<<<<<<<<<<<<<<',w*.06,h*.95)});pl.position.z=.002;g.add(pl);
 const cv=new T.Group();cv.position.x=-.5;g.add(cv);const cb=box(1.0,1.36,.05,.03,cm,.5,0,.03);cv.add(cb);const cl=label(.9,1.2,(x,w,h)=>{x.fillStyle='#e8c35a';x.textAlign='center';x.font='900 '+h*.09+'px Arial';x.fillText('PASPORT',w/2,h*.25);x.strokeStyle='#e8c35a';x.lineWidth=w*.02;x.beginPath();x.arc(w/2,h*.55,w*.18,0,7);x.stroke();x.beginPath();x.arc(w/2,h*.55,w*.1,0,7);x.stroke();x.font='700 '+h*.05+'px Arial';x.fillText('* * *',w/2,h*.85)},1);cl.position.set(.5,0,.058);cv.add(cl);g.cover=cv;return g}
// ---- Kompyuter sichqonchasi (2026-12-18) ----
// optik sichqoncha: g.shell (korpus materiali), g.led (qizil LED), g.wheel; old tomoni +z
export function mouse(c=0x23272f,clear=0){const g=new T.Group(),sm=mat(c,.28,.2,{clearcoat:1,clearcoatRoughness:.12,transparent:true,opacity:clear?.28:1,depthWrite:!clear});
 const shape=geo=>{const p=geo.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const z=v.z;v.y*=1-.35*Math.max(0,z)+.08*Math.max(0,-z);v.x*=1-.18*Math.max(0,z);p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals();return geo};
 const sh=mesh(shape(new T.SphereGeometry(1,72,48,0,Math.PI*2,0,Math.PI/2)),sm);sh.scale.set(.42,.34,.7);g.add(sh);
 if(!clear){const ln=mesh(shape(new T.SphereGeometry(1,8,40,0,Math.PI,0,Math.PI/2)),mat(0x0b0c10,.6));ln.scale.set(.012,.342,.702);g.add(ln)}
 const sk=mesh(new T.CylinderGeometry(1,1,.06,72),mat(0x111318,.6,.1));sk.scale.set(.425,1,.705);sk.position.y=-.03;g.add(sk);
 const wh=mesh(new T.CylinderGeometry(.075,.075,.06,32),mat(0x3a3f48,.7));wh.rotation.z=Math.PI/2;wh.position.set(0,.215,.25);g.add(wh);if(!clear){const cu=new T.CatmullRomCurve3([[0,0,.66],[0,-.02,.9],[.12,-.03,1.2],[-.08,-.03,1.55]].map(p=>new T.Vector3(...p)));g.add(mesh(new T.TubeGeometry(cu,60,.022,10),mat(0x1b1e25,.5,.1)))}
 const lm=new T.MeshBasicMaterial({color:0xff2020,toneMapped:false});const led=mesh(new T.SphereGeometry(.04,16,12),lm,0,-.02,.12);g.add(led);
 g.shell=sm;g.led=led;g.wheel=wh;return g}
// gilamcha (sichqoncha uchun)
export function mousePad(w=2.4,d=1.6,c=0x1d3557){return box(w,.05,d,.025,mat(c,.85,0,{sheen:.6}))}
// karton quti (posilka): g.lid (qopqoq, rotation.x bilan ochiladi)
export function parcel(w=1,h=.7,d=.8){const g=new T.Group(),cm=mat(0xc08a4e,.8,0),tm=mat(0xe2c58f,.5,0,{clearcoat:.4});
 g.add(box(w,h,d,.02,cm,0,0,0));g.add(box(w+.01,.08,.2,.005,tm,0,h/2-.03,0));
 const lw=new T.Group();lw.position.set(0,h/2,-d/2);const lid=box(w+.02,.04,d+.02,.01,cm,0,.02,d/2);lid.add(box(.2,.045,d+.03,.005,tm,0,0,0));lw.add(lid);g.add(lw);g.lid=lw;
 const st=label(.42,.28,(x,W,H)=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#111';for(let i=0;i<14;i++)x.fillRect(W*.08+i*W*.06,H*.55,W*(.015+.02*(i%3)),H*.35);x.font='800 '+H*.28+'px Arial';x.fillText('POSILKA',W*.08,H*.38)});st.position.set(-w*.2,0,d/2+.006);g.add(st);return g}
// siyohli printer: g.sheetIn (orqadagi varaq), g.slot (chiqish joyi pozitsiyasi), g.panel (ekran)
export function printer(c=0xeef1f5){const g=new T.Group(),wh=mat(c,.3,0,{clearcoat:.8,clearcoatRoughness:.2}),gr=mat(0x2c313a,.4,.2,{clearcoat:.4});
 g.add(box(2.1,.6,1.2,.09,wh,0,0,0));g.add(box(2.0,.05,1.1,.02,mat(0xd5dae1,.35,0,{clearcoat:.6}),0,.31,0));
 g.add(box(1.5,.08,.1,.03,gr,0,-.06,.58));g.add(box(1.4,.03,.55,.01,mat(0xcfd5dc,.4),0,-.24,.85));
 g.add(box(1.5,.5,.06,.02,mat(0xdfe4ea,.4),0,.48,-.62));g.children.at(-1).rotation.x=-.3;
 const sin=box(1.3,.62,.01,.005,mat(0xffffff,.7),0,.58,-.58);sin.rotation.x=-.3;g.add(sin);g.sheetIn=sin;
 const pn=label(.5,.22,(x,w,h)=>{x.fillStyle='#0f2a3a';x.fillRect(0,0,w,h);x.fillStyle='#5ee7ff';x.font='900 '+h*.45+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('PRINT',w/2,h/2)},1);
 const pb=grp(box(.6,.3,.05,.03,gr),pn);pn.position.z=.03;pb.position.set(.62,.2,.6);pb.rotation.x=-.5;g.add(pb);g.panel=pn;
 for(const[x,cc]of[[-.75,0x39ff88],[-.6,0x5ee7ff]]){g.add(mesh(new T.SphereGeometry(.035,16,12),new T.MeshBasicMaterial({color:cc,toneMapped:false}),x,.18,.61))}
 g.slot=new T.Vector3(0,-.06,.62);return g}
// printer kallagi: 4 rangli kartrij (C,M,Y,K) + soplolar plastinkasi; g.nozzle (tomchilar chiqadigan nuqta, mahalliy)
export function printHead(){const g=new T.Group();g.add(box(1.0,.32,.5,.05,mat(0x30353f,.35,.3,{clearcoat:.5}),0,0,0));
 [0x00b7eb,0xe5007e,0xffd400,0x1a1a1a].forEach((c,i)=>g.add(box(.2,.42,.38,.04,mat(c,.25,.1,{clearcoat:1,clearcoatRoughness:.1}),-.33+i*.22,.36,0)));
 g.add(box(.8,.04,.3,.01,steel(),0,-.18,0));g.cols=[0x00b7eb,0xe5007e,0xffd400,0x1a1a1a];return g}
// bankomat (zamonaviy): g.screen (ekran label), g.slotPos, g.keys (tugmalar), g.cashPos
export function atm(c=0x4a5563){const g=new T.Group(),bd=mat(c,.35,.6,{clearcoat:.4}),dk=dark(),st=steel();
 g.add(box(1.7,2.3,.7,.08,bd,0,0,0));g.add(box(1.5,.32,.06,.04,mat(0x1d6f5a,.35,.2,{clearcoat:.6}),0,.95,.36));
 const lt=label(1.3,.22,text('BANKOMAT','#ffffff',.72),1);lt.position.set(0,.95,.395);g.add(lt);
 g.add(box(1.16,.72,.05,.03,dk,0,.4,.36));const sc=label(1.04,.62,(x,W,H)=>{const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a5bd0');gr.addColorStop(1,'#0b2e6e');x.fillStyle=gr;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='800 '+H*.16+'px Arial';x.textAlign='center';x.fillText('Kartani',W/2,H*.4);x.fillText('kiriting',W/2,H*.62)},1);sc.position.set(0,.4,.39);g.add(sc);g.screen=sc;
 g.add(box(.6,.12,.12,.03,dk,.42,-.12,.38));const gl=mesh(new T.BoxGeometry(.4,.025,.02),new T.MeshBasicMaterial({color:0x39ff88,toneMapped:false}),.42,-.12,.45);g.add(gl);g.slotLight=gl;g.slotPos=new T.Vector3(.42,-.12,.45);
 g.keys=[];const km=mat(0xe8ebf0,.3,.6);for(let r=0;r<4;r++)for(let k=0;k<3;k++){const o=box(.15,.1,.05,.02,km,-.5+k*.19,-.08-r*.14,.38);g.add(o);g.keys.push(o)}
 for(const[y,cc]of[[-.08,0xd63b3b],[-.22,0xe8c33a],[-.36,0x2fb35a]]){g.add(box(.17,.1,.05,.02,mat(cc,.35,.2),.1,y,.38))}
 g.add(box(.5,.04,.1,.01,dk,.42,-.4,.38));g.add(box(1.0,.1,.12,.03,dk,0,-.72,.38));g.cashPos=new T.Vector3(0,-.72,.46);return g}
// skimmer nakladka (karta teshigi ustiga qo'yiladigan soxta qism)
export function skimmer(c=0x5a6472){const g=new T.Group();g.add(box(.66,.26,.22,.06,mat(c,.4,.5,{clearcoat:.3})));g.add(box(.44,.04,.03,.01,dark(),0,0,.11));
 const lm=new T.MeshBasicMaterial({color:0x39ff88,toneMapped:false});g.add(mesh(new T.BoxGeometry(.4,.02,.02),lm,0,-.06,.115));return g}
// ---- Soch quritgich (fen, 2026-12-20) ----
// fen: o'q x bo'ylab (orqa -x, burun +x). g.fan (aylanadi: rotation.x), g.coil.glow(0..1), g.shellMat (cut=1 bo'lsa shaffof), g.grille (orqa to'r guruhi)
export function hairDryer(c=0x7b2fd0,cut=0){const g=new T.Group(),sm=mat(c,.22,.15,{clearcoat:1,clearcoatRoughness:.1,transparent:true,opacity:cut?.22:1,depthWrite:!cut,side:cut?T.DoubleSide:T.FrontSide});g.shellMat=sm;
 const bar=mesh(new T.CylinderGeometry(.4,.4,1.3,64,1,!!cut),sm,-.05,0,0);bar.rotation.z=Math.PI/2;g.add(bar);
 const rr=mesh(new T.TorusGeometry(.4,.045,16,64),mat(0x1b1f27,.35,.3),-.7,0,0);rr.rotation.y=Math.PI/2;g.add(rr);
 const noz=mesh(new T.CylinderGeometry(.3,.4,.42,64,1,true),sm,.81,0,0);noz.rotation.z=-Math.PI/2;g.add(noz);
 const nr=mesh(new T.TorusGeometry(.3,.035,14,64),mat(0x1b1f27,.35,.3),1.02,0,0);nr.rotation.y=Math.PI/2;g.add(nr);if(!cut){const fd=mesh(new T.CircleGeometry(.29,48),mat(0x14161b,.6,.3),.96,0,0);fd.rotation.y=Math.PI/2;g.add(fd)}
 const gr=new T.Group();gr.position.x=-.7;const gm=mat(0x2a2f37,.4,.5);for(const r of[.1,.2,.3])gr.add((()=>{const o=mesh(new T.TorusGeometry(r,.018,8,48),gm);o.rotation.y=Math.PI/2;return o})());
 for(let i=0;i<8;i++){const o=mesh(new T.BoxGeometry(.02,.78,.025),gm);o.rotation.x=i*Math.PI/8;gr.add(o)}g.add(gr);g.grille=gr;
 const hm=mat(c,.25,.15,{clearcoat:1});const hd=box(.34,1.05,.3,.14,hm,0,0,0);const H=new T.Group();H.add(hd);H.add(box(.1,.22,.06,.04,mat(0xf2f4f7,.3),0,.18,.16),box(.1,.12,.06,.04,mat(0xff4d6d,.3),0,-.12,.16));H.position.set(-.22,-.75,0);H.rotation.z=-.22;g.add(H);
 const cu=new T.CatmullRomCurve3([[-.1,-1.25,0],[-.05,-1.45,.05],[.2,-1.6,.1],[.6,-1.62,.05]].map(p=>new T.Vector3(...p)));g.add(mesh(new T.TubeGeometry(cu,40,.04,12),mat(0x1b1f27,.5,.1)));
 // ichki: motor + ventilyator
 const fan=new T.Group();fan.position.x=-.52;const hub=mesh(new T.CylinderGeometry(.08,.08,.1,24),gold());hub.rotation.z=Math.PI/2;fan.add(hub);
 for(let i=0;i<7;i++){const b=mesh(new T.BoxGeometry(.02,.3,.11),mat(0xe8ecf2,.3,.4));b.position.y=.19;const p=new T.Group();p.add(b);b.rotation.y=.5;p.rotation.x=i*Math.PI*2/7;fan.add(p)}g.add(fan);g.fan=fan;
 const mot=mesh(new T.CylinderGeometry(.13,.13,.24,32),mat(0x8a5a2b,.35,.8),-.32,0,0);mot.rotation.z=Math.PI/2;g.add(mot);g.motor=mot;
 // ichki: spiral qizdirgich (nixrom)
 const fm=new T.MeshStandardMaterial({color:0x6b6f75,emissive:0xff5a1a,emissiveIntensity:0,roughness:.4,metalness:.6,toneMapped:false});const pts=[];for(let i=0;i<=400;i++){const u=i/400,a=u*Math.PI*2*16;pts.push(new T.Vector3(-.12+.82*u,Math.cos(a)*.24,Math.sin(a)*.24))}
 const coil=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),800,.016,8),fm);g.add(coil);const mica=mat(0xe8d9a8,.6,0,{transparent:true,opacity:.8});for(const r of[0,Math.PI/2]){const o=box(.84,.5,.012,.005,mica,.29,0,0);o.rotation.x=r;g.add(o)}
 const pl=new T.PointLight(0xff6a2a,0,3,1.5);pl.position.set(.3,0,.3);g.add(pl);g.coil=coil;coil.glow=k=>{fm.emissiveIntensity=k*3.2;fm.color.setRGB(.42+.5*k,.43-.1*k,.46-.3*k);pl.intensity=k*2.5};coil.glow(0);
 if(!cut){fan.visible=false;mot.visible=false;coil.visible=false;g.children.filter(o=>o.material===mica).forEach(o=>o.visible=false)}
 return g}
// havo zarralari: G ga n ta shar; upd(t, from, to, colFn(f)) -> f 0..1 yo'l bo'ylab
export function airFlow(G,n=40,r=.03){const m=[...Array(n)].map(()=>new T.MeshBasicMaterial({color:0x7fd8ff,transparent:true,opacity:.85,toneMapped:false,depthWrite:false}));const os=m.map(mm=>{const o=mesh(new T.SphereGeometry(r,10,8),mm);G.add(o);return o});
 return (t,x0,x1,rad,col,sp=.5)=>os.forEach((o,i)=>{const f=((t*sp)+i/n)%1,a=i*2.399,rr=rad*(.3+.7*((i*37)%10)/10);o.position.set(x0+(x1-x0)*f,Math.cos(a)*rr,Math.sin(a)*rr);const c=col(f);o.material.color.setRGB(c[0],c[1],c[2]);o.material.opacity=.9*Math.min(1,f*8,(1-f)*6)})}
