// 2-qadam: "adashib yubordim, qaytaring" — yolvorish, shoshiltirish
import {call} from '/e/models/ekran-lib.js';
export default({T,G,P})=>{const ph=P.phone(call('Noma\'lum raqam','Suhbat 00:31'));ph.scale.setScalar(.9);ph.position.set(-1.1,.1,0);ph.rotation.y=.35;G.add(ph);
 const bub=(s,c)=>P.label(2.1,.42,(x,w,h)=>{x.fillStyle=c;x.beginPath();x.roundRect(4,4,w-8,h-8,40);x.fill();x.fillStyle='#111';x.font='800 '+h*.3+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2+2)},1);
 const bs=[bub('Adashib sizga yubordim!','#ffffff'),bub('Iltimos, tezroq qaytaring','#ffe9a8'),bub('Mana bu kartaga o\'tkazing','#ffd6d6')];bs.forEach((b,i)=>{b.position.set(.7,.75-i*.5,.3);G.add(b)});
 const cd=P.card(0x8a1c1c);cd.scale.setScalar(.55);cd.position.set(.75,-.78,.2);G.add(cd);
 return t=>{const u=t%6;bs.forEach((b,i)=>{b.scale.setScalar(Math.max(.001,P.ease(u,.5+i*.9,.4)));b.position.x=.7+.05*Math.sin(t*3+i)});cd.rotation.set(.2,.4*Math.sin(t*1.5),.1);cd.scale.setScalar(.55*Math.max(.001,P.ease(u,2.4,.4)));ph.rotation.z=.03*Math.sin(t*30)*(u<.5?1:0)}}
