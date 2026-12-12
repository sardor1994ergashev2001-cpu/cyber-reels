// Telefon to'lov stendidagi QR-kodni skanerlaydi: kamera ramkasi, yuguruvchi chiziq
export default({T,G,P})=>{const pl=P.qrPlate("TO'LOV",3);pl.position.set(-.75,.05,-.2);pl.rotation.y=.25;G.add(pl);
 const dr=k=>(x,w,h)=>{x.fillStyle='#0b0e14';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.save();x.translate(w*.12,h*.25);P.qrDraw(3)(x,w*.76,w*.76);x.restore();
  x.strokeStyle='#ffd23d';x.lineWidth=12;const a=w*.08,b=w*.92,c=h*.23,d=h*.23+w*.84,L=60;[[a,c,1,1],[b,c,-1,1],[a,d,1,-1],[b,d,-1,-1]].forEach(([X,Y,sx,sy])=>{x.beginPath();x.moveTo(X+sx*L,Y);x.lineTo(X,Y);x.lineTo(X,Y+sy*L);x.stroke()});
  x.fillStyle='rgba(255,60,60,.9)';x.fillRect(a,c+(d-c)*k,b-a,8);x.fillStyle='#fff';x.font='800 52px Arial';x.textAlign='center';x.fillText('QR skaner',w/2,h*.13)};
 const p=P.phone(dr(0));p.position.set(.75,0,.4);p.scale.setScalar(.9);G.add(p);
 return t=>{const u=t%6,k=(Math.sin(t*2.4)+1)/2;p.screen.redraw(dr(k));p.rotation.set(.05,-.35+.08*Math.sin(t*.9),.04*Math.sin(t*.7));p.position.y=.03*Math.sin(t*1.3)}}
