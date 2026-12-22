// Dengiz oti: bolalarni ota tug'adi (1 000 tagacha)
import * as S from '/e/sea.js';
export default({T,G,P})=>{const h=S.seahorse(0xf2a81e,1.35);h.position.set(-.45,.1,0);G.add(h);
 const B=[...Array(16)].map((_,i)=>{const b=S.seahorse(0xf2a81e,.13);b.o=i/16;b.r=[(i*.618)%1,(i*.37)%1];G.add(b);return b});
 const p=P.pill('OTA',.62,.26,'#ffd23d');p.position.set(-1.25,.85,.3);G.add(p);
 const bb=S.bubbles(G,14,[-2,2,-1.3,1.3,-.9,-.3]);
 return t=>{h.anim(t);bb(t);h.position.y=.1+.05*Math.sin(t*1.3);h.rotation.y=-.35+.25*Math.sin(t*.6);h.pouch.scale.setScalar(1+.06*Math.sin(t*3));
  p.scale.setScalar(Math.max(.001,P.ease(t,.6,.4)));
  B.forEach(b=>{const u=((t-1)*.22+b.o)%1;const vis=t>1+b.o*1.5;const ang=-.3+b.r[0]*1.2;b.position.set(-.2+u*(1.2+b.r[1]*.9)*Math.cos(ang),.15+u*1.1*Math.sin(ang)+.25*u,.2+b.r[1]*.3);
   b.scale.setScalar(vis?.13*Math.min(1,u*6):.0001);b.anim(t+b.o*5);b.rotation.y=-.4})}}
