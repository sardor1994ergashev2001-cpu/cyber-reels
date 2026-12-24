// Insoniyat qazib olgan barcha oltin (~212 582 t) taxminan 22 metrli kubga sig'adi: quymalardan kub yig'iladi, yonida odam qomati
import * as M from '/e/gems.js';
export default({T,G,P})=>{const C=new T.Group();C.position.set(-.2,.0,0);C.rotation.set(.42,.62,0);G.add(C);
 const n=4,s=.36,B=[];for(let y=0;y<5;y++)for(let z=0;z<n;z++)for(let x=0;x<n;x++){const b=M.goldBar(s*1.0,'');b.scale.set(1,2.7,1.75);b.position.set((x-1.5)*s,(y-2)*.27,(z-1.5)*s*.84);b.k=y*16+z*4+x;C.add(b);B.push(b)}
 const man=new T.Group();const sk=P.mat(0xf1f7ff,.5);man.add(P.mesh(new T.CapsuleGeometry(.035,.12,6,12),sk,0,.1,0),P.mesh(new T.SphereGeometry(.04,16,12),sk,0,.24,0));man.scale.setScalar(.8);man.position.set(1.15,-.7,.6);
 const t1=P.pill('~22 m',.8,.32,'#ffd23d');t1.position.set(1.35,.75,.6);G.add(t1);
 const t2=P.pill('212 582 tonna',1.3,.3,'#ffffff');t2.position.set(-.15,-1.0,.7);G.add(t2);
 return t=>{B.forEach(b=>{const k=P.ease(t,.2+b.k*.034,.35);b.visible=k>.01;b.position.y=((Math.floor(b.k/16))-2)*.27+(1-k)*1.2});
  C.rotation.y=.62+.25*Math.sin(t*.5);man.scale.setScalar(.8*Math.max(.001,P.ease(t,3.2,.4)));
  t1.scale.setScalar(Math.max(.001,P.ease(t,3.4,.5)));t2.scale.setScalar(Math.max(.001,P.ease(t,3.7,.5)))}}
