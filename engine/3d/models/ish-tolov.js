// 2-qadam: "ro'yxat / o'qish / forma uchun avval to'lang" — karta va tangalar telefonga ketadi
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const ph=P.phone(msgScr([['Ishni boshlash\nuchun avval:','#fff'],['Ro\'yxat to\'lovi\n150 000 so\'m','#ff3b3b','900 56px Arial'],['Karta raqami va\nSMS kodni yuboring','#fff']],'"Ish beruvchi"','#5b6472'));ph.scale.setScalar(.85);ph.position.set(.75,-.05,0);G.add(ph);
 const c=P.card(0x2456c7);c.scale.setScalar(.8);G.add(c);const coins=[...Array(6)].map(()=>{const o=P.coin(.16);G.add(o);return o});
 const l=P.pill('Avval to\'lov?!',1.25,.28,'#ff4d6d');l.position.set(-1.0,-.75,.5);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.6,1.8);c.position.set(-1.1+1.6*k,.35+.35*Math.sin(k*Math.PI),.3+.2*k);c.rotation.set(.3,(1-k)*1.2-.4,.15*(1-k));c.scale.setScalar(.8*(1-.75*P.ease(u,2.2,.4))+.001);
  coins.forEach((o,i)=>{const f=(t*.45+i/6)%1;o.position.set(-1.25+1.75*f,-.35+.5*Math.sin(f*Math.PI),.4);o.rotation.set(Math.PI/2,0,t*4+i);o.scale.setScalar(1-f*.5)});
  ph.rotation.y=-.3+.06*Math.sin(t);l.scale.setScalar(1+.06*Math.sin(t*5))}}
