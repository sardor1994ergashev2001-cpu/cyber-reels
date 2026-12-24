// Himoya: kafolatli katta foyda yo'q; litsenziyani tekshiring, shoshilmang, yaqinlar bilan maslahatlashing
import {checkScr} from '/e/models/invest-lib.js';
export default({T,G,P})=>{const ph=P.phone(checkScr(0));ph.scale.setScalar(1.0);ph.position.set(-.75,.12,0);ph.rotation.y=.3;G.add(ph);
 const sh=P.shield(0x22a565);sh.scale.setScalar(.7);sh.position.set(1.0,.25,.1);G.add(sh);
 const l=P.pill('Kafolatli katta foyda yo\'q',2.3,.3,'#ffd23d');l.position.set(.3,-1.05,.6);G.add(l);let lk=-1;
 return t=>{const u=t%6,n=Math.min(4,Math.floor((u-.3)/.7)+1);if(n!=lk){lk=n;ph.screen.redraw(checkScr(Math.max(0,n)))}
  sh.scale.setScalar(.7*Math.max(.001,P.ease(u,2.8,.5)));sh.rotation.y=.35*Math.sin(t*1.4);l.scale.setScalar(Math.max(.001,P.ease(u,3.4,.4)))}}
