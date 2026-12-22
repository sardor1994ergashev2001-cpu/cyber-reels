// 1-qadam: "xodim" kartada shubhali amal bor deb qo'rqitadi — gap pufakchalari
import {call} from '/e/models/ekran-lib.js';
export default({T,G,P})=>{const ph=P.phone(call('"Bank xodimi"','Suhbat 00:42'));ph.scale.setScalar(.9);ph.position.set(-1.1,.1,0);ph.rotation.y=.35;G.add(ph);
 const bub=(s,c)=>P.label(2.1,.42,(x,w,h)=>{x.fillStyle=c;x.beginPath();x.roundRect(4,4,w-8,h-8,40);x.fill();x.fillStyle='#111';x.font='800 '+h*.3+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2+2)},1);
 const bs=[bub('Kartangizda shubhali amal!','#ffffff'),bub('Pulingiz hozir yechiladi!','#ffd6d6'),bub('Tez harakat qiling!','#ffe9a8')];bs.forEach((b,i)=>{b.position.set(.7,.75-i*.5,.3);G.add(b)});
 const cd=P.card(0x2456c7);cd.scale.setScalar(.55);cd.position.set(.6,-.75,.2);G.add(cd);
 const wr=P.pill('Vahima — firibgar quroli',2.1,.28,'#ff6b6b');wr.position.set(.0,-1.1,.6);G.add(wr);
 return t=>{const u=t%6;bs.forEach((b,i)=>{const k=P.ease(u,.5+i*.8,.4);b.scale.setScalar(Math.max(.001,k));b.position.x=.7+.05*Math.sin(t*3+i)});cd.rotation.set(.2,.4*Math.sin(t*1.5),.1);cd.position.x=.6+.04*Math.sin(t*20)*(u>2.5?1:0);
  ph.rotation.z=.04*Math.sin(t*30)*(u<.5?1:0);wr.scale.setScalar(Math.max(.001,P.ease(u,3.0,.4)))}}
