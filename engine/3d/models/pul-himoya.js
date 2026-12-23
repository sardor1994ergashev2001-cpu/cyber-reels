// Himoya: SMSga ishonmang, balansni bank ilovasida tekshiring; haqiqatan tushgan bo'lsa — faqat bank orqali qaytaring
import {bankScr} from '/e/models/pul-lib.js';
export default({T,G,P})=>{const ph=P.phone(bankScr(0));ph.scale.setScalar(.95);ph.position.set(-.8,.12,0);ph.rotation.y=.3;G.add(ph);
 const sh=P.shield(0x22a565);sh.scale.setScalar(.6);sh.position.set(.95,.35,.1);G.add(sh);
 const bk=P.pill('Faqat bank orqali',1.6,.28,'#7fd1ff');bk.position.set(.95,-.4,.3);G.add(bk);
 const l=P.pill('Balansni ilovada tekshiring',2.3,.3,'#ffd23d');l.position.set(0,-1.1,.6);G.add(l);let lk=-1;
 return t=>{const u=t%6,ok=u>1.2?1:0;if(ok!=lk){lk=ok;ph.screen.redraw(bankScr(ok))}const s=Math.max(.001,P.ease(u,1.6,.5));sh.scale.setScalar(.6*s);sh.rotation.y=.35*Math.sin(t*1.4);
  bk.scale.setScalar(Math.max(.001,P.ease(u,2.6,.4)));l.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)))}}
