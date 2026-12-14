// Ko'k kit: suzayotgan ulkan kit, pufakchalar
import * as A from '/e/animals.js';
export default({T,G,P})=>{const w=A.whale();w.scale.setScalar(.95);w.rotation.set(.42,-.3,.04);w.position.y=.05;G.add(w);
 const bm=P.mat(0xffffff,.05,0,{transparent:true,opacity:.45,clearcoat:1});const B=[...Array(14)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.03+.03*(i%3),16,12),bm);o.o=i/14;o.x=1.2+.4*Math.sin(i*2.3);G.add(o);return o});
 return t=>{w.swim(t);w.position.y=.05+.05*Math.sin(t*1.05);w.rotation.z=.04+.03*Math.sin(t*1.05+.5);B.forEach(o=>{const p=(t*.35+o.o)%1;o.position.set(o.x+.05*Math.sin(t*3+o.o*9),.25+p*1.1,.2+.2*Math.sin(o.o*7));o.visible=p<.97})}}
