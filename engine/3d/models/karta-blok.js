// Bank kartasini bloklash va parollarni almashtirish: ilovada tugma, karta kulrang bo'lib qulflanadi, kalit
export default({T,G,P})=>{const app=k=>(x,w,h)=>{x.fillStyle='#f3f6fa';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#111';x.font='800 48px Arial';x.textAlign='left';x.fillText('Kartalarim',40,h*.1);
  x.fillStyle=k?'#9aa3ad':'#2456c7';x.beginPath();x.roundRect(36,h*.15,w-72,250,26);x.fill();x.fillStyle='#fff';x.font='700 38px Arial';x.fillText('•••• 4821',70,h*.15+200);
  x.fillStyle='#fff';x.beginPath();x.roundRect(36,h*.43,w-72,120,26);x.fill();x.fillStyle='#111';x.font='800 34px Arial';x.fillText('Kartani bloklash',60,h*.43+74);x.fillStyle=k?'#e53935':'#b7bec8';x.beginPath();x.roundRect(w-160,h*.43+32,100,56,28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(k?w-88:w-132,h*.43+60,22,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.roundRect(36,h*.57,w-72,120,26);x.fill();x.fillStyle='#111';x.fillText('Parolni almashtirish',60,h*.57+74);
  if(k){x.fillStyle='#e53935';x.font='900 56px Arial';x.textAlign='center';x.fillText('Bloklandi',w/2,h*.84)}};
 const p=P.phone(app(0));p.position.set(-.75,0,0);G.add(p);
 const cm=P.card();cm.scale.setScalar(.85);cm.position.set(.95,.3,.1);G.add(cm);const cb=cm.children[0].material;
 const pl=P.padlock();pl.scale.setScalar(.42);G.add(pl);const k=P.key();k.scale.setScalar(.6);G.add(k);let l=-1;
 return t=>{const u=t%6,on=u>1.6?1:0;if(on!=l){p.screen.redraw(app(on));l=on}const g=P.ease(u,1.6,.6);cb.color.setRGB(.14+.46*g,.34+.3*g,.78-.1*g);
  cm.rotation.set(.1,-.35+.12*Math.sin(t*.8),0);pl.scale.setScalar(Math.max(.001,.42*g));pl.position.set(1.0,.32,.45);pl.open(1-P.ease(u,2.4,.5));
  const kk=P.ease(u,3.4,.7);k.visible=kk>0;k.position.set(.95,-.65,.4);k.scale.setScalar(Math.max(.001,.6*kk));k.rotation.set(0,0,-.2+.3*Math.sin(t*2));p.rotation.y=.3+.08*Math.sin(t)}}
