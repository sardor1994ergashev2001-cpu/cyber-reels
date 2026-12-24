// 3-qadam: katta pul qo'yasiz — yechish bloklanadi, "soliq" so'rashadi, keyin sayt yo'qoladi
import {blockScr,stack} from '/e/models/invest-lib.js';
export default({T,G,P})=>{const ph=P.phone(blockScr(0));ph.scale.setScalar(1.0);ph.position.set(-.75,.12,0);ph.rotation.y=.3;G.add(ph);
 const s=stack(T,P,12,.26);s.position.set(.95,-.75,-.1);G.add(s);
 const pl=P.padlock(P.mat(0xc0392b,.3,.6));pl.scale.setScalar(.55);G.add(pl);
 const t1=P.pill('Pulingiz qotib qoladi',2.0,.3,'#ff6b6b');t1.position.set(.85,1.0,.4);G.add(t1);let lk=-1;
 return t=>{const u=t%6,k=P.ease(u,1.5,3.0);const kk=Math.round(k*10);if(kk!=lk){lk=kk;ph.screen.redraw(blockScr(kk/10))}
  const d=P.ease(u,.4,.8);pl.position.set(.95,1.6-1.2*d,.35);pl.open(0);pl.rotation.z=.15*Math.sin(t*3)*(1-d*.5);
  t1.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)))}}
