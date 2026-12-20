// 1-qadam: motor ventilyatorni aylantiradi, orqa to'rdan havo so'riladi
export default({T,G,P})=>{const R=new T.Group();R.position.set(0,.2,0);R.rotation.set(.12,-.3,0);R.scale.setScalar(1.05);G.add(R);const d=P.hairDryer(0x7b2fd0,1);R.add(d);
 const W=new T.Group();R.add(W);const air=P.airFlow(W,50,.032);
 const l=P.pill('Motor ventilyatorni aylantiradi',2.5,.28,'#7fd8ff');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{d.fan.rotation.x=t*14;air(t,-1.7,1.3,.3,f=>[.5,.85,1],.5);R.rotation.y=-.3+.08*Math.sin(t*Math.PI/3)}}
