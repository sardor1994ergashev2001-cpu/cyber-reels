// Gepard: yugurayotgan gepard, tezlik chiziqlari va chang
import * as A from '/e/animals.js';
export default({T,G,P})=>{const c=A.cheetah();c.scale.setScalar(1.45);c.rotation.y=-.32;c.y0=.05;G.add(c);
 const sh=P.mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x08342a,transparent:true,opacity:.18,depthWrite:false}),0,-.93,0);sh.rotation.x=-Math.PI/2;sh.scale.set(1.3,.35,1);G.add(sh);
 const lm=new T.MeshBasicMaterial({color:0x0b5f66,transparent:true,opacity:.45});const L=[...Array(9)].map((_,i)=>{const o=P.mesh(new T.BoxGeometry(.5+.4*(i%3),.018,.018),lm);o.y=-.75+i*.17;o.s=1.6+(i*.37)%1;o.o=(i*.53)%1;G.add(o);return o});
 const dm=P.mat(0xc9a36a,.9,0,{transparent:true,opacity:.6});const D=[...Array(12)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.05,12,10),dm);o.o=i/12;G.add(o);return o});
 return t=>{c.run(t);L.forEach(o=>{const p=(t*o.s+o.o)%1;o.position.set(2.4-p*4.8,o.y,-.6);o.material.opacity=.45});
  D.forEach(o=>{const p=(t*1.3+o.o)%1;o.position.set(-.9-p*1.0,-.88+p*.25*Math.sin(o.o*9+1)+.1*p,.15*Math.sin(o.o*20));o.scale.setScalar(.5+p*1.5);o.material.opacity=.6*(1-p)})}}
