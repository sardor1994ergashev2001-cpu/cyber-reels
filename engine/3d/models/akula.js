// Grenlandiya akulasi: sekin suzadi, muzli suvda zarralar
import * as A from '/e/animals.js';
export default({T,G,P})=>{const s=A.shark();s.scale.setScalar(1.45);s.rotation.set(.15,-.38,0);G.add(s);
 const pm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8});const Z=[...Array(40)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.012+.01*(i%3),8,6),pm);o.x=-2+((i*.618)%1)*4;o.z=-.8+((i*.37)%1)*1.6;o.o=(i*.29)%1;G.add(o);return o});
 return t=>{s.swim(t);s.position.y=.05*Math.sin(t*.8);Z.forEach(o=>{const p=(t*.08+o.o)%1;o.position.set(o.x-t*.05,1.2-p*2.4,o.z)})}}
