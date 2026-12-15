// 86 mlrd neyron: katta neyron, signal akson bo'ylab yuguradi, orqada boshqa neyronlar
import * as B from '/e/brain.js';
export default({T,G,P})=>{const n=B.neuron(0xf0a64a,1.9,true);n.position.set(-.95,.1,0);n.rotation.z=-.05;G.add(n);
 const bg=[[-1.6,-.65,-1.6,.55,0x7fd6e0],[1.1,.75,-1.8,.5,0xf3b4d8],[.7,-.7,-1.4,.45,0x9fd99a]].map(([x,y,z,s,c],i)=>{const o=B.neuron(c,1.5,false);o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.z=i*2.1;G.add(o);return o});
 const pulse=B.glow(0xfff6a8,.07);n.add(pulse);
 B.setSeed(21);const dots=[...Array(40)].map(()=>{const o=B.glow(0xbff6ff,.015);o.position.set((B.rnd()-.5)*4,(B.rnd()-.5)*2.4,-2.5-B.rnd()*1.5);o.ph=B.rnd();G.add(o);return o});
 return t=>{const u=(t%2)/1.4;pulse.visible=u<=1;pulse.position.copy(n.axonPt(u));pulse.scale.setScalar(1+.3*Math.sin(t*30));
  n.rotation.y=.25*Math.sin(t*.7);bg.forEach((o,i)=>o.rotation.y=t*.3*(i%2?1:-1));dots.forEach(o=>{o.halo.material.opacity=.15+.25*Math.max(0,Math.sin(t*3+o.ph*9))})}}
