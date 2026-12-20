// 3-qadam: kartadan pul yechiladi — tangalar uchib ketadi, "-2 400 000 so'm" SMS
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const cd=P.card(0x2456c7);cd.position.set(-.75,.1,0);cd.rotation.set(.25,.35,0);G.add(cd);
 const cs=[...Array(10)].map(()=>{const c=P.coin(.16,0xe0a526);G.add(c);return c});
 const ph=P.phone(msgScr([['Kartadan yechildi:','#fff','700 54px Arial'],['-2 400 000 so\'m','#ff3b3b','900 62px Arial'],['Balans: 0 so\'m','#fff','800 54px Arial']],'Bank','#1e6fd9'));ph.scale.setScalar(.72);ph.position.set(1.05,.15,0);ph.rotation.y=-.3;G.add(ph);
 const l=P.pill('Firibgar kartadan pulni yechadi',2.5,.28,'#ff6b6b');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6;cs.forEach((c,i)=>{const f=((t*.45)+i/10)%1;c.position.set(-.75+f*1.2*Math.cos(i),.1+f*1.4,.2+f*.6*Math.sin(i*2));c.rotation.set(t*3+i,t*2,0);c.scale.setScalar(1-f*.7)});
  cd.rotation.y=.35+.1*Math.sin(t*2);ph.scale.setScalar(.72*Math.max(.001,P.ease(u,.8,.4)))}}
