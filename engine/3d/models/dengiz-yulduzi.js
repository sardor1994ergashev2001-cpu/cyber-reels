// Dengiz yulduzi: qon o'rniga dengiz suvi, qo'lini qayta o'stiradi
import * as S from '/e/sea.js';import * as Q from '/e/geo.js';
export default({T,G,P})=>{const A=new T.Group();A.position.set(-.3,.15,0);G.add(A);const f=S.starfish();f.scale.setScalar(1.05);A.add(f);A.rotation.set(-.55,0,0);
 const wm=new T.MeshBasicMaterial({color:0x6fe3ff,transparent:true,opacity:.9,toneMapped:false});
 const W=[...Array(30)].map((_,i)=>{const d=P.mesh(new T.SphereGeometry(.028,10,8),wm);d.k=i%5;d.o=Math.floor(i/5)/6;f.add(d);return d});
 const p1=P.pill('QON = SUV',1.05,.28,'#6fe3ff');p1.position.set(1.3,.9,.3);const p2=P.pill('QO\'L O\'SADI',1.15,.28,'#ffd23d');p2.position.set(1.3,-.45,.3);G.add(p1,p2);
 const bb=S.bubbles(G,14,[-2,2,-1.3,1.3,-.9,-.3]);
 return t=>{bb(t);f.rotation.z=.15*t;A.position.y=.15+.03*Math.sin(t);
  const g=P.ease(t,2.2,2.6);f.arms[4].scale.set(.12+.88*g,.6+.4*g,.6+.4*g);
  W.forEach(d=>{const u=(t*.35+d.o)%1;const a=Math.PI/2+d.k*Math.PI*2/5;const R=(d.k==4?(.12+.88*g):1)*u*.8;d.position.set(Math.cos(a)*R,Math.sin(a)*R,.16);d.scale.setScalar(P.ease(t,.8,.4)+.001)});
  p1.scale.setScalar(Math.max(.001,P.ease(t,1.0,.4)));p2.scale.setScalar(Math.max(.001,P.ease(t,2.4,.4)))}}
