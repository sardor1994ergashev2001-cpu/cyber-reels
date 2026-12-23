// 1-qadam: oddiy raqamdan soxta "kartangizga pul tushdi" SMS — bank nomi emas, oddiy raqam
import {smsScr} from '/e/models/pul-lib.js';
export default({T,G,P})=>{const ph=P.phone(smsScr(1));ph.scale.setScalar(1.0);ph.position.set(-.55,.1,0);ph.rotation.y=.25;G.add(ph);
 const mg=new T.Group();const ring=P.mesh(new T.TorusGeometry(.32,.05,16,48),P.mat(0xe0a526,.3,.9));const gl=P.mesh(new T.CircleGeometry(.3,40),new T.MeshPhysicalMaterial({color:0xcfe9ff,transparent:true,opacity:.25,roughness:.05}));const hd=P.mesh(new T.CapsuleGeometry(.06,.45,8,16),P.mat(0x2a2f37,.4,.3),.32,-.32,0);hd.rotation.z=.785;mg.add(ring,gl,hd);G.add(mg);
 const tg=P.pill('Soxta SMS',1.2,.3,'#ff6b6b');tg.position.set(1.15,.55,.4);G.add(tg);
 const tg2=P.pill('Bank emas — oddiy raqam',2.1,.28,'#ffd23d');tg2.position.set(1.2,-.15,.3);G.add(tg2);
 return t=>{const u=t%6,k=P.ease(u,.6,1.0);mg.position.set(.8-1.0*k,.2+.5*k+.04*Math.sin(t*2),.4);tg.scale.setScalar(Math.max(.001,P.ease(u,1.8,.4)));tg2.scale.setScalar(Math.max(.001,P.ease(u,2.6,.4)));ph.rotation.y=.25+.06*Math.sin(t*1.1)}}
