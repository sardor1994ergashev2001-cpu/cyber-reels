// 1-qadam: tok shnur orqali kirib, taglik ichidagi spiral qizdirgichni qizdiradi — taglik qiziydi
import {iron} from '/e/models/dazmol-lib.js';
export default({T,G,P})=>{const ir=iron(T,P,{cut:1});ir.scale.setScalar(1.2);ir.position.set(.35,-.2,0);G.add(ir);
 const c=P.cable([[-1.95,-.75,.2],[-1.5,-.8,.3],[-1.05,-.55,.2],[-.6,.1,0]],0x22262e,0xffd84d,9);G.add(c);
 const hm=new T.MeshBasicMaterial({color:0xff9a40,transparent:true,toneMapped:false});const hs=[...Array(18)].map(()=>{const o=P.mesh(new T.SphereGeometry(.03,10,8),hm);G.add(o);return o});
 const l1=P.pill('220 V tok',1.0,.26,'#ffd23d');l1.position.set(-1.35,-.3,.5);
 const l2=P.pill('Spiral qizdirgich',1.6,.28,'#ff9a3d');l2.position.set(.55,-.78,.7);
 const l3=P.pill('~200 °C',.95,.28,'#ff6b6b');l3.position.set(1.45,.55,.5);G.add(l1,l2,l3);
 G.rotation.x=.42;G.position.y=-.55;G.rotation.y=-.35;[l1,l2,l3].forEach(l=>{l.rotation.order='YXZ';l.rotation.set(-.42,.35,0)});
 return t=>{const u=t%6,h=P.ease(u,.6,2.2);c.flow(t,1);ir.heat(h);ir.lamp(1);
  hs.forEach((o,i)=>{const f=(t*.5+i/18)%1,a=i*2.39;o.position.set(.35-.6+1.4*((i*37)%18)/18,-.12+.55*f,.25*Math.sin(a));o.scale.setScalar((1-f)*h)});
  l1.scale.setScalar(Math.max(.001,P.ease(u,.4,.4)));l2.scale.setScalar(Math.max(.001,P.ease(u,1.4,.4)));l3.scale.setScalar(Math.max(.001,P.ease(u,2.6,.4)))}}
