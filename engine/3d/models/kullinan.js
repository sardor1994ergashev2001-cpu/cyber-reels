// Kullinan — eng katta olmos: 3 106 karat (~621 g), 1905, Janubiy Afrika. Katta xom olmos va yonida oddiy uzukdagi kichik olmos
import * as M from '/e/gems.js';
export default({T,G,P})=>{const r=M.rough(.85,7);r.position.set(-.35,.25,0);G.add(r);
 const ring=new T.Group();const band=new T.Mesh(new T.TorusGeometry(.26,.045,20,64),M.goldM());ring.add(band);const sm=M.diamond(.11);sm.position.y=.33;ring.add(sm);ring.position.set(1.45,-.35,.3);G.add(ring);
 const t1=P.pill('3 106 karat',1.15,.32,'#ffd23d');t1.position.set(-.35,-.85,.7);G.add(t1);
 const t2=P.pill('~621 g',.75,.28,'#ffffff');t2.position.set(1.45,.45,.6);G.add(t2);
 const S=[...Array(4)].map(()=>{const s=M.sparkle(.4);G.add(s);return s});
 return t=>{r.rotation.y=t*.45;r.rotation.x=.2*Math.sin(t*.6);r.scale.setScalar(Math.max(.001,P.ease(t,.05,.8)));
  ring.rotation.y=t*.9;ring.scale.setScalar(Math.max(.001,P.ease(t,.9,.5)));t1.scale.setScalar(Math.max(.001,P.ease(t,1.3,.5)));t2.scale.setScalar(Math.max(.001,P.ease(t,1.6,.5)));
  S.forEach((s,i)=>{const a=i*1.7+.3;s.position.set(-.35+Math.cos(a)*.7,.25+Math.sin(a)*.65,.9);const ph=(t*.9+i*.29)%1;s.material.opacity=Math.sin(ph*Math.PI)**3})}}
