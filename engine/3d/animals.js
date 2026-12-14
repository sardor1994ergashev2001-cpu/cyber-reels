// Hayvonlar (2026-12-14): cheetah, falcon, whale, giraffe, shark, person. Hammasi +x tomonga qaragan (boshi +x), oyoqlari -y.
import * as T from 'three';
import {mat,mesh,grp} from '/e/parts.js';
const PI=Math.PI;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// canvas tekstura
export function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
// ellipsoid
export const ell=(rx,ry,rz,m,x=0,y=0,z=0,s=48)=>{const o=mesh(new T.SphereGeometry(1,s,Math.round(s*.66)),m,x,y,z);o.scale.set(rx,ry,rz);return o};
// x o'qi bo'ylab tana: prof=[[x,r],...] (x o'sib boradi), sy/sz siqish
export function body(prof,m,sy=1,sz=1,seg=64){const cu=new T.SplineCurve(prof.map(([x,r])=>new T.Vector2(x,r)));const pts=cu.getPoints(90).map(p=>new T.Vector2(Math.max(p.y,.0005),p.x));const g=new T.LatheGeometry(pts,seg);g.rotateZ(-PI/2);g.rotateX(PI/2);g.scale(1,sy,sz);
 // UV: u=0 va 1 — qorin (pastda), u=.5 — orqa (tepada); v: birinchi nuqta(0) -> oxirgi(1), canvasda pastdan tepaga
 return new T.Mesh(g,m)}
// a->b orasida torayib boruvchi silindr
export function taper(a,b,r1,r2,m,seg=32){const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B);const g=new T.CylinderGeometry(r2,r1,L,seg,1);const o=new T.Mesh(g,m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());
 const g2=new T.Group();g2.add(o,mesh(new T.SphereGeometry(r1,seg,16),m,...a),mesh(new T.SphereGeometry(r2,seg,16),m,...b));return g2}
// egri dum/naycha: pts, r
export const tube=(pts,r,m,seg=40)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),seg,r,14),m);
// yassi qanot/suzgich: 2D shakl (xy), qalinlik
export function fin(pts,th,m){const s=new T.Shape();s.moveTo(...pts[0]);s.splineThru(pts.slice(1).map(p=>new T.Vector2(...p)));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelSize:th*.45,bevelThickness:th*.45,bevelSegments:3,curveSegments:24});g.translate(0,0,-th/2);return new T.Mesh(g,m)}
// bo'g'imli oyoq: hip guruh -> thigh -> knee -> shin -> paw. o.swing(a,b)
function leg(l1,l2,r1,r2,r3,m,mLow,paw){const hip=new T.Group(),knee=new T.Group();hip.add(taper([0,0,0],[0,-l1,0],r1,r2,m));knee.position.y=-l1;hip.add(knee);knee.add(taper([0,0,0],[0,-l2,0],r2*.9,r3,mLow||m));if(paw){paw.position.y=-l2;knee.add(paw)}
 hip.swing=(a,b)=>{hip.rotation.z=a;knee.rotation.z=b};return hip}
const eye=(r=.025)=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(r,20,14),mat(0x090909,.1,0,{clearcoat:1})));const h=mesh(new T.SphereGeometry(r*.3,10,8),new T.MeshBasicMaterial({color:0xffffff}),r*.35,r*.4,r*.75);g.add(h);return g};

// ---------- GEPARD ----------
export function cheetah(){seed=11;const g=new T.Group();
 const fur=tex(1024,512,(x,w,h)=>{const gr=x.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#f3e3c0');gr.addColorStop(.25,'#e0a84a');gr.addColorStop(.75,'#e0a84a');gr.addColorStop(1,'#f3e3c0');x.fillStyle=gr;x.fillRect(0,0,w,h);
  x.fillStyle='#1c130a';for(let i=0;i<900;i++){const u=rnd()*w,v=rnd()*h;const r=4+rnd()*6;x.beginPath();x.ellipse(u,v,r*1.2,r,rnd()*3,0,7);x.fill()}});
 const fm=mat(0xffffff,.75,0,{map:fur,sheen:.6,sheenColor:new T.Color(0xffe2a8)});const plain=mat(0xe2ac52,.75,0,{sheen:.5});const pale=mat(0xf2e2c2,.8);const blk=mat(0x15100b,.6);
 const tor=body([[-.62,.02],[-.6,.12],[-.5,.19],[-.3,.2],[-.05,.17],[.2,.21],[.4,.26],[.55,.24],[.66,.16],[.7,.05]],fm,1,.72);g.add(tor);
 // bo'yin va bosh
 g.add(taper([.6,.08,0],[.82,.2,0],.13,.1,fm));
 const head=new T.Group();head.position.set(.88,.22,0);g.add(head);
 head.add(ell(.13,.11,.11,fm,0,0,0),ell(.08,.06,.075,pale,.1,-.03,0),ell(.025,.02,.03,blk,.175,-.005,0));
 for(const s of[-1,1]){const e=eye(.02);e.position.set(.07,.035,s*.07);e.rotation.y=s*.6;head.add(e);head.add(tube([[.085,.02,s*.072],[.11,-.03,s*.07],[.14,-.07,s*.055]],.008,blk,12));
  const ear=ell(.035,.045,.015,fm,-.06,.1,s*.07);ear.rotation.x=s*.4;head.add(ear)}
 // oyoqlar
 const pw=()=>ell(.045,.025,.035,plain,.015,-.005,0);
 g.legs=[];for(const[x,y,s,f]of[[.42,-.02,1,1],[.42,-.02,-1,1],[-.45,0,1,0],[-.45,0,-1,0]]){const L=leg(f?.3:.3,f?.3:.28,f?.07:.1,.045,.03,fm,plain,pw());L.position.set(x,y,s*.11);g.add(L);g.legs.push(L)}
 // dum
 const tail=new T.Group();tail.position.set(-.6,.08,0);g.add(tail);tail.add(tube([[0,0,0],[-.25,-.05,0],[-.5,-.12,0],[-.7,-.08,0]],.03,fm));
 for(let i=0;i<4;i++){const r=mesh(new T.TorusGeometry(.031,.008,8,20),blk,-.5-i*.05,-.11+i*.008,0);r.rotation.y=PI/2;tail.add(r)}tail.add(ell(.034,.034,.034,pale,-.7,-.08,0));g.tail=tail;
 g.run=(t,sp=2.3)=>{const w=t*PI*2*sp;g.legs.forEach((L,i)=>{const ph=w+(i<2?0:PI)+(i%2)*.5;const a=.75*Math.sin(ph);L.swing(i<2?a:a*.9,i<2?-Math.max(0,-Math.cos(ph))*1.1:Math.max(0,Math.cos(ph))*1.0)});
  tor.scale.x=1+.05*Math.sin(w*2);g.position.y=(g.y0||0)+.035*Math.sin(w*2);tail.rotation.z=.15*Math.sin(w)+.1;head.rotation.z=-.05*Math.sin(w*2)};
 return g}

// ---------- LOCHIN ----------
export function falcon(){const g=new T.Group();
 const bt=tex(512,512,(x,w,h)=>{x.fillStyle='#f4ecdc';x.fillRect(0,0,w,h);x.strokeStyle='#3c4656';x.lineWidth=5;for(let i=0;i<40;i++){const y=h*.05+i*h*.022;x.beginPath();for(let u=0;u<=w;u+=8)x.lineTo(u,y+3*Math.sin(u*.08+i));x.stroke()}x.fillStyle='#4d5a6b';x.fillRect(w*.27,0,w*.46,h)});
 const bm=mat(0xffffff,.6,0,{map:bt,sheen:.4});const slate=mat(0x3f4a5a,.55,0,{sheen:.4});const dk=mat(0x1d232c,.5);const yel=mat(0xf2c21b,.4);const wh=mat(0xf4ecdc,.7);
 const tor=body([[-.42,.02],[-.38,.07],[-.15,.13],[.08,.155],[.2,.14],[.3,.1],[.34,.06]],bm,.95,1);g.add(tor);
 const head=new T.Group();head.position.set(.37,.04,0);g.add(head);head.add(ell(.1,.09,.085,dk,0,0,0));
 for(const s of[-1,1]){head.add(ell(.05,.045,.02,wh,.0,-.035,s*.07));const e=eye(.022);e.position.set(.045,.02,s*.065);e.rotation.y=s*.7;head.add(e);const ring=mesh(new T.TorusGeometry(.024,.006,8,20),yel,.045,.02,s*.066);ring.rotation.y=s*.7+PI/2;head.add(ring)}
 const bk=new T.Group();bk.add(ell(.035,.03,.03,yel,.0,0,0));const tip=mesh(new T.ConeGeometry(.022,.07,16),dk,.04,-.015,0);tip.rotation.z=-PI/2-.6;bk.add(tip);bk.position.set(.1,-.01,0);head.add(bk);
 // qanotlar (yig'ilgan/ochiladigan)
 const wingSh=[[0,0],[.05,.08],[-.3,.12],[-.62,.05],[-.75,-.01],[-.4,-.03]];
 g.wings=[-1,1].map(s=>{const w=new T.Group();const f=fin(wingSh,.018,slate);f.rotation.x=PI/2;w.add(f);
  for(let i=0;i<5;i++){const p=fin([[0,0],[-.18,.03],[-.32,0],[-.18,-.02]],.008,dk);p.rotation.x=PI/2;p.position.set(-.55-i*.025,0,(i-2)*.02);w.add(p)}
  w.position.set(.12,.07,s*.1);w.scale.z=s;g.add(w);return w});
 const tail=fin([[0,.0],[-.3,.06],[-.34,0],[-.3,-.06]],.012,slate);tail.rotation.x=PI/2;tail.position.set(-.36,.0,0);g.add(tail);
 for(const s of[-1,1]){const f=ell(.03,.02,.02,yel,-.05,-.12,s*.04);g.add(f)}
 g.spread=k=>g.wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.x=-s*k*1.25;w.rotation.y=s*(1-k)*.15});g.spread(0);return g}

// ---------- KO'K KIT ----------
export function whale(){seed=3;const g=new T.Group();
 const sk=tex(1024,512,(x,w,h)=>{x.fillStyle='#4f6f8f';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=rnd()>.5?'rgba(150,180,205,.22)':'rgba(40,62,88,.22)';x.beginPath();x.ellipse(rnd()*w,rnd()*h,3+rnd()*9,2+rnd()*5,0,0,7);x.fill()}
  x.fillStyle='#b9c9d6';x.fillRect(0,0,w*.14,h);x.fillRect(w*.86,0,w*.14,h);x.strokeStyle='#7f93a6';x.lineWidth=2;for(let i=0;i<18;i++){const u=i<9?i*w*.015+3:w-(i-9)*w*.015-3;x.beginPath();x.moveTo(u,0);x.lineTo(u,h*.45);x.stroke()}});
 const sm=mat(0xffffff,.45,0,{map:sk,clearcoat:.5,clearcoatRoughness:.4});const fm=mat(0x4a6886,.45,0,{clearcoat:.4});
 const P=[[-1.9,.02],[-1.75,.05],[-1.4,.09],[-.9,.19],[-.3,.29],[.3,.34],[.9,.34],[1.35,.3],[1.65,.22],[1.8,.12],[1.86,.03]];
 const tor=body(P,sm,.85,1,80);g.add(tor);
 const fl=new T.Group();fl.position.set(-1.88,0,0);g.add(fl);const fk=fin([[0,0],[-.14,.2],[-.38,.5],[-.24,.53],[-.1,.36],[.02,.12],[-.03,.0]],.03,fm);
 for(const s of[1,-1]){const f=fk.clone();f.rotation.x=PI/2;f.scale.y=s;fl.add(f)}g.fluke=fl;
 for(const s of[-1,1]){const p=fin([[0,0],[-.12,.06],[-.48,.0],[-.12,-.04]],.025,fm);p.rotation.set(s*.5,0,-.35);p.position.set(.8,-.15,s*.28);g.add(p);
  const e=eye(.022);e.position.set(1.5,-.02,s*.2);g.add(e);g.add(tube([[1.84,-.07,s*.04],[1.6,-.09,s*.2],[1.3,-.06,s*.27]],.007,mat(0x223344,.6),20))}
 const df=fin([[0,0],[-.1,.08],[-.16,.0]],.02,fm);df.position.set(-.9,.16,0);g.add(df);
 const bh=ell(.04,.015,.03,mat(0x223344,.6),1.32,.235,0);g.add(bh);
 g.swim=t=>{fl.rotation.z=.25*Math.sin(t*2);tor.rotation.z=.03*Math.sin(t*2+1)};return g}

// ---------- JIRAFA ----------
export function giraffe(){seed=5;const pat=tex(1024,512,(x,w,h)=>{const N=70,pts=[...Array(N)].map(()=>[rnd()*w,rnd()*h]);const id=x.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){let a=1e9,b=1e9;for(const[px,py]of pts){let dx=Math.abs(i-px);dx=Math.min(dx,w-dx);const d=dx*dx+(j-py)*(j-py);if(d<a){b=a;a=d}else if(d<b)b=d}
   const e=Math.sqrt(b)-Math.sqrt(a);const k=(j*w+i)*4;const c=e<9?[244,230,200]:[176,92,30];id.data[k]=c[0];id.data[k+1]=c[1];id.data[k+2]=c[2];id.data[k+3]=255}x.putImageData(id,0,0)});
 const pm=mat(0xffffff,.75,0,{map:pat,sheen:.4});const cr=mat(0xeedcb8,.8);const dk=mat(0x3a2414,.6);const g=new T.Group();
 g.add(ell(.42,.24,.2,pm,0,.02,0));g.children[0].rotation.z=.18;
 const neck=new T.Group();neck.position.set(.3,.14,0);g.add(neck);
 const nt=pat.clone();nt.repeat.set(1,2);nt.needsUpdate=true;const nm=mat(0xffffff,.75,0,{map:nt,sheen:.4});
 neck.add(taper([0,0,0],[.3,.95,0],.15,.07,nm));const mane=tube([[-.06,.1,0],[.1,.55,0],[.22,.92,0]],.025,mat(0x6b3a17,.8));neck.add(mane);
 const head=new T.Group();head.position.set(.32,1.0,0);neck.add(head);head.rotation.z=-.35;
 head.add(ell(.13,.07,.065,pm,.05,0,0),ell(.08,.055,.055,cr,.17,-.015,0),ell(.012,.008,.01,dk,.24,-.0,.03),ell(.012,.008,.01,dk,.24,0,-.03));
 for(const s of[-1,1]){const e=eye(.016);e.position.set(.06,.03,s*.055);head.add(e);head.add(taper([-.02,.05,s*.025],[-.04,.15,s*.03],.012,.01,cr),ell(.02,.02,.02,dk,-.04,.16,s*.03));
  const ear=ell(.055,.018,.012,cr,-.07,.04,s*.07);ear.rotation.y=s*.6;head.add(ear)}g.head=head;g.neck=neck;
 const hoof=()=>ell(.03,.025,.03,dk,0,-.01,0);g.legs=[];
 for(const[x,y,s]of[[.28,-.08,1],[.28,-.08,-1],[-.3,-.12,1],[-.3,-.12,-1]]){const L=leg(.42,.42,.06,.035,.03,pm,cr,hoof());L.position.set(x,y,s*.1);g.add(L);g.legs.push(L)}
 const tail=new T.Group();tail.position.set(-.4,.08,0);tail.add(tube([[0,0,0],[-.06,-.2,0],[-.08,-.42,0]],.012,cr),ell(.025,.06,.025,dk,-.08,-.47,0));g.add(tail);g.tail=tail;
 g.walk=t=>{const w=t*PI*1.3;g.legs.forEach((L,i)=>{const ph=w+(i%2?PI:0)+(i<2?0:.5);L.swing(.18*Math.sin(ph),-Math.max(0,Math.sin(ph+1))*.25)});tail.rotation.z=.25*Math.sin(t*3);head.rotation.z=-.35+.08*Math.sin(t*1.1);neck.rotation.z=.04*Math.sin(t*.9)};return g}

// ---------- GRENLANDIYA AKULASI ----------
export function shark(){seed=9;const sk=tex(1024,512,(x,w,h)=>{x.fillStyle='#5e6266';x.fillRect(0,0,w,h);for(let i=0;i<2200;i++){x.fillStyle=rnd()>.5?'rgba(40,42,46,.35)':'rgba(130,128,122,.3)';x.beginPath();x.arc(rnd()*w,rnd()*h,1.5+rnd()*4,0,7);x.fill()}
  const gr=x.createLinearGradient(0,0,w*.25,0);gr.addColorStop(0,'#a3a4a0');gr.addColorStop(1,'rgba(150,150,148,0)');x.fillStyle=gr;x.fillRect(0,0,w*.25,h);const g2=x.createLinearGradient(w,0,w*.75,0);g2.addColorStop(0,'#a3a4a0');g2.addColorStop(1,'rgba(150,150,148,0)');x.fillStyle=g2;x.fillRect(w*.75,0,w*.25,h)});
 const sm=mat(0xffffff,.55,0,{map:sk,sheen:.3});const fm=mat(0x4f5357,.55);const g=new T.Group();
 const tor=body([[-1.15,.03],[-1.0,.06],[-.6,.15],[-.1,.25],[.4,.28],[.8,.24],[1.0,.17],[1.1,.09],[1.15,.0]],sm,.9,1,72);g.add(tor);
 const tail=new T.Group();tail.position.set(-1.12,0,0);g.add(tail);tail.add(fin([[.06,.07],[-.16,.22],[-.44,.48],[-.4,.3],[-.26,.08],[-.34,-.22],[-.2,-.2],[.06,-.07]],.03,fm));g.tail=tail;
 for(const[x,y,s]of[[.05,.22,.9],[-.45,.12,.7]]){const d=fin([[0,0],[-.1,.1],[-.2,.11],[-.22,0]],.02,fm);d.scale.setScalar(s);d.position.set(x,y,0);g.add(d)}
 for(const s of[-1,1]){const p=fin([[0,0],[-.08,.04],[-.3,-.04],[-.12,-.06]],.02,fm);p.rotation.set(s*-.9,0,-.5);p.position.set(.55,-.18,s*.22);g.add(p);
  const e=eye(.022);e.position.set(.93,.08,s*.15);e.rotation.y=s*.5;g.add(e);
  for(let i=0;i<5;i++){const gl=mesh(new T.BoxGeometry(.008,.1,.008),mat(0x45484c,.7),.74-i*.045,-.03,s*.245);gl.rotation.set(0,s*.2,.15);g.add(gl)}}
 g.add(tube([[.98,-.12,-.1],[1.06,-.14,0],[.98,-.12,.1]],.01,mat(0x2b2e31,.7),12));
 g.swim=t=>{tail.rotation.y=.16*Math.sin(t*1.6);tor.rotation.y=.04*Math.sin(t*1.6+1)};return g}

// ---------- ODAM (taqqoslash uchun, oddiy) ----------
export function person(h=.62,c=0x2456c7){const g=new T.Group(),sk=mat(0xd9a27b,.6),cl=mat(c,.7),dk=mat(0x2a2f3a,.7);const k=h/1.75;
 g.add(ell(.11*k,.13*k,.11*k,sk,0,1.62*k,0));g.add(taper([0,1.42*k,0],[0,.95*k,0],.17*k,.14*k,cl));
 for(const s of[-1,1]){g.add(taper([s*.09*k,.9*k,0],[s*.1*k,.05*k,0],.075*k,.05*k,dk));g.add(taper([s*.2*k,1.38*k,0],[s*.24*k,.82*k,0],.05*k,.04*k,cl))}return g}
