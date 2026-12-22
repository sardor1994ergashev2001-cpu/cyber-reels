// Sakkizoyoq: 3 ta yurak va ko'k qon
import * as S from '/e/sea.js';
export default({T,G,P})=>{const o=S.octopus();o.scale.setScalar(1.05);o.position.set(-.55,.2,0);o.rotation.set(.18,.25,0);G.add(o);
 const H=[0,1,2].map(i=>{const h=S.heart3d(.32,i<2?0x2f6fe8:0xe0263a);h.position.set(1.35,.8-i*.6,.2);G.add(h);return h});
 const lb=[P.pill('JABRA',.62,.2,'#9fd0ff'),P.pill('JABRA',.62,.2,'#9fd0ff'),P.pill('TANA',.62,.2,'#ffd23d')];lb.forEach((l,i)=>{l.position.set(1.35,.52-i*.6,.35);G.add(l)});
 const dm=new T.MeshBasicMaterial({color:0x3d8bff,transparent:true,opacity:.85,toneMapped:false});const D=[...Array(14)].map((_,i)=>{const d=P.mesh(new T.SphereGeometry(.035,12,10),dm);d.o=i/14;G.add(d);return d});
 const bb=S.bubbles(G,18,[-2,2,-1.3,1.3,-.9,-.3]);
 return t=>{o.anim(t);bb(t);o.position.y=.2+.05*Math.sin(t*1.1);o.rotation.y=.25+.2*Math.sin(t*.5);
  H.forEach((h,i)=>{const k=P.ease(t,.5+i*.35,.4);const b=1+.12*Math.max(0,Math.sin(t*6+i));h.scale.setScalar(Math.max(.001,.32*k*b));h.rotation.y=.3*Math.sin(t+i)});
  lb.forEach((l,i)=>l.scale.setScalar(Math.max(.001,P.ease(t,.8+i*.35,.4))));
  D.forEach(d=>{const u=(t*.25+d.o)%1;const a=u*Math.PI*2;d.position.set(.55+.5*Math.cos(a),.25+.75*Math.sin(a),.4);d.scale.setScalar(P.ease(t,1.8,.5)+.001)})}}
