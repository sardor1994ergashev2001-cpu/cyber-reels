// 1-qadam: motor ventilyatorni juda tez aylantiradi, havo orqaga otiladi — ichkarida bosim pasayadi
export default({T,G,P})=>{const A=new T.Group();A.position.set(-.35,.05,0);A.rotation.y=.8;G.add(A);
 const im=P.impeller(.62,9);A.add(im);const hs=P.mesh(new T.TorusGeometry(.68,.05,16,64),P.mat(0x2b3440,.35,.6));A.add(hs);
 const mb=P.cyl(.42,.7,P.mat(0x2b3440,.35,.6),0,0,-.5);A.add(mb);for(let i=0;i<10;i++){const f=P.box(.03,.88,.6,.01,P.mat(0x3d4856,.4,.6),0,0,-.5);f.rotation.z=i*Math.PI/10;A.add(f)}
 A.add(P.cyl(.3,.22,P.mat(0xc8742c,.35,.9),0,0,-.95));
 const am=new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,opacity:.9,toneMapped:false}),om=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,toneMapped:false});
 const ins=[...Array(14)].map(()=>{const o=P.mesh(new T.SphereGeometry(.05,12,10),am);G.add(o);return o}),outs=[...Array(18)].map(()=>{const o=P.mesh(new T.CapsuleGeometry(.03,.16,6,10),om);G.add(o);return o});
 const l1=P.pill('MOTOR',.75,.24,'#ffd23d');l1.position.set(-1.2,-.85,.4);const l2=P.pill('Past bosim',1.05,.26,'#5ee7ff');l2.position.set(1.15,.72,.4);G.add(l1,l2);
 return t=>{const sp=P.ease(t%6,.2,1.2);im.rotation.z=-(t*6+t*t*.3)*(.3+.7*sp)*3;
  ins.forEach((o,i)=>{const k=(t*.7+i/14)%1,a=i*2.1;o.position.set(1.8-1.9*k,.15*Math.sin(a)*(1-k)+.35*Math.cos(a)*(1-k)*.6,.4+.6*Math.sin(a)*(1-k)*.3);o.scale.setScalar(.6+.6*(1-k))});
  outs.forEach((o,i)=>{const k=(t*.9+i/18)%1,a=i/18*Math.PI*2;const r=.7+.9*k;o.position.set(-.35+Math.cos(a)*r*.5-.4*k,.05+Math.sin(a)*r*.55,-.4-.4*k);o.rotation.z=a+Math.PI/2;o.material.opacity=.75*(1-k)});
  G.rotation.y=.06*Math.sin(t*.7)}}
