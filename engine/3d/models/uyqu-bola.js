// 1-2 yoshli bola kichik karavotda, yonida ayiqcha
import * as Z from '/e/sleep.js';
export default({T,G,P})=>{const s=Z.bedScene(G,{len:1.8,wid:1.1,bl:0xffb020,hs:.8,hair:0x8a5a2a,c:0xf0e8dc});
 const td=Z.teddy();td.scale.setScalar(.55);td.position.set(.62,.3,-.15);td.rotation.set(-.2,-.2,0);s.g.add(td);
 const m=Z.moon(.3);m.position.set(-1.35,.85,-.4);G.add(m);
 return t=>{s.upd(t);td.rotation.z=.08*Math.sin(t*1.2)}}
