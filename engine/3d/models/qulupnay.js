// Qulupnay — rezavor emas: urug'lari tashqarida; katta qulupnay aylanadi, yonida yarmi kesilgan
export default({T,G,P})=>{
 const s=P.strawberry(1.25);s.position.set(-.35,.05,0);
 const s2=P.strawberry(.55);s2.position.set(1.1,-.55,.3);const s3=P.strawberry(.5);s3.position.set(1.35,.45,-.2);
 const lens=new T.Group();const rim=new T.Mesh(new T.TorusGeometry(.28,.04,14,48),P.dark());const gl=new T.Mesh(new T.CircleGeometry(.27,40),new T.MeshPhysicalMaterial({color:0xdff3ff,transparent:true,opacity:.2,roughness:0,clearcoat:1}));
 const hdl=P.box(.08,.5,.06,.03,P.dark(),0,-.52,0);lens.add(rim,gl,hdl);G.add(s,s2,s3,lens);
 return t=>{s.rotation.y=t*.7;s.rotation.z=.08*Math.sin(t*1.1);s.position.y=.05+.05*Math.sin(t*1.4);
  s2.rotation.set(.3,t*1.2,.2);s3.rotation.set(-.2,-t,-.3);s3.position.y=.45+.06*Math.sin(t*1.6);
  const k=P.ease(t,.8,.9);lens.position.set(-.05+.08*Math.sin(t*1.3),-.05+.12*Math.sin(t*.9),.75*k+.2);lens.rotation.z=-.5;lens.visible=t>.7;lens.scale.setScalar(.4+.6*k)}}
