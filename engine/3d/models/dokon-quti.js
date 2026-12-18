// 3-qadam: tovar kelmaydi — quti bo'sh, "do'kon" sizni bloklaydi
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const ph=P.phone(msgScr([['Buyurtma qayerda?','#2f7bff'],['Bu foydalanuvchi\nsizni bloklagan','#ff3b3b','900 54px Arial'],['Sahifa o\'chirilgan','#5b6472']],'"Super do\'kon"','#5b6472'));ph.scale.setScalar(.82);ph.position.set(.85,0,-.1);G.add(ph);
 const bx=P.parcel(1.1,.75,.85);bx.position.set(-.8,-.4,0);bx.rotation.set(.45,.5,0);G.add(bx);
 const inn=P.mesh(new T.PlaneGeometry(1.02,.78),P.mat(0x5a3a1a,.9));inn.rotation.x=-Math.PI/2;inn.position.y=.33;bx.add(inn);
 const q=P.label(.5,.62,(x,w,h)=>{x.fillStyle='#ffd23d';x.font='900 '+h*.9+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('?',w/2,h*.55)},1);q.position.set(-1.55,.5,.6);G.add(q);
 const l=P.pill('Quti bo\'sh, pul ketdi',1.8,.28,'#ff6b6b');l.position.set(-.2,-1.02,.6);G.add(l);
 return t=>{const u=t%6;bx.lid.rotation.x=-1.3*P.ease(u,.4,.8);q.scale.setScalar(Math.max(.001,P.ease(u,1.1,.4))*(1+.08*Math.sin(t*5)));bx.rotation.y=.5+.12*Math.sin(t*.9);ph.rotation.y=-.3+.06*Math.sin(t)}}
