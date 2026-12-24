// Olmos 150–200 km chuqurlikda paydo bo'ladi: Yer kesimi, chuqurda yaltirovchi olmos, kimberlit trubka orqali yuqoriga ko'tariladi
import * as M from '/e/gems.js';
export default({T,G,P})=>{const s=M.earthSlab(3.3,2.05,.8);s.position.set(0,.05,-.3);s.rotation.set(.18,-.35,0);G.add(s);
 const d=M.diamond(.22);G.add(d);const sp=M.sparkle(.5);G.add(sp);
 const tag=P.pill('150–200 km',1.15,.32,'#ffd23d');tag.position.set(1.15,-.35,.7);G.add(tag);
 const top=P.pill('Yer yuzasi',.95,.26,'#9cfff0');top.position.set(-1.05,1.08,.6);G.add(top);
 const loc=new T.Vector3();
 return t=>{s.rotation.y=-.35+.1*Math.sin(t*.5);const up=P.ease(t,2.6,2.4);
  loc.set(0,-2.05*.36+up*1.55,.4+.02);s.localToWorld(loc);G.worldToLocal(loc);d.position.copy(loc);d.position.z+=.15;d.rotation.y=t*1.5;d.scale.setScalar(Math.max(.001,P.ease(t,.4,.6))*(1+.4*up));
  sp.position.copy(d.position);sp.position.z+=.2;const ph=(t*1.2)%1;sp.material.opacity=.4+.6*Math.sin(ph*Math.PI);
  s.glow.material.opacity=.25+.15*Math.sin(t*3);tag.scale.setScalar(Math.max(.001,P.ease(t,.8,.5)));top.scale.setScalar(Math.max(.001,P.ease(t,1.1,.5)))}}
