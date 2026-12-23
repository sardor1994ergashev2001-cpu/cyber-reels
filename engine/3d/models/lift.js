// Hook: lift shaxtasi — tepada shkiv, chapda kabina, o'ngda posangi; kabina yuradi, posangi qarama-qarshi
import {cabin,weight,sheave,rope,rail} from '/e/models/lift-lib.js';
export default({T,G,P})=>{const R=.42,sx=0,sy=.78;const sh=sheave(T,P,R);sh.position.set(sx,sy,0);G.add(sh);
 const cb=cabin(T,P);cb.scale.setScalar(.85);cb.position.x=sx-R-.0;G.add(cb);const w=weight(T,P);w.scale.setScalar(.72);w.position.x=sx+R;G.add(w);
 G.add(rail(T,P,-1.0,-1.25,.8,-.3),rail(T,P,.08,-1.25,.8,-.3));
 const r1=rope(T,P,G),r2=rope(T,P,G);
 const pl=P.pill('Kabina + tros + posangi',2.0,.3,'#ffd23d');pl.position.set(1.05,-.85,.6);pl.rotation.z=0;G.add(pl);
 G.rotation.y=-.25;G.position.x=-.35;let lk='';
 return t=>{const u=t%6,y=-.35+.55*Math.sin(u/6*Math.PI*2);cb.position.y=y;w.position.y=-.6-y*.7;
  sh.spin(-y/R*1.2);r1.set(new T.Vector3(-R,y+.62,0),new T.Vector3(-R,sy,0));r2.set(new T.Vector3(R,w.position.y+.38,0),new T.Vector3(R,sy,0));
  const f=String(Math.max(1,Math.min(9,Math.round((y+.45)/.45*4+5))));if(f!=lk){lk=f;cb.screen.redraw(P.text(f,'#ff5a3c',.8))}
  cb.open(0);pl.scale.setScalar(Math.max(.001,P.ease(u,.4,.4)))}}
