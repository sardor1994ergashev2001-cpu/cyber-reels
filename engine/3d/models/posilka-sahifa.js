// 2-qadam: soxta "yetkazish to'lovi" sahifasi karta ma'lumoti va SMS kod so'raydi
import {payScr} from '/e/models/posilka-lib.js';
export default({T,G,P})=>{const ph=P.phone(payScr(0));ph.scale.setScalar(.95);ph.position.set(.35,.12,0);ph.rotation.y=-.2;G.add(ph);
 const cd=P.card(0x2456c7);cd.scale.setScalar(.7);G.add(cd);
 const l=P.pill('Kichik to\'lov — maqsad karta ma\'lumoti',2.9,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);let st=-1;
 return t=>{const u=t%6,k=P.ease(u,.4,1.6);cd.position.set(-1.3+.9*k,.3-.2*k,.3+.2*Math.sin(k*3));cd.rotation.set(.2,.6-.6*k,-.2+.2*k);cd.scale.setScalar(.7*(1-.5*P.ease(u,1.8,.6)));cd.visible=u<2.4;
  const f=Math.min(3,Math.floor(Math.max(0,u-1.9)/.8)+(u>1.9?1:0));if(f!==st){st=f;ph.screen.redraw(payScr(f/3+.01))}}}
