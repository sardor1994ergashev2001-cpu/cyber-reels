// Eyfel minorasi: aylanadi, parchin mixlar uchqunlaydi
import * as L from '/e/landmarks.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);B.position.y=-1.05;const e=L.eiffel(2.1,.5);B.add(e);
 const gr=P.mesh(new T.CircleGeometry(1.4,64),P.mat(0x8fb06a,.9),0,0,0);gr.rotation.x=-Math.PI/2;B.add(gr);
 return t=>{B.rotation.y=.3+t*.32;e.scale.y=Math.max(.001,P.ease(t,0,1.4));e.sparkle(t)}}
