// Olmos va qalam grafiti — ikkalasi ham sof uglerod (C). Chapda qalam + grafit qatlamlari, o'ngda olmos + 3D panjara
import * as M from '/e/gems.js';
export default({T,G,P})=>{const pc=M.pencil(1.9);pc.position.set(-1.35,.35,0);pc.rotation.z=-.5;G.add(pc);
 const d=M.diamond(.6);d.position.set(1.15,.45,.2);d.rotation.x=.3;G.add(d);
 const lg=M.lattice('graphite');lg.scale.setScalar(.7);lg.position.set(-.85,-.62,.4);G.add(lg);
 const ld=M.lattice('diamond');ld.scale.setScalar(.75);ld.position.set(1.15,-.45,.4);G.add(ld);
 const c=P.pill('Ikkalasi ham C',1.4,.32,'#ffd23d');c.position.set(0,1.0,.6);G.add(c);
 const eq=P.pill('=',.36,.36,'#ffffff');eq.position.set(.15,-.2,.6);G.add(eq);
 return t=>{pc.rotation.y=.3*Math.sin(t*.8);d.rotation.y=t*.8;lg.rotation.y=t*.5;ld.rotation.y=t*.5;ld.rotation.x=.4;
  pc.scale.setScalar(Math.max(.001,P.ease(t,.05,.6)));d.scale.setScalar(Math.max(.001,P.ease(t,.25,.6)));
  lg.scale.setScalar(.7*Math.max(.001,P.ease(t,.8,.6)));ld.scale.setScalar(.75*Math.max(.001,P.ease(t,1.0,.6)));
  c.scale.setScalar(Math.max(.001,P.ease(t,1.5,.5)));eq.scale.setScalar(Math.max(.001,P.ease(t,1.3,.5))*(1+.08*Math.sin(t*4)))}}
