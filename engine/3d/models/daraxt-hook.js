// Daraxtlar rekordlari — hook: aylanuvchi orolchada turli daraxtlar o'sib chiqadi
import * as D from '/e/trees.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.85;A.rotation.x=.18;
 A.add(D.ground(1.15,0x4f8a35,.16));
 const items=[[D.conifer(1.9,.055,{seed:3}),0,-.15],[D.giant({h:1.0,r:.2,seed:4}),-.62,.15],[D.aspen(1.0,2),.6,.2],[D.aspen(.85,5),.78,-.2],[D.bristlecone(),-.35,.62],[D.bamboo(1.3,9,0x6fb53f,2),.35,.6],[D.bamboo(1.1,8,0x5fa83a,3),.47,.5]];
 items.forEach(([o,x,z])=>{o.position.set(x,0,z);A.add(o)});items[4][0].scale.setScalar(.55);
 return t=>{A.rotation.y=t*.35;items.forEach(([o],i)=>{const k=P.ease(t,.15+i*.12,.7);const b=i==4?.55:1;o.scale.set(b*Math.max(.001,k),b*Math.max(.001,k),b*Math.max(.001,k));if(o.grow)o.grow(k)})}}
