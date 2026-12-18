// Hook: ijtimoiy tarmoqdagi "do'kon" — juda arzon narx, yonida posilka qutisi
import {shopScr} from '/e/models/dokon-lib.js';
export default({T,G,P})=>{const ph=P.phone(shopScr());ph.scale.setScalar(.9);ph.position.set(-.55,0,0);G.add(ph);
 const bx=P.parcel(1.0,.72,.8);bx.position.set(1.0,-.35,0);bx.rotation.set(.35,-.6,0);G.add(bx);
 const q=P.label(.55,.7,(x,w,h)=>{x.fillStyle='#ffd23d';x.font='900 '+h*.9+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('?',w/2,h*.55)},1);q.position.set(1.0,.55,.3);G.add(q);
 return t=>{ph.rotation.y=.3+.12*Math.sin(t*Math.PI/3);bx.position.y=-.35+.06*Math.sin(t*2);bx.rotation.y=-.6+.25*Math.sin(t*.9);q.scale.setScalar(1+.1*Math.sin(t*5));q.position.y=.55+.05*Math.sin(t*2)}}
