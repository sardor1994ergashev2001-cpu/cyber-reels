// Maslahat: orqa to'rdagi changni tozalang — chang tushib ketadi, havo yana erkin kiradi
export default({T,G,P})=>{const R=new T.Group();R.position.set(.35,.25,0);R.rotation.set(.1,1.0,0);R.scale.setScalar(1.05);G.add(R);const d=P.hairDryer(0x7b2fd0);R.add(d);
 const dm=P.mat(0x9a9488,1,0,{sheen:1,sheenColor:new T.Color(0xffffff)});const dust=[...Array(70)].map((_,i)=>{const a=i*2.399,r=.05+.33*Math.sqrt(((i*37)%70)/70);const o=P.mesh(new T.IcosahedronGeometry(.035+.03*((i*13)%5)/5,1),dm,-.74,Math.cos(a)*r,Math.sin(a)*r);o.p0=o.position.clone();o.v=.3+((i*7)%10)/10;R.add(o);return o});
 const brush=new T.Group();brush.add(P.box(.12,.6,.12,.05,P.mat(0xf2a33a,.5)));brush.add(P.box(.16,.08,.5,.03,P.mat(0x2a2f37,.4),0,-.32,0));
 for(let i=0;i<12;i++)brush.add(P.mesh(new T.CylinderGeometry(.012,.012,.18,6),P.mat(0x222222,.6),0,-.44,-.22+i*.04));R.add(brush);
 const W=new T.Group();R.add(W);const air=P.airFlow(W,40,.03);
 const l=P.pill('Orqa to\'rni changdan tozalang',2.4,.28,'#8cffb5');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.9,1.6);brush.visible=u>.4&&u<3.0;brush.position.set(-.95,.3-.55*Math.min(1,Math.max(0,(u-.6)/2))+.0,.2*Math.sin(u*9));brush.rotation.x=.3*Math.sin(u*9);
  dust.forEach((o,i)=>{const s=Math.max(0,k*1.3-((i*7)%10)/10*.3);o.position.set(o.p0.x-.5*s,o.p0.y-1.6*s*s*o.v,o.p0.z);o.visible=o.position.y>-.85});
  W.visible=u>2.8;air(t,-2.2,-.75,.3,f=>[.6,.9,1],.6);R.rotation.y=1.0+.08*Math.sin(t*Math.PI/3)}}
