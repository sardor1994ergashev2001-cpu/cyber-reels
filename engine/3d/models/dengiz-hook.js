// Dengiz sirlari — hook: sakkizoyoq markazda, meduza, dengiz oti, yulduz
import * as S from '/e/sea.js';
export default({T,G,P})=>{const o=S.octopus();o.scale.setScalar(.85);o.position.set(0,.25,0);G.add(o);
 const j=S.jelly();j.scale.setScalar(.48);j.position.set(-1.55,.75,-.3);G.add(j);
 const h=S.seahorse(0xf2a81e,.6);h.position.set(1.55,.35,-.2);h.rotation.y=-Math.PI;G.add(h);
 const f=S.starfish();f.scale.setScalar(.38);f.position.set(1.4,-.85,.2);f.rotation.x=-.6;G.add(f);
 const f2=S.starfish(0xd8263a);f2.scale.setScalar(.28);f2.position.set(-1.5,-.9,.2);f2.rotation.x=-.6;G.add(f2);
 const bb=S.bubbles(G,24);
 return t=>{o.anim(t);j.anim(t);h.anim(t);bb(t);const k=P.ease(t,.05,.8);o.scale.setScalar(.85*Math.max(.001,k));o.rotation.y=.3*Math.sin(t*.6);o.position.y=.25+.05*Math.sin(t*1.2);
  j.position.y=.75+.06*Math.sin(t*2.4-1);h.position.y=.35+.05*Math.sin(t*1.3);f.rotation.z=t*.2;f2.rotation.z=-t*.2}}
