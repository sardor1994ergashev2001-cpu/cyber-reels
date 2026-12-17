// Hook: telefonda "oson ish, katta maosh" e'loni, atrofda pul uchadi
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const ph=P.phone(msgScr([['UYDAN ISH!\nKuniga\n500 000 so\'m','#e0a526','900 60px Arial'],['Tajriba shart emas\nKuniga 1-2 soat','#fff'],['Yozing: @ish_tez','#2f7bff']],'Ish bor!','#22a565'));ph.scale.setScalar(.9);ph.position.set(-.45,0,0);G.add(ph);
 const ns=[...Array(7)].map((_,i)=>{const n=P.banknote(.8,.38,'#cfe3c4',(x,w,h)=>{x.strokeStyle='#5d8a52';x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#3e6b35';x.font='900 '+h*.45+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('100 000',w/2,h/2)});G.add(n);return n});
 const q=P.pill('Juda oson-ku?!',1.4,.28,'#ffd23d');q.position.set(1.05,-.85,.6);G.add(q);
 return t=>{ns.forEach((n,i)=>{const f=(t*.18+i/7)%1,a=i*2.3;n.position.set(1.0+.5*Math.cos(a+t*.5),1.0-1.9*f,-.2+.4*Math.sin(a));n.rotation.set(.35*Math.sin(t*1.5+i),.5*Math.sin(t+i*.7),.4*Math.sin(t+i))});ph.rotation.y=.3+.07*Math.sin(t);q.scale.setScalar(1+.06*Math.sin(t*5))}}
