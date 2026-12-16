// Hook: "Siz yutdingiz!" — yaltiroq sovg'a qutisi va xabar, konfetti
import {msgScr,confetti} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const b=P.giftBox();b.scale.setScalar(.95);b.position.set(.85,-.15,0);G.add(b);
 const ph=P.phone(msgScr([['TABRIKLAYMIZ!\nSiz SOVG\'A\nyutdingiz!','#e0a526','900 60px Arial'],['Olish uchun\nhavolaga bosing:','#fff'],['yutuq-bonus.xyz','#2f7bff']],'Yutuq')) ;ph.scale.setScalar(.82);ph.position.set(-.85,.0,0);G.add(ph);
 const cf=confetti(T,P,G,36);const q=P.pill('Rostmi?',.8,.26,'#ff4d6d');q.position.set(.85,.85,.5);G.add(q);
 return t=>{cf(t);b.rotation.set(.25,-.5+.3*Math.sin(t*.8),0);b.lid.rotation.x=-.25*Math.max(0,Math.sin(t*2.2));ph.rotation.y=.3+.08*Math.sin(t);q.scale.setScalar(1+.08*Math.sin(t*5))}}
