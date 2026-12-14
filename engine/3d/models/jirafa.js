// Jirafa yonida odam (1,75 m) — balandlikni taqqoslash
import * as A from '/e/animals.js';
export default({T,G,P})=>{const g=A.giraffe();const s=.95;g.scale.setScalar(s);g.rotation.y=-.45;g.position.set(.45,-.05,0);G.add(g);
 const H=(1.27-(-.88));const p=A.person(H*1.75/5.8,0x7a174d);p.position.set(-1.15,-.92,.3);G.add(p);
 const sh=P.mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x08342a,transparent:true,opacity:.15,depthWrite:false}),.4,-.92,0);sh.rotation.x=-Math.PI/2;sh.scale.set(.9,.4,1);G.add(sh);
 return t=>{g.walk(t);g.rotation.y=-.45+.15*Math.sin(t*.5);p.rotation.y=.3*Math.sin(t*.7)}}
