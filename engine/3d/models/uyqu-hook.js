// Uyqu hook: katta yarim oy, miltillovchi yulduzlar, oldida budilnik
import * as Z from '/e/sleep.js';
export default({T,G,P})=>{const m=Z.moon(.72);m.position.set(-.75,.25,-.4);m.rotation.z=-.25;G.add(m);
 const S=[[.2,.85,.12],[1.3,.7,.1],[-1.6,-.2,.08],[1.65,-.1,.09],[-.1,1.0,.07],[.9,1.05,.06],[-1.4,.9,.07]].map(([x,y,r],i)=>{const s=Z.star(r);s.position.set(x,y,-.5);s.k=i;G.add(s);return s});
 const c=Z.alarmClock(0xffc23d);c.scale.setScalar(.95);c.position.set(.55,-.05,.3);c.rotation.y=-.25;G.add(c);
 const z=Z.zzz(G,[-1.7,-.8,.4],3,'#ffffff',.36);
 return t=>{m.rotation.y=.25*Math.sin(t*.8);m.position.y=.25+.05*Math.sin(t*1.2);S.forEach(s=>{const k=.75+.35*Math.sin(t*3+s.k*1.7);s.scale.setScalar(k);s.rotation.z=t*.4+s.k});
  const mm=(t*90)%60;c.set(10,mm);c.ring(t,t%3<.8?1:0);z(t)}}
