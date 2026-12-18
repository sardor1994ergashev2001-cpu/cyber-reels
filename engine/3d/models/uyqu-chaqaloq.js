// 0-3 oylik chaqaloq beshikda uxlaydi, tepasida aylanadigan oy-yulduzli osma o'yinchoq
import * as Z from '/e/sleep.js';
export default({T,G,P})=>{const g=new T.Group();G.add(g);const c=Z.crib();g.add(c);const b=Z.baby();b.position.set(.1,-.13,0);g.add(b);
 g.rotation.set(.38,-.45,0);g.position.set(0,-.25,0);g.scale.setScalar(1.15);
 const mob=new T.Group();mob.position.set(.1,1.02,0);G.add(mob);const arm=P.mesh(new T.CylinderGeometry(.015,.015,.6,8),P.steel(),0,.3,0);mob.add(arm);
 const rot=new T.Group();mob.add(rot);const items=[Z.moon(.14),Z.star(.11,0xffd1e8),Z.star(.11,0xa8e6ff),Z.star(.11,0xfff0a8)];
 items.forEach((it,i)=>{const a=i*Math.PI/2,x=Math.cos(a)*.45,z=Math.sin(a)*.45;const st=P.mesh(new T.CylinderGeometry(.006,.006,.3,6),P.mat(0xffffff,.5),x,-.15,z);rot.add(st);it.position.set(x,-.33,z);rot.add(it)});
 const bar=P.mesh(new T.TorusGeometry(.45,.012,8,60),P.mat(0xffffff,.4),0,0,0);bar.rotation.x=Math.PI/2;rot.add(bar);
 const z=Z.zzz(G,[.55,.2,.5],3,'#ffe066',.3);
 return t=>{rot.rotation.y=t*.7;b.scale.y=1+.03*Math.sin(t*2.6);z(t)}}
