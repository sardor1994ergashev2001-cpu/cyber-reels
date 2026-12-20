// Hook: posilka qutisi + telefonga "posilkangiz omborda qoldi" SMS
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const pc=P.parcel(1.1,.8,.9);pc.position.set(-.85,-.15,0);pc.rotation.set(.35,.5,0);G.add(pc);
 const ph=P.phone(msgScr([['Posilkangiz omborda\nqoldi. Manzilni\ntasdiqlang:','#fff','700 52px Arial'],['pochta-uz.top/trek','#2f7bff','800 52px Arial']],'Pochta','#f2a33a'));ph.scale.setScalar(.9);ph.position.set(.7,-.02,0);G.add(ph);
 const wb=P.label(.5,.5,(x,w,h)=>{x.fillStyle='#ff3b3b';x.beginPath();x.moveTo(w/2,8);x.lineTo(w-8,h-10);x.lineTo(8,h-10);x.closePath();x.fill();x.fillStyle='#fff';x.font='900 '+h*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('!',w/2,h*.62)},1);wb.position.set(1.42,.62,.3);G.add(wb);
 return t=>{pc.rotation.y=.5+.25*Math.sin(t*Math.PI/3);pc.lid.rotation.x=-.25-.2*Math.sin(t*2);ph.rotation.y=-.25+.06*Math.sin(t);ph.position.y=.03*Math.sin(t*12)*Math.max(0,Math.sin(t*1.6));wb.scale.setScalar(1+.15*Math.abs(Math.sin(t*3)))}}
