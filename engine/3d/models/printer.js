// Hook: siyohli printer — oldidan rangli rasm chop etilgan varaq chiqadi
import {picDraw} from '/e/models/printer-lib.js';
export default({T,G,P})=>{const R=new T.Group();R.position.set(0,-.25,0);R.rotation.set(.42,-.4,0);G.add(R);const pr=P.printer();R.add(pr);
 const sh=P.label(1.2,1.0,picDraw(1));sh.material.side=T.DoubleSide;sh.rotation.x=-Math.PI/2;R.add(sh);
 return t=>{const u=t%6,k=P.ease(u,.3,4.2);sh.position.set(0,-.205,-.35+1.3*k);sh.visible=k>.02;R.rotation.y=-.4+.18*Math.sin(t*Math.PI/3);
  pr.sheetIn.position.y=.58-.1*k;pr.panel.material.opacity=.75+.25*Math.abs(Math.sin(t*4))}}
