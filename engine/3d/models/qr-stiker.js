// Firibgar haqiqiy QR ustiga soxta stiker yopishtiradi
export default({T,G,P})=>{const pl=P.qrPlate("TO'LOV",3);pl.scale.setScalar(1.05);G.add(pl);
 const st=P.label(1.0,1.0,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(0,0,w,h,20);x.fill();x.save();x.translate(w*.04,h*.04);P.qrDraw(77,'#7a0010')(x,w*.92,h*.92);x.restore()});st.material.side=T.DoubleSide;G.add(st);
 const sd=P.label(1.3,.4,(x,w,h)=>{x.strokeStyle='#ff3b30';x.lineWidth=18;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#ff3b30';x.font='900 '+h*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SOXTA',w/2,h/2+6)},1);G.add(sd);
 return t=>{const u=t%6,e=P.ease(u,.6,1.4);st.position.set(1.5-1.5*e,.9-.85*e+.05,.08+.6*(1-e));st.rotation.set(0,-.9*(1-e),.5*(1-e));
  const s=P.ease(u,2.6,.35);sd.visible=u>2.6;sd.position.set(1.05,-.65,.5);sd.rotation.z=-.2;sd.scale.setScalar(Math.max(.001,s<1?2-s:1));G.rotation.y=-.2+.12*Math.sin(t*.8)}}
