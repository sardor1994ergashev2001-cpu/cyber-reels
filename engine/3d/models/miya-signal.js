// 430 km/soat: signal miyelinli akson bo'ylab sakrab yuguradi
import * as B from '/e/brain.js';
export default({T,G,P})=>{const n=B.neuron(0x6fd3e8,2.6,true);n.position.set(-1.2,.15,0);n.scale.setScalar(1.0);G.add(n);
 const ps=[...Array(3)].map(()=>{const o=B.glow(0xfff36a,.08);n.add(o);return o});
 const lm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35});const L=[...Array(8)].map((_,i)=>{const o=P.mesh(new T.BoxGeometry(.6,.015,.015),lm);o.y=-.85+i*.06+(i%3)*.5;o.o=(i*.37)%1;G.add(o);return o});
 return t=>{ps.forEach((o,i)=>{const u=((t*.9+i/3)%1);const q=Math.floor(u*8)/8+Math.pow((u*8)%1,4)/8;o.position.copy(n.axonPt(q));o.scale.setScalar(1+.4*Math.sin(t*40+i))});
  L.forEach(o=>{const p=(t*1.6+o.o)%1;o.position.set(2.4-p*4.8,o.y-.1,-.8)});n.rotation.x=.15*Math.sin(t*.8);n.rotation.y=.12*Math.sin(t*.6)}}
