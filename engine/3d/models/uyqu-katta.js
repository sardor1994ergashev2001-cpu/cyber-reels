// Kattalar: keng karavot, tumbochkada 7:00 ga qo'yilgan budilnik jiringlaydi
import * as Z from '/e/sleep.js';
export default({T,G,P})=>{const s=Z.bedScene(G,{len:2.3,wid:1.6,bl:0xff8a5c,hs:1,c:0x8a5a2e});
 const nt=P.box(.6,.55,.5,.05,Z.wood(0x6b4426),-1.65,-.6,.2);G.add(nt);
 const c=Z.alarmClock(0xffc23d);c.scale.setScalar(.42);c.position.set(-1.65,-.04,.3);c.rotation.y=.25;G.add(c);
 return t=>{const q=t%6;s.upd(t);const mm=Math.min(60,q*20);c.set(6,mm);c.ring(t,q>3.1&&q<5.6?1:0)}}
