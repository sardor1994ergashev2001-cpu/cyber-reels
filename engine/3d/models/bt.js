// Hook: telefon musiqani simsiz quloqchinlarga yuboradi — to'lqin yoylari uchadi
import {earbud,waves,player} from '/e/models/bt-lib.js';
export default({T,G,P})=>{const ph=P.phone(player(.2));ph.scale.setScalar(.82);ph.position.set(-1.15,.1,0);ph.rotation.y=.3;G.add(ph);
 const e1=earbud(T,P),e2=earbud(T,P);e1.scale.setScalar(.6);e2.scale.setScalar(.6);e2.scale.x=-.6;e1.position.set(1.15,.4,.2);e2.position.set(1.75,.05,0);G.add(e1,e2);
 const wv=waves(T,P,G,6);const A=new T.Vector3(-.75,.3,.3),B=new T.Vector3(.85,.3,.3);
 const pl=P.pill('Simsiz ovoz',1.3,.3,'#5ee7ff');pl.position.set(.2,.95,.5);G.add(pl);let lk=-1;
 return t=>{const u=t%6;wv(t,A,B,1,.55);e1.rotation.set(.1,-.6+.25*Math.sin(t*1.2),.2);e2.rotation.set(.1,.6-.25*Math.sin(t*1.2+1),-.2);e1.position.y=.35+.06*Math.sin(t*2);e2.position.y=.1+.06*Math.sin(t*2+1.5);
  e1.led.visible=e2.led.visible=Math.sin(t*6)>0;const k=Math.round((.2+.5*u/6)*30);if(k!=lk){lk=k;ph.screen.redraw(player(k/30))}pl.scale.setScalar(Math.max(.001,P.ease(u,.4,.4)))}}
