// Hook: SMS "+500 000 tushdi", keyin "adashib yubordim, qaytaring" — telefon titraydi, karta va pullar
import {smsScr} from '/e/models/pul-lib.js';
export default({T,G,P})=>{const ph=P.phone(smsScr(1));ph.scale.setScalar(.95);ph.position.set(-.85,.1,0);ph.rotation.y=.3;G.add(ph);
 const cd=P.card(0x2456c7);cd.scale.setScalar(.7);cd.position.set(.9,.35,0);G.add(cd);
 const ns=[0,1,2].map(i=>{const b=P.banknote(1.0,.47,'#cfe6c4',(x,w,h)=>{x.strokeStyle='#5b8a4a';x.lineWidth=8;x.strokeRect(14,14,w-28,h-28);x.fillStyle='#3e6b30';x.font='900 '+h*.42+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('?',w/2,h/2+4)});b.position.set(.9,-.35-i*.06,.1+i*.02);b.rotation.set(-.3,.2,.1*i);G.add(b);return b});
 const q=P.pill('Adashib tushgan pulmi?',2.0,.3,'#ffd23d');q.position.set(.25,-1.05,.6);q.visible=false;G.add(q);let lk=-1;
 return t=>{const u=t%6,n=u<2.2?1:2;if(n!=lk){lk=n;ph.screen.redraw(smsScr(n))}ph.rotation.z=(u<.5||(u>2.2&&u<2.7))?.04*Math.sin(t*40):0;
  cd.rotation.set(.15,-.3+.3*Math.sin(t*1.2),0);ns.forEach((b,i)=>{b.position.y=-.35-i*.06+.06*Math.sin(t*2+i);b.rotation.z=.1*i+.1*Math.sin(t*1.5+i)});q.scale.setScalar(Math.max(.001,P.ease(u,.4,.4)))}}
