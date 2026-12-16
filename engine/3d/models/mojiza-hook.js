// Hook: piramida, Eyfel minorasi va Burj Xalifa yonma-yon
import * as L from '/e/landmarks.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);B.position.y=-1.0;
 const s=L.sand(2.6,0xd8bf8a);B.add(s);const p=L.pyramid(.62,.72,16);p.build(1);p.position.set(-1.15,0,.2);p.rotation.y=.5;B.add(p);
 const e=L.eiffel(1.6,.44);e.position.set(.05,0,-.1);B.add(e);const b=L.burj(2.25);b.position.set(1.2,0,-.3);B.add(b);
 return t=>{B.rotation.y=.12*Math.sin(t*.5);e.sparkle(t);b.lights(t);e.rotation.y=t*.2;b.rotation.y=-.3+t*.15}}
