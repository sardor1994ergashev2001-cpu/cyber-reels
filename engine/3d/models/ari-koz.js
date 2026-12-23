// 5 ta ko'z: ari boshi yaqindan, 2 murakkab + 3 oddiy ko'z belgilanadi
import * as B from '/e/bees.js';
export default({T,G,P})=>{const b=B.bee();const H=new T.Group();H.add(b);b.position.set(-.27,.01,0);H.scale.setScalar(3.1);H.rotation.set(.45,-Math.PI/2+.12,0);H.position.set(0,-.3,0);G.add(H);
 const L=[['1',-.72,-.05],['2',.72,-.05],['3',0,.82],['4',-.42,.74],['5',.42,.74]].map(([s,x,y],i)=>{const p=P.pill(s,.3,.3,i<2?'#ffd23d':'#7fe0ff');p.position.set(x,y,1.2);G.add(p);return p});
 const glow=new T.MeshBasicMaterial({color:0x7fe0ff,toneMapped:false});
 return t=>{b.anim(t,0);H.rotation.y=-Math.PI/2+.12+.18*Math.sin(t*.6);H.position.y=-.3+.03*Math.sin(t*1.5);
  L.forEach((l,i)=>l.scale.setScalar(Math.max(.001,P.ease(t,.6+i*.45,.35))));
  b.ocelli.forEach((o,i)=>{const on=t>.6+(i+2)*.45;o.material=on&&(Math.sin(t*5+i)>0)?glow:o.material.userData.m||(o.material.userData.m=o.material)});
  b.eyes.forEach((e,i)=>{const k=1+.06*P.ease(t,.6+i*.45,.3)*Math.max(0,Math.sin(t*4))});}}
