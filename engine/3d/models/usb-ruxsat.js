// 3-qadam: telefon "ruxsat berasizmi?" so'raydi — ruxsat berilsa rasm/kontaktlar ko'chirilishi mumkin
import {scr} from '/e/models/usb-lib.js';
export default({T,G,P})=>{const s=k=>scr([['USB orqali ulanish:\nma\'lumotga ruxsat\nberasizmi?','#fff','#111','700 50px Arial'],['Ruxsat berish',k?'#ff3b3b':'#1f6fd6','#fff','800 54px Arial'],['Faqat zaryadlash','#d9dee6','#111','800 54px Arial']],'USB','#5b6472');
 const ph=P.phone(s(0));ph.scale.setScalar(.88);ph.position.set(-.55,.15,0);ph.rotation.y=.25;G.add(ph);
 const hd=P.hand(0x2c6e49);hd.scale.setScalar(.42);G.add(hd);
 const pic=(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(0,0,w,h,40);x.fill();x.fillStyle='#5fb8ff';x.fillRect(w*.15,h*.15,w*.7,h*.7);x.fillStyle='#ffd23d';x.beginPath();x.arc(w*.65,h*.35,w*.09,0,7);x.fill();x.fillStyle='#2e9d4a';x.beginPath();x.moveTo(w*.15,h*.85);x.lineTo(w*.42,h*.45);x.lineTo(w*.68,h*.85);x.fill()};
 const ic=['🖼','👤','💬','🖼','👤','💬'].map(e=>{const o=P.label(.32,.32,e=='🖼'?pic:(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(0,0,w,h,40);x.fill();x.font=h*.65+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,w/2,h/2+6)},1);G.add(o);return o});
 const tag=P.pill('Rasm, kontakt o\'g\'irlanishi mumkin',2.4,.28,'#ff6b6b');tag.position.set(.5,1.02,.5);G.add(tag);
 const l=P.pill('Begona USB da ruxsat bermang',2.4,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);let lk=-1;
 return t=>{const u=t%6,k=P.ease(u,.4,1.0);hd.position.set(.35-.75*k,-.15+.0*k,.5);hd.rotation.z=1.0;const on=u>1.5?1:0;if(on!=lk){lk=on;ph.screen.redraw(s(on))}
  ic.forEach((o,i)=>{const q=u<1.7?-1:((u-1.7)*.45+i/6)%1;o.visible=q>=0;if(q>=0)o.position.set(-.3+2.1*q,.45+.35*Math.sin(q*Math.PI)-(i%3)*.15,.3)});tag.scale.setScalar(Math.max(.001,P.ease(u,1.9,.4)))}}
