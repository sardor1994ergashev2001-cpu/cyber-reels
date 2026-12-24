// 2-qadam: kichik pul qo'yasiz, kabinetda balans "o'sadi", hatto kichik foyda yechib berishadi — ishonch uchun
import {balScr} from '/e/models/invest-lib.js';
export default({T,G,P})=>{const ph=P.phone(balScr(500000));ph.scale.setScalar(1.0);ph.position.set(-.7,.12,0);ph.rotation.y=.3;G.add(ph);
 const cd=P.card(0x2456c7);cd.scale.setScalar(.55);cd.position.set(1.0,-.45,.2);cd.rotation.y=-.25;G.add(cd);
 const ns=[...Array(3)].map(()=>{const b=P.banknote(.7,.34,'#cfe6c4',(x,w,h)=>{x.strokeStyle='#5b8a4a';x.lineWidth=8;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#3e6b30';x.font='900 '+h*.4+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('so\'m',w/2,h/2+4)});G.add(b);return b});
 const t1=P.pill('Soxta raqamlar',1.5,.3,'#ffd23d');t1.position.set(1.0,.85,.4);
 const t2=P.pill('Kichik foyda — qopqon',1.95,.28,'#ff6b6b');t2.position.set(.9,.4,.4);G.add(t1,t2);let lk='';
 return t=>{const u=t%6,v=Math.round((500000+800000*P.ease(u,.3,2.4))/10000)*10000,pd=u>3?1:0;const s=v+'_'+pd;if(s!=lk){lk=s;ph.screen.redraw(balScr(v,pd))}
  ns.forEach((b,i)=>{const f=Math.max(0,Math.min(1,(u-3.1-i*.25)/1.2));b.visible=f>0&&f<1;b.position.lerpVectors(new T.Vector3(-.4,-.2,.3),new T.Vector3(1.0,-.4,.35),f);b.position.y+=.4*Math.sin(Math.PI*f);b.rotation.set(.3,.3*f,.3*Math.sin(t*2+i))});
  t1.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)));t2.scale.setScalar(Math.max(.001,P.ease(u,3.4,.4)))}}
