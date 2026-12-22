// 3-qadam: quloqchin ichida chip signalni ovozga aylantiradi, dinamik membranasi tebranadi
import {earbud} from '/e/models/bt-lib.js';
export default({T,G,P})=>{const e=earbud(T,P,1);e.scale.setScalar(1.05);e.position.set(-.25,.35,0);G.add(e);
 const rs=[...Array(4)].map(()=>{const r=P.ring(0xffd23d,.02);r.scale.setScalar(.1);G.add(r);return r});
 const pk=[...Array(4)].map((_,i)=>{const o=P.packet(['0101','1101','0011','1010'][i],'#5ee7ff');o.scale.setScalar(.7);G.add(o);return o});
 const l1=P.pill('Chip',.7,.24,'#5ee7ff');l1.position.set(.55,1.0,.5);G.add(l1);const l2=P.pill('Dinamik',1.0,.24,'#ffd23d');l2.position.set(-1.55,-.35,.5);G.add(l2);const l3=P.pill('Batareya',1.05,.24,'#8cffb5');l3.position.set(.95,-.2,.5);G.add(l3);
 const pl=P.pill('Signal → ovoz',1.6,.28,'#ffd23d');pl.position.set(0,-1.0,.6);G.add(pl);
 return t=>{const u=t%6;e.rotation.set(.05,.35+.12*Math.sin(t*.8),.1);e.chipObj.children[0].material.emissive?.setHex(0);
  pk.forEach((o,i)=>{const f=((t*.4)+i/4)%1;o.position.set(2.0-2.1*f,.5-.1*f,.3);o.scale.setScalar(.7*Math.min(1,(1-f)*4,f*6))});
  e.mem.position.z=.03*Math.sin(t*40);rs.forEach((r,i)=>{const f=((t*.6)+i/4)%1;r.position.set(-.45-.9*f,.45,.4);r.rotation.y=Math.PI/2-.3;r.scale.setScalar(.12+.3*f);r.material.opacity=1-f});
  for(const[l,a]of[[l1,1.0],[l2,1.5],[l3,2.0]])l.scale.setScalar(Math.max(.001,P.ease(u,a,.35)));pl.scale.setScalar(Math.max(.001,P.ease(u,.4,.4)))}}
