// 1-qadam: kanal/reklamada "kafolatli kuniga 5%" va'dasi, "faqat bugun" shoshiltirish
import {adScr} from '/e/models/invest-lib.js';
export default({T,G,P})=>{const ph=P.phone(adScr(1));ph.scale.setScalar(1.0);ph.position.set(-.55,.12,0);ph.rotation.y=.25;G.add(ph);
 const am=P.mat(0x2fdc6a,.3,.2,{clearcoat:1});const mg=new T.Group();mg.add(P.mesh(new T.CylinderGeometry(.08,.08,.8,24),am,0,-.2,0),P.mesh(new T.ConeGeometry(.2,.35,32),am,0,.35,0));mg.rotation.z=-.6;G.add(mg);
 const t1=P.pill('Kafolat — yolg\'on',1.7,.3,'#ff6b6b');t1.position.set(1.0,.75,.4);
 const t2=P.pill('Shoshiltirish',1.4,.28,'#ffd23d');t2.position.set(1.0,-1.05,.5);G.add(t1,t2);
 const cs=[...Array(6)].map((_,i)=>{const c=P.coin(.12,0xe0a526,null,.04);G.add(c);return c});
 return t=>{const u=t%6;const a=P.ease(u,.2,1.0);mg.position.set(.55+.3*a,-.6+.5*a,.2);mg.scale.setScalar(Math.max(.001,a));
  cs.forEach((c,i)=>{const f=(t*.4+i/6)%1;c.position.set(1.2+.45*Math.sin(i*2+t*.5),-.95+1.0*f,.2);c.rotation.y=t*3+i;c.scale.setScalar(Math.sin(f*Math.PI))});
  t1.scale.setScalar(Math.max(.001,P.ease(u,1.2,.4)));t2.scale.setScalar(Math.max(.001,P.ease(u,2.2,.4)));ph.rotation.y=.25+.05*Math.sin(t)}}
