// Hook: bug'li dazmol g'ijim matoni tekislab yuradi, uchidan bug' chiqadi
import {iron,fabric} from '/e/models/dazmol-lib.js';
export default({T,G,P})=>{const fb=fabric(T,P);fb.position.y=-.62;G.add(fb);
 const ir=iron(T,P);ir.scale.setScalar(.95);G.add(ir);ir.lamp(1);ir.heat(.4);
 const sv=new T.Vector3(),sp=P.steam(G,sv,16);
 const pl=P.pill('Dazmol g\'ijimni qanday yo\'qotadi?',2.6,.3,'#ffd23d');pl.position.set(0,1.05,.3);pl.rotation.order='YXZ';pl.rotation.set(-.42,.22,0);G.add(pl);
 G.rotation.x=.42;G.rotation.y=-.22;
 return t=>{const u=t%6,x=-1.35+1.9*P.ease(u,.3,5.0);ir.position.set(x,-.48+.01*Math.sin(t*9),.05*Math.sin(t*1.7));fb.upd(x);
  sv.set(x+.75,-.5,0);sp(t,1);
  pl.scale.setScalar(Math.max(.001,P.ease(u,.2,.4)))}}
