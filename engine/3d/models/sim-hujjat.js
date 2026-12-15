// 1-qadam: firibgar sizning ma'lumotlaringiz bilan operatordan yangi SIM oladi
export default({T,G,P})=>{const doc=P.label(1.25,1.6,(x,w,h)=>{x.fillStyle='#eef0e6';x.beginPath();x.roundRect(0,0,w,h,24);x.fill();x.fillStyle='#2a5d3c';x.fillRect(0,0,w,h*.14);x.fillStyle='#fff';x.font='900 '+h*.06+'px Arial';x.textAlign='center';x.fillText('ARIZA: YANGI SIM',w/2,h*.09);
  x.fillStyle='#c9cdc0';x.fillRect(w*.08,h*.2,w*.32,h*.3);x.fillStyle='#8f9686';x.beginPath();x.arc(w*.24,h*.31,w*.08,0,7);x.fill();x.fillRect(w*.12,h*.4,w*.24,h*.1);
  x.fillStyle='#555';x.textAlign='left';x.font='700 '+h*.04+'px Arial';['F.I.Sh: ********','Raqam: +998 ** *** ** 47','Sana: 15.12'].forEach((s,i)=>x.fillText(s,w*.46,h*(.26+i*.08)));
  x.strokeStyle='#c6ccbd';x.lineWidth=6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(w*.08,h*(.6+i*.08));x.lineTo(w*.92,h*(.6+i*.08));x.stroke()}});
 doc.material=new T.MeshStandardMaterial({map:doc.material.map,roughness:.8,side:T.DoubleSide});const D=new T.Group();D.add(P.box(1.29,1.64,.03,.01,P.mat(0xd8dccf,.8),0,0,-.02),doc);D.position.set(-.55,.05,0);G.add(D);
 const st=P.label(.95,.34,(x,w,h)=>{x.strokeStyle='#e53935';x.lineWidth=14;x.beginPath();x.roundRect(8,8,w-16,h-16,14);x.stroke();x.fillStyle='#e53935';x.font='900 '+h*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SOXTA',w/2,h/2+4)},1);G.add(st);
 const s=P.simCard();G.add(s);const op=P.pill('Operator ofisi',1.25,.28,'#ffffff');op.position.set(1.05,-.9,.5);G.add(op);
 return t=>{const u=t%6,e=P.ease(u,1.0,.35);st.visible=e>0;st.scale.setScalar(Math.max(.001,1.6-.6*e));st.position.set(-.45,-.45,.15);st.rotation.z=.25;
  const k=P.ease(u,2.0,1.0);s.position.set(-.3+1.6*k,-.2+.45*k,.4);s.rotation.set(.15,(1-k)*3+.3*Math.sin(t),.15);s.scale.setScalar(.6+.75*k);
  D.rotation.set(-.08,.35+.08*Math.sin(t*.8),.05)}}
