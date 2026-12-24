// Hook: telefonda "kuniga 5%" reklama grafigi o'sadi, yonida tanga ustunlari o'sadi — va'da
import {adScr,stack} from '/e/models/invest-lib.js';
export default({T,G,P})=>{const ph=P.phone(adScr(0));ph.scale.setScalar(.95);ph.position.set(-.75,.1,0);ph.rotation.y=.3;G.add(ph);
 const ss=[4,7,10,14].map((n,i)=>{const s=stack(T,P,n);s.position.set(.35+i*.45,-.85,-.1+i*.05);G.add(s);return s});
 const q=P.label(.6,.6,P.text('?','#ff5a5a',.9),1);q.position.set(1.75,.35,.3);G.add(q);
 const pl=P.pill('Bu haqiqatmi?',1.4,.3,'#ffd23d');pl.position.set(1.0,.78,.4);G.add(pl);let lk=-1;
 G.rotation.y=-.12;
 return t=>{const u=t%6,k=P.ease(u,.2,3.0);const kk=Math.round(k*30);if(kk!=lk){lk=kk;ph.screen.redraw(adScr(kk/30))}
  ss.forEach((s,i)=>s.show(P.ease(u,.4+i*.5,1.2)));q.scale.setScalar(Math.max(.001,P.ease(u,3.4,.4)));q.rotation.y=.4*Math.sin(t*2);pl.scale.setScalar(Math.max(.001,P.ease(u,3.0,.4)));ph.rotation.y=.3+.05*Math.sin(t)}}
