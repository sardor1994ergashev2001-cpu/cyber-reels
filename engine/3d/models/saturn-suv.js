// Saturn suvdan yengil: ulkan shisha hovuzda Saturn suzib, chayqaladi
import * as S from '/e/space.js';
export default({T,G,P})=>{const st=S.stars(G,40);const B=new T.Group();B.rotation.x=.28;B.position.y=-.35;G.add(B);
 const W=3.2,D=1.5,H=.9;const glass=new T.MeshPhysicalMaterial({color:0xe8f6ff,roughness:.05,transparent:true,opacity:.18,clearcoat:1,depthWrite:false,side:2});
 B.add(P.box(W,H,D,.06,glass,0,0,0));const wm=new T.MeshPhysicalMaterial({color:0x1d8fe6,roughness:.15,transparent:true,opacity:.55,clearcoat:1,depthWrite:false});
 B.add(P.box(W-.08,H*.72,D-.08,.03,wm,0,-H*.14,0));const sg=new T.PlaneGeometry(W-.1,D-.1,60,30);sg.rotateX(-Math.PI/2);const surf=new T.Mesh(sg,new T.MeshPhysicalMaterial({color:0x6cc6ff,roughness:.05,transparent:true,opacity:.6,clearcoat:1,side:2}));surf.position.y=H*.22;B.add(surf);
 const rm=P.mat(0xf4f7fb,.3,.2);B.add(P.box(W+.1,.05,.06,.02,rm,0,H/2,D/2),P.box(W+.1,.05,.06,.02,rm,0,H/2,-D/2),P.box(.06,.05,D+.1,.02,rm,W/2,H/2,0),P.box(.06,.05,D+.1,.02,rm,-W/2,H/2,0));
 const s=S.saturn(.5);B.add(s);const rp=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(1,.012,8,80),new T.MeshBasicMaterial({color:0xffffff,transparent:true}));r.rotation.x=Math.PI/2;r.position.y=H*.225;B.add(r);rp.push(r)}
 const sp=sg.attributes.position,s0=sp.array.slice();
 return t=>{st(t);const k=P.ease(t,.2,1.2);const bob=.04*Math.sin(t*2.4);s.position.set(0,H*.22+.5*.55+(1-k)*1.6+bob,0);s.rotation.y=t*.25;s.rotation.z=.3+.05*Math.sin(t*1.7);
  for(let i=0;i<sp.count;i++){const x=s0[i*3],z=s0[i*3+2],d=Math.hypot(x,z);sp.setY(i,.025*Math.sin(d*9-t*5)*k/(1+d))}sp.needsUpdate=true;
  rp.forEach((r,i)=>{const p=((t*.6+i/3)%1);r.scale.setScalar(.5+p*1.1);r.material.opacity=.6*(1-p)*k})}}
