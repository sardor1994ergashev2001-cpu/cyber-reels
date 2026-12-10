// Eski telefon jiringlaydi, go'shak ko'tariladi, ovoz to'lqinlari
export default({T,G,P})=>{const ph=P.oldPhone();ph.scale.setScalar(1.12);ph.position.set(-.35,.05,0);G.add(ph);
 const R=[...Array(4)].map(()=>{const o=P.mesh(new T.TorusGeometry(.4,.03,14,50,1.3),new T.MeshBasicMaterial({color:0xffe05c,transparent:true,toneMapped:false}));G.add(o);return o});
 return t=>{const ring=t<2.2;ph.rotation.set(.1,.35+.15*Math.sin(t*.9),ring?.05*Math.sin(t*50):0);const up=P.ease(t,2.4,.7)-P.ease(t,5.2,.6);ph.receiver.position.set(.27+.55*up,.2+.4*up,.2*up);ph.receiver.rotation.z=-.5*up;
  R.forEach((o,i)=>{const q=(t*.8+i/4)%1;o.position.set(.6,.6,0);o.scale.setScalar(.6+q*1.4);o.rotation.z=-.65;o.material.opacity=Math.sin(q*3.14)*(t>.2?1:0)})}}
