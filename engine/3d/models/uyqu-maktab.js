// 6-12 yosh: maktab o'quvchisi uxlaydi, karavot yonida ryukzak
import * as Z from '/e/sleep.js';
export default({T,G,P})=>{const s=Z.bedScene(G,{bl:0x4fa3ff,hs:.88,c:0x9a6434});
 const bp=Z.backpack();bp.scale.setScalar(.62);bp.position.set(1.45,-.45,.5);bp.rotation.y=-.4;G.add(bp);
 const st=[[-1.5,.95],[1.5,1.0],[-.6,1.1]].map(([x,y],i)=>{const o=Z.star(.09);o.position.set(x,y,-.5);o.k=i;G.add(o);return o});
 return t=>{s.upd(t);bp.rotation.z=.02*Math.sin(t*1.5);st.forEach(o=>o.scale.setScalar(.8+.3*Math.sin(t*3+o.k*2)))}}
