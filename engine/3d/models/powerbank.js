// Powerbank: aylanadi, chiroqlar yonadi, chaqmoq belgisi
export default({T,G,P})=>{const pb=P.powerbank();G.add(pb);
 const s=new T.Shape();[[.05,.5],[-.25,-.05],[-.02,-.05],[-.12,-.5],[.25,.08],[.0,.08],[.1,.5]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
 const bolt=P.mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.02,bevelThickness:.02}),P.mat(0xffc928,.25,.3,{emissive:0xffa000,emissiveIntensity:.6}));G.add(bolt);
 return t=>{const u=t%6;pb.level(Math.min(1,u/4));pb.rotation.set(.12,-.5+.35*Math.sin(t*.9),.12);pb.position.set(-.35,.05,0);pb.scale.setScalar(.95);
  bolt.position.set(.85,.15+.06*Math.sin(t*3),.4);bolt.rotation.y=t*1.5;bolt.scale.setScalar(1.3+.08*Math.sin(t*6))}}
