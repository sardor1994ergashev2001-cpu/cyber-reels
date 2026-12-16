// Himoya: xabarni o'chir, havolani ochma, hech narsa to'lama — qalqon
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const ph=P.phone(msgScr([['TABRIKLAYMIZ!\nSiz yutdingiz!','#e0a526','900 60px Arial'],['yutuq-bonus.xyz','#2f7bff']],'Spam','#5b6472'));ph.scale.setScalar(.85);ph.position.set(-.55,-.05,-.2);G.add(ph);
 const s=P.shield(0x22a565);s.scale.setScalar(1.0);s.position.set(.85,.05,.3);G.add(s);
 const ck=P.label(.6,.6,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=w*.13;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w*.2,h*.52);x.lineTo(w*.42,h*.74);x.lineTo(w*.8,h*.3);x.stroke()},1);ck.position.set(.85,.05,.55);G.add(ck);
 const ban=new T.Group(),bm=P.mat(0xff2d3d,.3,.1);ban.add(P.mesh(new T.TorusGeometry(.45,.07,16,64),bm));const bar=P.box(.85,.1,.06,.03,bm);bar.rotation.z=-.785;ban.add(bar);ban.position.set(-.55,.35,.25);G.add(ban);
 const l=P.pill('Bosma, to\'lama, o\'chir',1.8,.28,'#39ff88');l.position.set(.1,-1.0,.6);G.add(l);
 return t=>{const u=t%6;ban.scale.setScalar(Math.max(.001,P.ease(u,.5,.4)));s.rotation.y=.35*Math.sin(t*.9);ck.rotation.y=s.rotation.y;ck.position.z=.55;ph.rotation.y=.25+.05*Math.sin(t);s.position.y=.05+.04*Math.sin(t*1.5);ck.position.y=s.position.y}}
