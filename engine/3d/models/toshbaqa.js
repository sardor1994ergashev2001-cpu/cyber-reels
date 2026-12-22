// Dengiz toshbaqasi: tuxum jinsini qum harorati hal qiladi
import * as S from '/e/sea.js';
export default({T,G,P})=>{const tb=S.turtle(1.25);tb.position.set(-.2,.55,0);tb.rotation.set(.35,-.5,.05);G.add(tb);
 // qum va tuxumlar
 const sand=P.mesh(new T.SphereGeometry(1,64,24,0,Math.PI*2,0,Math.PI/2),P.mat(0xe8c58a,.95));sand.scale.set(2.3,.32,.9);sand.position.set(0,-1.05,-.2);G.add(sand);
 const E=[];for(let i=0;i<11;i++){const e=S.egg(.09);e.position.set(-.55+(i%6)*.2+(i>5?.1:0),-.72+(i>5?.1:0),.35-(i>5?.15:0));G.add(e);E.push(e)}
 const hot=P.pill('ISSIQ = URG\'OCHI',1.5,.26,'#ffb36b');hot.position.set(-1.0,-.25,.6);const cold=P.pill('SALQIN = ERKAK',1.4,.26,'#9fd0ff');cold.position.set(1.0,-.25,.6);G.add(hot,cold);
 const bb=S.bubbles(G,12,[-2,2,0,1.3,-.9,-.3]);
 return t=>{tb.anim(t);bb(t);tb.position.y=.55+.05*Math.sin(t*1.1);tb.position.x=-.2+.08*Math.sin(t*.5);
  E.forEach((e,i)=>{e.scale.setScalar(Math.max(.001,P.ease(t,.4+i*.08,.3)));e.rotation.z=.08*Math.sin(t*3+i)});
  hot.scale.setScalar(Math.max(.001,P.ease(t,1.8,.4)));cold.scale.setScalar(Math.max(.001,P.ease(t,2.4,.4)))}}
