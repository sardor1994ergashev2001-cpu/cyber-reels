// Buyuk Giza piramidasi: tosh qatlamlar pastdan yuqoriga quriladi
import * as L from '/e/landmarks.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);B.position.y=-.92;B.rotation.x=.08;
 const s=L.sand(1.9);B.add(s);const p=L.pyramid(.95,1.55,26);B.add(p);
 const p2=L.pyramid(.4,.62,12);p2.position.set(-1.2,0,-1.3);p2.build(1);B.add(p2);
 return t=>{B.rotation.y=.62+t*.07;p.build(P.ease(t,.1,2.6))}}
