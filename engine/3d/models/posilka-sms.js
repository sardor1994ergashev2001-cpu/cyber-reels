// 1-qadam: SMS dagi havola — bosishga undaydi, manzil soxta
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const scr=k=>msgScr([['Posilkangiz yetkazilmadi.\nManzil noto\'g\'ri.\n24 soatda qaytariladi!','#fff','700 50px Arial'],['pochta-uz.top/trek',k?'#ff3b3b':'#2f7bff','800 52px Arial']],'Noma\'lum raqam','#5b6472');
 const ph=P.phone(scr(0));ph.scale.setScalar(.9);ph.position.set(-.3,.1,0);ph.rotation.y=.2;G.add(ph);
 const hd=P.hand(0x2c6e49);hd.scale.setScalar(.45);G.add(hd);
 const tag=P.pill('Soxta manzil!',1.2,.28,'#ff6b6b');tag.position.set(1.25,.9,.4);G.add(tag);
 const l=P.pill('Rasmiy pochta bunday havola yubormaydi',2.9,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);let st=-1;
 return t=>{const u=t%6,k=P.ease(u,.5,1.0);hd.position.set(.75-.85*k,.1+.24*k,.45);hd.rotation.z=1.0;const on=u>1.6?1:0;if(on!==st){st=on;ph.screen.redraw(scr(on))}
  tag.scale.setScalar(Math.max(.001,P.ease(u,1.7,.35)));tag.position.y=.9+.03*Math.sin(t*5)}}
