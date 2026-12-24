// Maslahat: ishdan keyin vilkani rozetkadan sug'uring va dazmolni tovoniga tik qo'yib sovuting
import {iron} from '/e/models/dazmol-lib.js';
export default({T,G,P})=>{const ir=iron(T,P);ir.scale.setScalar(.95);G.add(ir);
 const sk=new T.Group();sk.add(P.box(.75,.75,.14,.1,P.mat(0xf2f4f7,.3,0,{clearcoat:.6})));sk.add(P.cyl(.25,.06,P.mat(0xdfe3e8,.35),0,0,.08));for(const x of[-.09,.09])sk.add(P.cyl(.035,.03,P.dark(),x,0,.11));sk.position.set(1.2,.15,-.2);G.add(sk);
 const pg=new T.Group();pg.add(P.box(.3,.3,.3,.08,P.mat(0x23262d,.4,.1)));for(const x of[-.09,.09]){const pn=P.mesh(new T.CylinderGeometry(.025,.025,.22,12),P.steel(),x,0,-.25);pn.rotation.x=Math.PI/2;pg.add(pn)}G.add(pg);
 const cab=P.rope?null:null;const cm=P.mat(0x23262d,.45,.1);const cord=P.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(1,0,0)]),2,.03,8),cm);G.add(cord);
 const l1=P.pill('Vilkani sug\'uring',1.6,.3,'#ffd23d');l1.position.set(.9,-.75,.6);const l2=P.pill('Tik qo\'ying',1.2,.3,'#7CF5BE');l2.position.set(-.85,-1.15,.6);G.add(l1,l2);
 G.rotation.y=-.2;
 return t=>{const u=t%6;const pk=P.ease(u,.6,.8),sk2=P.ease(u,2.0,1.0);
  pg.position.set(1.2,.15,.18+.55*pk);pg.position.x=1.2-.15*pk;
  ir.rotation.z=Math.PI/2*sk2;ir.position.set(-.85+.0*sk2,-.55+.5*sk2,0);ir.rotation.y=-.5+.3*Math.sin(t*.5);
  const a=new T.Vector3(-.85+.86*.95*Math.cos(Math.PI/2*sk2)*-1,-.55+.86*.95*Math.sin(Math.PI/2*sk2)*-1+.35*sk2,0),b=pg.position.clone().add(new T.Vector3(0,0,.15));
  const cu=new T.CatmullRomCurve3([new T.Vector3(-1.6,-.9,0),new T.Vector3(-.2,-1.05,.2),new T.Vector3(.7,-.6,.4),b]);cord.geometry.dispose();cord.geometry=new T.TubeGeometry(cu,40,.03,8);
  l1.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)));l2.scale.setScalar(Math.max(.001,P.ease(u,2.8,.4)))}}
