// 3-qadam: baraban 1000+ ayl/min aylanadi, suv teshiklardan otilib chiqadi
export default({T,G,P})=>{const A=new T.Group();G.add(A);const d=P.drum(.68,1.0);A.add(d);
 const dm=new T.MeshPhysicalMaterial({color:0x58b8ff,roughness:.05,transparent:true,opacity:.95,emissive:0x1a5fa0,emissiveIntensity:.3});
 const dr=[...Array(70)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.04,10,8),dm);o.a=i*2.399;o.z=-.45+((i*37)%70)/70*.9;o.u=(i*13%70)/70;A.add(o);return o});
 const tg=P.label(1.3,.34,(x,w,h)=>{x.fillStyle='rgba(10,14,20,.85)';x.beginPath();x.roundRect(4,4,w-8,h-8,h/2-4);x.fill();x.fillStyle='#ffd23d';x.font='900 '+h*.5+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('1200 ayl/min',w/2,h/2+3)},1);tg.position.set(.95,.95,.4);A.add(tg);
 return t=>{d.spin.rotation.z=-t*9;dr.forEach(o=>{const p=(o.u+t*.8)%1,r=.7+p*1.0,a=o.a-t*.3;o.position.set(Math.cos(a)*r,Math.sin(a)*r*.75,o.z);o.scale.setScalar(1-.6*p);o.visible=p<.95});
  A.rotation.set(.35,-.55+.1*Math.sin(t*.6),0);A.position.set(-.1,-.02,0)}}
