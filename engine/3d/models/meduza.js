// Meduza: miyasi, yuragi, qoni yo'q — 95% suv
import * as S from '/e/sea.js';
export default({T,G,P})=>{const j=S.jelly();j.scale.setScalar(1.05);j.position.set(-.35,.45,0);j.rotation.x=.25;G.add(j);
 const j2=S.jelly(0x8fd8ff);j2.scale.setScalar(.42);j2.position.set(1.55,.75,-.6);G.add(j2);
 const p=P.pill('95% SUV',1.0,.3,'#6fe3ff');p.position.set(1.25,-.2,.4);G.add(p);
 const bb=S.bubbles(G,16,[-2,2,-1.3,1.3,-.9,-.3]);
 return t=>{j.anim(t);j2.anim(t+1);bb(t);j.position.y=.4+.08*Math.sin(t*2.4-1);j.rotation.y=t*.15;j2.position.y=.7+.06*Math.sin(t*2.4);
  p.scale.setScalar(Math.max(.001,P.ease(t,1.2,.4)))}}
