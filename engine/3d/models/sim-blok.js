// SIM karta bloklanadi: operator qulf qo'yadi, raqamga SMS kodlar boshqa kelmaydi
export default({T,G,P})=>{const s=P.simCard();s.scale.setScalar(1.55);s.position.set(-.55,0,0);G.add(s);
 const pl=P.padlock();pl.scale.setScalar(.75);G.add(pl);
 const sm=P.label(1.1,.42,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(0,0,w,h,30);x.fill();x.fillStyle='#e53935';x.font='900 '+h*.36+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SMS kod ✗',w/2,h/2+3)},1);G.add(sm);
 const op=P.pill('Operator: bloklash',1.5,.3,'#ffd23d');op.position.set(.15,1.05,.3);G.add(op);
 return t=>{const u=t%6,e=P.ease(u,.6,.8);pl.position.set(.5+1.6*(1-e),-.05,.4);pl.open(1-P.ease(u,1.8,.5));pl.rotation.y=-.3+(1-e)*2;
  s.rotation.set(.1,.35+.15*Math.sin(t*.8),0);const f=P.ease(u,2.8,.5);sm.visible=f>0;sm.scale.setScalar(Math.max(.001,f));sm.position.set(1.15,-.65+.05*Math.sin(t*2),.6);
  op.material.opacity=1}}
