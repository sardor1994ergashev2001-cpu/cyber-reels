// SIM-swap: telefondagi SIM karta "ko'chib" firibgarning telefoniga o'tadi
export default({T,G,P})=>{const scr=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3550');g.addColorStop(1,'#10172a');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='300 140px Arial';x.fillText('09:41',w/2,h*.24);x.font='700 46px Arial';x.fillStyle='#ff6b6b';x.fillText('Tarmoq yo\'q',w/2,h*.36)};
 const a=P.phone(scr);a.position.set(-1.15,.08,0);a.scale.setScalar(.82);G.add(a);
 const b=P.phone((x,w,h)=>{x.fillStyle='#0b0d12';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#ff3b3b';x.font='900 300px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('?',w/2,h*.42);x.fillStyle='#fff';x.font='700 54px Arial';x.fillText('Firibgar',w/2,h*.72)});b.position.set(1.2,.08,0);b.scale.setScalar(.82);G.add(b);
 const s=P.simCard();G.add(s);const ar=P.pill('Raqamingiz unda!',1.45,.28,'#ffd23d');ar.position.set(0,-.98,.4);G.add(ar);
 return t=>{const u=t%6,k=P.ease(u,.8,1.8);s.position.set(-1.1+1.75*k,.15+.4*k+.6*Math.sin(k*Math.PI),.6);s.rotation.set(.1,(1-k)*6.28+.25*Math.sin(t*1.3),.2*(1-k)-.15);s.scale.setScalar(.9);
  a.rotation.set(0,.4+.08*Math.sin(t),0);b.rotation.set(0,-.4+.08*Math.sin(t*1.1),0);ar.scale.setScalar(Math.max(.001,P.ease(u,2.6,.4)));G.rotation.y=.05*Math.sin(t*.6)}}
