// 3-qadam: signal kelish vaqtidan masofa topiladi; doiralar kesishgan nuqta — siz
import {mapDraw} from '/e/models/gps-qabul.js';
export default({T,G,P})=>{const A=new T.Group();A.rotation.x=-1.0;A.position.set(0,.05,0);A.scale.setScalar(.88);G.add(A);
 const m=P.label(3.4,2.3,(x,w,h)=>{mapDraw(x,w,h)});m.material=new T.MeshStandardMaterial({map:m.material.map,roughness:.7});A.add(m);A.add(P.box(3.5,2.4,.06,.03,P.mat(0xf4f6f9,.4),0,0,-.04));
 const me=new T.Vector3(.15,.05,0);const cs=[[-.95,.5,0xffd23d],[1.1,.45,0x5ee7ff],[.1,-.6,0xff5ad1]].map(([x,y,c])=>{const r=P.ring(c,.022);r.position.set(x,y,.02);r.userData.R=Math.hypot(x-me.x,y-me.y);A.add(r);const s=P.satellite(.18);s.position.set(x,y,.5);s.rotation.x=1.0;A.add(s);return[r,s]});
 const pin=new T.Group(),pm=P.mat(0xff2d3d,.3,.1,{clearcoat:1});pin.add(P.mesh(new T.SphereGeometry(.12,24,18),pm,0,.2,0));const cn=P.mesh(new T.ConeGeometry(.09,.22,24),pm,0,.03,0);cn.rotation.x=Math.PI;pin.add(cn);G.add(pin);
 const lb=P.pill('Siz shu yerdasiz!',1.5,.28,'#39ff88');lb.position.set(0,.95,.4);G.add(lb);
 const f=P.pill('Masofa = vaqt × tezlik',1.75,.26,'#ffd23d');f.position.set(0,-1.08,1.0);G.add(f);
 return t=>{const u=t%6;cs.forEach(([r,s],i)=>{const k=P.ease(u,.3+i*.5,1.4);r.scale.setScalar(Math.max(.01,r.userData.R*k));r.material.opacity=.95;s.rotation.z=t*.3+i});
  const w=me.clone().applyMatrix4(A.matrixWorld);const k=P.ease(u,2.9,.5);pin.position.set(w.x,w.y+(1-k)*1.2,w.z+.05);pin.scale.setScalar(Math.max(.001,k));lb.scale.setScalar(Math.max(.001,P.ease(u,3.3,.4)));
  A.rotation.z=.08*Math.sin(t*.4)}}
