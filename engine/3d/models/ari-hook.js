// Asalarilar hook: katta ari markazda, atrofida gullar, orqada mum katakchalar
import * as B from '/e/bees.js';
export default({T,G,P})=>{const c=B.comb(9,5,.2,.12);c.position.set(0,.15,-1.2);c.rotation.x=-.08;G.add(c);c.cells.forEach((q,i)=>q.fill((i*7)%3?1:0));
 const b=B.bee();b.scale.setScalar(1.75);b.position.set(0,.25,.4);b.rotation.set(.35,-.45,0);G.add(b);
 const F=[[0xff5fa2,-1.55,-.35,.85],[0xffffff,1.55,-.3,.8],[0x9b6bff,-1.2,.85,.55],[0xff8a2a,1.3,.85,.55]].map(([c,x,y,s],i)=>{const f=B.flower(c,10+i%2*2,.7);f.scale.setScalar(s);f.position.set(x,y,0);G.add(f);return f});
 return t=>{b.anim(t);const k=P.ease(t,.05,.8);b.scale.setScalar(1.75*Math.max(.001,k));b.position.y=.25+.06*Math.sin(t*2);b.rotation.y=-.45+.25*Math.sin(t*.6);
  F.forEach((f,i)=>{f.scale.setScalar(Math.max(.001,P.ease(t,.4+i*.2,.5))*[.85,.8,.55,.55][i]);f.rotation.z=.08*Math.sin(t*1.2+i);f.head.rotation.z=t*.15*(i%2?1:-1)})}}
