// 6 qirra: qor parchasi markazdan o'sib chiqadi, 6 ta nur yonib chiqadi va raqamlar
import * as Q from '/e/geo.js';import * as I from '/e/ice.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.05;
 const sf=I.snowflake(.85,0xeaf7ff,4);A.add(sf);const arms=sf.children.slice(2);
 const nums=[...Array(6)].map((_,k)=>{const a=k*Math.PI/3+Math.PI/2,l=P.pill(String(k+1),.28,.28,'#ffd23d');l.position.set(Math.cos(a)*1.08,Math.sin(a)*1.08,.1);A.add(l);return l});
 const fl=Q.flakes(G,26,[-2.1,2.1,-1.2,1.3,-1,-.2],.025);
 // qo'llar Math.PI/3 qadam bilan 0 dan boshlanadi; raqamlar uchun sf ni 90° buramiz
 sf.rotation.z=Math.PI/2;
 return t=>{fl(t);arms.forEach((a,i)=>{const k=P.ease(t,.25+i*.22,.5);a.scale.setScalar(Math.max(.001,k))});
  nums.forEach((n,i)=>n.scale.setScalar(Math.max(.001,P.ease(t,.45+i*.22,.35))));
  A.rotation.y=.35*Math.sin(t*.6);A.rotation.x=.15*Math.sin(t*.45);nums.forEach(n=>n.rotation.y=-A.rotation.y)}}
