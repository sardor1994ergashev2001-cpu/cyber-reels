// 3-qadam: firibgar ekranni ko'radi — SMS kod uning noutbukida ham chiqadi
import {scr} from '/e/models/usb-lib.js';
import {eye} from '/e/models/ekran-lib.js';
export default({T,G,P})=>{const sm=[['Bank: tasdiqlash\nkodi','#fff','#111','700 50px Arial'],['48 21 07','#1f6fd6','#fff','900 90px Arial'],['Kodni hech kimga\nbermang!','#ffd6d6','#111','700 46px Arial']];
 const ph=P.phone(scr(sm,'SMS','#1f6fd6'));ph.scale.setScalar(.85);ph.position.set(-1.25,.15,0);ph.rotation.y=.35;G.add(ph);
 const lp=P.laptop((x,w,h)=>{x.fillStyle='#0b0f16';x.fillRect(0,0,w,h);x.save();x.translate(w*.3,h*.06);x.scale(.4*h/w*1.9,.4*h/w*1.9);scr(sm,'SMS','#1f6fd6')(x,w*.85,h*1.5);x.restore();x.fillStyle='#e5383b';x.font='900 '+h*.09+'px Arial';x.textAlign='left';x.fillText('● JONLI',w*.04,h*.1)});
 lp.scale.setScalar(.82);lp.position.set(1.05,-.3,-.2);lp.rotation.set(.2,-.45,0);G.add(lp);
 const ey=eye(T,P);ey.position.set(1.05,.85,.4);G.add(ey);
 const rs=[...Array(5)].map((_,i)=>{const o=P.packet(['SMS','PIN','KOD','SMS','KOD'][i],'#ff6b6b','#fff');o.scale.setScalar(.75);G.add(o);return o});
 const l=P.pill('SMS kod firibgarga ko\'rinadi',2.4,.28,'#ff6b6b');l.position.set(0,-1.1,.6);G.add(l);
 return t=>{const u=t%6;rs.forEach((o,i)=>{const f=((t*.4)+i/5)%1;o.position.set(-.7+1.5*f,.45+.25*Math.sin(f*Math.PI),.4);o.scale.setScalar(.75*Math.min(1,Math.sin(f*Math.PI)*3))});
  ey.scale.set(1,.15+.85*Math.abs(Math.cos(Math.min(1,Math.max(0,(u%3-2.6)/.3))*Math.PI)),1);ey.position.y=.85+.04*Math.sin(t*2);l.scale.setScalar(Math.max(.001,P.ease(u,.8,.4)))}}
