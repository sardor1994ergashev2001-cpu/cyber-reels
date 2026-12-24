// 1 unsiya (31 g) oltindan 80 km sim cho'zish mumkin: kichik quyma, g'altakdan ingichka sim yoyilib chiqadi
import * as M from '/e/gems.js';
export default({T,G,P})=>{const b=M.goldBar(.85,'31 g');b.position.set(-1.35,-.45,.2);b.rotation.set(.35,.5,0);G.add(b);
 const sp=M.spool();sp.position.set(-1.25,.45,0);sp.rotation.y=.85;sp.rotation.x=.25;G.add(sp);
 const tag=P.pill('80 km',.9,.34,'#ffd23d');tag.position.set(1.2,.95,.6);G.add(tag);
 const sk=M.sparkle(.35);G.add(sk);const v=new T.Vector3();
 return t=>{const p=P.ease(t,.5,4.2);sp.wire(p);sp.children[0].rotation.y=t*3;
  v.copy(sp.curve.getPointAt(Math.min(.999,Math.max(.001,p))));sp.localToWorld(v);G.worldToLocal(v);sk.position.copy(v);sk.position.z+=.1;sk.material.opacity=p>.02&&p<.99?1:0;
  b.rotation.y=.5+.25*Math.sin(t*.7);b.scale.setScalar(Math.max(.001,P.ease(t,.05,.5)));tag.scale.setScalar(Math.max(.001,P.ease(t,1.2,.5)));tag.position.y=.95+.03*Math.sin(t*2)}}
