// Lochin: qanotini yig'ib, pastga sho'ng'iydi; havo oqimi chiziqlari
import * as A from '/e/animals.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);const f=A.falcon();f.scale.setScalar(1.75);B.add(f);B.rotation.z=-.95;B.rotation.y=-.35;
 const lm=new T.MeshBasicMaterial({color:0x0b5f66,transparent:true,opacity:.4});const dir=new T.Vector3(Math.cos(-.95),Math.sin(-.95),0);
 const L=[...Array(12)].map((_,i)=>{const o=P.mesh(new T.CylinderGeometry(.008,.008,.6+.5*(i%3),6),lm);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);o.off=new T.Vector3(-dir.y,dir.x,0).multiplyScalar(-1.1+i*.2);o.o=(i*.41)%1;G.add(o);return o});
 const cm=P.mat(0xffffff,.9,0,{transparent:true,opacity:.85});const C=[0,1,2].map(i=>{const g=new T.Group();for(let k=0;k<4;k++)g.add(P.mesh(new T.SphereGeometry(.16+.06*(k%2),20,14),cm,k*.17-.25,.04*(k%2),0));g.o=i/3;g.x0=[-1.4,1.5,-1.2][i];G.add(g);return g});
 return t=>{const k=1-P.ease(t,.6,1.0);f.spread(k);const sp=.6+2.4*(1-k);f.rotation.x=.05*Math.sin(t*9)*(1-k);B.position.set(.05*Math.sin(t*1.3),.06*Math.sin(t*2),0);
  L.forEach(o=>{const p=((t*sp*.5+o.o)%1);o.position.copy(o.off).addScaledVector(dir,1.8-p*3.6);o.material.opacity=.4*(1-k*.6)});
  C.forEach(g=>{const p=(t*.25*sp+g.o)%1;g.position.set(g.x0,-1.4+p*2.8,-1.2)})}}
