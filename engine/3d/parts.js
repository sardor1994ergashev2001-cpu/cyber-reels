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
