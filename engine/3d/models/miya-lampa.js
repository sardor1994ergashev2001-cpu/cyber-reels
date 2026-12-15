// 20 vatt: miya kabel orqali lampochkani yoqadi
import * as B from '/e/brain.js';
export default async({T,G,P})=>{const b=await B.brain();b.scale.setScalar(.72);b.position.set(-1.05,.1,0);G.add(b);
 const l=P.bulb();l.scale.setScalar(1.0);l.position.set(1.15,-.45,0);G.add(l);
 const c=P.cable([[-.45,-.5,.2],[-.1,-.95,.3],[.5,-1.05,.2],[1.15,-1.05,0]],0x2a2f37,0xfff06a,8);G.add(c);
 return t=>{const k=P.ease(t,.9,.6);l.on(k*(.92+.08*Math.sin(t*17)));c.flow(t,1);b.rotation.y=-.3+.35*Math.sin(t*.7);l.rotation.y=.3*Math.sin(t*.8)}}
