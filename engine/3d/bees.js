// Asalarilar (2026-12-23): bee (asalari: 5 ko'z, 4 qanot, 6 oyoq, gul changi savatchasi), flower (gul), comb (mum katakchalar), spoon (choy qoshiq), path (iz chizig'i)
// bee(): boshi +x tomonga, oyoqlari -y. o.anim(t, tez=1) — qanot qoqish; o.eyes, o.ocelli, o.wings
import * as T from 'three';
import {mat,mesh} from '/e/parts.js';
import {tex,ell,taper,tube,fin} from '/e/animals.js';
const PI=Math.PI;
let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

export function bee(){seed=3;const g=new T.Group();
 // qorin: sariq-qora yo'llar (sfera qutblari x o'qi bo'ylab)
 const st=tex(512,512,(x,w,h)=>{const C=['#1a0f04','#d98a00','#1a0f04','#e09500','#1a0f04','#d48600','#24160a'];const b=[0,.14,.3,.42,.58,.7,.84,1];
  for(let i=0;i<7;i++){x.fillStyle=C[i];x.fillRect(0,b[i]*h,w,(b[i+1]-b[i])*h+1)}
  for(let i=0;i<5000;i++){x.strokeStyle=rnd()>.5?'rgba(255,200,90,.15)':'rgba(0,0,0,.2)';x.lineWidth=1;const u=rnd()*w,v=rnd()*h;x.beginPath();x.moveTo(u,v);x.lineTo(u+rnd()*3-1.5,v+3+rnd()*4);x.stroke()}});
 const ab=mesh(new T.SphereGeometry(1,64,48),mat(0xffffff,.5,0,{map:st,sheen:.25,sheenColor:new T.Color(0x8a5a10),clearcoat:.25}));ab.rotation.z=PI/2;ab.scale.set(.2,.34,.21);ab.position.set(-.4,-.05,0);ab.rotation.y=0;
 const abg=new T.Group();abg.add(ab);abg.rotation.z=.18;g.add(abg);
 {const sg=mesh(new T.ConeGeometry(.025,.12,16),mat(0x1a1208,.4),-.76,-.05,0);sg.rotation.z=PI/2;abg.add(sg)}
 // ko'krak: tukli, jigarrang-sariq
 const fz=tex(256,256,(x,w,h)=>{x.fillStyle='#6e4210';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle=rnd()>.4?'rgba(225,160,50,.5)':'rgba(40,20,5,.5)';x.fillRect(rnd()*w,rnd()*h,1.5,3)}});
 const fm=mat(0xffffff,.8,0,{map:fz,sheen:1,sheenColor:new T.Color(0xffd890),sheenRoughness:.5});
 g.add(ell(.2,.19,.19,fm,0,0,0));
 // bosh
 const hm=mat(0x2b1d0e,.5,0,{sheen:.6,sheenColor:new T.Color(0xc89a50)});const head=new T.Group();head.position.set(.27,-.01,0);g.add(head);
 head.add(ell(.11,.14,.15,hm,0,0,0));
 // 2 ta murakkab ko'z (olti burchakli fasetkalar)
 const ft=tex(256,256,(x,w,h)=>{x.fillStyle='#120c06';x.fillRect(0,0,w,h);const r=7;for(let j=0;j<h/(r*1.5)+1;j++)for(let i=0;i<w/(r*1.73)+1;i++){const cx=i*r*1.73+(j%2)*r*.86,cy=j*r*1.5;
  x.fillStyle=`rgba(${70+rnd()*40},${45+rnd()*25},20,1)`;x.beginPath();for(let k=0;k<6;k++){const a=k/6*PI*2+PI/6;x.lineTo(cx+Math.cos(a)*r*.85,cy+Math.sin(a)*r*.85)}x.fill()}});
 const em=mat(0xffffff,.18,0,{map:ft,clearcoat:1,clearcoatRoughness:.05});g.eyes=[];
 for(const s of[-1,1]){const e=ell(.075,.115,.06,em,.025,.01,s*.115);e.rotation.y=s*.25;head.add(e);g.eyes.push(e)}
 // 3 ta oddiy ko'z (ocelli) — tepada
 const om=mat(0x0a0705,.05,0,{clearcoat:1,clearcoatRoughness:0});g.ocelli=[[.03,.13,0],[-.01,.125,.045],[-.01,.125,-.045]].map(p=>{const o=mesh(new T.SphereGeometry(.02,20,14),om,...p);head.add(o);return o});
 // jag'lar
 for(const s of[-1,1])head.add(ell(.03,.025,.02,mat(0x3a2610,.4),.1,-.09,s*.03));
 // mo'ylovlar (tirsakli)
 const am=mat(0x1c1209,.45);for(const s of[-1,1])head.add(tube([[.08,.06,s*.03],[.12,.17,s*.06],[.14,.24,s*.08],[.2,.27,s*.11],[.29,.26,s*.13]],.011,am,30));
 // 6 oyoq: oldingi, o'rta, orqa (orqasida gul changi savatchasi)
 const lm=mat(0x22170c,.5,0,{sheen:.5,sheenColor:new T.Color(0xa07840)});const pol=mat(0xf28c12,.6,0,{sheen:.6,sheenColor:new T.Color(0xffd070)});
 [[.1,.12,.0],[0,.0,.02],[-.1,-.14,.05]].forEach(([x0,dx,dz],i)=>{for(const s of[-1,1]){const L=1+i*.15;
  g.add(tube([[x0,-.12,s*.08],[x0+dx*.4+.04,-.19,s*(.17+dz)],[x0+dx*.8+.02,-.24*L,s*(.21+dz)],[x0+dx*1.1-.02,-.3*L,s*(.21+dz)],[x0+dx*1.3-.06,-.34*L,s*(.19+dz)]],.017+.004*i,lm,30));
  if(i==2){const p=ell(.045,.06,.035,pol,x0+dx*.95+.02,-.26*L,s*(.23+dz));p.rotation.z=.4;g.add(p)}}});
 // 4 qanot (oldingi katta, orqa kichik): shaffof, tomirli
 const wt=tex(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(205,225,250,.62)';x.fillRect(0,0,w,h);x.strokeStyle='rgba(60,40,20,.85)';x.lineWidth=3;
  [[0,.5,1,.3],[0,.5,.9,.7],[.1,.5,.6,.15],[.3,.4,.5,.9],[.55,.25,.7,.8]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a*w,b*h);x.quadraticCurveTo((a+c)/2*w,(b+d)/2*h-12,c*w,d*h);x.stroke()})});
 wt.wrapS=wt.wrapT=T.ClampToEdgeWrapping;
 const wm=new T.MeshPhysicalMaterial({map:wt,transparent:true,opacity:.95,roughness:.1,clearcoat:1,iridescence:1,iridescenceIOR:1.4,side:T.DoubleSide,depthWrite:false});
 const wing=(len,wid)=>{const o=fin([[0,0],[-len*.3,wid*.55],[-len*.75,wid*.62],[-len,wid*.25],[-len*.85,-wid*.08],[-len*.4,-wid*.12]],.004,wm);
  const gp=o.geometry,p=gp.attributes.position,uv=gp.attributes.uv;for(let k=0;k<p.count;k++)uv.setXY(k,-p.getX(k)/len,(p.getY(k)+wid*.15)/(wid*.8));uv.needsUpdate=true;return o};
 g.wings=[];for(const s of[-1,1])for(const[f,len,wid,x0]of[[1,.62,.26,.04],[0,.42,.17,-.06]]){const pv=new T.Group();pv.position.set(x0,.15,s*.07);const w=wing(len,wid);w.rotation.x=s*PI/2;w.rotation.y=s*-.25;pv.add(w);g.add(pv);pv.s=s;pv.f=f;g.wings.push(pv)}
 g.anim=(t,k=1)=>{g.wings.forEach(w=>{const a=k?(.35+.75*Math.sin(t*47+(w.f?0:.4))):.05;w.rotation.x=-w.s*a;w.rotation.y=k?.15*Math.sin(t*47+1):-.1});abg.rotation.z=.18+.04*Math.sin(t*3)};
 g.anim(0);return g}

// gul: c — gulbarg rangi, n — gulbarg soni. Yuzi +z ga qaragan, poyasi pastga
export function flower(c=0xff5fa2,n=10,stem=.8){const g=new T.Group();const pm=mat(c,.55,0,{sheen:.3,sheenColor:new T.Color(c),side:T.DoubleSide});
 const head=new T.Group();g.add(head);for(let i=0;i<n;i++){const a=i/n*PI*2;const p=ell(.07,.2,.025,pm,Math.cos(a)*.17,Math.sin(a)*.17,-.01*(i%2));p.rotation.z=a-PI/2;p.rotation.x=.25*((i%2)?1:-1)*.3;head.add(p)}
 const ct=tex(256,256,(x,w,h)=>{x.fillStyle='#e8a10c';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=rnd()>.5?'#7a4a06':'#ffd23d';x.beginPath();x.arc(rnd()*w,rnd()*h,2+rnd()*3,0,7);x.fill()}});
 head.add(ell(.1,.1,.06,mat(0xffffff,.7,0,{map:ct}),0,0,.03));
 const sm=mat(0x3f9a3a,.6);if(stem>0){g.add(tube([[0,-.02,-.02],[.03,-stem*.4,-.04],[-.02,-stem*.75,-.03],[0,-stem,0]],.022,sm,24));
  const lf=fin([[0,0],[.12,.06],[.26,.02],[.12,-.04]],.01,mat(0x4cae44,.55,0,{side:T.DoubleSide}));lf.position.set(.0,-stem*.6,-.03);lf.rotation.z=.4;g.add(lf)}
 g.head=head;return g}

// mum katakchalar: nx×ny, r — katak radiusi; yuzi +z. o.cells[i].fill(k 0..1) — asal bilan to'ladi
export function comb(nx=5,ny=4,r=.16,d=.14){const g=new T.Group();const wax=mat(0xf2c14e,.45,0,{sheen:.6,sheenColor:new T.Color(0xfff0b0)});
 const hm=mat(0xe58e05,.08,0,{clearcoat:1,clearcoatRoughness:.03,emissive:0x7a3a00,emissiveIntensity:.35,transparent:true,opacity:.95});
 const hex=(R)=>{const s=new T.Shape();for(let k=0;k<6;k++){const a=k/6*PI*2;s[k?'lineTo':'moveTo'](Math.cos(a)*R,Math.sin(a)*R)}s.closePath();return s};
 const sh=hex(r);sh.holes.push(hex(r*.84));const wg=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2});
 const fg=new T.ExtrudeGeometry(hex(r*.84),{depth:1,bevelEnabled:false});const back=new T.ExtrudeGeometry(hex(r*.9),{depth:.02,bevelEnabled:false});g.cells=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i-(nx-1)/2)*r*1.5,y=(j-(ny-1)/2)*r*1.732+(i%2)*r*.866;const c=new T.Group();c.position.set(x,y,0);
  c.add(new T.Mesh(wg,wax));c.add(new T.Mesh(back,mat(0xd99a2a,.6)));const f=new T.Mesh(fg,hm);f.scale.z=.001;c.add(f);c.fill=k=>{f.scale.z=Math.max(.001,d*.95*k);f.visible=k>.01};c.fill(0);g.add(c);g.cells.push(c)}
 return g}

// choy qoshiq: x bo'ylab, kosachasi +x da
export function spoon(){const g=new T.Group();const m=mat(0xd8dde4,.15,1);
 const bowl=mesh(new T.SphereGeometry(1,48,24,0,PI*2,PI/2,PI/2),m);bowl.scale.set(.32,.09,.22);bowl.material.side=T.DoubleSide;bowl.position.x=.45;g.add(bowl);
 g.add(tube([[.15,.0,0],[-.1,.02,0],[-.4,.06,0],[-.8,.1,0]],.022,m,30));g.add(ell(.06,.018,.045,m,-.82,.1,0));
 const hm=mat(0xe8950a,.05,0,{clearcoat:1,emissive:0x8a4000,emissiveIntensity:.45});g.honey=ell(.26,.03,.17,hm,.45,-.01,0);g.add(g.honey);return g}

// iz (punktir yo'l): pts -> nuqtalar; o.show(k) — k ulushini ko'rsat
export function path(pts,col=0xffffff,n=60,r=.018){const g=new T.Group();const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),true);const m=new T.MeshBasicMaterial({color:col,toneMapped:false});
 const D=[...Array(n)].map((_,i)=>{const o=mesh(new T.SphereGeometry(r,10,8),m);o.position.copy(cu.getPointAt(i/n));g.add(o);return o});g.curve=cu;g.show=k=>D.forEach((o,i)=>o.visible=i/n<k);return g}
