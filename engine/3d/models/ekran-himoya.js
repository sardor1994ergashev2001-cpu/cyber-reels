// Himoya: qo'ng'iroqni uzing, kartadagi rasmiy raqamga o'zingiz qo'ng'iroq qiling
import {call} from '/e/models/ekran-lib.js';
export default({T,G,P})=>{const ph=P.phone(call('"Bank xizmati"','Ilova o\'rnating...'));ph.scale.setScalar(.85);ph.position.set(-1.05,.12,0);ph.rotation.y=.3;G.add(ph);
 const hd=P.hand(0x2c6e49);hd.scale.setScalar(.4);G.add(hd);
 const cd=P.card(0x2456c7);cd.scale.setScalar(.7);cd.position.set(.75,.55,0);cd.rotation.y=-.3;G.add(cd);
 const nm=P.label(1.5,.2,P.text('Kartadagi rasmiy raqam','#fff',.55),1);nm.position.set(.75,.15,.1);G.add(nm);
 const sh=P.shield(0x22a565);sh.scale.setScalar(.5);sh.position.set(1.55,-.3,.2);G.add(sh);
 const ok=P.label(.6,.6,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=w*.12;x.lineCap='round';x.beginPath();x.moveTo(w*.22,h*.52);x.lineTo(w*.42,h*.72);x.lineTo(w*.78,h*.3);x.stroke()},1);ok.position.set(1.55,-.3,.38);G.add(ok);
 const l=P.pill('Bank ilova o\'rnatishni so\'ramaydi',2.6,.28,'#ffd23d');l.position.set(0,-1.15,.6);G.add(l);let lk=-1;
 return t=>{const u=t%6,k=P.ease(u,.5,.8);hd.position.set(.3-.95*k,-.55+.25*k,.5);hd.rotation.z=1.0;const off=u>1.4?1:0;if(off!=lk){lk=off;ph.screen.redraw(off?(x,w,h)=>{x.fillStyle='#0b1220';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#e5383b';x.font='900 70px Arial';x.textAlign='center';x.fillText('Uzildi',w/2,h*.45);x.fillStyle='#fff';x.font='700 44px Arial';x.fillText('Qo\'ng\'iroq tugadi',w/2,h*.53)}:call('"Bank xizmati"','Ilova o\'rnating...'))}
  cd.rotation.y=-.3+.25*Math.sin(t*1.2);const s=Math.max(.001,P.ease(u,2.0,.5));sh.scale.setScalar(.5*s);ok.scale.setScalar(s);sh.rotation.y=.3*Math.sin(t*1.5);ok.rotation.y=sh.rotation.y;nm.scale.setScalar(Math.max(.001,P.ease(u,1.6,.4)));l.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)))}}
