// Hook: "bank xavfsizlik xizmati" qo'ng'irog'i — telefon jiringlaydi, ekran ulanishi belgisi
import {call} from '/e/models/ekran-lib.js';
export default({T,G,P})=>{const ph=P.phone(call('"Bank xizmati"','Noma\'lum raqam'));ph.scale.setScalar(.78);ph.position.set(-.45,.0,0);G.add(ph);
 const lp=P.laptop((x,w,h)=>{x.fillStyle='#0b0f16';x.fillRect(0,0,w,h);x.fillStyle='#e5383b';x.font='900 '+h*.12+'px Arial';x.textAlign='center';x.fillText('EKRAN ULANDI',w/2,h*.2);x.fillStyle='#1d2b40';x.beginPath();x.roundRect(w*.38,h*.3,w*.24,h*.62,20);x.fill();x.fillStyle='#5ee7ff';for(let i=0;i<4;i++)x.fillRect(w*.41,h*(.38+i*.13),w*.18,h*.06)});
 lp.scale.setScalar(.62);lp.position.set(1.25,-.25,-.3);lp.rotation.set(.25,-.5,0);G.add(lp);
 const w=P.pill('Bank qo\'ng\'iroq qildimi?',2.0,.3,'#ff6b6b');w.position.set(.1,1.05,.6);G.add(w);let lk=-1;
 return t=>{const u=t%6;const k=Math.round(Math.abs(Math.sin(t*4))*4);if(k!=lk){lk=k;ph.screen.redraw(call('"Bank xizmati"','Noma\'lum raqam',k/4))}ph.rotation.set(0,.25,.06*Math.sin(t*40)*(Math.sin(t*3)>0?1:0));lp.visible=u>2;lp.scale.setScalar(.62*P.ease(u,2,.5)+.001);w.scale.setScalar(Math.max(.001,P.ease(u,.4,.4)))}}
