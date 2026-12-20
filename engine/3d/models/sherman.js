// General Sherman: hajmi bo'yicha eng katta daraxt — yo'g'on tana, tagida mitti odamlar
import * as D from '/e/trees.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.92;A.rotation.x=.08;
 A.add(D.ground(1.2,0x557f37,.12));const tr=D.giant({h:1.45,r:.36,seed:9});A.add(tr);
 const ps=[[.62,.25,0xd8263a],[.5,.55,0x2456c7],[-.6,.45,0xf2a33a]].map(([x,z,c])=>{const p=D.person(c,.1);p.position.set(x,0,z);A.add(p);return p});
 return t=>{A.rotation.y=t*.28;const k=P.ease(t,.1,1.4);tr.scale.set(.6+.4*k,.5+.5*k,.6+.4*k);ps.forEach((p,i)=>{p.scale.setScalar(Math.max(.001,P.ease(t,1.4+i*.25,.4)));p.position.y=.01*Math.abs(Math.sin(t*6+i))})}}
