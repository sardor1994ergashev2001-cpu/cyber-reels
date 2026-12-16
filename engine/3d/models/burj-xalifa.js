// Burj Xalifa: yerdan o'sib chiqadi, bulutlardan baland
import * as L from '/e/landmarks.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);B.position.y=-1.08;const b=L.burj(2.35);B.add(b);
 const gr=P.mesh(new T.CircleGeometry(1.2,64),P.mat(0xd9c49a,.9),0,0,0);gr.rotation.x=-Math.PI/2;B.add(gr);
 const cl=[[-.75,.35,.3,.9],[.8,.5,-.2,1.1],[-.55,.75,-.6,.7],[1.1,.15,.4,.6]].map(([x,y,z,s])=>{const c=L.cloud(s);c.position.set(x,y,z);G.add(c);c.x0=x;return c});
 return t=>{B.rotation.y=-.4+t*.18;b.scale.y=Math.max(.001,P.ease(t,0,1.6));b.lights(t);cl.forEach((c,i)=>c.position.x=c.x0+.05*Math.sin(t*.6+i))}}
