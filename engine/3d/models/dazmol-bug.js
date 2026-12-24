// 3-qadam: idishdagi suv tomchilab issiq taglikka tushadi, bug'ga aylanib pastdagi teshiklardan otiladi
import {iron} from '/e/models/dazmol-lib.js';
export default({T,G,P})=>{const ir=iron(T,P,{cut:1});ir.scale.setScalar(1.1);ir.position.set(-.1,.05,0);G.add(ir);ir.heat(.75);ir.lamp(1);
 const dm=new T.MeshPhysicalMaterial({color:0x3aa7ff,roughness:.05,clearcoat:1,transparent:true,opacity:.9});const ds=[...Array(4)].map(()=>{const o=P.mesh(new T.SphereGeometry(.06,16,12),dm);o.scale.y=1.4;G.add(o);return o});
 const vs=[...Array(4)].map((_,i)=>new T.Vector3());const sps=[[.3,.42],[-.25,.5],[-.6,-.48],[.55,-.3]].map(([x,z],i)=>{vs[i].set(-.1+x*1.1,-.12,z);return P.steam(G,vs[i],10)});
 const l1=P.pill('Suv idishi',1.05,.26,'#7fd1ff');l1.position.set(1.25,.85,.4);
 const l2=P.pill('Issiq taglik',1.2,.26,'#ff9a3d');l2.position.set(-1.35,-.55,.5);
 const l3=P.pill('Tomchi → bug\'',1.4,.28,'#ffd23d');l3.position.set(1.3,-.55,.6);G.add(l1,l2,l3);
 G.rotation.x=.3;G.position.y=-.2;G.rotation.y=-.3;[l1,l2,l3].forEach(l=>{l.rotation.order='YXZ';l.rotation.set(-.3,.3,0)});
 return t=>{const u=t%6;ds.forEach((o,i)=>{const f=(t*.8+i/4)%1;o.position.set(-.1+.53*1.1,.2-.32*f,(i-1.5)*.05);o.visible=f<.95});
  const k=P.ease(u,.6,1.0);sps.forEach(s=>s(t*1.3,.5*k));
  l1.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)));l2.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)));l3.scale.setScalar(Math.max(.001,P.ease(u,1.8,.4)))}}
