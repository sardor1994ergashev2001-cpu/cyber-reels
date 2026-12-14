// Hook: gepard yuguradi, orqada jirafa, tepada lochin
import * as A from '/e/animals.js';
export default({T,G,P})=>{const j=A.giraffe();j.scale.setScalar(.72);j.position.set(1.15,-.25,-.6);j.rotation.y=-.6;G.add(j);
 const c=A.cheetah();c.scale.setScalar(1.05);c.position.x=-.45;c.rotation.y=-.35;c.y0=-.35;G.add(c);
 const f=A.falcon();f.scale.setScalar(1.0);f.rotation.set(0,-.3,-.45);f.position.set(-.85,.7,0);f.spread(1);G.add(f);
 return t=>{c.run(t);j.walk(t);f.position.y=.7+.06*Math.sin(t*2);f.rotation.x=.15*Math.sin(t*2)}}
