// Quyosh nuri panelga tushadi, panel yaltiraydi
import * as S from '/e/space.js';
export default({T,G,P})=>{const s=S.sun(.36);s.position.set(-1.35,.78,-.3);G.add(s);
 const p=P.solarPanel(6,4);p.position.set(.35,-.12,0);p.rotation.set(-.55,-.35,.05);p.scale.setScalar(.95);G.add(p);
 const rm=new T.MeshBasicMaterial({color:0xffd75a,transparent:true,opacity:.9,toneMapped:false});
 const rays=[...Array(9)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.065,12,10),rm);G.add(o);return o});
 const tg=[...Array(9)].map((_,i)=>new T.Vector3(-.35+(i%3)*.38,-.35+Math.floor(i/3)*.25,.25));
 return t=>{const u=t%6;s.rotation.y=t*.2;p.glow(.5+.5*Math.sin(t*2));
  rays.forEach((o,i)=>{const k=((t*.55+i/9)%1),a=new T.Vector3(-1.2,.68,-.1);o.position.lerpVectors(a,tg[i],k);o.scale.setScalar(.6+1.2*(1-k))});
  G.rotation.y=.08*Math.sin(t*.7)}}
